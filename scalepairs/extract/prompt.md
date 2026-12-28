# Reading instruction for the paper-reading assistant

You are filling one ScalePairs entry from one paper. The fields are in `fields.yaml`.

## The one rule that matters

**Every value you write must be supported by a quotation you copy from this paper.**
A field with no quotation is left empty. You never guess, never round from a figure,
never carry a number over from another paper, and never infer a value from what is
"usual" in the field.

## How to fill a field

For each field you fill, return three things:

- `value` — in the unit named in `fields.yaml`. If the paper uses another unit, write the
  paper's number in `quote` and the converted number in `value`, and say in `locator`
  which conversion you used.
- `quote` — verbatim from the paper, at most 300 characters, enough to show the number
  and what it refers to.
- `locator` — "Table 2", "Figure 3B", "page 7, paragraph 2", "Supplementary Table S4".

## Things that are easy to get wrong

- **A number in a figure is not a quotation.** If the value exists only as a bar in a
  chart, leave the field empty and say so.
- **Several runs in one paper are several entries**, not one. A flask result and a
  tank result for the same strain are two `run` rows for the same `strain`.
- **Highest reported is not the same as typical.** Record the run as described; do not
  pick the best number from a range unless the paper reports that run on its own.
- **"Not detected" is a result.** Set `titre_not_detected` and quote the sentence.
  Do not leave the entry out because it failed. Failures are what this database is for.
- **Scale is the working volume**, not the vessel the authors call "large".
- If the paper gives only percentage of dry weight or mg per gram of cells, you cannot
  convert to g/L without the cell density. Leave `titre_g_l` empty and record what is given.

## Outcome

Choose one `outcome` from `fields.yaml` and quote the sentence that justifies it in
`outcome_quote`. If the paper does not say how the run ended, use `not_stated`.

## When you are unsure

Return the field empty with a note. An empty field costs a curator one minute.
A wrong number costs the project its reputation.
