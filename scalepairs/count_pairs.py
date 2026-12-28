#!/usr/bin/env python3
"""Phase 1: how many scale pairs exist in ImpactDB?

Read the three numbers carefully. They are not interchangeable.

  candidate pairs            the same strain and product measured in a small vessel and
                             in a bioreactor of at least 1 L. Found on volume alone.
  candidates with mode known how many of those state a feeding mode anywhere in the source
  confirmed same-mode pairs  the gate. ImpactDB records no feeding mode, so this is
                             expected to be zero until the modes are read from the papers.

The gate is counted in DISTINCT STRAINS, not pairs, so one well-studied strain measured at
six volumes cannot contribute six.

    python3 count_pairs.py --download      # needs the network open to ImpactDB
    python3 count_pairs.py                 # re-uses data/impactdb/*.json
"""
import argparse, csv, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from scalepairs.scalepairs_db import impactdb as I

HERE = pathlib.Path(__file__).parent
CACHE = HERE / "data" / "impactdb"
GATE = 100

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--download", action="store_true")
    ap.add_argument("--organisms", nargs="*", default=I.ORGANISMS)
    args = ap.parse_args()

    all_rows, per_org, missing = [], [], []
    for org in args.organisms:
        path = CACHE / f"{org}.json"
        if args.download:
            try: path = I.download(org, CACHE)
            except Exception as e:
                print(f"  could not download {org}: {e}", file=sys.stderr); missing.append(org); continue
        if not path.exists(): missing.append(org); continue
        rows = I.results(I.load(path))
        cand = I.candidate_pairs(rows)
        per_org.append((org, I.summarise(rows), I.gate_numbers(cand)))
        all_rows += rows

    if missing:
        print(f"No data for: {', '.join(missing)}.")
        print("Run with --download, and allow this host:")
        print("  us-central1-impact-db.cloudfunctions.net\n")
    if not all_rows: return 2

    print(f"{'organism':16} {'results':>8} {'volume':>7} {'>=1 L':>6} "
          f"{'cand.':>6} {'mode?':>6} {'CONFIRMED':>10}")
    for org, s, g in per_org:
        print(f"{org:16} {s['results']:8} {s['with_volume']:7} {s['1_L_or_more']:6} "
              f"{g['candidate_pairs']:6} {g['candidates_with_mode_known']:6} "
              f"{g['confirmed_same_mode_pairs']:10}")

    total = I.summarise(all_rows)
    cand = I.candidate_pairs(all_rows)
    g = I.gate_numbers(cand)
    print(f"\n{'TOTAL':16} {total['results']:8} {total['with_volume']:7} "
          f"{total['1_L_or_more']:6} {g['candidate_pairs']:6} "
          f"{g['candidates_with_mode_known']:6} {g['confirmed_same_mode_pairs']:10}")

    print("\nTHE THREE NUMBERS")
    print(f"  candidate pairs (volume only)        {g['candidate_pairs']}")
    print(f"    behind them, distinct strains      {g['distinct_strains_with_candidate']}")
    print(f"    behind them, distinct papers       {g['distinct_papers_behind_candidates']}")
    print(f"  candidates whose mode is known       {g['candidates_with_mode_known']}")
    print(f"  CONFIRMED same-mode pairs            {g['confirmed_same_mode_pairs']}")
    print(f"    of which distinct strains          {g['distinct_strains_confirmed']}")
    print(f"\n  results with no volume recorded      {total['no_volume']}")
    print(f"  largest working volume               {total['largest_volume_L']} L")

    print(f"\nGATE: {GATE} {g['gate_definition']}.")
    print(f"  value now: {g['gate_value']}")
    print("  VERDICT:", "PASSED" if g["gate_value"] >= GATE else "NOT PASSED")
    if g["candidate_pairs"] and not g["confirmed_same_mode_pairs"]:
        print("\n  ImpactDB states no feeding mode, so every candidate above is unconfirmed.")
        print("  Each one still needs its mode read from the paper before it counts.")
        print(f"  Upper bound on what reading could confirm: {g['distinct_strains_with_candidate']} strains.")

    if cand:
        out = HERE / "data" / "candidate_pairs.csv"
        with open(out, "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(cand[0])); w.writeheader(); w.writerows(cand)
        print(f"\nWritten: {out}")
        for p in sorted(cand, key=lambda p: -(p["volume_ratio"] or 0))[:10]:
            print(f"  {(p['product'] or '')[:20]:20} {p['small_volume_l']:>8} L -> "
                  f"{p['large_volume_l']:>9} L  titre x{p['titer_ratio']}  "
                  f"[{p['mode_status']}]  {(p['paper_title'] or '')[:40]}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
