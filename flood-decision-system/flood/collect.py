"""Part 1. Downloads the real, free data into data/raw. If a download fails, the last good file is kept and marked as old."""
import json
import math
import sys
import time

import geopandas as gpd
import networkx as nx
import numpy as np
import pandas as pd
import requests

from flood import grid
from flood.config import MADE, RAW, S

FLOOD = "https://flood-api.open-meteo.com/v1/flood"
RAIN = "https://api.open-meteo.com/v1/forecast"
RAIN_PAST = "https://archive-api.open-meteo.com/v1/archive"
OVERPASS = "https://overpass-api.de/api/interpreter"
PEOPLE = "https://data.worldpop.org/GIS/Population/Global_2000_2020/2020/PAK/pak_ppp_2020.tif"
LAND = "/vsicurl/https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_{}_Map.tif"
HEIGHT = "/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{0}/{0}.tif"
STATUS = {}


def get(url, params=None, data=None, tries=3):
    for i in range(tries):
        try:
            r = requests.post(url, data=data, timeout=300) if data else requests.get(url, params=params, timeout=90)
            r.raise_for_status()
            return r.json()
        except (requests.RequestException, ValueError) as e:
            if i == tries - 1:
                raise RuntimeError(f"Download failed: {url} ({e})") from e
            time.sleep(5 * 2**i)


def step(name, note, work, target):
    """Runs one download and writes down how fresh it is."""
    today = str(pd.Timestamp.now("Asia/Karachi").date())
    try:
        work()
        STATUS[name] = {"day": today, "ok": True, "note": note}
    except Exception as e:                                     # any failure must show on the website, not stop the rest
        if not target.exists():
            raise SystemExit(f"{name}: {e}\nThere is no older file to use, so the system stops here.")
        old = str(pd.Timestamp(target.stat().st_mtime, unit="s", tz="UTC").tz_convert("Asia/Karachi").date())
        STATUS[name] = {"day": old, "ok": False, "note": "download failed, using the older file"}
        print(f"WARNING {name}: {e}", file=sys.stderr)


def river_square(p):
    """GloFAS squares are about 5 km wide. Look at 25 squares around the point and keep the one with the most water."""
    lat, lon = np.meshgrid(p["lat"] + np.arange(-2, 3) * 0.05, p["lon"] + np.arange(-2, 3) * 0.05)
    r = get(FLOOD, {"latitude": ",".join(f"{a:.3f}" for a in lat.ravel()), "longitude": ",".join(f"{a:.3f}" for a in lon.ravel()),
                    "daily": "river_discharge", "start_date": "2022-08-15", "end_date": "2022-09-15"})
    best = max(r, key=lambda q: max([v for v in q["daily"]["river_discharge"] if v is not None], default=0))
    return best["latitude"], best["longitude"]


def river():
    lat, lon = river_square(S["river_point"][0])
    today = pd.Timestamp.now("Asia/Karachi").tz_localize(None).normalize()
    old = get(FLOOD, {"latitude": lat, "longitude": lon, "daily": "river_discharge", "start_date": "1984-01-01", "end_date": str((today - pd.Timedelta(days=1)).date())})["daily"]
    new = get(FLOOD, {"latitude": lat, "longitude": lon, "daily": "river_discharge,river_discharge_p25,river_discharge_p75", "forecast_days": 7})["daily"]
    past = get(RAIN_PAST, {"latitude": lat, "longitude": lon, "daily": "precipitation_sum", "start_date": "1984-01-01", "end_date": str((today - pd.Timedelta(days=1)).date()), "timezone": "Asia/Karachi"})["daily"]
    soon = get(RAIN, {"latitude": lat, "longitude": lon, "daily": "precipitation_sum", "past_days": 14, "forecast_days": 7, "timezone": "Asia/Karachi"})["daily"]
    history, forecast = river_tables(old, new, past, soon, str(today.date()))
    history.to_csv(MADE / "river_history.csv", index=False)
    forecast.to_csv(MADE / "river_forecast.csv", index=False)


def river_tables(old, new, past, soon, today):
    rain = pd.concat([pd.DataFrame(past), pd.DataFrame(soon)]).dropna().drop_duplicates("time", keep="last").set_index("time").precipitation_sum
    h = pd.DataFrame({"date": old["time"], "flow": old["river_discharge"]})
    h = h[h.date < today]
    h["flow"] = h.flow.ffill(limit=2)                          # short gaps only, and never from a later day
    h["rain"] = h.date.map(rain).fillna(0)
    f = pd.DataFrame({"date": new["time"], "flow": new["river_discharge"], "low": new["river_discharge_p25"], "high": new["river_discharge_p75"]})
    f = f[f.date >= today].head(7).reset_index(drop=True)
    if len(f) < 7 or f.flow.isna().any():
        raise RuntimeError("The river forecast is not complete")
    f["low"], f["high"] = f[["low", "flow"]].min(axis=1), f[["high", "flow"]].max(axis=1)      # no spread given: low and high equal the forecast
    f["rain"] = f.date.map(rain).fillna(0)
    return h.dropna(subset=["flow"]), f


