"""Part 5 and 8. The server for officials: login, roles, plans, approvals, field reports and the record of every action.
Start:  uvicorn flood.api:app --port 8000      Pages: http://localhost:8000/docs"""
import datetime as dt
import hashlib
import json
import os
import secrets

import pandas as pd
from fastapi import Cookie, Depends, FastAPI, Header, HTTPException, Request, Response
from fastapi.responses import FileResponse, RedirectResponse
from pydantic import BaseModel, Field
from sqlalchemy import Boolean, Column, DateTime, Integer, MetaData, String, Table, Text, create_engine, insert, select, update

from flood.config import DISTRICT, MADE, ROOT
from flood.plan import make_plan

meta = MetaData()
users = Table("users", meta, Column("name", String(60), primary_key=True), Column("role", String(20), nullable=False), Column("salt", String(64)), Column("hash", String(128)), Column("active", Boolean, default=True))
sessions = Table("sessions", meta, Column("key", String(64), primary_key=True), Column("name", String(60)), Column("until", DateTime))
plans = Table("relief_plans", meta, Column("id", Integer, primary_key=True), Column("district", String(40)), Column("by", String(60)), Column("at", DateTime), Column("resources", Text), Column("plan", Text), Column("state", String(20)), Column("approved_by", String(60)))
shelters = Table("shelters", meta, Column("site", Integer, primary_key=True), Column("district", String(40), primary_key=True), Column("name", String(120)), Column("open", Boolean), Column("by", String(60)), Column("at", DateTime))
reports = Table("field_reports", meta, Column("id", Integer, primary_key=True), Column("district", String(40)), Column("by", String(60)), Column("at", DateTime), Column("kind", String(20)), Column("road", Integer), Column("place", Integer), Column("text", String(300)), Column("state", String(20)), Column("checked_by", String(60)))
notices = Table("notices", meta, Column("id", Integer, primary_key=True), Column("district", String(40)), Column("text", String(700)), Column("by", String(60)), Column("at", DateTime))
log = Table("action_log", meta, Column("id", Integer, primary_key=True), Column("at", DateTime), Column("by", String(60)), Column("action", String(40)), Column("what", String(400)))
db = create_engine(os.getenv("DATABASE_URL", f"sqlite:///{ROOT / 'data' / 'office.db'}"))
meta.create_all(db)
app = FastAPI(title="Pakistan Flood Decision System", description="Research tool until experts approve it.")
now = lambda: dt.datetime.now(dt.timezone.utc).replace(tzinfo=None)
WRONG = {}                                                       # wrong passwords per name, kept in memory


def scramble(password, salt):
    return hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=2**14, r=8, p=1).hex()


def write(c, who, action, what=""):
    c.execute(insert(log).values(at=now(), by=who, action=action, what=str(what)[:400]))


def add_user(name, role, password):
    if role not in ("admin", "official", "volunteer") or len(password) < 10:
        raise ValueError("Role: admin, official or volunteer. Password: at least 10 characters.")
    salt = secrets.token_hex(16)
    with db.begin() as c:
        c.execute(insert(users).values(name=name, role=role, salt=salt, hash=scramble(password, salt), active=True))
        write(c, "computer", "new user", f"{name} ({role})")


class Login(BaseModel):
    name: str = Field(max_length=60)
    password: str = Field(max_length=200)


class Resources(BaseModel):
    camps: int = Field(ge=0, le=500)
    boats: int = Field(ge=0, le=5000)
    tents: int = Field(ge=0, le=1_000_000)
    teams: int = Field(ge=0, le=1000)
    closed_roads: list[int] = Field(default=[], max_length=500)
    refused: list[int] = Field(default=[], max_length=500)


class Report(BaseModel):
    kind: str = Field(pattern="^(road|water|need)$")
    road: int | None = None
    place: int | None = Field(default=None, ge=0, le=100_000)
    text: str = Field(default="", max_length=300)


class Choice(BaseModel):
    yes: bool


class Notice(BaseModel):
    text: str = Field(max_length=700)


def who(authorization: str = Header(default=""), office: str = Cookie(default="")):
    key = hashlib.sha256((authorization.removeprefix("Bearer ") or office).encode()).hexdigest()
    with db.connect() as c:
        u = c.execute(select(users.c.name, users.c.role).join(sessions, sessions.c.name == users.c.name).where(sessions.c.key == key, sessions.c.until > now(), users.c.active)).first()
    if not u:
        raise HTTPException(401, "Please log in")
    return u


def allow(*roles):
    def check(u=Depends(who)):
        if u.role not in roles:
            raise HTTPException(403, "Your role cannot do this")
        return u
    return check


STAFF, ALL = allow("admin", "official"), allow("admin", "official", "volunteer")


@app.exception_handler(Exception)
async def problem(request: Request, e: Exception):               # 8.4: every error is written down
    from fastapi.responses import JSONResponse
    with db.begin() as c:
        write(c, "computer", "error", f"{request.url.path}: {type(e).__name__}")
    return JSONResponse({"detail": "Something went wrong. It was written down for the admin."}, 500)


