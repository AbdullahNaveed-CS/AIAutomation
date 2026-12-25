import os

import pytest

os.environ["DATABASE_URL"] = os.getenv("TEST_DATABASE_URL", "sqlite:////tmp/flood_test.db")
if os.path.exists("/tmp/flood_test.db"):
    os.remove("/tmp/flood_test.db")
from fastapi.testclient import TestClient  # noqa: E402

from flood import api  # noqa: E402

web = TestClient(api.app)
RES = dict(camps=5, boats=20, tents=2000, teams=4)


@pytest.fixture(scope="module")
def key():
    out = {}
    for n, r in (("amna", "admin"), ("bilal", "official"), ("zara", "volunteer")):
        api.add_user(n, r, "a-long-test-password")
        out[n] = {"Authorization": "Bearer " + web.post("/login", json={"name": n, "password": "a-long-test-password"}).json()["key"]}
    web.cookies.clear()                                          # the tests below use only the key
    return out


def test_closed_without_login(key):
    for u in ("/risk", "/impact", "/reports", "/log"):
        assert web.get(u).status_code == 401 and web.get(u, headers={"Authorization": "Bearer x"}).status_code == 401


def test_roles(key):
    assert web.get("/impact", headers=key["zara"]).status_code == 403
    assert web.post("/plans", json=RES, headers=key["zara"]).status_code == 403
    assert web.get("/log", headers=key["bilal"]).status_code == 403
    assert web.get("/log", headers=key["amna"]).status_code == 200


def test_plan_and_approve(key):
    p = web.post("/plans", json=RES, headers=key["bilal"]).json()
    assert len(p["camps"]) <= 5
    assert web.post(f"/plans/{p['id']}/approve", headers=key["bilal"]).json()["state"] == "approved"
    assert web.post(f"/plans/{p['id']}/approve", headers=key["bilal"]).status_code == 404
    assert web.post("/plans", json={**RES, "boats": -3}, headers=key["bilal"]).status_code == 422
    assert web.post("/plans", json={**RES, "closed_roads": [99999]}, headers=key["bilal"]).status_code == 422


def test_public_sees_only_opened_safe_shelters(key):
    import pandas as pd
    f = pd.read_csv(api.MADE / "facility_impact.csv")
    good, bad = int(f.index[(f.state == "safe") & (f.places > 0)][0]), int(f.index[(f.state == "may flood") & (f.places > 0)][0])
    assert web.get("/public/shelters").json() == []
    assert web.post(f"/shelters/{bad}", json={"yes": True}, headers=key["bilal"]).status_code == 409
    assert web.post(f"/shelters/{good}", json={"yes": True}, headers=key["zara"]).status_code == 403
    web.post(f"/shelters/{good}", json={"yes": True}, headers=key["bilal"])
    assert [s["name"] for s in web.get("/public/shelters").json()] == [f.name[good]]


def test_report_needs_a_second_person_and_then_closes_the_road(key):
    import pandas as pd
    r = pd.read_csv(api.MADE / "road_impact.csv")
    road = int(r.index[r.flooded == 0][0])
    a = web.post("/reports", json={"kind": "road", "road": road}, headers=key["bilal"]).json()
    assert web.post("/reports", json={"kind": "road", "road": road}, headers=key["zara"]).json() == {"id": a["id"], "repeat": True}
    assert web.post(f"/reports/{a['id']}/check", json={"yes": True}, headers=key["bilal"]).status_code == 409
    assert road not in web.post("/plans", json=RES, headers=key["bilal"]).json()["closed"]
    assert web.post(f"/reports/{a['id']}/check", json={"yes": True}, headers=key["amna"]).status_code == 200
    assert road in web.post("/plans", json=RES, headers=key["bilal"]).json()["closed"]


def test_wrong_passwords_lock(key):
    codes = [web.post("/login", json={"name": "bilal", "password": "wrong"}).status_code for _ in range(6)]
    assert codes == [401] * 5 + [429]
    assert web.get("/log", headers=key["amna"]).json()[0]["action"]


def test_passwords_are_not_stored(key):
    if "TEST_DATABASE_URL" in os.environ:
        pytest.skip("reads the SQLite file")
    raw = open("/tmp/flood_test.db", "rb").read()
    assert b"a-long-test-password" not in raw and key["amna"]["Authorization"][7:].encode() not in raw


def test_dashboard_needs_login_but_urdu_page_does_not(key):
    fresh = TestClient(api.app, follow_redirects=False)
    assert fresh.get("/").headers["location"] == "/login.html"
    assert fresh.get("/data/squares.csv").status_code == 401 and fresh.get("/data/district.json").status_code == 401
    assert all(fresh.get("/" + p).status_code == 200 for p in ("urdu.html", "public.js", "data/public.json", "login.html"))
    assert fresh.get("/..%2fflood/api.py").status_code == 404 and fresh.get("/%2e%2e/settings/dadu.toml").status_code == 404
    fresh.post("/login", json={"name": "amna", "password": "a-long-test-password"})
    assert fresh.get("/").status_code == 200 and fresh.get("/data/squares.csv").status_code == 200
    fresh.post("/logout")
    assert fresh.get("/data/squares.csv").status_code == 401


def test_office_state_and_notice(key):
    assert web.post("/notice", json={"text": "test"}, headers=key["zara"]).status_code == 403
    web.post("/notice", json={"text": "سرکاری وارننگ"}, headers=key["amna"])
    assert web.get("/public/notice").json()["text"] == "سرکاری وارننگ"
    d = web.get("/office", headers=key["amna"]).json()["data"]
    assert d["office"]["plan"]["res"]["camps"] == 5 and d["shelters"] and d["log"]
    assert web.get("/office", headers=key["zara"]).json()["data"]["log"] == {}


def test_refused_place_is_not_used(key):
    a = web.post("/plans", json=RES, headers=key["bilal"]).json()
    no = a["camps"][0]["site"]
    b = web.post("/plans", json={**RES, "refused": [no]}, headers=key["bilal"]).json()
    assert no not in [c["site"] for c in b["camps"]]
