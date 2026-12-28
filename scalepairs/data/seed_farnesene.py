"""Phase 1 seed, rebuilt after the 28 December audit.

Changes: every run now states its feeding mode; the one pair we have is labelled
mode_confounded because the flask was batch and the tank fed-batch; a paper that
reports a number twice stores both; every paper examined is in the screening log.
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from scalepairs.scalepairs_db import db as F

DB = pathlib.Path(__file__).parent / "scalepairs.sqlite"
A = "abstract"

def main():
    if DB.exists(): DB.unlink()
    db = F.connect(DB)

    # ---- 1. Y. lipolytica FS18, 2025. The only pair we have, and it is confounded. ----
    p1 = F.insert(db, "paper", {
        "identifier": "PMC12657309", "doi": "10.1016/j.synbio.2025.10.016",
        "title": "Combinatorial engineering of enzyme and pathway for efficient "
                 "\u03b2-farnesene bioproduction in Yarrowia lipolytica",
        "year": 2025, "source_type": "journal", "open_access": 1,
        "licence": "CC BY-NC-ND 4.0", "text_mining_ok": 1}, {}, reason="seed")
    s1 = F.insert(db, "strain", {"strain_name": "FS18", "host_species": "Yarrowia_lipolytica",
                                 "parent_strain": "FS17"},
        {"strain_name": ("high-performance strain FS18", A),
         "host_species": ("in Y. lipolytica to date", A),
         "parent_strain": ("FS18 came from FS17 by restoring the URA3 marker", "Section 3.5")},
        parent_id=p1, reason="seed")
    F.insert(db, "modification", {"gene": "AaFS", "action": "added",
        "source_organism": "Artemisia annua", "integration_site": "variant T196A/M356T/E380G"},
        {"gene": ("\u03b2-Farnesene synthase", "keywords"), "action": ("Enzyme engineering", "keywords"),
         "source_organism": ("Artemisia annua", "Section 3.5"),
         "integration_site": ("AaFS T196A/M356T/E380G", "Section 3.5")}, parent_id=s1, reason="seed")

    small = F.insert(db, "run", {
        "target_molecule": "farnesene", "vessel_type": "shake_flask", "working_volume_l": 0.020,
        "mode": "batch", "substrate": "glucose", "temperature_c": 30.0, "run_length_h": 96.0,
        "titre_g_l": 3.41, "outcome": "reported_success",
        "outcome_quote": "producing 3.41 g/L \u03b2-farnesene in shake-flask cultures",
        "curator_note": "Batch mode. Volume, substrate, temperature and run length come from a "
                        "summary of Sections 2.4 and 3.5, not from text read word for word."},
        {"target_molecule": ("\u03b2-farnesene in shake-flask cultures", A),
         "vessel_type": ("in shake-flask cultures", A),
         "working_volume_l": ("20 mL minimal salt medium", "Section 2.4 (needs confirming)"),
         "mode": ("batch", "Section 2.4 (needs confirming)"),
         "substrate": ("20 g/L glucose", "Section 2.4 (needs confirming)"),
         "temperature_c": ("30 \u00b0C", "Section 2.4 (needs confirming)"),
         "run_length_h": ("96 h after IPM addition", "Section 2.4 (needs confirming)"),
         "titre_g_l": ("producing 3.41 g/L \u03b2-farnesene in shake-flask cultures", A),
         "outcome": ("producing 3.41 g/L \u03b2-farnesene in shake-flask cultures", A),
         "outcome_quote": ("producing 3.41 g/L \u03b2-farnesene in shake-flask cultures", A)},
        parent_id=s1, reason="seed")

    large = F.insert(db, "run", {
        "target_molecule": "farnesene", "vessel_type": "stirred_tank", "vessel_volume_l": 5.0,
        "mode": "fed_batch", "substrate": "glucose", "titre_g_l": 45.69,
        "outcome": "reported_success",
        "outcome_quote": "scale up fermentation in 5 L bioreactors yielded a titer of 45.69 g/L",
        "curator_note": "MODE CONFOUNDED with the flask run above: flask was batch, this is fed-batch, "
                        "so the thirteen-fold gain measures the feeding strategy as much as the vessel. "
                        "The abstract says 45.69 g/L and the body says 45.96 g/L; both are stored."},
        {"target_molecule": ("\u03b2-farnesene", A), "vessel_type": ("in 5 L bioreactors", A),
         "vessel_volume_l": ("in 5 L bioreactors", A),
         "mode": ("fed-batch", "Section 2.9 (needs confirming)"),
         "substrate": ("glucose feed", "Section 2.9 (needs confirming)"),
         "titre_g_l": ("scale up fermentation in 5 L bioreactors yielded a titer of 45.69 g/L", A),
         "outcome": ("the highest concentration reported in Y. lipolytica to date", A),
         "outcome_quote": ("scale up fermentation in 5 L bioreactors yielded a titer of 45.69 g/L", A)},
        parent_id=s1, reason="seed")
    # FIX 5: both numbers the paper gives.
    F.add_reported_value(db, "run", large, "titre_g_l", 45.69,
                         "yielded a titer of 45.69 g/L", "abstract")
    F.add_reported_value(db, "run", large, "titre_g_l", 45.96,
                         "reported as 45.96 g/L in the body", "Section 3.5 and Conclusions")

    # ---- 2. S. cerevisiae platform strain, 2016. A poor performer, kept on purpose. ----
    p2 = F.insert(db, "paper", {
        "identifier": "https://research.chalmers.se/en/publication/229618", "doi": None,
        "title": "Production of farnesene and santalene by Saccharomyces cerevisiae using "
                 "fed-batch cultivations with RQ-controlled feed",
        "year": 2016, "source_type": "journal", "open_access": 0,
        "licence": "not stated on the record page", "text_mining_ok": 0}, {}, reason="seed")
    s2 = F.insert(db, "strain", {"strain_name": "platform strain (name not given on the record page)",
                                 "host_species": "Saccharomyces_cerevisiae"},
        {"strain_name": ("two existing platform strains optimized for sesquiterpene production",
                         "record page summary"),
         "host_species": ("Saccharomyces cerevisiae", "title")}, parent_id=p2, reason="seed")
    F.insert(db, "run", {"target_molecule": "farnesene", "vessel_type": "shake_flask",
        "mode": "not_stated", "titre_g_l": 0.004, "outcome": "low_yield",
        "outcome_quote": "maximal final titers of 4mg/L using -farnesene synthase from Malus domestica",
        "curator_note": "4 mg/L converted to 0.004 g/L. Mode not stated, so this run can never form a "
                        "clean pair. Vessel size is not on the record page either."},
        {"target_molecule": ("farnesene", "title"),
         "vessel_type": ("in shake flask cultivation", "record page summary"),
         "titre_g_l": ("maximal final titers of 4mg/L", "record page summary; 4 mg/L = 0.004 g/L"),
         "outcome": ("maximal final titers of 4mg/L", "record page summary"),
         "outcome_quote": ("maximal final titers of 4mg/L using -farnesene synthase from Malus domestica",
                           "record page summary")}, parent_id=s2, reason="seed")
    F.insert(db, "run", {"target_molecule": "farnesene", "vessel_type": "stirred_tank",
        "mode": "fed_batch", "titre_g_l": 0.170, "outcome": "low_yield",
        "outcome_quote": "final titers could be raised up 170mg/L in fed-batch fermentations",
        "curator_note": "170 mg/L converted to 0.17 g/L. No working volume is given, so the scale is "
                        "unknown and no pair can be formed."},
        {"target_molecule": ("farnesene", "title"),
         "vessel_type": ("fed-batch fermentations with RQ-controlled exponential feeding",
                         "record page summary"),
         "mode": ("fed-batch fermentations", "record page summary"),
         "titre_g_l": ("final titers could be raised up 170mg/L",
                       "record page summary; 170 mg/L = 0.17 g/L"),
         "outcome": ("final titers could be raised up 170mg/L", "record page summary"),
         "outcome_quote": ("final titers could be raised up 170mg/L in fed-batch fermentations",
                           "record page summary")}, parent_id=s2, reason="seed")

    # ---- 3. The industrial end of the ladder, with no titre, because none is quotable. ----
    p3 = F.insert(db, "paper", {
        "identifier": "https://sim.confex.com/sim/2016/webprogram/Paper32910.html", "doi": None,
        "title": "From laboratory to wings: Biobased production of farnesene",
        "year": 2016, "source_type": "journal", "open_access": 1,
        "licence": "conference abstract", "text_mining_ok": 1}, {}, reason="seed")
    s3 = F.insert(db, "strain", {"strain_name": "Amyris commercial farnesene strain (not named)",
                                 "host_species": "Saccharomyces_cerevisiae"},
        {"strain_name": ("the flagship molecule farnesene (Biofene\u00ae)", "abstract"),
         "host_species": ("engineered S. cerevisiae", "abstract")}, parent_id=p3, reason="seed")
    F.insert(db, "run", {"target_molecule": "farnesene", "vessel_type": "bubble_column",
        "vessel_volume_l": 200000.0, "mode": "not_stated", "outcome": "not_stated",
        "outcome_quote": "commercial production scale of 200 m3 bubble column reactors",
        "curator_note": "Industrial scale, recorded with NO titre, because this abstract gives none. "
                        "A 2025 paper's introduction reports 130 g/L for S. cerevisiae farnesene, and "
                        "the primary source (Meadows et al., Nature 2016) states '>15% farnesene by "
                        "volume' instead, which cannot be converted to g/L without a density. Both are "
                        "stored as reported values and neither is used as this run's titre."},
        {"target_molecule": ("farnesene", "abstract"),
         "vessel_type": ("200 m3 bubble column reactors", "abstract"),
         "vessel_volume_l": ("commercial production scale of 200 m3 bubble column reactors",
                             "abstract; 200 m3 = 200,000 L"),
         "outcome_quote": ("commercial production scale of 200 m3 bubble column reactors", "abstract")},
        parent_id=s3, reason="seed")
    ind = db.execute("SELECT id FROM run WHERE strain_id=?", (s3,)).fetchone()[0]
    F.add_reported_value(db, "run", ind, "titre_g_l", "130",
                         "enabled a \u03b2-farnesene titer of 130 g/L after two weeks fermentation",
                         "PMC12657309 introduction, citing its ref 7 (second-hand)")
    F.add_reported_value(db, "run", ind, "titre_g_l", ">15% by volume",
                         "broth that reaches >15% farnesene by volume",
                         "Meadows et al., Nature 2016, abstract (primary, different unit)")

    # ---- The screening log: every paper looked at, kept or rejected. ----
    for ident, title, dec, why, note in [
        ("PMC12657309", "Combinatorial engineering ... Yarrowia lipolytica",
         "kept_no_pair", "pair_but_mode_differs",
         "Flask batch vs tank fed-batch. Usable only if the mode is matched."),
        ("https://research.chalmers.se/en/publication/229618",
         "Production of farnesene and santalene ... RQ-controlled feed",
         "kept_no_pair", "no_volume_reported", "No working volume on the record page."),
        ("https://sim.confex.com/sim/2016/webprogram/Paper32910.html",
         "From laboratory to wings", "kept_no_pair", "no_titre_reported",
         "Gives the 200 m3 scale but no titre."),
        ("PMID:33683134", "alpha-Farnesene in S. cerevisiae, flask then 5 L fed-batch",
         "rejected", "no_full_text",
         "PubMed refused twice through the fetching service. Flask 1477.2 mg/L and 10.4 g/L in a "
         "5 L fed-batch are quoted in search results; both modes must be checked before use."),
        ("PMC8968663", "Isophytol from microbial fermented farnesene (55.4 g/L)",
         "rejected", "no_full_text", "Title and conditions not yet read; titre quoted second-hand."),
    ]:
        F.screen_paper(db, ident, dec, why, title=title, note=note)
    return db

if __name__ == "__main__":
    db = main()
    print("RUNS")
    for r in db.execute("""SELECT p.identifier, s.strain_name, r.scale_class, r.mode, r.titre_g_l
                           FROM run r JOIN strain s ON s.id=r.strain_id JOIN paper p ON p.id=s.paper_id
                           ORDER BY r.id"""):
        print(f"  {r['identifier'][:26]:26} {r['strain_name'][:22]:22} {r['scale_class']:10} "
              f"{r['mode']:11} {str(r['titre_g_l'] if r['titre_g_l'] is not None else '-'):>9} g/L")
    print("\nPAIRS")
    ps = F.pairs(db)
    if not ps: print("  none")
    for x in ps:
        print(f"  {x['strain_name']}: {x['small_volume_l']} L ({x['small_mode']}) -> "
              f"{x['large_volume_l']} L ({x['large_mode']})  titre x{x['titre_ratio']}  "
              f"**{x['mode_status']}**")
    print("\n  clean same-mode pairs:", len(F.pairs(db, 'same_mode')))
    print("  unlabelled confounded pairs (must be 0):", F.check_all_pairs(db))
    print("\nDISAGREEMENTS")
    for d in F.disagreements(db):
        print(f"  {d['table_name']} {d['row_id']} {d['field']}: {d['vals']}")
    y = F.yield_rate(db)
    print(f"\nYIELD RATE: {y['papers_with_usable_pair']} of {y['papers_examined']} papers "
          f"gave a usable same-mode pair = {y['rate']}")
    for b in y['by_reason']:
        print(f"    {b['decision']:18} {b['reason']:24} {b['n']}")
