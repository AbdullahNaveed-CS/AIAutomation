"""ScalePairs: create, write, version and read entries."""
import sqlite3, json, datetime, pathlib
from . import schema, units, validate

def connect(path):
    db = sqlite3.connect(path)
    db.row_factory = sqlite3.Row
    db.executescript(schema.build())
    for name, m in schema.MOLECULES.items():
        db.execute("INSERT OR IGNORE INTO molecule VALUES (?,?,?,?,?)",
                   (name, m.get("formula"), m.get("molar_mass_g_per_mol"),
                    m.get("theoretical_yield_g_per_g_glucose"), m.get("theoretical_yield_source")))
    db.commit()
    return db

def _now(): return datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")

def insert(db, table, row, evidence, parent_id=None, saved_by="pipeline", reason="first entry"):
    """evidence: {field: (quote, locator)}. Raises ValueError if a rule is broken."""
    row = {k: v for k, v in row.items() if v is not None}
    if table == "run":
        row["scale_class"] = units.scale_class(row.get("working_volume_l"), row.get("vessel_volume_l"))
        pct = units.pct_of_theoretical(row.get("yield_g_per_g"), row.get("target_molecule"))
        if pct is not None: row["yield_pct_theoretical"] = round(pct, 2)
    problems = validate.check_row(table, row, set(evidence))
    if problems: raise ValueError("; ".join(problems))
    data = dict(row)
    if parent_id is not None:
        data[schema.PARENT[table] + "_id"] = parent_id
    cols = ", ".join(data); marks = ", ".join("?" * len(data))
    cur = db.execute(f"INSERT INTO {table} ({cols}) VALUES ({marks})", list(data.values()))
    rid = cur.lastrowid
    for field, (quote, locator) in evidence.items():
        db.execute("INSERT INTO evidence (table_name,row_id,field,quote,locator) VALUES (?,?,?,?,?)",
                   (table, rid, field, quote.strip()[:300], locator))
    _save_version(db, table, rid, saved_by, reason)
    db.commit()
    return rid

def _save_version(db, table, rid, saved_by, reason):
    row = dict(db.execute(f"SELECT * FROM {table} WHERE id=?", (rid,)).fetchone())
    ev = [dict(r) for r in db.execute(
        "SELECT field,quote,locator FROM evidence WHERE table_name=? AND row_id=?", (table, rid))]
    n = db.execute("SELECT COALESCE(MAX(version),0)+1 FROM entry_version WHERE table_name=? AND row_id=?",
                   (table, rid)).fetchone()[0]
    db.execute("INSERT INTO entry_version (table_name,row_id,version,saved_at,saved_by,reason,snapshot)"
               " VALUES (?,?,?,?,?,?,?)",
               (table, rid, n, _now(), saved_by, reason, json.dumps({"row": row, "evidence": ev})))

def update(db, table, rid, changes, saved_by, reason, evidence=None):
    cur = dict(db.execute(f"SELECT * FROM {table} WHERE id=?", (rid,)).fetchone())
    cur.update(changes)
    have = {r[0] for r in db.execute(
        "SELECT field FROM evidence WHERE table_name=? AND row_id=?", (table, rid))} | set(evidence or {})
    clean = {k: v for k, v in cur.items() if k not in ("id", "status", "paper_id", "strain_id")}
    problems = validate.check_row(table, clean, have)
    if problems: raise ValueError("; ".join(problems))
    db.execute(f"UPDATE {table} SET {', '.join(k+'=?' for k in changes)} WHERE id=?",
               list(changes.values()) + [rid])
    for field, (quote, locator) in (evidence or {}).items():
        db.execute("INSERT OR REPLACE INTO evidence (table_name,row_id,field,quote,locator)"
                   " VALUES (?,?,?,?,?)", (table, rid, field, quote.strip()[:300], locator))
    _save_version(db, table, rid, saved_by, reason)
    db.commit()

def review(db, table, rid, reviewer, decision, minutes=None, note=None):
    db.execute("INSERT INTO review_log (table_name,row_id,reviewer,decision,minutes,note,decided_at)"
               " VALUES (?,?,?,?,?,?,?)", (table, rid, reviewer, decision, minutes, note, _now()))
    if decision in ("confirmed", "corrected"):
        db.execute(f"UPDATE {table} SET status='published' WHERE id=?", (rid,))
    elif decision == "rejected":
        db.execute(f"UPDATE {table} SET status='retracted' WHERE id=?", (rid,))
    db.commit()

def evidence_for(db, table, rid):
    return {r["field"]: (r["quote"], r["locator"]) for r in db.execute(
        "SELECT field,quote,locator FROM evidence WHERE table_name=? AND row_id=?", (table, rid))}


# ---- added after the 28 December audit -------------------------------------

def add_reported_value(db, table, rid, field, value, quote, locator):
    """FIX 5. A paper that gives two different numbers for the same thing: store both.
    The disagreement is evidence about the paper's reliability, not a nuisance."""
    db.execute("INSERT INTO reported_value (table_name,row_id,field,value,quote,locator)"
               " VALUES (?,?,?,?,?,?)", (table, rid, field, str(value), quote.strip()[:300], locator))
    db.commit()

def disagreements(db):
    rows = db.execute("""SELECT table_name, row_id, field, COUNT(DISTINCT value) n,
                                GROUP_CONCAT(value || ' (' || locator || ')', ' vs ') vals
                         FROM reported_value GROUP BY table_name,row_id,field
                         HAVING n > 1""").fetchall()
    return [dict(r) for r in rows]

def screen_paper(db, identifier, decision, reason, title=None, note=None):
    """FIX 6. Every paper looked at is recorded, kept or rejected, with why."""
    db.execute("INSERT INTO paper_screen (identifier,title,decision,reason,note)"
               " VALUES (?,?,?,?,?)", (identifier, title, decision, reason, note))
    db.commit()

def yield_rate(db):
    """The number that decides the project: of the papers examined, how many give a
    usable same-mode pair?"""
    rows = db.execute("SELECT decision, reason, COUNT(*) n FROM paper_screen "
                      "GROUP BY decision, reason ORDER BY n DESC").fetchall()
    total = db.execute("SELECT COUNT(*) FROM paper_screen").fetchone()[0]
    usable = db.execute("SELECT COUNT(*) FROM paper_screen WHERE decision='kept_usable_pair'"
                        ).fetchone()[0]
    return {"papers_examined": total, "papers_with_usable_pair": usable,
            "rate": round(usable / total, 3) if total else None,
            "papers_per_pair": round(total / usable, 1) if usable else None,
            "by_reason": [dict(r) for r in rows]}

def pairs(db, mode_status=None):
    """FIX 2. The pair view, as rows."""
    q = "SELECT * FROM pair"
    args = ()
    if mode_status:
        q += " WHERE mode_status = ?"; args = (mode_status,)
    return [dict(r) for r in db.execute(q, args)]

def check_all_pairs(db):
    """The test the audit asked for, runnable against a live database."""
    from . import validate
    bad = []
    for p in pairs(db):
        bad += validate.check_pair(p)
    return bad
