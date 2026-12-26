"""Draws the moving pictures of this project. Run: python tools/pictures.py   (no extra packages needed)

Every picture is one small SVG file that moves by itself on GitHub. People who switch movement off on their device see a still picture.
"""
import math, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAVY, YELLOW, CORAL, TEAL, BLUE, PINK, SOFT = '#0a2252', '#ffcb47', '#ff7d69', '#5fd0c3', '#8db4ff', '#ffa8c5', '#c9d8ff'
FONT = "font-family='Segoe UI,Helvetica Neue,Arial,sans-serif'"
CSS = """@media(prefers-reduced-motion:reduce){*{animation:none!important}.m{display:none}}
.o{transform-box:fill-box;transform-origin:center}.w1{animation:w 9s linear infinite}.w2{animation:w 6s linear infinite}@keyframes w{to{transform:translateX(-160px)}}
.t{animation:t 2.6s ease-in-out infinite alternate}@keyframes t{to{opacity:.2}}.u{animation:u 3.6s ease-in-out infinite}@keyframes u{50%{transform:translateY(-9px)}}
.p{animation:p 1.7s ease-in-out infinite}@keyframes p{50%{transform:scale(1.13)}}.r{animation:r 2.8s ease-out infinite}@keyframes r{from{transform:scale(.3);opacity:.9}to{transform:scale(2.6);opacity:0}}
.l{stroke-dasharray:7 11;animation:d 1.3s linear infinite}@keyframes d{to{stroke-dashoffset:-36}}.v{transform-box:fill-box;transform-origin:50% 100%;animation:v 2.4s ease-in-out infinite alternate}@keyframes v{from{transform:scaleY(.35)}}
.e{stroke-dasharray:1;animation:e 4.4s linear infinite}@keyframes e{0%{stroke-dashoffset:1}60%,88%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}.k{animation:k 6s ease-in-out infinite}@keyframes k{0%,12%{opacity:0;transform:translateY(16px)}20%,88%{opacity:1;transform:none}100%{opacity:0}}
.z{transform-box:fill-box;transform-origin:center;animation:z 26s linear infinite}@keyframes z{to{transform:rotate(360deg)}}""".replace('\n', '')
defs = ("<defs><linearGradient id='sky' x2='0' y2='1'><stop stop-color='#071a42'/><stop offset='.5' stop-color='#1b3a86'/><stop offset='.8' stop-color='#a4527c'/><stop offset='1' stop-color='#ff8f6b'/></linearGradient>"
        "<radialGradient id='sun'><stop stop-color='#ffe39a'/><stop offset='.45' stop-color='#ffcb47'/><stop offset='1' stop-color='#ffcb47' stop-opacity='0'/></radialGradient></defs>")
BRAIN = 'M20 78C2 66 6 38 28 34 32 10 66 2 84 16 104 2 138 8 144 30 168 32 176 58 162 74 164 94 142 104 126 96 116 112 92 110 86 98 70 110 44 106 40 92 30 92 22 88 20 78Z'
FOLDS = 'M46 40q16-8 22 8t20 4M92 30q16 4 10 20t18 14M36 66q18-6 24 8t24 0M112 66q14-10 30 2M84 98q-2-14 10-20'
late = lambda s: f"style='animation-delay:{-s:.2f}s'"


def svg(w, h, label, inner, css=''):
    return (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' role='img' aria-label='{label}'><style>{CSS}{css}</style>{defs}<clipPath id='c'><rect width='{w}' height='{h}' rx='20'/></clipPath>"
            f"<g clip-path='url(#c)' stroke-linecap='round' stroke-linejoin='round'>{inner}</g></svg>")


def stars(n, w, h, seed=3):
    out = ''
    for i in range(n):
        x, y = (i * 197 + seed * 61) % w, (i * i * 37 + seed * 29) % h; out += f"<circle cx='{x}' cy='{y}' r='{1.2 + i % 3 * .6:.1f}' fill='#fff' opacity='.8' {late(i * .7)}{' class=' + chr(39) + 't' + chr(39) if i % 2 else ''}/>"
    return out


