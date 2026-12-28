import sys, pathlib, tempfile, os
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import db as F, units

def fresh():
    return F.connect(":memory:")

def paper(d):
    return F.insert(d, "paper", {"identifier": "PMID:0", "title": "T", "year": 2020, "source_type": "journal",
                                 "text_mining_ok": 1}, {})

def strain(d, pid):
    return F.insert(d, "strain", {"strain_name": "Y1", "host_species": "Saccharomyces_cerevisiae"},
                    {"strain_name": ("strain Y1", "Table 1"),
                     "host_species": ("S. cerevisiae", "Methods")}, parent_id=pid)

ok = fail = 0
def check(name, cond):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print("FAILED:", name)

# 1. a number with no quote is refused
d = fresh(); p = paper(d); s = strain(d, p)
try:
    F.insert(d, "run", {"target_molecule": "farnesene", "vessel_type": "stirred_tank",
                        "mode": "fed_batch", "titre_g_l": 12.0, "outcome": "reported_success",
                        "outcome_quote": "q"},
             {"target_molecule": ("farnesene", "T2"), "vessel_type": ("2 L", "T2"),
              "mode": ("fed-batch", "T2"),
              "outcome": ("produced", "T2"), "outcome_quote": ("produced", "T2")}, parent_id=s)
    check("number without quote refused", False)
except ValueError as e:
    check("number without quote refused", "titre_g_l has a value but no source quote" in str(e))

# 2. a failure is a proper entry: titre 0, no product
d = fresh(); p = paper(d); s = strain(d, p)
ev = {"target_molecule": ("farnesene", "T2"), "vessel_type": ("200 L", "T2"),
      "mode": ("fed-batch", "p. 5"),
      "working_volume_l": ("200 L", "T2"), "titre_g_l": ("no farnesene was detected", "p. 5"),
      "outcome": ("the strain lost production", "p. 5"),
      "outcome_quote": ("the strain lost production at 200 L", "p. 5")}
rid = F.insert(d, "run", {"target_molecule": "farnesene", "vessel_type": "stirred_tank",
                          "mode": "fed_batch", "working_volume_l": 200.0, "titre_g_l": 0.0,
                          "outcome": "no_product",
                          "outcome_quote": "the strain lost production at 200 L"}, ev, parent_id=s)
row = d.execute("SELECT * FROM run WHERE id=?", (rid,)).fetchone()
check("failure stored with titre 0", row["titre_g_l"] == 0.0)
check("scale class from volume", row["scale_class"] == "pilot")

# 3. percent of theoretical needs a sourced maximum; farnesene has one since the audit,
#    limonene does not.
check("no percent without a yield", row["yield_pct_theoretical"] is None)
check("units: refused for limonene", units.pct_of_theoretical(0.1, "limonene") is None)
check("units: computed for farnesene", round(units.pct_of_theoretical(0.1, "farnesene"), 1) == 30.9)
check("units: mmol works", round(units.g_l_to_mmol_l(2.0434, "farnesene"), 2) == 10.0)
check("units: scale classes", [units.scale_class(v) for v in (0.1, 2, 200, 100000, None)]
      == ["flask", "bench", "pilot", "industrial", "unknown"])

# 4. impossible values refused
d2 = fresh(); p2 = paper(d2); s2 = strain(d2, p2)
try:
    F.insert(d2, "run", {"target_molecule": "farnesene", "vessel_type": "shake_flask",
                         "mode": "batch", "yield_g_per_g": 1.4,
                         "outcome": "reported_success", "outcome_quote": "q"},
             {"target_molecule": ("f", "T"), "vessel_type": ("flask", "T"), "mode": ("batch", "T"),
              "yield_g_per_g": ("1.4 g/g", "T"), "outcome": ("ok", "T"), "outcome_quote": ("ok", "T")},
             parent_id=s2)
    check("yield above 1 refused", False)
except ValueError as e:
    check("yield above 1 refused", "not possible" in str(e))

# 5. unknown molecule refused
try:
    F.insert(d2, "run", {"target_molecule": "unobtainium", "vessel_type": "shake_flask",
                         "mode": "batch", "outcome": "not_stated", "outcome_quote": "q"},
             {"target_molecule": ("x", "T"), "vessel_type": ("flask", "T"), "mode": ("batch", "T"),
              "outcome": ("x", "T"), "outcome_quote": ("x", "T")}, parent_id=s2)
    check("unknown molecule refused", False)
except ValueError as e:
    check("unknown molecule refused", "not in molecules.yaml" in str(e))

# 6. version history keeps the old value
F.update(d, "run", rid, {"titre_g_l": 0.2}, "curator", "re-read Table 2",
         evidence={"titre_g_l": ("0.2 g/L at 200 L", "Table 2")})
vs = d.execute("SELECT version,snapshot FROM entry_version WHERE table_name='run' AND row_id=? ORDER BY version", (rid,)).fetchall()
import json
check("two versions kept", len(vs) == 2)
check("old value still readable", json.loads(vs[0]["snapshot"])["row"]["titre_g_l"] == 0.0)

# 7. review publishes
check("draft before review", d.execute("SELECT status FROM run WHERE id=?", (rid,)).fetchone()[0] == "draft")
F.review(d, "run", rid, "curator", "corrected", minutes=7.5)
check("published after review", d.execute("SELECT status FROM run WHERE id=?", (rid,)).fetchone()[0] == "published")

print(f"\n{ok} checks passed, {fail} failed")
sys.exit(1 if fail else 0)
