"""Builds the SQLite schema from fields.yaml, so the format file is the only source of truth."""
import yaml, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
FIELDS = yaml.safe_load(open(ROOT / "fields.yaml"))
MOLECULES = yaml.safe_load(open(ROOT / "molecules.yaml"))["molecules"]
SQL_TYPE = {"string": "TEXT", "integer": "INTEGER", "number": "REAL",
            "boolean": "INTEGER", "enum": "TEXT"}
PARENT = {"strain": "paper", "modification": "strain", "run": "strain"}

def columns(table):
    return [(n, s) for n, s in FIELDS[table].items()]

ENTITY = ("paper", "strain", "modification", "run")
FLAT = ("reported_value", "paper_screen")

def build():
    out = ["PRAGMA foreign_keys = ON;"]
    for table in ENTITY + FLAT:
        cols = [f"  id INTEGER PRIMARY KEY"]
        if table in PARENT:
            cols.append(f"  {PARENT[table]}_id INTEGER NOT NULL "
                        f"REFERENCES {PARENT[table]}(id) ON DELETE CASCADE")
        for name, spec in columns(table):
            line = f"  {name} {SQL_TYPE[spec['type']]}"
            if spec.get("required") and spec.get("evidence") != "derived":
                line += " NOT NULL"
            if spec["type"] == "enum":
                vals = ", ".join(repr(v) for v in spec["values"])
                line += f" CHECK ({name} IN ({vals}))"
            cols.append(line)
        if table in ENTITY:
            cols.append("  status TEXT NOT NULL DEFAULT 'draft' "
                        "CHECK (status IN ('draft','published','retracted'))")
        out.append(f"CREATE TABLE IF NOT EXISTS {table} (\n" + ",\n".join(cols) + "\n);")
    out.append("""CREATE TABLE IF NOT EXISTS evidence (
  id INTEGER PRIMARY KEY,
  table_name TEXT NOT NULL,
  row_id INTEGER NOT NULL,
  field TEXT NOT NULL,
  quote TEXT NOT NULL CHECK (length(quote) BETWEEN 1 AND 300),
  locator TEXT NOT NULL,
  UNIQUE (table_name, row_id, field)
);""")
    out.append("""CREATE TABLE IF NOT EXISTS entry_version (
  id INTEGER PRIMARY KEY,
  table_name TEXT NOT NULL,
  row_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  saved_at TEXT NOT NULL,
  saved_by TEXT NOT NULL,
  reason TEXT NOT NULL,
  snapshot TEXT NOT NULL,
  UNIQUE (table_name, row_id, version)
);""")
    out.append("""CREATE TABLE IF NOT EXISTS review_log (
  id INTEGER PRIMARY KEY,
  table_name TEXT NOT NULL, row_id INTEGER NOT NULL,
  reviewer TEXT NOT NULL, decision TEXT NOT NULL
    CHECK (decision IN ('confirmed','corrected','rejected')),
  minutes REAL, note TEXT, decided_at TEXT NOT NULL
);""")
    out.append("""CREATE TABLE IF NOT EXISTS molecule (
  name TEXT PRIMARY KEY, formula TEXT, molar_mass_g_per_mol REAL,
  theoretical_yield_g_per_g_glucose REAL, theoretical_yield_source TEXT
);""")
    # FIX 2: the pair is the project's central object, so it is a first-class view,
    # not something each analyst re-derives. FIX 3: a pair whose mode differs at the two
    # scales is labelled mode_confounded and must never be read as evidence of a scale effect.
    out.append("""CREATE VIEW IF NOT EXISTS pair AS
WITH r AS (
  SELECT run.*, strain.strain_name, strain.host_species, strain.paper_id
  FROM run JOIN strain ON strain.id = run.strain_id
  WHERE run.working_volume_l IS NOT NULL OR run.vessel_volume_l IS NOT NULL
)
SELECT
  a.paper_id, a.strain_name, a.target_molecule,
  a.id AS small_run, b.id AS large_run,
  COALESCE(a.working_volume_l, a.vessel_volume_l) AS small_volume_l,
  COALESCE(b.working_volume_l, b.vessel_volume_l) AS large_volume_l,
  a.vessel_type AS small_vessel, b.vessel_type AS large_vessel,
  a.mode AS small_mode, b.mode AS large_mode,
  a.titre_g_l AS small_titre, b.titre_g_l AS large_titre,
  a.scale_class AS small_scale, b.scale_class AS large_scale,
  CASE WHEN a.mode = b.mode AND a.mode <> 'not_stated' THEN 'same_mode'
       WHEN a.mode = 'not_stated' OR b.mode = 'not_stated' THEN 'mode_unknown'
       ELSE 'mode_confounded' END AS mode_status,
  CASE WHEN a.titre_g_l > 0 THEN ROUND(b.titre_g_l / a.titre_g_l, 3) END AS titre_ratio
FROM r a JOIN r b
  ON a.strain_id = b.strain_id AND a.target_molecule = b.target_molecule AND a.id <> b.id
WHERE COALESCE(b.working_volume_l, b.vessel_volume_l)
      >= 10.0 * COALESCE(a.working_volume_l, a.vessel_volume_l);""")
    out.append("CREATE INDEX IF NOT EXISTS run_molecule ON run(target_molecule);")
    out.append("CREATE INDEX IF NOT EXISTS run_scale ON run(scale_class);")
    out.append("CREATE INDEX IF NOT EXISTS run_outcome ON run(outcome);")
    return "\n".join(out)

if __name__ == "__main__":
    print(build())
