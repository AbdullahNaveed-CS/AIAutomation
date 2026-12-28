"""Write the draft entries into review/entries.json for the reviewer page."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import db as F
from scalepairs.scalepairs_db.schema import FIELDS

def export(db, path):
    rows = []
    for run in db.execute("SELECT * FROM run WHERE status='draft'"):
        strain = db.execute("SELECT * FROM strain WHERE id=?", (run["strain_id"],)).fetchone()
        paper = db.execute("SELECT * FROM paper WHERE id=?", (strain["paper_id"],)).fetchone()
        ev = F.evidence_for(db, "run", run["id"]) | {}
        sev = F.evidence_for(db, "strain", strain["id"])
        fields = []
        for name in ("strain_name", "host_species", "parent_strain"):
            if strain[name] is not None:
                q, l = sev.get(name, (None, None))
                fields.append({"field": name, "value": strain[name], "quote": q, "locator": l,
                               "evidence": FIELDS["strain"][name]["evidence"]})
        for name in FIELDS["run"]:
            v = run[name]
            if v is None: continue
            q, l = ev.get(name, (None, None))
            fields.append({"field": name, "value": v, "quote": q, "locator": l,
                           "evidence": FIELDS["run"][name]["evidence"]})
        rows.append({"title": paper["title"], "identifier": paper["identifier"], "doi": paper["doi"],
                     "year": paper["year"], "source_type": paper["source_type"],
                     "open_access": bool(paper["open_access"]), "run_key": run["id"],
                     "notes": "", "fields": fields})
    pathlib.Path(path).write_text(json.dumps(rows, indent=1))
    return len(rows)
