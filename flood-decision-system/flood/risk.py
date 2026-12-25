"""Part 2. River levels, the flood chance of each square for 7 days, and the fair test."""
import json
import warnings

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import brier_score_loss
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from xgboost import XGBClassifier

from flood.config import LEVELS, MADE, RETURN_YEARS, S, SEED

INPUTS = ["height", "low", "river_km", "flow_week", "flow_max", "rain_week"]
NAMES = {"rule": "Simple rule", "logistic": "Logistic regression", "forest": "Random Forest", "xgb": "XGBoost"}


def flood_sizes(history):
    """Flow that is reached once in 2, 5 and 20 years on average (Gumbel fit to the largest flow of each full year)."""
    y = history.groupby(history.date.str[:4]).flow.agg(["max", "size"])
    top = y.loc[y["size"] >= 360, "max"]
    if len(top) < 15:
        raise SystemExit("At least 15 full years of river flow are needed to know what is normal.")
    b = np.sqrt(6) * top.std() / np.pi
    m = top.mean() - 0.5772 * b
    return [float(m - b * np.log(-np.log(1 - 1 / t))) for t in RETURN_YEARS]


def river_level(flow, sizes):
    return int(np.searchsorted(sizes, flow, side="right"))


def low_land(g):
    """How far a square lies below the middle height of the land within 15 km. A plus sign means low land."""
    from scipy.spatial import cKDTree
    xy = g[["x", "y"]].to_numpy()
    near = cKDTree(xy).query_ball_point(xy, 15000)
    h = g.height.to_numpy()
    return np.array([np.median(h[n]) for n in near]) - h


def facts(g, flow_week, flow_max, rain_week, normal):
    return pd.DataFrame({"height": g.height, "low": g.low, "river_km": g.river_km, "flow_week": flow_week / normal, "flow_max": flow_max / normal, "rain_week": rain_week})


def table(g, history, floods, normal):
    """One row for each square and map date, with only what was known on that date."""
    h, out = history.set_index("date"), []
    for d, m in floods.groupby("date"):
        w = h.loc[:d].iloc[-7:]
        if len(w) < 7:
            continue
        x = facts(g, w.flow.mean(), h.loc[:d].iloc[-30:].flow.max(), w.rain.sum(), normal)
        x["flooded"] = m.set_index("square").flooded.reindex(g.index).to_numpy()
        out.append(x.assign(date=d, year=int(d[:4])))
    return pd.concat(out, ignore_index=True).dropna(subset=["flooded"])


def make(name):
    if name == "logistic":
        return make_pipeline(StandardScaler(), PolynomialFeatures(2, include_bias=False), StandardScaler(), LogisticRegression(C=0.3, max_iter=2000))
    if name == "forest":
        return RandomForestClassifier(200, min_samples_leaf=40, max_features=0.5, n_jobs=-1, random_state=SEED)
    return XGBClassifier(n_estimators=220, learning_rate=0.05, max_depth=4, min_child_weight=25, subsample=0.8, colsample_bytree=0.8, reg_lambda=5, random_state=SEED, n_jobs=2)


def rule(x):
    """The simple rule: low land near a river that is above its two-year flood."""
    return ((x.low > 0) & (x.river_km < 40) & (x.flow_max >= 1)).to_numpy(float)


def score(y, p, line):
    y, m = np.asarray(y) == 1, np.asarray(p) >= line
    hit = int((y & m).sum())
    return {"flooded": int(y.sum()), "marked": int(m.sum()), "found": hit, "found_share": hit / y.sum() if y.any() else None,
            "false_share": 1 - hit / m.sum() if m.any() else None, "csi": hit / (y | m).sum() if (y | m).any() else None}


def marking_line(y, p):
    """The line with the best overlap (critical success index) on the years used for choosing."""
    lines = np.arange(0.1, 0.81, 0.05)
    return float(round(max(lines, key=lambda c: score(y, p, c)["csi"] or 0), 2))


def out_of_year(t, name):
    """Forecast each year with a model that never saw that year."""
    p = pd.Series(np.nan, index=t.index)
    for y in sorted(t.year.unique()):
        tr, te = t[t.year != y], t[t.year == y]
        if tr.flooded.nunique() < 2:
            return None
        p[te.index] = rule(te) if name == "rule" else make(name).fit(tr[INPUTS], tr.flooded).predict_proba(te[INPUTS])[:, 1]
    return p


