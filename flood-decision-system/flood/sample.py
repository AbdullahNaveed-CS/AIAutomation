"""Practice data. The borders, the river line and the census totals are real. EVERYTHING ELSE IS INVENTED:
land height, floods, river flow, rain, villages, roads, hospitals and schools. Use it to try the system, never for a decision."""
import json

import networkx as nx
import numpy as np
import pandas as pd
from scipy.ndimage import gaussian_filter
from scipy.spatial import Delaunay

from flood import grid
from flood.config import DAYS, MADE, RAW, SEED, TEHSILS

TOWNS = {"dadu": (67.775, 26.73), "johi": (67.613, 26.692), "knshah": (67.735, 27.09), "mehar": (67.82, 27.18)}      # approximate
PRACTICE_DAY = "2026-08-20"      # an invented flood week in the monsoon
HIDDEN = lambda g, flow, rain: 2.4 * flow + 0.028 * rain - 0.62 * g.above - 0.05 * g.river_km + 0.9 * g.lump - 1.2


def rough(g, rng, km):
    x, y = ((g.x - g.x.min()) // 1000).astype(int), ((g.y - g.y.min()) // 1000).astype(int)
    a = gaussian_filter(rng.normal(size=(y.max() + 1, x.max() + 1)), km)
    return (a / a.std())[y, x]


def flows(rng, last):
    """40 years of invented daily river flow, with bigger floods in some years."""
    d = pd.date_range("1984-01-01", last)
    doy, year = d.dayofyear.to_numpy(), d.year.to_numpy()
    size = {y: float(rng.gamma(9, 0.11)) for y in range(1984, last.year + 1)} | {2010: 2.5, 2022: 1.95, 2023: 1.15, 2024: 1.35, 2025: 1.7}
    peak = {y: rng.normal(232, 9) for y in size}
    season = np.array([size[y] * np.exp(-(((t - peak[y]) / 27) ** 2)) for y, t in zip(year, doy)])
    wiggle = np.exp(pd.Series(rng.normal(0, 0.05, len(d))).ewm(span=9).mean().to_numpy() * 2)
    flow = (900 + 9500 * season) * wiggle
    rain = np.clip(rng.gamma(0.18, 7, len(d)) * (0.25 + 2.2 * season), 0, 160)
    return pd.DataFrame({"date": d.strftime("%Y-%m-%d"), "flow": flow.round(0), "rain": rain.round(1)})


def main(now=None):
    rng = np.random.default_rng(SEED)
    MADE.mkdir(parents=True, exist_ok=True)
    g = grid.squares()
    # land: a plain that dips to the west of the river, then rises to the hills
    trough = 6.0 * np.exp(-(((g.river_km - 24) / 9) ** 2))
    hills = np.clip(g.river_km - 38, 0, None) ** 1.75
    g["height"] = 38 + (g.y - g.y.mean()) / 1000 * 0.055 - trough + hills + 1.1 * rough(g, rng, 3)
    base = 31 + (g.y - g.y.mean()) / 1000 * 0.055
    g["above"], g["lump"] = g.height - base, rough(g, rng, 2.2)

    import geopandas as gpd
    from shapely import points
    plain = (g.river_km < 42) & (g.above < 22)
    rows = []
    for t in TEHSILS:
        k = np.flatnonzero(g.tehsil == t["key"])
        c = gpd.GeoSeries(points([TOWNS[t["key"]]]), crs=4326).to_crs(32642)[0]
        rows.append(dict(name=f"{t['name']} town", ur=f"{t['ur']} شہر", town=1, x=c.x, y=c.y))
        w = np.where(plain[k], 1.0, 0.05)
        picked = []
        for i in rng.choice(k, 900, p=w / w.sum()):
            if all((g.x[i] - g.x[j]) ** 2 + (g.y[i] - g.y[j]) ** 2 > 2600**2 for j in picked) and (g.x[i] - c.x) ** 2 + (g.y[i] - c.y) ** 2 > 3000**2:
                picked.append(i)
            if len(picked) == {"dadu": 45, "johi": 50, "knshah": 48, "mehar": 52}[t["key"]]:
                break
        rows += [dict(town=0, x=g.x[i] + rng.uniform(-300, 300), y=g.y[i] + rng.uniform(-300, 300)) for i in picked]
    v = pd.DataFrame(rows)
    v["square"] = grid.lookup(g, v.x, v.y)
    v = v[v.square >= 0].reset_index(drop=True)
    v["tehsil"] = g.tehsil.to_numpy()[v.square]
    n = 0
    for i in v.index[v.town == 0]:
        n += 1
        v.loc[i, ["name", "ur"]] = [f"Village {n}", f"گاؤں {n}"]
    # people: towns, villages and a thin spread, then scaled to the census
    w = np.where(plain, 14.0, 1.0) * np.exp(0.35 * rough(g, rng, 3))
    v["size"] = np.where(v.town == 1, 95000, rng.lognormal(7.6, 0.8, len(v)).clip(250, 14000))
    for s, size in zip(v.square, v["size"]):
        near = np.hypot(g.x - g.x[s], g.y - g.y[s]) / 1000
        k = np.exp(-((near / (2.0 if size > 5e4 else 0.8)) ** 2))
        w += size * k / k.sum()
    g["people"] = w
    g = grid.scale_people(g)
    g["farm_acres"] = np.where(plain, np.clip(0.62 + 0.2 * rough(g, rng, 3), 0, 0.95), 0.01) * grid.ACRES

    now = pd.Timestamp(now or PRACTICE_DAY)
    f = flows(rng, now - pd.Timedelta(days=1))
    # an invented flood that is on its way, so that there is something to plan
    top = f.flow[f.date.str[:4].astype(int).between(2022, 2025)].max() * 0.60
    ahead = top * np.array([0.62, 0.72, 0.84, 0.95, 1.03, 1.05, 0.98])
    spread = np.array([0.03, 0.05, 0.08, 0.11, 0.14, 0.17, 0.2])
    days = [str((now + pd.Timedelta(days=i)).date()) for i in range(DAYS)]
    pd.DataFrame({"date": days, "flow": ahead.round(), "low": (ahead * (1 - spread)).round(), "high": (ahead * (1 + spread)).round(),
                  "rain": [9, 24, 46, 58, 31, 8, 3]}).to_csv(MADE / "river_forecast.csv", index=False)
    last = f.index[-21:]
    f.loc[last, "flow"] = np.linspace(top * 0.35, top * 0.55, 21).round()
    f.loc[last, "rain"] = rng.gamma(0.8, 5, 21).round(1)
    f.to_csv(MADE / "river_history.csv", index=False)

    # invented satellite maps: four dates in each of four years
    fl = f.set_index("date")
    norm, hist = float(f.groupby(f.date.str[:4]).flow.max().median()), []
    for year in (2022, 2023, 2024, 2025):
        for md in ("07-25", "08-12", "08-29", "09-14"):
            d = f"{year}-{md}"
            week = fl.loc[:d].iloc[-7:]
            z = HIDDEN(g, week.flow.mean() / norm, week.rain.sum()) + 0.8 * rough(g, rng, 1.5)
            hist.append(pd.DataFrame({"square": g.index, "date": d, "flooded": (z > 0).astype(int)}))
    pd.concat(hist).to_csv(MADE / "flood_history.csv", index=False)
    g.drop(columns=["above", "lump"]).round(2).to_csv(MADE / "squares.csv", index=False)

    # roads: a net between neighbours
    tri, net = Delaunay(v[["x", "y"]]), nx.Graph()
    for a, b, c in tri.simplices:
        for p, q in ((a, b), (b, c), (a, c)):
            net.add_edge(int(p), int(q), km=float(np.hypot(v.x[p] - v.x[q], v.y[p] - v.y[q]) / 1000))
    keep = nx.minimum_spanning_tree(net, weight="km")
    for p, q, e in net.edges(data=True):
        if e["km"] < 9 and rng.random() < 0.33:
            keep.add_edge(p, q, **e)
    main_road = set()
    towns = list(v.index[v.town == 1])
    for p, q in zip(towns, towns[1:]):
        path = nx.shortest_path(keep, p, q, weight="km")
        main_road |= {frozenset(e) for e in zip(path, path[1:])}
    pd.DataFrame([dict(a=p, b=q, km=round(e["km"] * 1.15, 2), main=int(frozenset((p, q)) in main_road), bridge=int(rng.random() < 0.08))
                  for p, q, e in sorted(keep.edges(data=True), key=lambda t: t[:2])]).to_csv(MADE / "roads.csv", index=False)
    v[["name", "ur", "town", "x", "y", "square", "tehsil"]].round(0).to_csv(MADE / "villages.csv", index=False)
    fac, h, s = [], 0, 0
    for i, r in v.iterrows():
        if r.town or rng.random() < 0.09:
            h += 1
            fac.append(dict(kind="hospital", name=f"{r['name']} hospital" if r.town else f"Health centre {h}", village=i, x=r.x + 200, y=r.y + 200, places=0))
        for _ in range(3 if r.town else int(rng.random() < 0.62)):
            s += 1
            fac.append(dict(kind="school", name=f"School {s}", village=i, x=r.x - 250, y=r.y + rng.uniform(-250, 250), places=int(rng.choice([600, 1000, 1500, 2500, 4000]))))
    high = g.index[(g.above > 1.4) & (g.river_km < 42) & (g.above < 25)]
    for k, i in enumerate(rng.choice(high, 30, replace=False), 1):
        near = int(np.hypot(v.x - g.x[i], v.y - g.y[i]).idxmin())
        fac.append(dict(kind="ground", name=f"High ground {k}", village=near, x=g.x[i], y=g.y[i], places=int(rng.choice([4000, 6000, 8000, 10000]))))
    fac = pd.DataFrame(fac)
    fac["square"] = grid.lookup(g, fac.x, fac.y)
    fac["square"] = fac.square.where(fac.square >= 0, v.square.to_numpy()[fac.village])
    fac.round(0).to_csv(MADE / "facilities.csv", index=False)
    (MADE / "status.json").write_text(json.dumps({"mode": "practice", "sources": {
        n: {"day": str(now.date()), "ok": True, "note": note} for n, note in (
            ("Borders", "real (geoBoundaries)"), ("River line", "real (Natural Earth)"), ("People", "real census totals, invented pattern"),
            ("River flow", "invented"), ("Rain", "invented"), ("Flood maps", "invented"), ("Land height", "invented"),
            ("Farmland", "invented"), ("Roads and villages", "invented"), ("Hospitals and schools", "invented"))}}, indent=1))
    print(f"Practice data: {len(g)} squares, {len(v)} villages, {len(fac)} hospitals and schools")


if __name__ == "__main__":
    main()
