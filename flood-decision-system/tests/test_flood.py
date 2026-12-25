import json
import subprocess

import networkx as nx
import numpy as np
import pandas as pd
import pytest

from flood import collect, grid, risk
from flood.config import HELP, MADE, ROOT, S, TEHSILS
from flood.plan import links, load, make_plan

BASE = dict(S["resources"])


def test_people_match_the_census():
    g = pd.read_csv(MADE / "squares.csv")
    for t in TEHSILS:
        assert abs(g.people[g.tehsil == t["key"]].sum() - t["people"]) < t["people"] * 0.001
    assert 7500 < len(g) < 8600                                  # the four tehsils are about 8,030 square km


def test_chances_are_in_order():
    r = pd.read_csv(MADE / "risk.csv")
    assert r[["chance", "low", "high"]].min().min() >= 0 and r[["chance", "low", "high"]].max().max() <= 1
    assert (r.low <= r.high).all() and r.groupby("square").size().eq(7).all()


def test_flood_sizes_grow():
    a, b, c = risk.flood_sizes(pd.read_csv(MADE / "river_history.csv"))
    assert a < b < c and risk.river_level(a - 1, (a, b, c)) == 0 and risk.river_level(c, (a, b, c)) == 3


def test_model_never_sees_a_later_day():
    g, h, f = (pd.read_csv(MADE / n) for n in ("squares.csv", "river_history.csv", "flood_history.csv"))
    f = f[f.date == "2024-08-12"]
    a = risk.table(g, h, f, 1.0)
    h.loc[h.date > "2024-08-12", "flow"] *= 9
    pd.testing.assert_frame_equal(a, risk.table(g, h, f, 1.0))


def test_test_year_is_kept_out(monkeypatch):
    s = json.loads((MADE / "scores.json").read_text())
    assert s["used"] == "rule" or s["test"][s["used"]]["csi"] > s["test"]["rule"]["csi"]
    seen = []
    class Spy:
        def fit(self, x, y): seen.append(set(x.index)); return self
        def predict_proba(self, x): return np.zeros((len(x), 2))
    monkeypatch.setattr(risk, "make", lambda n: Spy())
    t = pd.DataFrame({k: np.arange(6.0) for k in risk.INPUTS}).assign(year=[2023, 2023, 2024, 2024, 2025, 2025], flooded=[0, 1] * 3)
    risk.out_of_year(t, "forest")
    assert seen == [{2, 3, 4, 5}, {0, 1, 4, 5}, {0, 1, 2, 3}]


@pytest.mark.parametrize("res", [{}, {"camps": 5}, {"boats": 0}, {"tents": 100}])
def test_plan_respects_every_limit(res):
    p = make_plan({**BASE, **res}, seconds=10)
    v, roads, fac = load()
    r = p["resources"]
    m = pd.DataFrame(p["moves"], columns=["village", "site", "people", "by"])
    assert len(p["camps"]) <= r["camps"] and p["people"] <= r["tents"] * HELP["people_per_tent"] + 1
    assert p["boat_days"] <= r["boats"] * HELP["move_days"] + 0.01
    assert (m.groupby("site").people.sum() <= fac.places[m.groupby("site").people.sum().index] + 5).all()
    assert (m.groupby("village").people.sum() <= v.risk[m.groupby("village").people.sum().index] + 5).all()
    assert (fac.state[[c["site"] for c in p["camps"]]] == "safe").all()
    assert p["need_reached"] >= p["simple_reached"] - 0.005


def test_closed_road_is_not_used():
    v, roads, fac = load()
    dry = roads.index[roads.flooded == 0]
    _, before, _ = links(v, roads, fac)
    _, after, _ = links(v, roads, fac, dry)
    assert len(after) < len(before) and all(fac.village[j] == i for i, j in after)
    assert make_plan(closed=[int(dry[0])], compare=False, seconds=10)["closed"] == [int(dry[0])]


@pytest.mark.parametrize("bad", [{"boats": -1}, {"boats": float("nan")}, {"camps": "many"}, {"tents": 1e12}])
def test_silly_numbers_are_refused(bad):
    with pytest.raises(ValueError):
        make_plan({**BASE, **bad})


def test_nothing_to_give_gives_an_empty_plan():
    p = make_plan(dict(camps=0, boats=0, tents=0, teams=0))
    assert p["camps"] == [] and p["people"] == 0


def test_browser_planner_is_close_to_the_exact_one():
    roads = pd.read_csv(MADE / "road_impact.csv")
    dry = [int(i) for i in roads.index[roads.flooded == 0][:8]]
    cases = [dict(res=BASE, closed=[]), dict(res={**BASE, "boats": 20}, closed=dry), dict(res={**BASE, "camps": 6}, closed=[]), dict(res={**BASE, "boats": 0}, closed=dry[:3])]
    out = json.loads(subprocess.check_output(["node", str(ROOT / "tests" / "planner_node.js"), json.dumps(cases)]))
    for c, j in zip(cases, out):
        p = make_plan(c["res"], c["closed"], seconds=20)
        assert 0.96 * p["need_reached"] <= j["reached"] <= p["need_reached"] * 1.002 and j["over"] == 0 and j["ms"] < 5000


def test_river_download_is_read_well():
    days = [str(d.date()) for d in pd.date_range("2026-08-10", "2026-08-19")]
    ahead = [str(d.date()) for d in pd.date_range("2026-08-20", periods=7)]
    old = {"time": days, "river_discharge": [1, 2, None, 4, 5, 6, 7, 8, 9, 10]}
    new = {"time": ahead, "river_discharge": [11] * 7, "river_discharge_p25": [None] * 7, "river_discharge_p75": [13] * 7}
    h, f = collect.river_tables(old, new, {"time": days, "precipitation_sum": [0] * 10}, {"time": ahead, "precipitation_sum": [3] * 7}, "2026-08-20")
    assert h.flow.tolist()[2] == 2 and f.low.eq(11).all() and f.high.eq(13).all() and f.rain.eq(3).all()
    with pytest.raises(RuntimeError):
        collect.river_tables(old, {k: v[:4] for k, v in new.items()}, {"time": days, "precipitation_sum": [0] * 10}, {"time": ahead, "precipitation_sum": [3] * 7}, "2026-08-20")


def test_road_links_follow_the_road():
    n = nx.Graph()
    for a, b, km in (("p", "q", 1), ("q", "r", 2), ("r", "s", 3), ("s", "t", 1)):
        n.add_edge(a, b, km=km)
    got = collect.links(n, {0: "p", 1: "r", 2: "t", 3: "t"})
    assert set(got) == {(0, 1), (1, 2), (2, 3)} and got[(0, 1)][0] == 3 and got[(1, 2)][0] == 4 and got[(1, 2)][1] in (list("rst"), list("tsr"))


def test_failed_download_is_shown(tmp_path):
    def broken():
        raise RuntimeError("no internet")
    old = tmp_path / "x.csv"
    old.write_text("old")
    collect.step("Test", "note", broken, old)
    assert collect.STATUS["Test"]["ok"] is False
    with pytest.raises(SystemExit):
        collect.step("Test", "note", broken, tmp_path / "missing.csv")
