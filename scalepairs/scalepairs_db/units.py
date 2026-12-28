"""Unit conversions. Nothing is converted without the number it needs; we return None instead."""
from .schema import MOLECULES, FIELDS

RULES = FIELDS["scale_class_rule"]

def mg_l_to_g_l(x):  return None if x is None else x / 1000.0
def g_l_to_mg_l(x):  return None if x is None else x * 1000.0

def g_l_to_mmol_l(g_per_l, molecule):
    mm = (MOLECULES.get(molecule) or {}).get("molar_mass_g_per_mol")
    if g_per_l is None or not mm: return None
    return g_per_l / mm * 1000.0

def pct_of_theoretical(yield_g_per_g, molecule):
    """Only computed when the molecule has a sourced theoretical maximum."""
    m = MOLECULES.get(molecule) or {}
    mx, src = m.get("theoretical_yield_g_per_g_glucose"), m.get("theoretical_yield_source")
    if yield_g_per_g is None or not mx or not src: return None
    return yield_g_per_g / mx * 100.0

def scale_class(working_volume_l, vessel_volume_l=None):
    v = working_volume_l if working_volume_l is not None else vessel_volume_l
    if v is None: return "unknown"
    if v < 0.5:   return "flask"
    if v <= 50:   return "bench"
    if v <= 5000: return "pilot"
    return "industrial"

def derived_rate(titre_g_l, run_length_h):
    if titre_g_l is None or not run_length_h: return None
    return titre_g_l / run_length_h
