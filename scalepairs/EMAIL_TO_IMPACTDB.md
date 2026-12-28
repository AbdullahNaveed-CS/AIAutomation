# Email to the ImpactDB authors — to send before any more code is written

**To:** garrett@impact-database.com
**Subject:** Scale-up pairs in ImpactDB — a question and an offer

Dear Dr Roell and colleagues,

Congratulations on the ImpactDB paper. We had begun building a database of published
yeast bioproduction results, and found your work shortly after it appeared. Rather than
duplicate it, we would like to build on it and contribute back.

We are interested in one narrow thing: **scale pairs** — cases where the same strain,
making the same product, was measured both in a small vessel and in a larger one. These
are the only published evidence of what actually happens to a design on scale-up, and
they are what a scale-up risk model would have to learn from.

Your API records `volume` and `vessel` on every fermentation result, which is more than
any other collection we found. Three questions:

1. Of the 11,000+ results, roughly how many record a working volume above one litre?
2. Does any paper in the database have the same strain and product entered at two
   different volumes? We can count this ourselves from the API, but you will know
   whether the entries are complete enough for the count to mean anything.
3. Were large-scale runs ever deliberately excluded, or are they simply rare in the
   literature?

What we would offer in return: we are extracting scale pairs from papers, theses and
patents, including runs that failed or lost production at scale. We would be glad to
contribute these back to ImpactDB in your format rather than publish a competing
database, if that is useful to you.

We would also welcome your view on whether this is worth doing at all.

With thanks,
Abdullah Naveed
[your email] · [your GitHub or portfolio link]

---

## Why this email comes first

The brief now says: ask before writing more code. The answer changes the plan.

- If ImpactDB already holds many large-volume runs, phase one is a query, not a project,
  and the gate can be answered this week.
- If it holds almost none, that is itself the finding: published scale pairs are rare,
  and the honest product is smaller than a prediction tool.
- Either way, they may become a partner instead of a competitor.

## Named authors, from the paper and the site

Yufei Sun, Jacob White, Zhengyang Xiao, Garrett Roell.
Contact address given on the site: garrett@impact-database.com
Paper: *ImpactDB: the industrial microbiology publication and AI crowdsourced toolbox*,
Bioresource Technology, 20 December 2026, doi 10.1016/j.biortech.2026.136510
