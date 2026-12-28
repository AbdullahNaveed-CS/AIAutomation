# Do published scale pairs exist? The count

**28 December 2026 · ScalePairs phase 1 · Abdullah Naveed**

The question this phase had to answer was not "can we predict scale-up?" but something
narrower and cheaper: **is there enough published evidence to try?**

The answer is now counted, not guessed.

![Scale-pair funnel](scale_pair_funnel.png)

Of 11,110 published fermentation results in ImpactDB, 247 are candidate scale pairs on
volume alone, and none of them records the feeding mode, so none can be confirmed.

## The three numbers

| | |
|---|---|
| 1. Candidate pairs | **247** |
| 2. Candidates with the feeding mode known | **0** |
| 3. Confirmed same-mode pairs | **0** |

**Gate:** 100 distinct strains with a confirmed same-mode pair.
**Gate value: 0 of 100. FAIL.**

## Where the numbers come from

All nine organism files were downloaded from the open ImpactDB API on 28 December 2026.

| organism | results | volume given | at 1 L or more | candidates | mode known | confirmed |
|---|---|---|---|---|---|---|
| yarrowia | 4,246 | 4,241 | 663 | 72 | 0 | 0 |
| rhodosporidium | 307 | 286 | 19 | 2 | 0 | 0 |
| saccharomyces | 4,227 | 3,794 | 716 | 95 | 0 | 0 |
| lipomyces | 52 | 43 | 6 | 0 | 0 | 0 |
| pichia | 13 | 12 | 3 | 0 | 0 | 0 |
| rhodococcus | 260 | 224 | 27 | 7 | 0 | 0 |
| clostridium | 15 | 4 | 0 | 0 | 0 | 0 |
| escherichia | 1,986 | 1,776 | 437 | 72 | 0 | 0 |
| synechococcus | 4 | 4 | 0 | 0 | 0 | 0 |
| **total** | **11,110** | **10,384** | **1,871** | **247** | **0** | **0** |

The 247 candidates come from **179 distinct papers** and **247 distinct strains** — one
candidate per scaled strain, the smallest small run against the largest large one, so a
strain measured at six volumes cannot contribute six pairs.

## What "0 confirmed" actually means

It does **not** mean the pairs are bad. It means ImpactDB has no field that carries a
feeding mode — not one of its 11,110 results states whether a run was batch, fed-batch or
continuous. That was predicted before this count ran, and the count confirms it exactly.

This matters because of what phase 1 already found by hand: in the farnesene papers, the
flask was run in batch and the tank in fed-batch. The titre rose 13-fold on scale-up. That
13-fold number measures the feeding strategy at least as much as the vessel. Counting such
a pair as evidence of a scale effect would be wrong, and the code refuses to.

## What this changes

The work is now **bounded and concrete** instead of open-ended:

- There are **247 candidate pairs in 179 papers**. That is the complete list, written to
  `candidate_pairs.csv`, with volumes, vessels, titres and ratios.
- Each one needs **one fact read out of its paper**: the feeding mode of both runs.
- Only then does the gate have a real value.

179 papers is a reading job, not a research programme. It is the difference between
"somebody should build a scale-up database" and "read these 179 papers for one field each".

## Honest limits

- Published results favour successes. A strain that failed in a large tank is rarely
  written up, so these 247 describe what winning looks like, not what losing looks like.
- 726 results give no working volume at all and could not be considered.
- One entry in the rhodosporidium file is an empty string where a result should be. It is
  recorded, not silently dropped.
- A count of candidates is not evidence that scale-up can be predicted. It only says
  whether the data to try exists.

## Source

ImpactDB — Sun, White, Xiao and Roell, *Bioresource Technology*, 20 December 2026,
doi 10.1016/j.biortech.2026.136510. Read through its open API, nine organisms, 28 December 2026.
