"""Read ImpactDB and find scale pairs.

A scale pair is the same strain, making the same product, measured once in a small
vessel and once in a large one. ImpactDB already records `volume` (litres) and
`vessel` on every fermentation result, so the pairs can be counted, not collected.

ImpactDB API (public, no key):
    https://impact-database.com/api/database/<organism>
which serves:
    https://us-central1-impact-db.cloudfunctions.net/getDatabase/<organism>

Organisms: yarrowia, rhodosporidium, saccharomyces, lipomyces, pichia,
           rhodococcus, clostridium, escherichia, synechococcus
"""
import json, urllib.request, pathlib, re

API = "https://us-central1-impact-db.cloudfunctions.net/getDatabase/"
ORGANISMS = ["yarrowia", "rhodosporidium", "saccharomyces", "lipomyces", "pichia",
             "rhodococcus", "clostridium", "escherichia", "synechococcus"]

# How big a jump in working volume counts as "scaled up".
# BUG 2 (second review): a ten-fold jump on its own let 5 mL against 50 mL count as a
# scale pair, though both are benchtop. The jump must now CROSS from small to large.
SMALL_MAX_L = 0.5      # a flask or a tube
LARGE_MIN_L = 1.0      # a bioreactor
# MIN_RATIO is kept for reporting only. It is no longer sufficient on its own.
MIN_RATIO = 10.0

# BUG 3 (second review): ImpactDB records no feeding mode. Its records carry
# date, doi, experimentalData, oxygenLevel, product, slug, strain, temperature,
# time, titer, title, vessel, volume -- and nothing that says batch or fed-batch.
# So a pair found here is a CANDIDATE on volume alone. Its mode must still be read
# from the paper before it counts towards the gate.
MODE_FIELDS = ("mode", "feedingMode", "cultivationMode", "feeding_mode", "fermentationMode")

def download(organism, folder):
    folder = pathlib.Path(folder); folder.mkdir(parents=True, exist_ok=True)
    out = folder / f"{organism}.json"
    with urllib.request.urlopen(API + organism, timeout=300) as r:
        out.write_bytes(r.read())
    return out

def load(path):
    return json.loads(pathlib.Path(path).read_text())

def _num(x):
    if x is None or x == "": return None
    try:
        v = float(x)
    except (TypeError, ValueError):
        return None
    return None if v < 0 else v          # ImpactDB uses -1 for "not known"

def _text(x):
    """Real data puts numbers where text belongs. Make it text, or empty."""
    return "" if x is None else str(x).strip()

def _key(s):
    """Normalise a strain name so ' LGA-1' and 'LGA-1 ' are the same strain."""
    return re.sub(r"\s+", " ", _text(s)).lower()

SKIPPED = []   # entries in the source that are not a result record at all

def results(papers):
    """Flatten to one row per fermentation result, with its paper.

    ImpactDB is real data, so a few entries are not records: an empty string
    sits where a result should be. We record each one in SKIPPED rather than
    drop it silently or stop on it.
    """
    rows = []
    for p in papers:
        for i, r in enumerate(p.get("experimentalData") or []):
            if not isinstance(r, dict):
                SKIPPED.append({"slug": p.get("slug"), "index": i,
                                "found": type(r).__name__, "value": repr(r)[:60]})
                continue
            rows.append({
                "paper_title": p.get("title"), "doi": p.get("doi"), "slug": p.get("slug"),
                "year": (p.get("date") or "")[:4], "index": i,
                "product": _key(r.get("product")), "product_raw": r.get("product"),
                "strain": _key(r.get("strain")), "strain_raw": r.get("strain"),
                "parent": _key(r.get("parentStrain")),
                "titer": _num(r.get("titer")), "yield": _num(r.get("yield")),
                "volume": _num(r.get("volume")), "vessel": _text(r.get("vessel")),
                "substrate": r.get("substrate1"), "oxygen": r.get("oxygenLevel"),
                "time": _num(r.get("time")), "temperature": _num(r.get("temperature")),
                "mode": _mode(r),
            })
    return rows

def _mode(r):
    """The feeding mode, only if the source states it. Never guessed from the vessel name:
    ImpactDB's 'Batch reactor' describes the vessel, not the feeding strategy."""
    for f in MODE_FIELDS:
        v = _text(r.get(f)).lower().replace("-", "_").replace(" ", "_")
        if v in ("batch", "fed_batch", "continuous", "repeated_batch"):
            return v
    return None

