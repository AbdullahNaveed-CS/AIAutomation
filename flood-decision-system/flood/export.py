"""Writes the small files that the website reads: website/data/squares.csv and district.json."""
import json

import pandas as pd

from flood import grid
from flood.config import HELP, MADE, S, SITE, TEHSILS


def km(coords, x0, y0):
    return [[round((x - x0) / 1000, 2), round((y - y0) / 1000, 2)] for x, y, *_ in coords]


def main():
    read = lambda n: pd.read_csv(MADE / n)
    g, r, v, roads, fac, h, f, t = (read(n) for n in ("squares.csv", "risk.csv", "village_impact.csv", "road_impact.csv", "facility_impact.csv", "river_history.csv", "river_forecast.csv", "test_map.csv"))
    x0, y0 = g.x.min() - 500, g.y.min() - 500
    keys = [q["key"] for q in TEHSILS]
    out = pd.DataFrame({"x": ((g.x - x0) // 1000).astype(int), "y": ((g.y - y0) // 1000).astype(int), "h": g.height.round(1), "t": g.tehsil.map(keys.index),
                        "people": g.people.round(0).astype(int), "farm": g.farm_acres.round(0).astype(int)})
    days = r.pivot(index="square", columns="date", values="chance")
    for i, d in enumerate(days.columns):
        out[f"d{i}"] = (days[d] * 100).round(0).astype(int)
    peak = r.groupby("square")[["low", "high"]].max()
    out["lo"], out["hi"] = (peak.low * 100).round(0).astype(int), (peak.high * 100).round(0).astype(int)
    out["real"], out["marked"] = t.real, t.marked
    SITE.mkdir(parents=True, exist_ok=True)
    out.to_csv(SITE / "squares.csv", index=False)

    b, line = grid.borders(), grid.river().simplify(150)
    rings = lambda geo: [km(p.exterior.simplify(200).coords, x0, y0) for p in (geo.geoms if geo.geom_type == "MultiPolygon" else [geo])]
    parts = line.geoms if line.geom_type == "MultiLineString" else [line]
    scores = json.loads((MADE / "scores.json").read_text())
    year = h.groupby(h.date.str[:4]).flow.max()
    pos = lambda q: (((q.x - x0) / 1000).round(2), ((q.y - y0) / 1000).round(2))
    v["kx"], v["ky"] = pos(v)
    fac["kx"], fac["ky"] = pos(fac)
    status = json.loads((MADE / "status.json").read_text())
    data = {
        "district": S["name"], "ur": S["name_ur"], "mode": status["mode"], "sources": status["sources"], "day": str(f.date[0]), "help": HELP, "resources": S["resources"],
        "size": [int(out.x.max() + 1), int(out.y.max() + 1)], "river": [km(p.coords, x0, y0) for p in parts],
        "tehsils": [{"name": q["name"], "ur": q["ur"], "census": q["people"], "rings": rings(b.geometry[b.tehsil == q["key"]].iloc[0])} for q in TEHSILS],
        "villages": [[q.name_, q.ur, int(q.town), q.kx, q.ky, keys.index(q.tehsil), int(q.people), int(q.risk), int(q.risk_low), int(q.risk_high), int(q.farm), int(q.hospital_min), int(q.town_min), int(q.small_far), q.weight, int(q.need)]
                     for q in v.rename(columns={"name": "name_"}).itertuples()],
        "village_cols": ["name", "ur", "town", "x", "y", "t", "people", "risk", "lo", "hi", "farm", "hospital", "far", "small", "w", "need"],
        "roads": [[int(q.a), int(q.b), q.km, q.minutes, int(q.main), int(q.bridge), int(q.flooded), round(q.chance, 2)] for q in roads.itertuples()],
        "places": [[q.kind, q.name_, int(q.village), q.kx, q.ky, int(q.places), q.state, round(q.chance, 2)] for q in fac.rename(columns={"name": "name_"}).itertuples()],
        "river_days": [[d, int(a), int(c), int(e), float(w)] for d, a, c, e, w in f[["date", "flow", "low", "high", "rain"]].itertuples(index=False)],
        "river_past": [[d, int(a), float(w)] for d, a, w in h[["date", "flow", "rain"]].tail(21).itertuples(index=False)],
        "river_years": {k: int(q) for k, q in year.items()}, "scores": scores}
    (SITE / "district.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace('],"', '],\n"'), encoding="utf-8")
    town = v[v.town == 1].drop_duplicates("tehsil").set_index("tehsil")
    by = v.groupby("tehsil")[["people", "risk"]].sum()
    public = {"mode": status["mode"], "day": str(f.date[0]), "x0": float(x0), "y0": float(y0),
              "tehsils": [{"ur": q["ur"], "name": q["name"], "people": int(by.people[q["key"]]), "risk": int(by.risk[q["key"]]),
                           "x": float(town.kx.get(q["key"], v.kx[v.tehsil == q["key"]].mean())), "y": float(town.ky.get(q["key"], v.ky[v.tehsil == q["key"]].mean()))} for q in TEHSILS]}
    (SITE / "public.json").write_text(json.dumps(public, ensure_ascii=False), encoding="utf-8")
    print(f"Website files: {(SITE / 'squares.csv').stat().st_size // 1024} KB and {(SITE / 'district.json').stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
