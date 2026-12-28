"""Checks this project. Run: python tools/check.py   (no extra packages needed)

1. Every workflow file opens and its connections point to real steps
2. Every link and picture in the README files exists
3. No secret keys or personal email addresses are inside
"""
import json, pathlib, re, subprocess, sys
from urllib.parse import unquote

ROOT = pathlib.Path(__file__).resolve().parent.parent
problems = []
files = [ROOT / f for f in subprocess.run(['git', 'ls-files', '-z'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split('\0') if f and (ROOT / f).is_file()]
name = lambda f: f.relative_to(ROOT).as_posix()

# the flood project keeps map data and the seizure project keeps its lock in JSON files, not workflows
workflows = [f for f in files if f.suffix == '.json' and not name(f).startswith(('flood-decision-system/', 'seizure-finder/'))]
for f in workflows:
    try:
        flow = json.loads(f.read_text(encoding='utf-8'))
    except ValueError as e:
        problems.append(f'{name(f)}: not valid JSON ({e})'); continue
    if not (isinstance(flow, dict) and 'nodes' in flow and 'connections' in flow):
        continue  # a data file, not an automation workflow
    steps = {n['name'] for n in flow['nodes']}
    if not steps:
        problems.append(f'{name(f)}: no steps inside')
    for start, kinds in flow.get('connections', {}).items():
        ends = [c['node'] for outs in kinds.values() for out in outs for c in out or []]
        problems += [f'{name(f)}: connection to a missing step "{s}"' for s in [start, *ends] if s not in steps]

pages = [f for f in files if f.suffix == '.md']
for f in pages:
    text = f.read_text(encoding='utf-8')
    heads = {re.sub(r'[^\w\- ]', '', h.lower()).strip().replace(' ', '-') for h in re.findall(r'^#+ (.+)$', text, re.M)}
    for link in re.findall(r'(?:src="|href="|\]\()([^")\s]+)', text):
        if link.startswith('#'):
            if link[1:] not in heads: problems.append(f'{name(f)}: no heading for {link}')
        elif not re.match(r'\w+:', link) and not (f.parent / unquote(link.split('#')[0])).exists():
            problems.append(f'{name(f)}: missing file {link}')

SECRETS = {
    'Google key': r'AIza[0-9A-Za-z_-]{35}', 'OpenAI key': r'\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}', 'GitHub token': r'\bgh[pousr]_[A-Za-z0-9]{36}',
    'Telegram bot token': r'\b\d{8,10}:AA[A-Za-z0-9_-]{33}', 'Supabase secret key': r'sb_secret_[A-Za-z0-9_-]{10,}', 'private key': r'-----BEGIN [A-Z ]*PRIVATE KEY-----',
    'NASA FIRMS key': r'(?i)map_?key["\'\s:=\\]{1,8}[0-9a-f]{32}\b', 'NREL key': r'api_key(?:=|"[^"]{0,20}")[A-Za-z0-9]{40}\b',
    'personal email': r'[A-Za-z0-9._%+-]+@(?:gmail|yahoo|hotmail|outlook)\.com',
}
for f in files:
    if f.suffix in ('.json', '.md', '.py', '.sql', '.yml') or 'skill-up-youth/src' in name(f):
        text = f.read_text(encoding='utf-8')
        # say where, never print the value
        problems += [f'{name(f)}:{text[:m.start()].count(chr(10)) + 1}: looks like a {kind}' for kind, rule in SECRETS.items() for m in re.finditer(rule, text)]

print(f'Checked {len(workflows)} workflows, {len(pages)} pages and {len(files)} files.')
print('\n'.join(problems) or 'Everything is fine.')
sys.exit(bool(problems))
