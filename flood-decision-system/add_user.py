"""python add_user.py NAME ROLE      role: admin, official or volunteer. The password is asked for and not shown."""
import getpass
import sys

from flood.api import add_user

if len(sys.argv) != 3:
    raise SystemExit(__doc__)
try:
    add_user(sys.argv[1], sys.argv[2], getpass.getpass("Password (at least 10 characters): "))
except ValueError as e:
    raise SystemExit(str(e))
print("User added")
