"""Reads settings/<district>.toml. Choose the district with the setting DISTRICT (default: dadu)."""
import os
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DISTRICT = os.getenv("DISTRICT", "dadu")
S = tomllib.loads((ROOT / "settings" / f"{DISTRICT}.toml").read_text(encoding="utf-8"))
RAW, MADE, SITE = ROOT / "data" / "raw", ROOT / "data" / "made", ROOT / "website" / "data"
HELP, TEHSILS = S["help"], S["tehsil"]
KEYS = [t["key"] for t in TEHSILS]
LEVELS = ["normal", "high", "very high", "extreme"]     # river levels: under 2, 2, 5 and 20-year floods
RETURN_YEARS = (2, 5, 20)
DAYS = 7
SEED = 42
