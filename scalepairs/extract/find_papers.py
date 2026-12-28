"""Find candidate papers in Europe PMC. Open API, no key needed.

Run where the network is open:
    python3 -m scalepairs.extract.find_papers farnesene --years 2005 2026
"""
import json, sys, urllib.parse, urllib.request

API = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
YEAST = '(yeast OR "Saccharomyces cerevisiae" OR "Yarrowia lipolytica")'
NUMBERS = '(titre OR titer OR yield OR "g/L" OR fermentation OR bioreactor)'

def query(molecule, years=None, open_only=False):
    q = f'"{molecule}" AND {YEAST} AND {NUMBERS}'
    if years: q += f' AND (FIRST_PDATE:[{years[0]}-01-01 TO {years[1]}-12-31])'
    if open_only: q += " AND OPEN_ACCESS:y"
    return q

def search(molecule, years=None, page_size=100, open_only=False, pages=1):
    out, cursor = [], "*"
    for _ in range(pages):
        url = API + "?" + urllib.parse.urlencode(
            {"query": query(molecule, years, open_only), "format": "json",
             "pageSize": page_size, "cursorMark": cursor,
             "resultType": "core"})
        with urllib.request.urlopen(url, timeout=60) as r:
            data = json.load(r)
        hits = data.get("resultList", {}).get("result", [])
        for h in hits:
            out.append({
                "doi": h.get("doi"), "pmid": h.get("pmid"), "pmcid": h.get("pmcid"),
                "title": h.get("title"), "year": h.get("pubYear"),
                "journal": (h.get("journalInfo") or {}).get("journal", {}).get("title"),
                "open_access": h.get("isOpenAccess") == "Y",
                "licence": h.get("license"),
                # text_mining_ok: only open-access full text may be machine-read in bulk.
                "text_mining_ok": h.get("isOpenAccess") == "Y",
                "has_supplementary": h.get("hasSuppl") == "Y",
                "source_type": "preprint" if h.get("source") == "PPR" else "journal",
            })
        cursor = data.get("nextCursorMark")
        if not cursor or not hits: break
    return out

if __name__ == "__main__":
    mol = sys.argv[1]
    yrs = None
    if "--years" in sys.argv:
        i = sys.argv.index("--years"); yrs = (sys.argv[i+1], sys.argv[i+2])
    rows = search(mol, yrs, open_only="--open" in sys.argv)
    print(json.dumps(rows, indent=1))
    print(f"\n{len(rows)} candidates; {sum(r['open_access'] for r in rows)} open access",
          file=sys.stderr)