def main():
    warnings.filterwarnings("ignore", category=UserWarning)
    g, h, fl = (pd.read_csv(MADE / n) for n in ("squares.csv", "river_history.csv", "flood_history.csv"))
    g["low"] = low_land(g).round(3)
    sizes = flood_sizes(h)
    t = table(g, h, fl, sizes[0])
    seen, test = t[t.year != S["test_year"]], t[t.year == S["test_year"]]
    if seen.year.nunique() < 2 or test.empty:
        raise SystemExit("Flood maps from the test year and from at least two other years are needed.")
    choose = {}
    for n in NAMES:                                             # choose without looking at the test year
        p = out_of_year(seen, n)
        if p is not None:
            line = 0.5 if n == "rule" else marking_line(seen.flooded, p)
            choose[n] = {"line": line, **score(seen.flooded, p, line)}
    best = max((n for n in choose if n != "rule"), key=lambda n: choose[n]["csi"] or 0)
    result, p_best = {}, None
    for n in choose:
        p = rule(test) if n == "rule" else make(n).fit(seen[INPUTS], seen.flooded).predict_proba(test[INPUTS])[:, 1]
        result[n] = {**score(test.flooded, p, choose[n]["line"]), "brier": float(brier_score_loss(test.flooded, p))}
        p_best = p if n == best else p_best
    used = best if (result[best]["csi"] or 0) > (result["rule"]["csi"] or 0) else "rule"   # keep the model only if it wins
    model = None if used == "rule" else make(used).fit(t[INPUTS], t.flooded)               # the daily model learns from every year
    line = choose[used]["line"]

    f = pd.read_csv(MADE / "river_forecast.csv")
    out = {}
    for c in ("flow", "low", "high"):
        full = pd.concat([h[["date", "flow", "rain"]].tail(40), f.rename(columns={c: "use"}).assign(flow=lambda q: q.use)[["date", "flow", "rain"]]]).drop_duplicates("date", keep="last").set_index("date")
        cols = []
        for d in f.date:
            w = full.loc[:d].iloc[-7:]
            x = facts(g, w.flow.mean(), full.loc[:d].iloc[-30:].flow.max(), w.rain.sum(), sizes[0])
            cols.append(rule(x) if model is None else model.predict_proba(x[INPUTS])[:, 1])
        out[c] = np.array(cols).T
    order = np.sort(np.stack([out["low"], out["flow"], out["high"]]), axis=0)               # low, middle, high forecast
    r = pd.DataFrame({"square": np.repeat(g.index, len(f)), "date": np.tile(f.date, len(g)), "chance": out["flow"].ravel().round(3),
                      "low": order[0].ravel().round(3), "high": order[2].ravel().round(3)})
    r.to_csv(MADE / "risk.csv", index=False)
    g.round(2).to_csv(MADE / "squares.csv", index=False)
    last = test[test.date == test.date.max()] if test.flooded.sum() == 0 else test[test.date == test.groupby("date").flooded.sum().idxmax()]
    k = last.index - test.index[0]
    pd.DataFrame({"square": np.arange(len(last)), "real": last.flooded.to_numpy(int), "marked": (np.asarray(p_best)[k] >= choose[best]["line"]).astype(int)}).to_csv(MADE / "test_map.csv", index=False)
    joblib.dump({"model": model, "used": used, "line": line}, MADE / "model.joblib")
    (MADE / "scores.json").write_text(json.dumps({
        "sizes": sizes, "best": best, "used": used, "line": line, "test_year": S["test_year"], "test_day": last.date.iloc[0], "names": NAMES,
        "choose": choose, "test": result, "levels": [LEVELS[river_level(v, sizes)] for v in f.flow],
        "past": {str(d): int(m.flooded.sum()) for d, m in fl.groupby("date")}}, indent=1))
    q = result[best]
    print(f"Chosen: {NAMES[best]}. Test on {S['test_year']}: found {q['found_share']:.0%}, false alarms {q['false_share']:.0%}, overlap {q['csi']:.2f} (simple rule {result['rule']['csi']:.2f}). In use: {NAMES[used]}")


if __name__ == "__main__":
    main()
