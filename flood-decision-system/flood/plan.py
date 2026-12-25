"""Part 4. The relief planner: which camps, which routes, which boats and how much of everything (Google OR-Tools)."""
import json
import math

import networkx as nx
import numpy as np
import pandas as pd
from ortools.linear_solver import pywraplp

from flood.config import HELP, MADE, S
from flood.impact import road_net


def load():
    return tuple(pd.read_csv(MADE / n) for n in ("village_impact.csv", "road_impact.csv", "facility_impact.csv"))


def links(v, roads, fac, closed=(), refused=()):
    """Possible camp sites, and every way to bring a village to a site: by dry road, or by boat where the road is under water."""
    sites = fac[(fac.state == "safe") & (fac.places > 0) & ~fac.index.isin(list(refused))]      # refused: places an official does not want
    net, road, boat = road_net(v, roads, closed), {}, {}
    for j, f in sites.iterrows():
        for i, m in nx.single_source_dijkstra_path_length(net, f.village, cutoff=HELP["camp_minutes"], weight="minutes").items():
            if v.risk[i] > 0:
                road[(i, j)] = m
        km = np.hypot(v.x - f.x, v.y - f.y) / 1000
        for i in v.index[(km <= HELP["boat_km"]) & (v.risk > 0)]:
            if (i, j) not in road:
                boat[(i, j)] = (2 * km[i] / HELP["boat_kmh"] + 0.5) / HELP["boat_seats"]      # boat hours for one person
    return sites, road, boat


def solve(v, sites, road, boat, res, fair=True, only=None, seconds=20):
    """Reach the most need with at most K camps, their places, the tents and the boat hours."""
    m = pywraplp.Solver.CreateSolver("SCIP")
    m.SetTimeLimit(int(seconds * 1000))
    m.SetNumThreads(2)
    x = {j: m.BoolVar(f"x{j}") for j in sites.index}
    r = {k: m.NumVar(0, v.risk[k[0]], "") for k in road}
    b = {k: m.NumVar(0, v.risk[k[0]], "") for k in boat}
    move = {k: [d[k] for d in (r, b) if k in d] for k in {**road, **boat}}
    by_v, by_s = {}, {}
    for (i, j), q in move.items():
        by_v.setdefault(i, []).extend(q)
        by_s.setdefault(j, []).extend(q)
        m.Add(sum(q) <= v.risk[i] * x[j])
    for i, q in by_v.items():
        m.Add(sum(q) <= v.risk[i])
    for j, q in by_s.items():
        m.Add(sum(q) <= sites.places[j] * x[j])
    m.Add(sum(x.values()) <= res["camps"])
    every = [q for g in by_v.values() for q in g]
    m.Add(sum(every) <= res["tents"] * HELP["people_per_tent"])
    m.Add(sum(boat[k] * q for k, q in b.items()) <= res["boats"] * HELP["boat_hours"] * HELP["move_days"])
    small = [i for i in by_v if v.small_far[i]]
    if fair and small:
        part = HELP["fair_share"] * sum(v.risk[i] for i in small) / sum(v.risk[i] for i in by_v)
        m.Add(sum(q for i in small for q in by_v[i]) >= part * sum(every))
    if only is not None:
        for j in x:
            m.Add(x[j] == int(j in only))
    m.Maximize(sum(v.weight[i] * q for i, g in by_v.items() for q in g))
    state = m.Solve()
    if state not in (pywraplp.Solver.OPTIMAL, pywraplp.Solver.FEASIBLE):
        return None
    moves = [dict(village=i, site=j, people=q.solution_value(), by=way) for way, d in (("road", r), ("boat", b)) for (i, j), q in d.items() if q.solution_value() > 0.5]
    return {"moves": moves, "score": m.Objective().Value(), "best_possible": m.Objective().BestBound() if only is None else m.Objective().Value(), "proved": state == pywraplp.Solver.OPTIMAL}


def simple_way(v, sites, res):
    """How it is often done: open the camps nearest to the big towns."""
    order = [sites.assign(d=np.hypot(sites.x - t.x, sites.y - t.y)).sort_values("d").index.tolist() for t in v[v.town == 1].itertuples()]
    out = []
    for step in range(len(sites)):
        for o in order:
            if o[step] not in out and len(out) < res["camps"]:
                out.append(o[step])
    return set(out)


def make_plan(res=None, closed=(), fair=True, seconds=20, compare=True, refused=()):
    res = {**S["resources"], **(res or {})}
    for k, n in res.items():
        if not isinstance(n, (int, float)) or isinstance(n, bool) or not math.isfinite(n) or n < 0 or n > 1e6:
            raise ValueError(f"{k} must be a number from 0 to 1,000,000")
    v, roads, fac = load()
    if any(c not in roads.index for c in closed):
        raise ValueError("Unknown road number")
    sites, road, boat = links(v, roads, fac, closed, refused)
    a = solve(v, sites, road, boat, res, fair, seconds=seconds) if len(sites) and (road or boat) else None
    empty = {"moves": [], "score": 0.0, "best_possible": 0.0, "proved": True}
    a = a or empty
    simple = (solve(v, sites, road, boat, res, False, simple_way(v, sites, res), seconds) or empty) if compare and len(sites) else None
    m = pd.DataFrame(a["moves"], columns=["village", "site", "people", "by"])
    camps = []
    for j, q in m.groupby("site"):
        n = int(round(q.people.sum()))
        big = v.name[q.sort_values("people").village.iloc[-1]]
        ways = q.groupby("by").people.sum()
        camps.append({"site": int(j), "name": fac.name[j], "people": n, "places": int(fac.places[j]),
                      "water_litres": n * HELP["water_litres"], "food_kcal": n * HELP["food_kcal"], "tents": math.ceil(n / HELP["people_per_tent"]),
                      "toilets": math.ceil(n / HELP["people_per_toilet"]),
                      "why": f"Dry on all 7 days. Reaches {q.village.nunique()} places, most from {big}" + (f"; {ways['boat'] / n:.0%} come by boat" if "boat" in ways else "")})
    camps.sort(key=lambda c: -c["people"])
    for k, c in enumerate(camps):
        c["medical_teams"] = int(res["teams"] // len(camps) + (k < res["teams"] % len(camps)))
    hours = sum(boat[(q.village, q.site)] * q.people for q in m[m.by == "boat"].itertuples())
    total = float((v.risk * v.weight).sum())
    small = v.index[v.small_far == 1]
    return {"resources": res, "closed": sorted(int(c) for c in closed), "camps": camps,
            "moves": [{**q, "people": int(round(q["people"]))} for q in a["moves"]], "people": int(round(m.people.sum())), "need_reached": a["score"] / total if total else 0,
            "simple_reached": simple["score"] / total if simple and total else None, "gap": (a["best_possible"] - a["score"]) / a["best_possible"] if a["best_possible"] > 0 else 0,
            "boat_days": hours / HELP["boat_hours"], "small_far": {"helped": int(round(m[m.village.isin(small)].people.sum())), "at_risk": int(v.risk[small].sum())},
            "at_risk": int(v.risk.sum())}


def main():
    p = make_plan()
    (MADE / "plan.json").write_text(json.dumps(p, indent=1))
    print(f"Plan: {len(p['camps'])} camps for {p['people']:,} people. Need reached {p['need_reached']:.1%}, simple way {p['simple_reached']:.1%}, distance from the best possible {p['gap']:.2%}")


if __name__ == "__main__":
    main()