@app.post("/login")
def login(q: Login, request: Request, response: Response):
    n, last = WRONG.get(q.name, (0, now()))
    if n >= 5 and now() - last < dt.timedelta(minutes=10):
        raise HTTPException(429, "Too many wrong tries. Wait 10 minutes.")
    with db.begin() as c:
        u = c.execute(select(users).where(users.c.name == q.name, users.c.active)).first()
        good = secrets.compare_digest(scramble(q.password, u.salt if u else "00" * 16), u.hash if u else "x" * 128)
        if not good:
            WRONG[q.name] = (n + 1 if now() - last < dt.timedelta(minutes=10) else 1, now())
            raise HTTPException(401, "Wrong name or password")
        WRONG.pop(q.name, None)
        key = secrets.token_urlsafe(32)
        c.execute(insert(sessions).values(key=hashlib.sha256(key.encode()).hexdigest(), name=u.name, until=now() + dt.timedelta(hours=12)))
        write(c, u.name, "login")
    response.set_cookie("office", key, max_age=12 * 3600, httponly=True, samesite="strict", secure=request.url.scheme == "https")
    return {"key": key, "role": u.role}


table = lambda name: json.loads(pd.read_csv(MADE / name).to_json(orient="records"))


@app.get("/risk")
def risk(day: str | None = None, u=Depends(STAFF)):
    r = pd.read_csv(MADE / "risk.csv")
    return json.loads(r[r.date == (day or r.date.min())].to_json(orient="records"))


@app.get("/impact")
def impact(u=Depends(STAFF)):
    return table("village_impact.csv")


@app.post("/plans")
def new_plan(q: Resources, u=Depends(STAFF)):
    with db.connect() as c:
        checked = [r.road for r in c.execute(select(reports.c.road).where(reports.c.district == DISTRICT, reports.c.kind == "road", reports.c.state == "true", reports.c.road.is_not(None)))]
    try:
        p = make_plan(q.model_dump(exclude={"closed_roads", "refused"}), sorted(set(q.closed_roads) | set(checked)), refused=q.refused)      # 7.4: a checked report closes the road
    except ValueError as e:
        raise HTTPException(422, str(e)) from e
    with db.begin() as c:
        i = c.execute(insert(plans).values(district=DISTRICT, by=u.name, at=now(), resources=q.model_dump_json(), plan=json.dumps(p), state="draft").returning(plans.c.id)).scalar()
        write(c, u.name, "new plan", i)
    return {"id": i, **p}


@app.post("/plans/{i}/approve")
def approve(i: int, u=Depends(STAFF)):
    with db.begin() as c:
        if not c.execute(update(plans).where(plans.c.id == i, plans.c.state == "draft").values(state="approved", approved_by=u.name)).rowcount:
            raise HTTPException(404, "No draft plan with this number")
        write(c, u.name, "approve plan", i)
    return {"id": i, "state": "approved"}


@app.post("/shelters/{site}")
def shelter(site: int, q: Choice, u=Depends(STAFF)):
    f = pd.read_csv(MADE / "facility_impact.csv")
    if site not in f.index or f.places[site] <= 0:
        raise HTTPException(404, "No such place")
    if q.yes and f.state[site] != "safe":
        raise HTTPException(409, "This place may flood. It cannot be opened as a shelter.")
    with db.begin() as c:
        c.execute(shelters.delete().where(shelters.c.site == site, shelters.c.district == DISTRICT))
        c.execute(insert(shelters).values(site=site, district=DISTRICT, name=f.name[site], open=q.yes, by=u.name, at=now()))
        write(c, u.name, "open shelter" if q.yes else "close shelter", f.name[site])
    return {"site": site, "open": q.yes}


@app.get("/public/shelters")
def public_shelters():
    """Everybody may read this. Only shelters that an official opened, and only their name and place."""
    f = pd.read_csv(MADE / "facility_impact.csv")
    with db.connect() as c:
        s = c.execute(select(shelters.c.site, shelters.c.name).where(shelters.c.district == DISTRICT, shelters.c.open)).all()
    return [{"name": q.name, "x": float(f.x[q.site]), "y": float(f.y[q.site])} for q in s if f.state[q.site] == "safe"]


@app.post("/reports")
def report(q: Report, u=Depends(ALL)):
    if q.kind == "road" and (q.road is None or q.road not in pd.read_csv(MADE / "road_impact.csv").index):
        raise HTTPException(422, "Say which road")
    with db.begin() as c:
        same = c.execute(select(reports.c.id).where(reports.c.district == DISTRICT, reports.c.kind == "road", reports.c.road == q.road, reports.c.state == "new")).first() if q.kind == "road" else None
        if same:                                                 # 7.3: the same road again is one report
            write(c, u.name, "repeat report", same.id)
            return {"id": same.id, "repeat": True}
        i = c.execute(insert(reports).values(district=DISTRICT, by=u.name, at=now(), kind=q.kind, road=q.road, place=q.place, text=q.text, state="new").returning(reports.c.id)).scalar()
        write(c, u.name, "report", i)
    return {"id": i, "repeat": False}


