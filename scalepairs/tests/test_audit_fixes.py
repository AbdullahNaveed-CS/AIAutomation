"""The seven fixes from the 28 December audit, each with a test that holds it in place."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import db as F, validate, schema

ok = fail = 0
def check(name, cond, got=None):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print("FAILED:", name, "| got:", got)

def base(db):
    p = F.insert(db, "paper", {"identifier": "X", "title": "T", "year": 2025,
                               "source_type": "journal", "text_mining_ok": 1}, {})
    return F.insert(db, "strain", {"strain_name": "S1", "host_species": "Yarrowia_lipolytica"},
                    {"strain_name": ("S1", "a"), "host_species": ("Y. lipolytica", "a")}, parent_id=p)

def run(db, sid, **kw):
    row = {"target_molecule": "farnesene", "vessel_type": "stirred_tank",
           "outcome": "reported_success", "outcome_quote": "q"}
    row.update(kw)
    ev = {k: (str(v), "a") for k, v in row.items() if v != "not_stated"}
    return F.insert(db, "run", row, ev, parent_id=sid)

# FIX 1 — mode is required.
d = F.connect(":memory:"); s = base(d)
try:
    run(d, s, titre_g_l=1.0, working_volume_l=0.05)
    check("mode is required", False)
except ValueError as e:
    check("mode is required", "mode is required and empty" in str(e), str(e))

# FIX 1b — not_stated is allowed and needs no quotation.
d = F.connect(":memory:"); s = base(d)
rid = run(d, s, mode="not_stated", titre_g_l=1.0, working_volume_l=0.05)
check("not_stated needs no quote", d.execute("SELECT mode FROM run WHERE id=?", (rid,)).fetchone()[0]
      == "not_stated")

# FIX 2 and 3 — the pair view exists, and a mode mismatch is labelled.
d = F.connect(":memory:"); s = base(d)
run(d, s, mode="batch", titre_g_l=3.41, working_volume_l=0.02, vessel_type="shake_flask")
run(d, s, mode="fed_batch", titre_g_l=45.69, working_volume_l=2.0)
ps = F.pairs(d)
check("pair view returns the pair", len(ps) == 1, len(ps))
check("mode mismatch is labelled", ps[0]["mode_status"] == "mode_confounded", ps[0]["mode_status"])
check("no clean pairs here", F.pairs(d, "same_mode") == [])
check("live database passes the pair check", F.check_all_pairs(d) == [])

# The audit's extra test: a confounded pair that is NOT labelled must fail.
bad = validate.check_pair({"small_mode": "batch", "large_mode": "fed_batch",
                           "mode_status": "same_mode", "small_run": 1, "large_run": 2})
check("mislabelled confounded pair is caught", len(bad) == 1, bad)

# A genuinely clean pair is allowed and not labelled confounded.
d = F.connect(":memory:"); s = base(d)
run(d, s, mode="fed_batch", titre_g_l=5.0, working_volume_l=0.05, vessel_type="shake_flask")
run(d, s, mode="fed_batch", titre_g_l=30.0, working_volume_l=2.0)
ps = F.pairs(d)
check("same-mode pair is clean", ps and ps[0]["mode_status"] == "same_mode",
      ps[0]["mode_status"] if ps else None)
check("clean pair counted", len(F.pairs(d, "same_mode")) == 1)

# mode_unknown is its own case, never counted as clean.
d = F.connect(":memory:"); s = base(d)
run(d, s, mode="not_stated", titre_g_l=5.0, working_volume_l=0.05, vessel_type="shake_flask")
run(d, s, mode="fed_batch", titre_g_l=30.0, working_volume_l=2.0)
check("unknown mode is not clean", F.pairs(d)[0]["mode_status"] == "mode_unknown",
      F.pairs(d)[0]["mode_status"])

# FIX 4 — the theoretical maximum is sourced, so percent of maximum can be computed.
from scalepairs.scalepairs_db import units
pct = units.pct_of_theoretical(0.1, "farnesene")
check("percent of maximum now computes", pct is not None and round(pct, 1) == 30.9, pct)
check("still refused for an unsourced molecule", units.pct_of_theoretical(0.1, "limonene") is None)

# FIX 5 — both reported numbers are kept, and the disagreement is found.
d = F.connect(":memory:"); s = base(d)
rid = run(d, s, mode="fed_batch", titre_g_l=45.69, working_volume_l=2.0)
F.add_reported_value(d, "run", rid, "titre_g_l", 45.69, "45.69 g/L", "abstract")
F.add_reported_value(d, "run", rid, "titre_g_l", 45.96, "45.96 g/L", "body")
dis = F.disagreements(d)
check("disagreement is found", len(dis) == 1 and dis[0]["n"] == 2, dis)
check("agreement is not flagged", (F.add_reported_value(d, "run", rid, "mode", "fed_batch", "fed-batch", "a")
       or len(F.disagreements(d))) == 1, F.disagreements(d))

# FIX 6 — the yield rate is computed from the screening log.
d = F.connect(":memory:")
F.screen_paper(d, "p1", "kept_usable_pair", "has_same_mode_pair")
for i in range(3): F.screen_paper(d, f"r{i}", "rejected", "no_volume_reported")
y = F.yield_rate(d)
check("yield rate", (y["papers_examined"], y["papers_with_usable_pair"], y["rate"]) == (4, 1, 0.25), y)
check("papers per pair", y["papers_per_pair"] == 4.0, y["papers_per_pair"])

print(f"\n{ok} checks passed, {fail} failed")
sys.exit(1 if fail else 0)
