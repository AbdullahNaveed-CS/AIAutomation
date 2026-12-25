"""Part 3. Who is hit, what is cut off, and the need score."""
import json

import networkx as nx
import numpy as np
import pandas as pd
from scipy.spatial import cKDTree

from flood import grid
from flood.config import HELP, MADE


def road_net(v, roads, closed=()):
    """Village-to-village roads that stay dry. closed: extra road numbers that an official or a checked report closed."""
    net = nx.Graph()
    net.add_nodes_from(v.index)
    closed = set(closed)
    for r in roads.itertuples():
        if not r.flooded and r.Index not in closed:
            net.add_edge(r.a, r.b, minutes=r.minutes, road=r.Index)
    return net


def main():
    g, r = pd.read_csv(MADE / "squares.csv"), pd.read_csv(MADE / "risk.csv")
    v, roads, fac = (pd.read_csv(MADE / n, dtype={"squares": str}) for n in ("villages.csv", "roads.csv", "facilities.csv"))
    line = json.loads((MADE / "scores.json").read_text())["line"]
    top = r.groupby("square")[["chance", "low", "high"]].max().reindex(g.index).fillna(0)      # worst of the 7 days
    c, hi = top.chance.to_numpy(), top.high.to_numpy()

    # a road is under water if a square between its two ends is marked. Main roads stand on banks, so they need twice the chance
    wet, worst = [], []
    for e in roads.itertuples():
        a, b = v.loc[e.a], v.loc[e.b]
        n = max(int(e.km * 2), 2)
        real = getattr(e, "squares", None)                     # the true path, when OpenStreetMap gave one
        q = np.array([int(k) for k in str(real).split()]) if isinstance(real, str) else grid.lookup(g, np.linspace(a.x, b.x, n + 1)[1:-1], np.linspace(a.y, b.y, n + 1)[1:-1])
        m = c[q[q >= 0]].max() if (q >= 0).any() else 0.0
        worst.append(m)
        wet.append(int(m >= (min(2 * line, 0.95) if e.main else line)))
    roads["flooded"], roads["chance"] = wet, np.round(worst, 3)
    roads["minutes"] = (roads.km / np.where(roads.main == 1, HELP["main_road_kmh"], HELP["road_kmh"]) * 60).round(1)

    s = fac.square.to_numpy()
    fac["chance"], fac["state"] = c[s].round(3), np.where(c[s] >= line, "may flood", np.where(hi[s] < line, "safe", "not sure"))

    near = cKDTree(v[["x", "y"]]).query(g[["x", "y"]])[1]                                       # every square belongs to its nearest village
    for name, x in (("people", g.people), ("risk", c * g.people), ("risk_low", top.low * g.people), ("risk_high", top.high * g.people), ("farm", c * g.farm_acres)):
        v[name] = np.bincount(near, x, len(v)).round(0)
    v["chance"] = c[v.square].round(3)
    v["vulnerable"] = (v.risk * HELP["vulnerable_share"]).round(0)
    net = road_net(v, roads)
    hospitals = set(fac.village[(fac.kind == "hospital") & (fac.state == "safe")])
    to_hospital = nx.multi_source_dijkstra_path_length(net, hospitals, weight="minutes") if hospitals else {}
    v["hospital_min"] = [round(to_hospital[i], 0) if i in to_hospital else -1 for i in v.index]
    v["cut_off"] = (v.hospital_min < 0).astype(int)
    full = nx.Graph()
    full.add_weighted_edges_from(roads[["a", "b", "minutes"]].itertuples(index=False), weight="minutes")
    town_hosp = set(v.index[v.town == 1])
    far = nx.multi_source_dijkstra_path_length(full, town_hosp, weight="minutes")                # on a normal, dry day
    v["town_min"] = [round(far.get(i, 999), 0) for i in v.index]
    v["small_far"] = ((v.people < HELP["small_village"]) & (v.town_min > HELP["far_minutes"])).astype(int)
    # one person in a cut-off place counts more, because nobody else can reach them
    v["weight"] = (1 + 0.5 * v.cut_off + 0.3 * (v.hospital_min > 60) + 0.2 * v.small_far).round(2)
    need = v.risk * v.weight
    v["need"] = (100 * np.sqrt(need / need.max())).round(0) if need.max() > 0 else 0
    v.to_csv(MADE / "village_impact.csv", index=False)
    roads.to_csv(MADE / "road_impact.csv", index=False)
    fac.to_csv(MADE / "facility_impact.csv", index=False)
    print(f"At risk: {v.risk.sum():,.0f} people ({v.risk_low.sum():,.0f} to {v.risk_high.sum():,.0f}), {v.farm.sum():,.0f} acres, "
          f"{int(roads.flooded.sum())} of {len(roads)} roads, {int(v.cut_off.sum())} of {len(v)} villages cut off")


if __name__ == "__main__":
    main()