def water(y, h, w=1280):
    band = lambda y, a: f"M-20 {y}" + f"q40-{a} 80 0t80 0" * (w // 160 + 3) + f"V{h}H-20z"
    return f"<path class='w1' fill='#4a8cc4' d='{band(y, 11)}'/><path class='w2' fill='#1d4c96' d='{band(y + 14, 9)}'/>"


def brain(x, y, s, extra=''):
    return f"<g transform='translate({x} {y}) scale({s})'><g class='o p'><path d='{BRAIN}' fill='#ffb3a6' stroke='{NAVY}' stroke-width='4'/><path d='{FOLDS}' fill='none' stroke='#c25a49' stroke-width='4'/></g>{extra}</g>"


def eeg(x0, x1, y, amp=16, f=lambda u: .3, step=4):
    pts = []
    for x in range(x0, x1 + 1, step):
        u = (x - x0) / (x1 - x0); a = x * .21; pts.append(f"{x} {y - amp * f(u) * (math.sin(a) + .5 * math.sin(2 * a + .6) + .3 * math.sin(3.3 * a)):.1f}")
    return 'M' + 'L'.join(pts)


def banner(folder, title, line, scene, color=SOFT):
    size = 66 if len(title) < 20 else 50
    head = f"<rect width='1280' height='300' fill='url(#sky)'/>{stars(26, 1280, 190, len(title))}"
    text = f"<g {FONT}><text x='56' y='132' font-size='{size}' fill='#fff' font-weight='800' letter-spacing='-1'>{title}</text><text x='58' y='180' font-size='25' fill='#eaf1ff'>{line}</text></g>"
    (ROOT / folder / 'pictures').mkdir(parents=True, exist_ok=True)
    (ROOT / folder / 'pictures/banner.svg').write_text(svg(1280, 300, f'{title}. {line}', head + scene + text), encoding='utf-8', newline='\n')


ground = "<path fill='#5a2c4e' d='M0 262q220-26 460-6t460-6 360 4v50H0z'/><path fill='#a86a48' d='M0 276q320-12 640 0t640-2v30H0z'/>"

# ---- clinic: a message comes in, the heart line runs, the ambulance passes
banner('healthcare-ai', 'Healthcare AI', 'Books clinic visits by text or voice', ground +
       "<g transform='translate(800 96)'><rect width='150' height='180' fill='#eef3ff'/><rect x='106' width='44' height='180' fill='#c3d0f2'/><rect x='-10' y='-16' width='170' height='20' fill='#ff7d69'/><circle cx='54' cy='46' r='27' fill='#e0483e'/><path d='M54 30v32M38 46h32' stroke='#fff' stroke-width='11'/><path d='M8 100h24l8-20 14 44 10-24h34' fill='none' stroke='#c3d0f2' stroke-width='6'/><path class='e' pathLength='1' d='M8 100h24l8-20 14 44 10-24h34' fill='none' stroke='#e0483e' stroke-width='6'/><rect x='36' y='136' width='36' height='44' fill='#24478f'/></g>"
       "<g transform='translate(1010 40)'><rect width='126' height='230' rx='18' fill='#0a2252'/><rect x='9' y='10' width='108' height='208' rx='11' fill='#dfe8ff'/><g class='k'><rect x='18' y='26' width='66' height='26' rx='13' fill='#5fd0c3'/></g><g class='k' style='animation-delay:.7s'><rect x='40' y='62' width='68' height='26' rx='13' fill='#8db4ff'/></g><g class='k' style='animation-delay:1.4s'><rect x='18' y='98' width='80' height='26' rx='13' fill='#5fd0c3'/></g><g class='k' style='animation-delay:2.1s'><rect x='24' y='140' width='78' height='58' rx='10' fill='#fff'/><path d='M44 170l12 12 24-28' fill='none' stroke='#0c9c8f' stroke-width='9'/></g></g>"
       "<path class='l' d='M960 120Q985 80 1006 100' fill='none' stroke='#5fd0c3' stroke-width='4'/>"
       "<g class='m'><animateTransform attributeName='transform' type='translate' values='-150 0;1420 0' dur='11s' repeatCount='indefinite'/><g transform='translate(0 238)'><path d='M0 0h74v38H0zM74 12h22l14 16v10H74z' fill='#fff'/><path d='M24 9v20M14 19h20' stroke='#e0483e' stroke-width='7'/><path d='M80 17h13l8 10H80z' fill='#8db4ff'/><circle class='t' cx='60' cy='-4' r='6' fill='#ff7d69'/><circle cx='22' cy='40' r='9' fill='#0a2252'/><circle cx='88' cy='40' r='9' fill='#0a2252'/></g></g>")

# ---- data: a file flies into the chat, bars grow, the line is drawn
bars = ''.join(f"<rect class='v' x='{880 + i * 46}' y='{232 - h}' width='32' height='{h}' rx='6' fill='{c}' {late(i * .55)}/>" for i, (h, c) in enumerate([(60, BLUE), (96, TEAL), (78, YELLOW), (128, CORAL), (104, PINK), (156, TEAL)]))
banner('data-and-messaging-agents', 'Data and messaging agents', 'Send a file in a chat, get a full report back', water(270, 310) +
       f"<rect x='856' y='46' width='320' height='206' rx='18' fill='#0a2252' opacity='.82'/>{bars}<path class='e' pathLength='1' d='M896 176l46-34 46 14 46-46 46 18 46-52' fill='none' stroke='#fff' stroke-width='6'/>"
       "<g class='m'><animateMotion dur='4.4s' repeatCount='indefinite' path='M730 262Q770 150 862 110' keyPoints='0;1;1' keyTimes='0;.7;1' calcMode='linear'/><animate attributeName='opacity' values='1;1;0;0' keyTimes='0;.62;.7;1' dur='4.4s' repeatCount='indefinite'/><g transform='translate(-24 -30)'><path d='M0 0h32l16 16v44H0z' fill='#fff'/><path d='M10 26h28M10 38h28M10 50h18' stroke='#5fd0c3' stroke-width='5'/></g></g>"
       "<g transform='translate(1204 70)'><g class='u'><path d='M-10-14h46v40H12L-2 40V26h-8z' fill='#ffcb47'/><path d='M0 0h26M0 12h16' stroke='#0a2252' stroke-width='5'/></g></g>")

# ---- solar: the sun turns, light runs into the house, letters become visits
panels = ''.join(f"<path class='t' {late(i * .5)} fill='#8db4ff' d='M{906 + (i % 4) * 44 - (i // 4) * 12} {128 + (i // 4) * 30}h36l{-4 + (i % 4) * 2} 24h-38z'/>" for i in range(8))
banner('solar-automation', 'Solar automation', 'An inbox that answers, estimates and books by itself',
       "<circle class='o p' cx='1110' cy='96' r='112' fill='url(#sun)'/><g transform='translate(1110 96)'><g class='z'><path d='M0-78v-18M0 78v18M-78 0h-18M78 0h18M-55-55l-13-13M55 55l13 13M-55 55l-13 13M55-55l13-13' stroke='#ffe39a' stroke-width='8'/></g><circle r='46' fill='#ffcb47'/></g>" + ground +
       f"<g><path fill='#ffe1c2' d='M890 186h182v90H890z'/><path fill='#e8b592' d='M1024 186h48v90h-48z'/><path fill='#0a2252' d='M866 190l34-72h174l24 72z'/>{panels}<path fill='#7a3a5a' d='M950 226h32v50h-32z'/><path class='t' fill='#ffcb47' d='M906 212h28v26h-28zM998 212h20v26h-20z'/></g>"
       "<path class='l' d='M1072 122L1010 150M1078 134l-50 22' stroke='#ffe39a' stroke-width='5'/>"
       + ''.join(f"<g class='m'><animateMotion dur='6s' begin='{-i * 2}s' repeatCount='indefinite' path='M620 236Q740 190 884 236'/><animate attributeName='opacity' values='0;1;1;0' dur='6s' begin='{-i * 2}s' repeatCount='indefinite'/><rect x='-24' y='-16' width='48' height='32' rx='5' fill='#fff'/><path d='M-24-14L0 4l24-18' fill='none' stroke='#ff7d69' stroke-width='4'/></g>" for i in range(3))
       + "<g transform='translate(1146 188)'><g class='u'><rect width='84' height='78' rx='10' fill='#fff'/><path d='M0 22V10A10 10 0 0 1 10 0h64a10 10 0 0 1 10 10v12z' fill='#ff7d69'/><path class='e' pathLength='1' d='M24 48l13 13 24-27' fill='none' stroke='#0c9c8f' stroke-width='9'/></g></g>")

# ---- study: a plane flies round the globe to the graduation cap
banner('study-abroad-consultancy', 'Study abroad consultancy', 'From a student form to matched universities', water(272, 310) +
       "<g transform='translate(960 156)'><circle r='92' fill='#2f6fb4'/><path d='M-60-52q30-22 52-8t-6 34-40 6zM10-10q36-16 52 6t-12 52-34-16zM-64 26q24-10 36 8t-16 32z' fill='#5fd0c3'/><ellipse rx='92' ry='30' fill='none' stroke='#fff' stroke-opacity='.4' stroke-width='2'/><ellipse rx='36' ry='92' fill='none' stroke='#fff' stroke-opacity='.4' stroke-width='2'/></g>"
       "<path id='way' class='l' d='M832 226C800 40 1040-10 1140 128' fill='none' stroke='#ffa8c5' stroke-width='4'/>"
       "<g><animateMotion dur='7s' repeatCount='indefinite' rotate='auto' path='M832 226C800 40 1040-10 1140 128'/><path fill='#fff' d='M-30-6H22q20 0 26 7-8 6-26 6h-52z'/><path fill='#ffa8c5' d='M-6 2h20L-12 30h-12zM-30-4h11l-12-18h-9z'/></g>"
       "<g transform='translate(1150 176)'><g class='u'><path d='M-56 0L0-26 56 0 0 26z' fill='#0a2252' stroke='#fff' stroke-width='3'/><path d='M-32 14v28q32 20 64 0V14L0 28z' fill='#ff7d69'/><path d='M52 2v36' stroke='#ffcb47' stroke-width='4'/><circle cx='52' cy='42' r='7' fill='#ffcb47'/></g></g>")

# ---- seizure finder: waves run through a scanner into a glowing brain, and a doctor signs
storm = lambda u: .28 + 1.25 * math.exp(-((u - .5) / .13) ** 2)
wave = lambda y, a, c, w: f"<path d='{eeg(0, 800, y, a, lambda u: storm(u * 2 % 1))}' fill='none' stroke='{c}' stroke-width='{w}'/>"
banner('seizure-finder', 'Seizure finder', 'Brain waves in simple words, checked by a doctor',
       "<clipPath id='s'><rect x='690' y='50' width='250' height='200' rx='20'/></clipPath><rect x='690' y='50' width='250' height='200' rx='20' fill='#fffdf4'/><g clip-path='url(#s)'><rect x='770' y='50' width='92' height='200' fill='#ff7d69' opacity='.3'/><g transform='translate(620 0)'><g style='animation:q 9s linear infinite'>" + wave(98, 11, NAVY, 3) + wave(150, 16, '#d9432b', 4) + wave(204, 10, '#0c7f7a', 3) + "</g></g></g>"
       "<path class='l' d='M936 150h42' stroke='#5fd0c3' stroke-width='5'/>" +
       brain(984, 78, .98, f"<circle class='o r' cx='58' cy='68' r='16' fill='{CORAL}'/><circle class='o r' cx='58' cy='68' r='16' fill='{YELLOW}' {late(1.4)}/><circle class='o p' cx='58' cy='68' r='9' fill='{YELLOW}'/>") +
       "<g transform='translate(1196 206)'><g class='u'><circle r='40' fill='#0c7f7a' stroke='#fff' stroke-width='5'/><path class='e' pathLength='1' d='M-18 2l13 14 23-28' fill='none' stroke='#fff' stroke-width='10'/></g></g>")
f = ROOT / 'seizure-finder/pictures/banner.svg'; f.write_text(f.read_text(encoding='utf-8').replace('</style>', '@keyframes q{to{transform:translateX(-400px)}}</style>', 1), encoding='utf-8', newline='\n')

# ---- the brain lab in the city. It stands between the factory and the solar house
LAB = ("<!--lab--><style>.y{transform-box:fill-box;transform-origin:center;animation:y 1.7s ease-in-out infinite}@keyframes y{50%{transform:scale(1.12)}}.x{transform-box:fill-box;transform-origin:center;animation:x 2.8s ease-out infinite}@keyframes x{from{transform:scale(.3);opacity:.9}to{transform:scale(2.8);opacity:0}}</style>"
       "<g><path fill='#eef3ff' d='M738 460v-58a54 54 0 0 1 108 0v58z'/><path fill='#c3d0f2' d='M812 460v-105a54 54 0 0 1 34 47v58z'/><path fill='#0c7f7a' d='M734 400h116v11H734z'/><path fill='#24478f' d='M776 428h26v32h-26z'/><circle class='g' cx='792' cy='382' r='9' fill='#ffcb47'/>"
       f"<path d='M792 348v-16' stroke='#eef3ff' stroke-width='6'/><g transform='translate(738 256) scale(.62)'><g class='y'><path d='{BRAIN}' fill='#ffb3a6' stroke='#0a2252' stroke-width='5'/><path d='{FOLDS}' fill='none' stroke='#c25a49' stroke-width='5'/></g><circle class='x' cx='58' cy='66' r='16' fill='#ff7d69'/><circle class='y' cx='58' cy='66' r='9' fill='#ffcb47'/></g></g><!--/lab-->")
for n in ('banner', 'scene'):
    f = ROOT / f'pictures/{n}.svg'; s = re.sub(r'<!--lab-->.*?<!--/lab-->', '', f.read_text(encoding='utf-8'), flags=re.S)
    at = s.index("<g><path fill='#ffe1c2' d='M880 380"); f.write_text(s[:at] + LAB + s[at:], encoding='utf-8', newline='\n')

# ---- the way of a report in the seizure finder
BOX = [('A file', 'recording, PDF or photo', 40, 165, PINK), ('Software reads', 'suggests, never decides', 290, 165, YELLOW), ('Doctor checks', 'accepts or corrects', 539, 165, YELLOW), ('Signature', 'nothing goes out before', 789, 165, TEAL), ('Patient', 'Urdu or English', 1038, 95, BLUE), ('Family', 'if the patient agrees', 1038, 235, '#fff')]
paths = ['M242 165H290', 'M492 165H539', 'M741 165H789', 'M991 165C1025 165 1004 95 1038 95', 'M991 165C1025 165 1004 235 1038 235']
flow = f"<rect width='1280' height='330' rx='20' fill='{NAVY}'/><g {FONT}>" + ''.join(f"<path class='l' d='{d}' fill='none' stroke='#5fd0c3' stroke-width='3'/>" for d in paths) + ''.join(f"<rect x='{x}' y='{y - 46}' width='202' height='92' rx='14' fill='{c}'/><text x='{x + 101}' y='{y - 4}' font-size='21' fill='{NAVY}' font-weight='700' text-anchor='middle'>{a}</text><text x='{x + 101}' y='{y + 23}' font-size='16' fill='{NAVY}' text-anchor='middle'>{b}</text>" for a, b, x, y, c in BOX) + '</g>'
(ROOT / 'seizure-finder/pictures/flow.svg').write_text(svg(1280, 330, 'A file is read by the software, checked and signed by a doctor, and only then read by the patient and the family', flow), encoding='utf-8', newline='\n')

# ---- every diagram gets signals that travel along its lines
for f in sorted(ROOT.glob('*/pictures/*.svg')):
    s = re.sub(r"<g class='m sig'>.*?</g>", '', f.read_text(encoding='utf-8'), flags=re.S)
    if f.stem == 'banner': continue
    lines = re.findall(r"<path class='l' d='(M[^']+C[^']+|M[^']+H[^']+)'", s)
    if len(lines) < 3: continue
    x = lambda d: float(re.match(r'M(-?[\d.]+)', d)[1]); first, last = min(map(x, lines)), max(map(x, lines)); dots = ''
    for d in lines:
        k = (x(d) - first) / (last - first + 1) * .72; dots += f"<circle r='7' fill='{YELLOW}' opacity='0'><animateMotion dur='4.5s' repeatCount='indefinite' path='{d}' keyPoints='0;0;1;1' keyTimes='0;{k:.3f};{k + .2:.3f};1' calcMode='linear'/><animate attributeName='opacity' values='0;0;1;1;0;0' keyTimes='0;{k:.3f};{k + .01:.3f};{k + .19:.3f};{k + .2:.3f};1' dur='4.5s' repeatCount='indefinite'/></circle>"
    s = s.replace("<rect x=", f"<g class='m sig'>{dots}</g><rect x=", 1)
    if '.m{display:none}' not in s: s = s.replace('animation:none!important}}', 'animation:none!important}.m{display:none}}', 1)
    f.write_text(s, encoding='utf-8', newline='\n')


# ---- numbers that roll like an old counter
def roll(x, y, text, size, delay):
    out, w = '', size * .6
    for i, ch in enumerate(text):
        if not ch.isdigit(): out += f"<text x='{x}' y='{y}' font-size='{size}'>{ch}</text>"; x += w * 1.35; continue
        col = ''.join(f"<text x='{x}' y='{y - k * size * 1.2:.0f}' font-size='{size}'>{(int(ch) - k) % 10 if k else ch}</text>" for k in range(0, 9))
        out += f"<clipPath id='n{x:.0f}'><rect x='{x - 2:.0f}' y='{y - size * .84:.0f}' width='{w + 6:.0f}' height='{size * 1.0:.0f}'/></clipPath><g clip-path='url(#n{x:.0f})'><g style='animation:roll {1.5 + i * .35:.2f}s cubic-bezier(.2,.75,.2,1) {delay:.1f}s both'>{col}</g></g>"; x += w
    return out


NUMS = [('8', 'projects', CORAL), ('15', 'automations to import and run', YELLOW), ('120', 'free chapters that work offline', TEAL), ('26%', 'less error in one smoke test', BLUE)]
tiles = ''.join(f"<g transform='translate({i * 320} 0)'><rect width='320' height='190' fill='{c}'/></g>" for i, (_, _, c) in enumerate(NUMS)) + f"<g {FONT} fill='{NAVY}' font-weight='800'>" + ''.join(roll(32 + i * 320, 104, n, 84, .2 + i * .25) for i, (n, _, _) in enumerate(NUMS)) + "</g>" + f"<g {FONT} fill='{NAVY}' font-size='18' font-weight='600'>" + ''.join(f"<text x='34' y='148' transform='translate({i * 320} 0)'>{t}</text>" for i, (_, t, _) in enumerate(NUMS)) + '</g>'
tiles += ''.join(f"<g opacity='.35' transform='translate({250 + i * 320} 34)'><circle class='o r' r='14' fill='#fff' {late(i * .7)}/></g>" for i in range(4))
(ROOT / 'pictures/numbers.svg').write_text(svg(1280, 190, '8 projects, 15 automations to import and run, 120 free chapters that work offline, 26 percent less error in one saved smoke forecast test', tiles, f"@keyframes roll{{from{{transform:translateY({8 * 84 * 1.2:.0f}px)}}}}"), encoding='utf-8', newline='\n')

# ---- how every project works: five steps on one path
STEPS = [('Ask', 'a real question', CORAL, "<path d='M-14-10q0-16 15-16t15 14-15 16v8M1 24v1' fill='none' stroke='#0a2252' stroke-width='8'/>"),
         ('Collect', 'open data', TEAL, "<path d='M-22-18q22-12 44 0v36q-22 12-44 0zM-22-18q22 12 44 0M-22 0q22 12 44 0' fill='none' stroke='#0a2252' stroke-width='6'/>"),
         ('Test', 'against a simple rule', YELLOW, "<path class='v' d='M-18 20V0' stroke='#0a2252' stroke-width='9'/><path class='v' d='M0 20v-38' stroke='#0a2252' stroke-width='9'/><path class='v' d='M18 20V-8' stroke='#0a2252' stroke-width='9'/>"),
         ('Say', 'how sure it is', BLUE, "<path d='M-26 16a26 26 0 0 1 52 0' fill='none' stroke='#0a2252' stroke-width='7'/><g><animateTransform attributeName='transform' type='rotate' values='-55 0 16;40 0 16;10 0 16;40 0 16;-55 0 16' dur='5s' repeatCount='indefinite'/><path d='M0 16v-24' stroke='#d9432b' stroke-width='6'/></g>"),
         ('Decide', 'a person, always', PINK, "<circle cy='-12' r='12' fill='#0a2252'/><path d='M-24 26q2-24 24-24t24 24z' fill='#0a2252'/>")]
road = 'M128 96C250 20 270 172 384 96S520 20 640 96 780 172 896 96 1040 20 1152 96'
how = f"<rect width='1280' height='260' fill='{NAVY}'/>{stars(18, 1280, 250, 9)}<path d='{road}' fill='none' stroke='#24478f' stroke-width='10'/><path class='l' d='{road}' fill='none' stroke='{TEAL}' stroke-width='4'/>" + ''.join(f"<circle class='m' r='9' fill='{YELLOW}'><animateMotion dur='8s' begin='{-i * 2.67:.2f}s' repeatCount='indefinite' path='{road}'/></circle>" for i in range(3))
how += ''.join(f"<g transform='translate({128 + i * 256} 96)'><circle class='o r' r='34' fill='{c}' opacity='.5' {late(i * .55)}/><circle r='48' fill='{c}'/>{pic}</g><g {FONT} text-anchor='middle'><text x='{128 + i * 256}' y='192' font-size='27' font-weight='800' fill='#fff'>{a}</text><text x='{128 + i * 256}' y='222' font-size='18' fill='{SOFT}'>{b}</text></g>" for i, (a, b, c, pic) in enumerate(STEPS))
(ROOT / 'pictures/how.svg').write_text(svg(1280, 260, 'How every project works: ask a real question, collect open data, test against a simple rule, say how sure it is, and let a person decide', how), encoding='utf-8', newline='\n')

# ---- the river that runs between the parts of the page, and the last picture
boat = "<g class='m'><animateTransform attributeName='transform' type='translate' values='-80 {y};1360 {y}' dur='24s' repeatCount='indefinite'/><path fill='#7a3322' d='M-54-9Q0 7 58-19 44 16 7 17-40 16-54-9z'/><path stroke='#4a2a20' stroke-width='4' d='M5 2v-48'/><path fill='#fff6e2' stroke='#0a2252' stroke-width='1' d='M9-44q34 17 33 36L9-7z'/></g>"
(ROOT / 'pictures/river.svg').write_text(svg(1280, 74, 'A small boat sails on a river', boat.replace('{y}', '46') + water(50, 80)), encoding='utf-8', newline='\n')
end = f"<rect width='1280' height='230' fill='url(#sky)'/>{stars(30, 1280, 120, 5)}<circle class='o p' cx='1080' cy='150' r='90' fill='url(#sun)'/><path fill='#2a1f4d' d='M0 178q160-60 340-22t330-8 300 4 310-22v110H0z'/>{boat.replace('{y}', '196')}{water(196, 240)}<g {FONT}><text x='56' y='92' font-size='46' font-weight='800' fill='#fff'>The last decision is always yours</text><text x='58' y='130' font-size='22' fill='#eaf1ff'>Abdullah Naveed, Gujranwala, Pakistan</text></g>"
(ROOT / 'pictures/end.svg').write_text(svg(1280, 230, 'The last decision is always yours. Abdullah Naveed, Gujranwala, Pakistan', end), encoding='utf-8', newline='\n')

# ---- Lahore Smoke Watch: the real numbers stay, and the wind now carries smoke over them
f = ROOT / 'lahore-smoke-watch/pictures/banner.svg'; s = re.sub(r'<!--wind-->.*?<!--/wind-->', '', f.read_text(encoding='utf-8'), flags=re.S); h = float(re.search(r"viewBox='0 0 1280 (\d+)'", s)[1])
wind = "<!--wind--><style>.wd{stroke-dasharray:46 34;animation:wd 2.6s linear infinite}@keyframes wd{to{stroke-dashoffset:-160}}.pf{transform-box:fill-box;transform-origin:center;animation:pf 8s linear infinite}@keyframes pf{0%{transform:translate(0,0) scale(.4);opacity:0}20%{opacity:.5}100%{transform:translate(520px,-46px) scale(2.3);opacity:0}}</style><clipPath id='wc'><rect width='1280' height='HH' rx='20'/></clipPath><g clip-path='url(#wc)' fill='none' stroke-linecap='round'>".replace('HH', f'{h:.0f}')
wind += ''.join(f"<path class='wd' d='M-40 {y}q160-26 320 0t320 0 320 0 320 0 320 0' stroke='#8db4ff' stroke-opacity='.28' stroke-width='4' {late(i * .8)}/>" for i, y in enumerate((h * .2, h * .62, h * .9))) + ''.join(f"<circle class='pf' cx='{690 + i % 3 * 26}' cy='{h * .72 + i % 2 * 22:.0f}' r='30' fill='#b9a4c4' stroke='none' {late(i * 1.33)}/>" for i in range(6)) + "</g><!--/wind-->"
f.write_text(s.replace('</svg>', wind + '</svg>'), encoding='utf-8', newline='\n')
f = ROOT / 'lahore-smoke-watch/pictures/forecast.svg'; s = f.read_text(encoding='utf-8'); s = re.sub(r"\.g\{transform-origin:0 0;animation:.*?</style>", ".g{transform-origin:0 0;animation:g 6s cubic-bezier(.2,.8,.3,1) infinite}@keyframes g{0%{transform:scaleX(.04)}28%,94%{transform:none}100%{transform:scaleX(.04)}}</style>", s, flags=re.S); f.write_text(s, encoding='utf-8', newline='\n')

# ---- one more button, like the others
b = (ROOT / 'pictures/button-flood.svg').read_text(encoding='utf-8'); b = b.replace('Try the flood demo', 'See the brain project').replace("textLength='164'", "textLength='186'").replace("width='238'", "width='260'").replace('0 0 238 52', '0 0 260 52').replace('M198 26', 'M220 26').replace('#24307a', '#c23a25'); (ROOT / 'pictures/button-brain.svg').write_text(b, encoding='utf-8', newline='\n')
print('All pictures are drawn.')
