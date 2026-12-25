"""Puts the results in PostgreSQL + PostGIS. Needs DATABASE_URL, for example postgresql+psycopg://user:password@localhost/flood"""
import os

import geopandas as gpd
import pandas as pd
from shapely import LineString, box, multipolygons, points
from sqlalchemy import create_engine, text

from flood import grid
from flood.config import DISTRICT, MADE, ROOT, S, TEHSILS


def main():
    url = os.getenv("DATABASE_URL", "")
    if not url.startswith("postgresql"):
        raise SystemExit("Set DATABASE_URL to a PostgreSQL database first. See README, step 4.")
    r = lambda n: pd.read_csv(MADE / n)
    wkt = lambda geo: gpd.GeoSeries(geo, crs=S["epsg"]).to_crs(4326).to_wkt().tolist()
    area = {t["key"]: f"{DISTRICT}-{t['key']}" for t in TEHSILS}
    g, v, roads, fac, risk, h, f, fl = (r(n) for n in ("squares.csv", "village_impact.csv", "road_impact.csv", "facility_impact.csv", "risk.csv", "river_history.csv", "river_forecast.csv", "flood_history.csv"))
    b = grid.borders().set_index("tehsil").geometry
    with create_engine(url).begin() as c:
        for part in (ROOT / "flood" / "schema.sql").read_text().split(";\n"):
            if part.strip():
                c.execute(text(part))
        put = lambda sql, rows: c.execute(text(sql), rows) if rows else None
        for t in ("impact_results", "risk_results", "flood_history", "facilities", "roads", "villages", "grid_cells"):
            c.execute(text(f"DELETE FROM {t} WHERE district = :d"), {"d": DISTRICT})
        put("INSERT INTO areas VALUES(:id,:d,:n,:u,:p,ST_Multi(ST_GeomFromText(:g,4326))) ON CONFLICT(id) DO UPDATE SET people=excluded.people, geom=excluded.geom",
            [dict(id=area[t["key"]], d=DISTRICT, n=t["name"], u=t["ur"], p=t["people"], g=wkt([b[t["key"]]])[0]) for t in TEHSILS])
        put("INSERT INTO grid_cells VALUES(:d,:i,:a,:h,:r,:p,:f,ST_GeomFromText(:g,4326))",
            [dict(d=DISTRICT, i=int(q.Index), a=area[q.tehsil], h=q.height, r=q.river_km, p=q.people, f=q.farm_acres, g=w) for q, w in zip(g.itertuples(), wkt(box(g.x - 500, g.y - 500, g.x + 500, g.y + 500)))])
        p = S["river_point"][0]
        pid = c.execute(text("INSERT INTO river_points(district,name,geom) VALUES(:d,:n,ST_SetSRID(ST_MakePoint(:x,:y),4326)) ON CONFLICT(district,name) DO UPDATE SET geom=excluded.geom RETURNING id"), dict(d=DISTRICT, n=p["name"], x=p["lon"], y=p["lat"])).scalar()
        for t in ("river_flow", "rainfall"):
            c.execute(text(f"DELETE FROM {t} WHERE point_id = :p"), {"p": pid})
        put("INSERT INTO river_flow VALUES(:p,:d,:f,:l,:h,:s)", [dict(p=pid, d=q.date, f=q.flow, l=None, h=None, s=False) for q in h.itertuples()] + [dict(p=pid, d=q.date, f=q.flow, l=q.low, h=q.high, s=True) for q in f.itertuples()])
        put("INSERT INTO rainfall VALUES(:p,:d,:m,:s)", [dict(p=pid, d=q.date, m=q.rain, s=s) for t, s in ((h, False), (f, True)) for q in t.itertuples()])
        put("INSERT INTO flood_history VALUES(:d,:c,:t,:f)", [dict(d=DISTRICT, c=int(q.square), t=q.date, f=bool(q.flooded)) for q in fl.itertuples()])
        put("INSERT INTO villages VALUES(:d,:i,:n,:u,:a,ST_GeomFromText(:g,4326))", [dict(d=DISTRICT, i=int(q.Index), n=q.name, u=q.ur, a=area[q.tehsil], g=w) for q, w in zip(v.itertuples(), wkt(points(v.x, v.y)))])
        lines = [LineString([(v.x[a], v.y[a]), (v.x[z], v.y[z])]) for a, z in zip(roads.a, roads.b)]
        put("INSERT INTO roads VALUES(:d,:i,:a,:b,:k,:m,:br,:f,ST_GeomFromText(:g,4326))", [dict(d=DISTRICT, i=int(q.Index), a=int(q.a), b=int(q.b), k=q.km, m=bool(q.main), br=bool(q.bridge), f=bool(q.flooded), g=w) for q, w in zip(roads.itertuples(), wkt(lines))])
        put("INSERT INTO facilities VALUES(:d,:i,:k,:n,:p,:s,ST_GeomFromText(:g,4326))", [dict(d=DISTRICT, i=int(q.Index), k=q.kind, n=q.name, p=int(q.places), s=q.state, g=w) for q, w in zip(fac.itertuples(), wkt(points(fac.x, fac.y)))])
        put("INSERT INTO risk_results VALUES(:d,:c,:t,:p,:l,:h)", [dict(d=DISTRICT, c=int(q.square), t=q.date, p=q.chance, l=q.low, h=q.high) for q in risk.itertuples()])
        put("INSERT INTO impact_results VALUES(:d,:v,:t,:r,:l,:h,:f,:c,:n)", [dict(d=DISTRICT, v=int(q.Index), t=f.date[0], r=int(q.risk), l=int(q.risk_low), h=int(q.risk_high), f=int(q.farm), c=bool(q.cut_off), n=q.need) for q in v.itertuples()])
    print("Saved in the database")


if __name__ == "__main__":
    main()