@app.get("/reports")
def all_reports(u=Depends(STAFF)):
    with db.connect() as c:
        return [dict(r._mapping) for r in c.execute(select(reports).where(reports.c.district == DISTRICT).order_by(reports.c.id.desc()).limit(500))]


@app.post("/reports/{i}/check")
def check(i: int, q: Choice, u=Depends(STAFF)):
    with db.begin() as c:
        r = c.execute(select(reports.c.by).where(reports.c.id == i, reports.c.state == "new")).first()
        if not r:
            raise HTTPException(404, "No new report with this number")
        if r.by == u.name:
            raise HTTPException(409, "Another person must check your report")
        c.execute(update(reports).where(reports.c.id == i).values(state="true" if q.yes else "false", checked_by=u.name))
        write(c, u.name, "check report", f"{i}: {'true' if q.yes else 'not true'}")
    return {"id": i, "state": "true" if q.yes else "false"}


@app.get("/log")
def actions(u=Depends(allow("admin"))):
    with db.connect() as c:
        return [dict(r._mapping) for r in c.execute(select(log).order_by(log.c.id.desc()).limit(1000))]


@app.post("/logout")
def logout(response: Response, office: str = Cookie(default="")):
    with db.begin() as c:
        c.execute(sessions.delete().where(sessions.c.key == hashlib.sha256(office.encode()).hexdigest()))
    response.delete_cookie("office")
    return {}


@app.post("/notice")
def notice(q: Notice, u=Depends(STAFF)):
    with db.begin() as c:
        c.execute(insert(notices).values(district=DISTRICT, text=q.text, by=u.name, at=now()))
        write(c, u.name, "official warning", q.text)
    return {}


@app.get("/public/notice")
def public_notice():
    with db.connect() as c:
        n = c.execute(select(notices.c.text).where(notices.c.district == DISTRICT).order_by(notices.c.id.desc()).limit(1)).scalar()
    return {"text": n or ""}


@app.get("/office")
def office_state(u=Depends(ALL)):
    """Everything that the dashboard keeps, in one answer."""
    t = lambda d: d.isoformat() + "Z"
    with db.connect() as c:
        rep = c.execute(select(reports).where(reports.c.district == DISTRICT).order_by(reports.c.id.desc()).limit(500)).all()
        she = c.execute(select(shelters).where(shelters.c.district == DISTRICT)).all()
        p = c.execute(select(plans).where(plans.c.district == DISTRICT, plans.c.state == "approved").order_by(plans.c.id.desc()).limit(1)).first()
        n = c.execute(select(notices).where(notices.c.district == DISTRICT).order_by(notices.c.id.desc()).limit(1)).first()
        done = c.execute(select(log).where(log.c.action.not_in(["login", "error"])).order_by(log.c.id.desc()).limit(50)).all() if u.role == "admin" else []
    office = {}
    if p:
        r, x = json.loads(p.resources), json.loads(p.plan)
        office["plan"] = {"res": {k: r[k] for k in ("camps", "boats", "tents", "teams")}, "closed": r["closed_roads"], "cut": x["closed"], "refused": r.get("refused", []), "at": t(p.at), "people": x["people"], "camps": len(x["camps"])}
    if n:
        office["notice"] = {"text": n.text, "at": t(n.at)}
    return {"name": u.name, "role": u.role, "data": {
        "reports": {str(r.id): {"kind": r.kind, "road": r.road, "v": r.place if r.place is not None else 0, "text": r.text, "at": t(r.at), "by": r.by} for r in rep},
        "checks": {str(r.id): {"yes": r.state == "true"} for r in rep if r.state != "new"}, "shelters": {str(s.site): {"open": s.open, "name": s.name, "at": t(s.at)} for s in she},
        "office": office, "log": {str(q.id): {"what": f"{q.by}: {q.action} {q.what}", "at": t(q.at)} for q in done}}}


PUBLIC = {"urdu.html", "public.js", "public.css", "data/public.json", "login.html"}
SITE = (ROOT / "website").resolve()


@app.get("/{path:path}")
def page(path: str, request: Request, office: str = Cookie(default="")):
    """The Urdu page is open to everybody. The dashboard and its data need a login."""
    path = path or "index.html"
    f = (SITE / path).resolve()
    if not f.is_relative_to(SITE) or not f.is_file():
        raise HTTPException(404, "Not found")
    if path not in PUBLIC:
        try:
            who("", office)
        except HTTPException:
            if path == "index.html":
                return RedirectResponse("/login.html", 303)
            raise
    return FileResponse(f, headers={"Cache-Control": "no-cache"})