def _is_pair(small, large):
    """BUG 2 fixed: the jump must cross from a small vessel to a real bioreactor.
    A ten-fold jump between two flasks is not a scale pair."""
    if small["volume"] is None or large["volume"] is None: return False
    if large["volume"] <= small["volume"]: return False
    return small["volume"] <= SMALL_MAX_L and large["volume"] >= LARGE_MIN_L

def candidate_pairs(rows, same_strain=True):
    """BUG 1 fixed: ONE candidate per scaled strain, not every combination.

    A paper with four flask runs and three tank runs of the same strain used to yield
    twelve pairs. It is one strain that was scaled up once, so it is one candidate:
    the smallest qualifying small run against the largest qualifying large run.

    These are CANDIDATES. ImpactDB states no feeding mode, so none of them is confirmed
    evidence of a scale effect until the mode is read from the paper.
    """
    groups = {}
    for r in rows:
        if r["volume"] is None or r["titer"] is None: continue
        k = (r["slug"] or r["paper_title"], r["product"]) + ((r["strain"],) if same_strain else ())
        groups.setdefault(k, []).append(r)
    out = []
    for k, rs in groups.items():
        smalls = [r for r in rs if r["volume"] <= SMALL_MAX_L]
        larges = [r for r in rs if r["volume"] >= LARGE_MIN_L]
        if not smalls or not larges: continue
        a = min(smalls, key=lambda r: r["volume"])
        b = max(larges, key=lambda r: r["volume"])
        if not _is_pair(a, b): continue
        mode_status = ("same_mode" if a["mode"] and b["mode"] and a["mode"] == b["mode"]
                       else "mode_confounded" if a["mode"] and b["mode"]
                       else "mode_unknown")
        out.append({
            "paper_title": a["paper_title"], "doi": a["doi"], "slug": a["slug"], "year": a["year"],
            "product": a["product_raw"],
            "small_strain": a["strain_raw"], "large_strain": b["strain_raw"],
            "strain_key": a["strain"], "small_volume_l": a["volume"], "large_volume_l": b["volume"],
            "small_vessel": a["vessel"], "large_vessel": b["vessel"],
            "small_mode": a["mode"], "large_mode": b["mode"], "mode_status": mode_status,
            "small_titer": a["titer"], "large_titer": b["titer"],
            "runs_in_group": len(rs),
            "volume_ratio": round(b["volume"] / a["volume"], 1),
            "titer_ratio": round(b["titer"] / a["titer"], 3) if a["titer"] else None,
        })
    return out

# The old name, kept so nothing silently calls the buggy behaviour.
def find_pairs(*a, **k):
    raise NotImplementedError(
        "find_pairs counted every combination and ignored the feeding mode. "
        "Use candidate_pairs(), and read gate_numbers() for what counts towards the gate.")

def gate_numbers(candidates):
    """FIX 4: three numbers, never one. Only the third is the gate."""
    confirmed = [c for c in candidates if c["mode_status"] == "same_mode"]
    unknown   = [c for c in candidates if c["mode_status"] == "mode_unknown"]
    confounded= [c for c in candidates if c["mode_status"] == "mode_confounded"]
    strains = lambda cs: {(c["slug"] or c["paper_title"], c["product"], c["strain_key"]) for c in cs}
    papers  = lambda cs: {c["slug"] or c["paper_title"] for c in cs}
    return {
        "candidate_pairs": len(candidates),
        "candidates_with_mode_known": len(confirmed) + len(confounded),
        "confirmed_same_mode_pairs": len(confirmed),
        "mode_unknown_pairs": len(unknown),
        "mode_confounded_pairs": len(confounded),
        "distinct_strains_with_candidate": len(strains(candidates)),
        "distinct_strains_confirmed": len(strains(confirmed)),
        "distinct_papers_behind_candidates": len(papers(candidates)),
        "gate_value": len(strains(confirmed)),
        "gate_definition": "distinct strains with at least one confirmed same-mode pair",
    }

def summarise(rows):
    vols = [r["volume"] for r in rows if r["volume"] is not None]
    return {
        "results": len(rows),
        "with_volume": len(vols),
        "no_volume": len(rows) - len(vols),
        "under_0.5_L": sum(v < SMALL_MAX_L for v in vols),
        "0.5_to_1_L": sum(SMALL_MAX_L <= v < LARGE_MIN_L for v in vols),
        "1_L_or_more": sum(v >= LARGE_MIN_L for v in vols),
        "largest_volume_L": max(vols) if vols else None,
        "with_titer": sum(r["titer"] is not None for r in rows),
        "vessels": {v: sum(1 for r in rows if r["vessel"] == v)
                    for v in sorted({r["vessel"] for r in rows if r["vessel"]})},
    }