def rasters():
    """Height and land come in tiles. Only the part around the district is read."""
    import rasterio
    from rasterio.merge import merge
    x0, y0, x1, y1 = grid.borders().to_crs(4326).total_bounds
    box = (x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05)
    lats, lons = range(math.floor(box[1]), math.floor(box[3]) + 1), range(math.floor(box[0]), math.floor(box[2]) + 1)
    tall = [HEIGHT.format(f"Copernicus_DSM_COG_10_N{a:02d}_00_E{b:03d}_00_DEM") for a in lats for b in lons]
    land = sorted({LAND.format(f"N{a // 3 * 3:02d}E{b // 3 * 3:03d}") for a in lats for b in lons})
    for name, tiles, res in (("height.tif", tall, 0.0009), ("land.tif", land, 0.00025)):
        def work(name=name, tiles=tiles, res=res):
            files = [rasterio.open(t) for t in tiles]
            a, move = merge(files, bounds=box, res=res)
            meta = files[0].meta | {"height": a.shape[1], "width": a.shape[2], "transform": move, "driver": "GTiff", "compress": "deflate"}
            with rasterio.open(RAW / name, "w", **meta) as out:
                out.write(a)
        step("Land height" if name == "height.tif" else "Farmland", "Copernicus DEM 30 m" if name == "height.tif" else "ESA WorldCover 2021", work, RAW / name)

    def people():
        with requests.get(PEOPLE, stream=True, timeout=120) as r:
            r.raise_for_status()
            with open(RAW / "people.part", "wb") as f:
                for part in r.iter_content(1 << 20):
                    f.write(part)
        (RAW / "people.part").replace(RAW / "people.tif")
    if not (RAW / "people.tif").exists():                      # a large file that does not change
        step("People", "WorldPop 2020 pattern, census 2023 totals", people, RAW / "people.tif")


def osm():
    x0, y0, x1, y1 = grid.borders().to_crs(4326).total_bounds
    b = f"({y0 - .05:.3f},{x0 - .05:.3f},{y1 + .05:.3f},{x1 + .05:.3f})"
    q = f"""[out:json][timeout:240];(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|track)$"]{b};
node["place"~"^(city|town|village|hamlet)$"]{b};nwr["amenity"~"^(school|college|hospital|clinic|doctors)$"]{b};);out geom;"""
    (RAW / "osm.json").write_text(json.dumps(get(OVERPASS, data={"data": q})), encoding="utf-8")


def links(net, home):
    """Joins every village to its neighbours along the real roads. home: village number -> road point."""
    start = {}
    for v, p in home.items():
        start.setdefault(p, v)
    dist, paths = nx.multi_source_dijkstra(net, set(start), weight="km")
    best = {}
    for p, q, e in net.edges(data=True):
        if p not in dist or q not in dist:
            continue
        a, b = start[paths[p][0]], start[paths[q][0]]
        if a == b:
            continue
        km = dist[p] + e["km"] + dist[q]
        k = (min(a, b), max(a, b))
        if k not in best or km < best[k][0]:
            best[k] = (km, paths[p] + paths[q][::-1])
    for v, p in home.items():                                  # two villages on the same road point
        if start[p] != v:
            best[(min(v, start[p]), max(v, start[p]))] = (0.1, [p])
    return best


