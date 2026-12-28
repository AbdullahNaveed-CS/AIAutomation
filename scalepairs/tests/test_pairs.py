"""The scale-pair counter, including the three bugs found in the second review."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import impactdb as I

ok = fail = 0
def check(name, cond, got=None):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print("FAILED:", name, "| got:", got)

def paper(title, runs, slug=None):
    return {"title": title, "slug": slug or title, "doi": "10.0/x", "date": "2024-01-01",
            "experimentalData": [dict({"product": "farnesene", "species": "Saccharomyces"}, **r)
                                 for r in runs]}

# Real records observed in the live ImpactDB saccharomyces endpoint.
REAL = [
 paper("Consolidated bioprocessing ... glucaric acid", [
   {"product": "d-glucaric acid", "titer": 9.53, "strain": " LGA-1", "vessel": "Batch reactor",
    "volume": 0.05, "oxygenLevel": "Sufficient", "time": -1, "temperature": 30},
   {"product": "d-glucaric acid", "titer": 3.74, "strain": " LGA-1", "vessel": "Shake flask",
    "volume": 0.05, "oxygenLevel": "Sufficient", "time": -1, "temperature": ""},
   {"product": "d-glucaric acid", "titer": 11.21, "strain": " LGA-C", "vessel": "Batch reactor",
    "volume": 0.05, "time": -1, "temperature": 30}], slug="glucaric"),
 paper("Biosynthesis of monoethylene glycol", [
   {"product": "Monoethylene Glycol (MEG)", "titer": 0.9, "strain": "yEG04",
    "vessel": "Shake flask", "volume": 0.2, "time": "240", "temperature": 30},
   {"product": "Monoethylene Glycol (MEG)", "titer": 2.35, "strain": "yEG04-P",
    "vessel": "Shake flask", "volume": 0.25, "time": "240", "temperature": 30}], slug="meg"),
 paper("No volume given", [
   {"titer": 5.0, "strain": "A", "vessel": "Shake flask", "volume": ""},
   {"titer": 50.0, "strain": "A", "vessel": "Bioreactor", "volume": -1}], slug="novol"),
]
rows = I.results(REAL)
check("every result flattened", len(rows) == 7, len(rows))
s = I.summarise(rows)
check("-1 and empty treated as unknown", s["no_volume"] == 2, s["no_volume"])
check("no candidate from flask-only papers", I.candidate_pairs(rows) == [],
      I.candidate_pairs(rows))

# ---- BUG 1: one scaled strain is one candidate, however many runs surround it ----
many = paper("A paper with many runs", [
    {"titer": t, "strain": "FS18", "vessel": "Shake flask", "volume": v}
    for t, v in ((1.0, 0.01), (2.0, 0.02), (3.0, 0.05), (3.41, 0.1))] + [
    {"titer": t, "strain": "FS18", "vessel": "Bioreactor", "volume": v}
    for t, v in ((20.0, 1.0), (30.0, 2.0), (45.69, 5.0))], slug="many")
c = I.candidate_pairs(I.results([many]))
check("four small and three large give ONE candidate", len(c) == 1, len(c))
check("it uses the smallest and the largest", c and (c[0]["small_volume_l"], c[0]["large_volume_l"])
      == (0.01, 5.0), c and (c[0]["small_volume_l"], c[0]["large_volume_l"]))
check("the group size is reported", c and c[0]["runs_in_group"] == 7, c and c[0]["runs_in_group"])

three = paper("Three volumes", [
    {"titer": 1.0, "strain": "X", "vessel": "Shake flask", "volume": 0.05},
    {"titer": 9.0, "strain": "X", "vessel": "Bioreactor", "volume": 2.0},
    {"titer": 20.0, "strain": "X", "vessel": "Bioreactor", "volume": 50.0}], slug="three")
check("three volumes give one candidate, not three", len(I.candidate_pairs(I.results([three]))) == 1,
      len(I.candidate_pairs(I.results([three]))))

# the gate must never be inflated by one strain
g = I.gate_numbers(I.candidate_pairs(I.results([many, three])))
check("two strains give a gate value of two", g["distinct_strains_with_candidate"] == 2,
      g["distinct_strains_with_candidate"])
check("one strain never contributes two to the gate",
      g["candidate_pairs"] == g["distinct_strains_with_candidate"],
      (g["candidate_pairs"], g["distinct_strains_with_candidate"]))

# ---- BUG 2: a ten-fold jump between two flasks is not a scale pair ----
flasks = paper("Two flasks", [
    {"titer": 1.0, "strain": "Y", "vessel": "Shake flask", "volume": 0.005},
    {"titer": 4.0, "strain": "Y", "vessel": "Shake flask", "volume": 0.05}], slug="flasks")
check("5 mL against 50 mL is not a pair", I.candidate_pairs(I.results([flasks])) == [],
      I.candidate_pairs(I.results([flasks])))
benches = paper("Two bench reactors", [
    {"titer": 1.0, "strain": "Z", "vessel": "Bioreactor", "volume": 2.0},
    {"titer": 4.0, "strain": "Z", "vessel": "Bioreactor", "volume": 50.0}], slug="bench")
check("2 L against 50 L is not a pair either", I.candidate_pairs(I.results([benches])) == [])
check("0.1 L against 5 L is a pair", len(I.candidate_pairs(I.results([paper("ok", [
    {"titer": 1.0, "strain": "W", "vessel": "Shake flask", "volume": 0.1},
    {"titer": 9.0, "strain": "W", "vessel": "Bioreactor", "volume": 5.0}], slug="ok")]))) == 1)

# ---- BUG 3: ImpactDB states no feeding mode, so nothing is confirmed ----
c = I.candidate_pairs(I.results([many]))
check("mode is unknown, never guessed", c[0]["mode_status"] == "mode_unknown", c[0]["mode_status"])
check("vessel name is not read as a mode", c[0]["small_mode"] is None, c[0]["small_mode"])
g = I.gate_numbers(c)
check("candidates are not counted as confirmed", g["confirmed_same_mode_pairs"] == 0, g)
check("the gate is zero while the mode is unknown", g["gate_value"] == 0, g["gate_value"])
check("the three numbers are reported separately",
      (g["candidate_pairs"], g["candidates_with_mode_known"], g["confirmed_same_mode_pairs"])
      == (1, 0, 0), g)

# if a source ever does state the mode, it is used
withmode = paper("A source that states the mode", [
    {"titer": 1.0, "strain": "M", "vessel": "Shake flask", "volume": 0.05, "mode": "fed-batch"},
    {"titer": 9.0, "strain": "M", "vessel": "Bioreactor", "volume": 5.0, "mode": "fed_batch"}],
    slug="withmode")
c2 = I.candidate_pairs(I.results([withmode]))
check("a stated and matching mode is confirmed", c2[0]["mode_status"] == "same_mode",
      c2[0]["mode_status"])
check("gate counts it", I.gate_numbers(c2)["gate_value"] == 1)
conf = paper("Modes differ", [
    {"titer": 1.0, "strain": "N", "vessel": "Shake flask", "volume": 0.05, "mode": "batch"},
    {"titer": 9.0, "strain": "N", "vessel": "Bioreactor", "volume": 5.0, "mode": "fed-batch"}],
    slug="conf")
c3 = I.candidate_pairs(I.results([conf]))
check("a stated mismatch is confounded, not confirmed", c3[0]["mode_status"] == "mode_confounded")
check("confounded never reaches the gate", I.gate_numbers(c3)["gate_value"] == 0)

# the old buggy function cannot be called by accident
try:
    I.find_pairs(rows); check("old counter is disabled", False)
except NotImplementedError:
    check("old counter is disabled", True)

print(f"\n{ok} checks passed, {fail} failed")
sys.exit(1 if fail else 0)
