"""Build the public molecule page's data from the database. Real entries only."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import db as F, schema

def export(db, molecule, out_path):
    runs = []
    for r in db.execute("""SELECT r.*, s.strain_name, s.host_species, p.identifier, p.title,
                                  p.year, p.doi, p.open_access
                           FROM run r JOIN strain s ON s.id=r.strain_id
                           JOIN paper p ON p.id=s.paper_id
                           WHERE r.target_molecule=? ORDER BY r.id""", (molecule,)):
        ev = F.evidence_for(db, "run", r["id"])
        reported = [dict(x) for x in db.execute(
            "SELECT field,value,quote,locator FROM reported_value "
            "WHERE table_name='run' AND row_id=?", (r["id"],))]
        runs.append({
            "id": r["id"], "strain": r["strain_name"], "host": r["host_species"],
            "paper": r["title"], "identifier": r["identifier"], "doi": r["doi"], "year": r["year"],
            "vessel": r["vessel_type"], "mode": r["mode"], "scale": r["scale_class"],
            "volume_l": r["working_volume_l"] if r["working_volume_l"] is not None
                        else r["vessel_volume_l"],
            "titre": r["titre_g_l"], "note": r["curator_note"],
            "evidence": {k: {"quote": v[0], "locator": v[1]} for k, v in ev.items()},
            "reported": reported,
        })
    mol = schema.MOLECULES.get(molecule, {})
    data = {
        "molecule": molecule, "formula": mol.get("formula"),
        "theoretical_yield_g_per_g": mol.get("theoretical_yield_g_per_g_glucose"),
        "theoretical_yield_source": mol.get("theoretical_yield_source"),
        "runs": runs,
        "pairs": [p for p in F.pairs(db) if p["target_molecule"] == molecule],
        "screening": F.yield_rate(db),
        "disagreements": F.disagreements(db),
    }
    pathlib.Path(out_path).write_text(json.dumps(data, indent=1))
    return data

if __name__ == "__main__":
    here = pathlib.Path(__file__).parent
    db = F.connect(here / "scalepairs.sqlite")
    d = export(db, "farnesene", here.parent / "site" / "farnesene.json")
    print(f"{len(d['runs'])} runs, {len(d['pairs'])} pairs, "
          f"{len(d['disagreements'])} disagreements, "
          f"yield rate {d['screening']['rate']}")
