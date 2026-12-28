<p align="center">
  <img src=".github/banner.svg" alt="ScalePairs: a flask is evenly mixed, a 5 litre tank is not" width="100%">
</p>

<h1 align="center">ScalePairs</h1>
<p align="center">
  <b>Will a yeast strain that works in a flask still work in a factory-sized tank?</b><br>
  Open software that answers from published evidence, and says so when it cannot.
</p>

<p align="center">
  <img alt="tests" src="https://img.shields.io/badge/tests-52%20passing-0f6f5c?style=flat-square">
  <img alt="licence" src="https://img.shields.io/badge/data-open-0f6f5c?style=flat-square">
  <img alt="status" src="https://img.shields.io/badge/phase-1-5d6472?style=flat-square">
  <img alt="laboratory" src="https://img.shields.io/badge/laboratory%20needed-none-5d6472?style=flat-square">
</p>

---

## The problem, in two pictures

A strain is designed in a flask of about 20 millilitres, stirred evenly, where every cell meets
the same sugar, the same oxygen and the same acidity. Production happens in a tank where mixing
takes minutes, so cells travel through zones of plenty and scarcity. They respond by changing
which genes they use, and the fuel-making machinery is often what they abandon first.

Teams discover this only after the scale-up run, which costs months and often more than a
hundred thousand dollars.

## The one rule

**A value may only be stored with a quotation from its source.** No quotation, no value.
This is enforced in code, not promised in prose: offer the database a titre without a quote
and it refuses the entry.

```
ValueError: run.titre_g_l has a value but no source quote
```

## What is here

| Path | What it is |
|---|---|
| `fields.yaml` | The record format. Every field states its unit, its allowed values, and whether it needs a quotation. The database schema is generated from this file. |
| `scalepairs_db/` | The database: validation, units, version history, review log, and the `pair` view. |
| `scalepairs_db/impactdb.py` | Reads the open [ImpactDB](https://impact-database.com/) API and finds candidate scale pairs. |
| `count_pairs.py` | Phase 1: counts candidate pairs across nine organisms and reports **three numbers**. |
| `extract/` | The paper reader. Any value without a quotation is thrown away before it reaches the database. |
| `review/` | The curator's page: every value beside the sentence it came from, with a timer on each review. |
| `site/` | The public molecule page, fully animated, honouring `prefers-reduced-motion`. |
| `tests/` | 52 checks. |

## What this project refuses to do

- Store a number with no quotation.
- Call two runs a **scale pair** when the feeding mode differed between them. A flask in batch
  mode and a tank in fed-batch mode measure the feeding strategy, not the vessel.
- Merge *candidate* pairs with *confirmed* pairs. ImpactDB records no feeding mode, so every
  candidate found there is `mode_unknown` until the mode is read from the paper.
- Report a percentage of a theoretical maximum that has no source.
- Hide a disagreement. When a paper reports 45.69 g/L in its abstract and 45.96 g/L in its body,
  **both** are stored.
- Quietly drop a failure. A titre of zero, "not detected", and outcomes such as
  `strain_unstable` and `abandoned_at_scale` are ordinary entries.

## The three numbers

```
candidate pairs             same strain and product, measured small and large. Volume alone.
candidates with mode known  how many of those state a feeding mode anywhere in the source
confirmed same-mode pairs   THE GATE, counted in distinct strains
```

Only the third counts. The gate is counted in **distinct strains**, so one well-studied strain
measured at six volumes cannot contribute six.

## The count, run on 28 December 2026

All nine organism files were read from the open ImpactDB API. The three numbers:

| | |
|---|---|
| candidate pairs | **247** |
| candidates with the feeding mode known | **0** |
| confirmed same-mode pairs | **0** |

**Gate: 0 of 100. Fail.** Not because the pairs are bad, but because **no ImpactDB result
records a feeding mode** — so no candidate can be confirmed from the database alone.

<p align="center"><img src="results/scale_pair_funnel.png" alt="Of 11,110 published results, 247 are candidate scale pairs on volume alone, and 0 record the feeding mode" width="100%"></p>

The 247 candidates come from **179 papers**, listed in
[`results/candidate_pairs.csv`](results/candidate_pairs.csv). Each needs one fact read out
of its paper. The full write-up is in [`results/COUNT_REPORT.md`](results/COUNT_REPORT.md).

## Honest findings so far

- Of the first 5 papers examined, **0 gave a usable same-mode pair.** The reasons are recorded.
- Published titres in these papers went **up** with scale, not down — because the feeding
  strategy changed at the same time, and because the literature records winners.
- The largest vessel in the dataset, 200 m³, has **no titre we could quote**.

## Run it

```bash
python3 tests/test_rules.py        # 14 checks on the database rules
python3 tests/test_pairs.py        # 22 checks on the counter
python3 tests/test_audit_fixes.py  # 16 checks on the review fixes
python3 data/seed_farnesene.py     # builds the database, prints the yield rate
python3 data/export_molecule.py    # builds the page data
python3 -m http.server --directory site 8000
python3 count_pairs.py --download  # needs network access to ImpactDB
```

## Built on, not instead of

[ImpactDB](https://impact-database.com/) (Sun, White, Xiao and Roell, *Bioresource Technology*,
December 2026) already holds over 11,000 bioproduction results from over 3,600 studies, and
records working volume and vessel on every one. This project does not duplicate it. It adds the
one thing it lacks — scale pairs with the feeding mode recorded — and intends to contribute
them back.

## Limits worth stating

Published results favour successes. A strain that failed in a large tank is rarely written up,
so this data describes what winning looks like, not what losing looks like. A count of pairs is
not evidence that scale-up can be predicted; it only tells us whether the data to try exists.

**Abdullah Naveed** · Gujranwala, Pakistan
