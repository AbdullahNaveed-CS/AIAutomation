# Builds the finished site into "website". Run: python build.py   (no extra packages needed)
import base64, json, os, re, shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)))
read = lambda f: open(f, encoding='utf-8').read()
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
safe = lambda s: re.sub(r'//# sourceMappingURL\S*', '', s).replace('</script', '<\\/script')
font = lambda name, file, extra='': f"@font-face{{font-family:{name};{extra}font-display:swap;src:url(data:font/woff2;base64,{b64('vendor/' + file)}) format('woff2')}}"
SUPA_URL = 'https://itsauorkwqiebkucnywa.supabase.co'
SUPA_KEY = 'sb_publishable_fH5_EcYScCdbr5EHcVSrWQ_MvTWBvEw'  # the public key, made to be used in websites

std = read('vendor/skulpt-stdlib.js')
files = json.loads(std[std.index('{'):std.rindex('}') + 1])['files']
keep = {k: v for k, v in files.items() if k in ('src/lib/random.js', 'src/lib/math.js', 'src/builtin/this.py', 'src/builtin/sys.js')}
python = safe(read('vendor/skulpt.min.js') + '\nSk.builtinFiles=' + json.dumps({'files': keep}) + ';')
text = safe(''.join(read(f'src/{n}.js') for n in ('logo', 'lessons', 'more', 'more2', 'questions', 'videos')))
page = read('src/page.html')
for mark, value in (('/*ANTON*/', font('Anton', 'anton-latin-400-normal.woff2')), ('/*FONT*/', font('Lexend', 'lexend-latin-wght-normal.woff2', 'font-weight:100 900;')), ('/*LESSONS*/', text), ('/*SKULPT*/', python)):
    page = page.replace(mark, value)
kind = {'mp4': 'video/mp4', 'webp': 'image/webp', 'mp3': 'audio/mpeg'}
inline = {n: f"data:{kind[n.split('.')[-1]]};base64,{b64('media/' + n)}" for n in sorted(os.listdir('media')) if n != 'hero.mp4'}
inline['hero.mp4'] = inline['hero-small.mp4']
os.makedirs('website/media', exist_ok=True)
# index.html is the online site with login. offline.html is one file with everything inside, and gives no ticks or certificates.
for name, offline in (('index.html', False), ('offline.html', True)):
    head = f"const OFFLINE = {str(offline).lower()}, HOSTED = {str(not offline).lower()};\nconst SUPA_URL = '{'' if offline else SUPA_URL}', SUPA_KEY = '{'' if offline else SUPA_KEY}';\nconst MEDIA = {json.dumps(inline) if offline else '{}'};\n"
    out = page.replace('const LOGO=', head + 'const LOGO=', 1).replace('/*SUPA*/', '' if offline else safe(read('vendor/supabase.js')), 1)
    open('website/' + name, 'w', encoding='utf-8').write(out); print(name, len(out) // 1024, 'KB')
for n in os.listdir('media'): shutil.copy('media/' + n, 'website/media/' + n)
