"""The rules that keep the database honest. An entry that breaks a rule cannot be published."""
from .schema import FIELDS, MOLECULES

def check_row(table, row, evidence_fields):
    """row: dict of field -> value. evidence_fields: set of fields that have a quote."""
    problems = []
    spec = FIELDS[table]
    for name, s in spec.items():
        value = row.get(name)
        present = value is not None and value != ""
        if s.get("required") and s.get("evidence") != "derived" and not present:
            problems.append(f"{table}.{name} is required and empty")
        if value == "not_stated":
            continue          # FIX 1: "we do not know" is allowed, is flagged, and needs no quotation
        if present and s["evidence"] == "required" and name not in evidence_fields:
            problems.append(f"{table}.{name} has a value but no source quote")
        if present and s["type"] == "enum" and value not in s["values"]:
            problems.append(f"{table}.{name}: '{value}' is not an allowed value")
        if present and s["type"] in ("number", "integer"):
            try: float(value)
            except (TypeError, ValueError):
                problems.append(f"{table}.{name}: '{value}' is not a number")
    for name in row:
        if name not in spec and name not in ("id", "status", "paper_id", "strain_id"):
            problems.append(f"{table}.{name} is not in the record format")
    if table == "run":
        if row.get("target_molecule") and row["target_molecule"] not in MOLECULES:
            problems.append(f"run.target_molecule: '{row['target_molecule']}' is not in molecules.yaml")
        t, nd = row.get("titre_g_l"), row.get("titre_not_detected")
        if t is not None and nd:
            problems.append("run: a titre and 'not detected' cannot both be given")
        if t is not None and float(t) < 0:
            problems.append("run.titre_g_l cannot be negative")
        y = row.get("yield_g_per_g")
        if y is not None and float(y) > 1:
            problems.append("run.yield_g_per_g above 1 g per g substrate is not possible")
        if row.get("outcome") == "reported_success" and t is None and not row.get("yield_g_per_g"):
            problems.append("run: outcome 'reported_success' needs a titre or a yield")
    return problems

def check_pair(pair):
    """FIX 3 and the audit's extra test: a pair whose feeding mode differs at the two
    scales measures the feeding strategy, not the vessel. It must be labelled."""
    bad = []
    if pair["small_mode"] != pair["large_mode"] and "not_stated" not in (
            pair["small_mode"], pair["large_mode"]):
        if pair.get("mode_status") != "mode_confounded":
            bad.append(f"pair {pair.get('small_run')}->{pair.get('large_run')}: modes differ "
                       f"({pair['small_mode']} vs {pair['large_mode']}) "
                       f"but it is not labelled mode_confounded")
    return bad
