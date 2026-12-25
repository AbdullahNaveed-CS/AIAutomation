"""python run.py sample   practice data, no internet needed
python run.py all      real data: download, train, plan, website
python run.py daily    new river and rain forecast, new plan (keeps the maps)
Another district: set DISTRICT=muzaffargarh first."""
import sys

from flood import export, impact, plan, risk


def main():
    what = sys.argv[1] if len(sys.argv) > 1 else ""
    if what == "sample":
        from flood import sample
        sample.main()
    elif what in ("all", "daily"):
        from flood import collect, grid
        collect.main(maps=what == "all")
        if what == "all":
            grid.main()
            collect.places()
        collect.finish()
    else:
        raise SystemExit(__doc__)
    risk.main()
    impact.main()
    plan.main()
    export.main()


if __name__ == "__main__":
    main()