def places():
    """Villages, roads, hospitals and schools from OpenStreetMap."""
    d = json.loads((RAW / "osm.json").read_text(encoding="utf-8"))["elements"]
    g = pd.read_csv(MADE / "squares.csv")
    to_m = lambda lon, lat: gpd.GeoSeries(gpd.points_from_xy(lon, lat), crs=4326).to_crs(S["epsg"])
    net, main, bridge = nx.Graph(), set(), set()
    for w in d:
        if w["type"] == "way" and "highway" in w.get("tags", {}):
            pts = [(round(p["lon"], 6), round(p["lat"], 6)) for p in w["geometry"]]
            for p, q in zip(pts, pts[1:]):
                net.add_edge(p, q, km=111.2 * math.hypot((p[0] - q[0]) * math.cos(math.radians(p[1])), p[1] - q[1]))
                if w["tags"]["highway"] in ("motorway", "trunk", "primary", "secondary"):
                    main.add(frozenset((p, q)))
                if w["tags"].get("bridge") not in (None, "no"):
                    bridge.add(frozenset((p, q)))
    v = pd.DataFrame([dict(name=e["tags"].get("name:en") or e["tags"].get("name") or f"Unnamed place {e['id']}", ur=e["tags"].get("name:ur") or e["tags"].get("name") or "بے نام گاؤں",
                           town=int(e["tags"]["place"] in ("city", "town")), lon=e["lon"], lat=e["lat"]) for e in d if e["type"] == "node" and "place" in e.get("tags", {})])
    if v.empty or not net:
        raise SystemExit("OpenStreetMap gave no villages or no roads")
    m = to_m(v.lon, v.lat)
    v["x"], v["y"] = m.x, m.y
    v["square"] = grid.lookup(g, v.x, v.y)
    v = v[v.square >= 0].reset_index(drop=True)
    v["tehsil"] = g.tehsil.to_numpy()[v.square]
    if not v.town.any():
        raise SystemExit("OpenStreetMap has no town in this district. Mark one in data/made/villages.csv")
    from scipy.spatial import cKDTree
    nodes = np.array(net.nodes)
    k = np.array([math.cos(math.radians(v.lat.mean())), 1])
    near = cKDTree(nodes * k).query(v[["lon", "lat"]].to_numpy() * k)[1]
    home = {i: tuple(nodes[n]) for i, n in enumerate(near)}
    rows = []
    for (a, b), (km, path) in links(net, home).items():
        e = [frozenset(t) for t in zip(path, path[1:])]
        q = to_m([p[0] for p in path], [p[1] for p in path])
        cells = sorted({int(c) for c in grid.lookup(g, q.x, q.y) if c >= 0})
        rows.append(dict(a=a, b=b, km=round(km, 2), main=int(bool(e) and np.mean([t in main for t in e]) > 0.8), bridge=int(any(t in bridge for t in e)), squares=" ".join(map(str, cells))))
    pd.DataFrame(rows).to_csv(MADE / "roads.csv", index=False)
    v[["name", "ur", "town", "x", "y", "square", "tehsil"]].round(0).to_csv(MADE / "villages.csv", index=False)
    f = []
    for e in d:
        a = e.get("tags", {}).get("amenity")
        if a:
            box = e.get("bounds")
            lon, lat = (e["lon"], e["lat"]) if "lon" in e else ((box["minlon"] + box["maxlon"]) / 2, (box["minlat"] + box["maxlat"]) / 2)
            kind = "school" if a in ("school", "college") else "hospital"
            f.append(dict(kind=kind, name=e["tags"].get("name:en") or e["tags"].get("name") or f"Unnamed {kind} {e['id']}", lon=lon, lat=lat, places=S.get("school_places", 500) if kind == "school" else 0))
    f = pd.DataFrame(f)
    m = to_m(f.lon, f.lat)
    f["x"], f["y"] = m.x, m.y
    f["square"] = grid.lookup(g, f.x, f.y)
    f = f[f.square >= 0]
    f["village"] = cKDTree(v[["x", "y"]]).query(f[["x", "y"]])[1]
    f[["kind", "name", "village", "x", "y", "places", "square"]].round(0).to_csv(MADE / "facilities.csv", index=False)
    print(f"{len(v)} villages, {len(rows)} roads, {len(f)} hospitals and schools")


def main(maps=True):
    for d in (RAW / "floodmaps", MADE):
        d.mkdir(parents=True, exist_ok=True)
    old = MADE / "status.json"
    if old.exists():
        before = json.loads(old.read_text())
        if before["mode"] == "real":
            STATUS.update(before["sources"])
        elif not maps:
            raise SystemExit("data/made still holds practice data. Run: python run.py all")
    step("River flow", "Open-Meteo, GloFAS model", river, MADE / "river_forecast.csv")
    STATUS["Rain"] = dict(STATUS["River flow"], note="Open-Meteo")
    if maps:
        rasters()
        step("Roads and villages", "OpenStreetMap", osm, RAW / "osm.json")
        STATUS["Hospitals and schools"] = dict(STATUS["Roads and villages"])
        n = sorted(p.name[:10] for p in (RAW / "floodmaps").glob("20*"))
        STATUS["Flood maps"] = {"day": n[-1] if n else "", "ok": bool(n), "note": f"UNOSAT on HDX, {len(n)} dates"}


def finish():
    (MADE / "status.json").write_text(json.dumps({"mode": "real", "sources": STATUS}, indent=1))


if __name__ == "__main__":
    main()
    finish()
