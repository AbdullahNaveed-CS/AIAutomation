"""Turn one paper into draft entries. The model proposes; this code refuses anything unquoted.

The model call is injected, so the pipeline can be tested without one:
    read(text, fields, call_model=my_function)
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db.schema import FIELDS
PROMPT = (pathlib.Path(__file__).parent / "prompt.md").read_text()

def build_prompt(paper_text):
    schema = {t: {n: {k: v for k, v in s.items() if k in ("type", "unit", "values", "note")}
                  for n, s in FIELDS[t].items()} for t in ("strain", "modification", "run")}
    return (PROMPT + "\n\n## Fields\n```json\n" + json.dumps(schema, indent=1)
            + '\n```\n\n## Answer format\n```json\n'
            '{"strain": {"field": {"value": ..., "quote": "...", "locator": "..."}},\n'
            ' "modifications": [ {...} ],\n'
            ' "runs": [ {"field": {"value": ..., "quote": "...", "locator": "..."}} ],\n'
            ' "notes": "anything you could not fill and why"}\n```\n\n'
            "## The paper\n\n" + paper_text)

def _split(table, block):
    """Separate values from evidence, and drop any value whose quote is missing or not in the text."""
    row, ev, dropped = {}, {}, []
    for field, item in (block or {}).items():
        if field not in FIELDS[table]:
            dropped.append((field, "not in the record format")); continue
        if not isinstance(item, dict):
            dropped.append((field, "no quote given")); continue
        value, quote, loc = item.get("value"), (item.get("quote") or "").strip(), item.get("locator")
        if value in (None, ""): continue
        needs = FIELDS[table][field]["evidence"] == "required"
        if needs and (not quote or not loc):
            dropped.append((field, "no quote or no locator")); continue
        row[field] = value
        if quote and loc: ev[field] = (quote, loc)
    return row, ev, dropped

def read(paper_text, call_model):
    answer = call_model(build_prompt(paper_text))
    if isinstance(answer, str):
        answer = json.loads(answer[answer.index("{"):answer.rindex("}") + 1])
    strain, strain_ev, d1 = _split("strain", answer.get("strain"))
    runs = [_split("run", r) for r in answer.get("runs", [])]
    mods = [_split("modification", m) for m in answer.get("modifications", [])]
    return {"strain": (strain, strain_ev), "runs": runs, "modifications": mods,
            "dropped": d1 + [x for r in runs for x in r[2]] + [x for m in mods for x in m[2]],
            "notes": answer.get("notes", "")}

def quotes_are_in_text(result, paper_text):
    """A quote the paper does not contain is a sign the model invented it."""
    bad = []
    hay = " ".join(paper_text.split()).lower()
    for table, pairs in (("strain", [result["strain"]]), ("run", [(r[0], r[1]) for r in result["runs"]]),
                         ("modification", [(m[0], m[1]) for m in result["modifications"]])):
        for _, ev in pairs:
            for field, (quote, _loc) in ev.items():
                if " ".join(quote.split()).lower() not in hay:
                    bad.append(f"{table}.{field}")
    return bad
