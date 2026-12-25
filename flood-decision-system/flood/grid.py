"""Part 1. Cuts the district into 1 km squares and gives each square its facts."""
import warnings

import geopandas as gpd
import numpy as np
import pandas as pd
from shapely import STRtree, points

from flood.config import MADE, RAW, ROOT, S, TEHSILS

ACRES = 247.105          # in one square km
warnings.filterwarnings("ignore", message=".*geographic CRS.*")


def borders():
    t = gpd.read_file(ROOT / S["borders"]).to_crs(S["epsg"])
    key = {x["id"]: x["key"] for x in TEHSILS}
    t["tehsil"] = t.shapeID.map(key)
    missing = set(key.values()) - set(t.tehsil.dropna())
    if missing:
        raise SystemExit(f"No border found for: {', '.join(sorted(missing))}. Check the ids in settings.")
    return t.dropna(subset=["tehsil"])[["tehsil", "geometry"]].reset_index(drop=True)


def river():
    return gpd.read_file(ROOT / S["river"]).to_crs(S["epsg"]).union_all()


def squares():
    """One row for each 1 km square whose middle lies inside the district. x and y are the middle, in metres."""
    b = borders()
    x0, y0, x1, y1 = b.total_bounds
    xs, ys = np.arange(np.floor(x0 / 1000) * 1000 + 500, x1, 1000), np.arange(np.floor(y0 / 1000) * 1000 + 500, y1, 1000)
    gx, gy = (a.ravel() for a in np.meshgrid(xs, ys))
    p = gpd.GeoDataFrame({"x": gx, "y": gy}, geometry=points(gx, gy), crs=S["epsg"])
    p = gpd.sjoin(p, b, predicate="within").drop_duplicates(["x", "y"]).drop(columns="index_right")
    p["river_km"] = p.distance(river()) / 1000
    return pd.DataFrame(p.drop(columns="geometry")).sort_values(["y", "x"]).reset_index(drop=True)


def lookup(g, x, y):
    """Row number of the square that holds each point, or -1 outside the district."""
    at = {(int(a), int(b)): i for i, (a, b) in enumerate(zip(g.x // 1000, g.y // 1000))}
    return np.array([at.get((int(a // 1000), int(b // 1000)), -1) for a, b in zip(x, y)])


def from_raster(path, g, how, only=None):
    """Average, or sum, of a map picture inside each square. only: count just this land class."""
    import rasterio
    from rasterio.enums import Resampling
    from rasterio.transform import from_origin
    from rasterio.warp import reproject
    left, top = g.x.min() - 500, g.y.max() + 500
    w, h = int((g.x.max() - g.x.min()) / 1000) + 1, int((g.y.max() - g.y.min()) / 1000) + 1
    with rasterio.open(path) as src:
        from rasterio.windows import from_bounds
        box = gpd.GeoSeries(points([left, left + w * 1000, left, left + w * 1000], [top, top, top - h * 1000, top - h * 1000]), crs=S["epsg"]).to_crs(src.crs).total_bounds
        pad = 0.02 if src.crs.is_geographic else 2000
        win = from_bounds(box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad, src.transform).intersection(
            rasterio.windows.Window(0, 0, src.width, src.height)).round_offsets().round_lengths()
        a = src.read(1, window=win, masked=True)
        a = (a == only).astype("float32").filled(0) if only is not None else a.astype("float32").filled(np.nan)
        out = np.full((h, w), np.nan, "float32")
        reproject(a, out, src_transform=src.window_transform(win), src_crs=src.crs, src_nodata=np.nan, dst_nodata=np.nan,
                  dst_transform=from_origin(left, top, 1000, 1000), dst_crs=f"EPSG:{S['epsg']}",
                  resampling=Resampling.sum if how == "sum" else Resampling.average)
    return out[((top - g.y) // 1000).astype(int), ((g.x - left) // 1000).astype(int)]


def scale_people(g):
    """WorldPop gives the pattern. The census gives the total of each tehsil."""
    g["people"] = g.people.fillna(0).clip(lower=0)
    for t in TEHSILS:
        k = g.tehsil == t["key"]
        if g.loc[k, "people"].sum() <= 0:
            raise SystemExit(f"No people found in {t['name']}. The people map does not cover it.")
        g.loc[k, "people"] *= t["people"] / g.loc[k, "people"].sum()
    return g


def flood_maps(g):
    """Satellite flood maps: one file for each date in data/raw/floodmaps, named like 2022-08-29.zip (or .gpkg, .geojson)."""
    out = []
    pts = gpd.GeoSeries(points(g.x, g.y), crs=S["epsg"])
    boxes = pts.buffer(500, cap_style="square")
    tree = STRtree(boxes.values)
    for f in sorted((RAW / "floodmaps").glob("20*")):
        m = gpd.read_file(f)
        m = m[m.geom_type.isin(["Polygon", "MultiPolygon"])].to_crs(S["epsg"])
        m["geometry"] = m.make_valid()
        wet = np.zeros(len(g))
        for poly in m.explode().geometry:
            hit = tree.query(poly, predicate="intersects")
            wet[hit] += boxes.iloc[hit].intersection(poly).area.to_numpy() / 1e6
        out.append(pd.DataFrame({"square": np.arange(len(g)), "date": f.name[:10], "flooded": (wet >= 0.25).astype(int)}))
        print(f"{f.name}: {int((wet >= 0.25).sum())} squares under water")
    if not out:
        raise SystemExit("No flood maps in data/raw/floodmaps. See README, step 2.")
    return pd.concat(out)


def main():
    """Real data: reads the files in data/raw and writes data/made/squares.csv and flood_history.csv."""
    g = squares()
    g["height"] = from_raster(RAW / "height.tif", g, "mean")
    g["people"] = from_raster(RAW / "people.tif", g, "sum")
    g["farm_acres"] = np.nan_to_num(from_raster(RAW / "land.tif", g, "mean", only=40)) * ACRES
    print(f"Squares without a height: {int(g.height.isna().sum())} of {len(g)}")
    g["height"] = g.height.fillna(g.groupby("tehsil").height.transform("median"))
    g = scale_people(g)
    MADE.mkdir(parents=True, exist_ok=True)
    g.round(2).to_csv(MADE / "squares.csv", index=False)
    flood_maps(g).to_csv(MADE / "flood_history.csv", index=False)


if __name__ == "__main__":
    main()
