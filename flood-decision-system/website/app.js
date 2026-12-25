{
const $ = i => document.getElementById(i), esc = Awam.esc, N = n => Math.round(n).toLocaleString('en-US'), about = n => N(n >= 100000 ? Math.round(n / 1000) * 1000 : n >= 1000 ? Math.round(n / 100) * 100 : n), pc = x => Math.round(x * 100) + '%';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const day = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', o); };
const when = s => { const d = new Date(s); return isNaN(d) ? '' : d.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
const ic = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${x}</svg>`;
const I = { home: ic('<path d="M3 11 12 3l9 8M5 10v10h14V10"/><path d="M8 16q2-2 4 0t4 0"/>'), river: ic('<path d="M2 8q2.5-3 5 0t5 0 5 0 5 0M2 14q2.5-3 5 0t5 0 5 0 5 0M2 20q2.5-3 5 0t5 0 5 0 5 0"/>'), water: ic('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), people: ic('<circle cx="9" cy="7" r="3.2"/><path d="M3 20v-2q0-5 6-5t6 5v2M16 4.5a3 3 0 0 1 0 5.6M18 14q3.2 1 3.2 4v2"/>'), losses: ic('<path d="M5 21 9 3h6l4 18M12 6v2M12 11v2M12 16v2"/><path d="m2 13 20-3" stroke-dasharray="2 3"/>'), plan: ic('<path d="M3 20 12 5l9 15zM12 5V2M9.5 20l2.5-5 2.5 5"/>'), reports: ic('<path d="M4 4h16v12H10l-5 4v-4H4zM12 7v3M12 13h.01"/>'), trust: ic('<path d="M12 3 4 6v6q0 6 8 9 8-3 8-9V6zM8.5 12l2.5 2.5L16 9.5"/>'), public: ic('<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2M10 7h4M10 10h4"/>'),
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4v16l13-8z"/></svg>', stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', boat: ic('<path d="M2 14h20q-2 6-8 6H9q-5 0-7-6zM11 14V3l7 8h-7"/>'), tent: ic('<path d="M2 20 12 5l10 15zM12 20v-6"/>'), camp: ic('<path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6"/>'), med: ic('<path d="M4 8h16v12H4zM9 8V5h6v3M12 11v6M9 14h6"/>'), road: ic('<path d="M7 21 10 3M17 21 14 3M4 9l16 6M4 15l16-6"/>'), help: ic('<path d="M8 13V5a1.6 1.6 0 0 1 3.200 0v6M11.200 10V3.800a1.600 1.600 0 0 1 3.200 0V11M14.400 11V6a1.600 1.600 0 0 1 3.200 0v8q0 7-6 7-4 0-5.500-3.500L4 13.500q1.800-1.800 4 .5"/>') };
const PAGES = [['home', 'Today', 'Today'], ['river', 'River and rain', 'River'], ['water', 'Where water goes', 'Water'], ['people', 'Who is in danger', 'People'], ['losses', 'What we may lose', 'Losses'], ['plan', 'Relief plan', 'Plan'], ['reports', 'Field reports', 'Reports'], ['trust', 'Can we trust it', 'Trust'], ['public', 'Urdu page', 'Urdu']];
const LEVEL = [['Normal', '#5fa9d6', 'The river stays in its bed.'], ['High', '#e9b44c', 'It comes once in 2 years on average. Watch it.'], ['Very high', '#e07a1e', 'It comes once in 5 years on average. Get ready.'], ['Extreme', '#c9341c', 'It comes once in 20 years on average. Move early.']];
let D, C, m, at = '', dayNow = 0, dayTo = 0, playing = false, P = null, asked = 0, res, closed = new Set(), refused = new Set(), shelters = [], reports = [], checks = [], logs = [], approved = null, notice = null, kind = 'road', lossKind = 'road', worker = null, touched = false;
const maps = {}; let model = null, scene = null;

const say = t => { document.querySelector('.toast')?.remove(); const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 4200); };
const count = (e, to, f = N) => { if (calm) return e.textContent = f(to); const t0 = performance.now(), from = +e.dataset.v || 0; e.dataset.v = to; const go = t => { const k = Math.min(1, (t - t0) / 1100), s = 1 - (1 - k) ** 3; e.textContent = f(from + (to - from) * s); if (k < 1 && +e.dataset.v === to) requestAnimationFrame(go); }; requestAnimationFrame(go); };
const lakh = n => n >= 100000 ? `${(n / 100000).toFixed(1)} lakh` : about(n);

async function load() {
  const get = async f => { const r = await fetch(f); if (!r.ok) throw Error(f); return r; };
  const [d, csv] = await Promise.all([get('data/district.json').then(r => r.json()), get('data/squares.csv').then(r => r.text())]); D = d;
  const [h, ...rows] = csv.trim().split('\n'), k = h.split(','), Q = rows.map(r => { const v = r.split(',').map(Number), o = {}; k.forEach((n, i) => o[n] = v[i]); o.d = [0, 1, 2, 3, 4, 5, 6].map(i => o['d' + i]); return o; });
  m = Planner.rows(D); const [W, H] = D.size, idx = new Map(Q.map(q => [q.y * W + q.x, q])), hos = Planner.hospitals(m, new Set()); m.V.forEach(v => v.hospital = isFinite(hos[v.i]) ? hos[v.i] : -1);
  const xs = m.V.map(v => v.x), ys = m.V.map(v => v.y);
  C = { D, m, Q, W, H, calm, sq: (x, y) => idx.get(Math.floor(y) * W + Math.floor(x)), live: [xs.slice().sort((a, b) => a - b)[Math.floor(xs.length * .05)] - 4, Math.min(...ys) - 5, Math.max(...xs) + 8, Math.max(...ys) + 6], ink: () => getComputedStyle(document.body).color };
  C.sum = i => Q.reduce((a, q) => a + q.people * q.d[i] / 100, 0); C.byDay = [0, 1, 2, 3, 4, 5, 6].map(C.sum);
  res = { ...D.resources };
}
const total = k => m.V.reduce((a, v) => a + v[k], 0), lev = f => D.scores.sizes.filter(s => f >= s).length;

/* ---------- days ---------- */
function days() {
  document.querySelectorAll('[data-days]').forEach(b => {
    b.innerHTML = `<button type="button" class="play" aria-label="Play the 7 days">${I.play}</button><div class="dayrow">${D.river_days.map((r, i) => `<button type="button" data-d="${i}" aria-label="${day(r[0], { weekday: 'long', day: 'numeric', month: 'long' })}">${day(r[0], { weekday: 'short' })}<b>${day(r[0], { day: 'numeric' })}</b></button>`).join('')}</div>`;
    b.querySelector('.play').onclick = () => play(!playing); b.querySelectorAll('[data-d]').forEach(q => q.onclick = () => { play(false); setDay(+q.dataset.d); });
  }); setDay(0, true);
}
function play(on) { playing = on; if (on && dayTo >= 6) { dayNow = 0; setDay(0, true); } document.querySelectorAll('.play').forEach(b => { b.innerHTML = on ? I.stop : I.play; b.setAttribute('aria-label', on ? 'Stop' : 'Play the 7 days'); }); playAt = performance.now(); }
let playAt = 0;
function setDay(i, jump) {
  dayTo = i; if (jump || calm) dayNow = i; document.querySelectorAll('[data-d]').forEach(q => q.setAttribute('aria-pressed', +q.dataset.d === i));
  const r = D.river_days[i], l = lev(r[1]); $('r-lev').textContent = LEVEL[l][0]; $('r-flow').textContent = `${about(r[1])} cubic metres of water each second`; $('r-rain').textContent = r[4] < 1 ? 'No rain' : `Rain: ${Math.round(r[4])} mm`;
  const wet = C.Q.filter(q => q.d[i] >= D.scores.line * 100), pe = wet.reduce((a, q) => a + q.people, 0);
  $('w-facts').innerHTML = `<div><b>${N(wet.length)} km²</b>of land may be under water</div><div><b>${about(C.byDay[i])}</b>people may be in danger</div>`;
  $('w-line').textContent = i === 0 ? 'Today the water is still in a small area' : `By ${day(r[0], { weekday: 'long' })}, water may cover ${N(wet.length)} square kilometres`;
}

/* ---------- pages ---------- */
function show(id) {
  if (!PAGES.some(p => p[0] === id)) id = 'home'; if (at === id) return; at = id; play(false);
  for (const [p] of PAGES) { const e = $(p); e.hidden = p !== id; e.classList.toggle('in', p === id); }
  document.querySelectorAll('nav button').forEach(b => { const on = b.dataset.p === id; on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); if (on && innerWidth < 861) b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
  scrollTo(0, 0); (opened[id] ||= (OPEN[id]?.(), true)); AGAIN[id]?.(); if (location.hash.slice(1) !== id) { try { history.replaceState(null, '', '#' + id); } catch { } }
  setTimeout(() => { for (const k in maps) { maps[k].dirty = true; maps[k].draw(); } }, 30);
}
const opened = {}, mapOf = (id, showing) => { const f = maps[id] = new FloodMap($(id), C); f.show = showing; return f; };
const info = (f, need) => (x, y, p, s) => {
  const v = m.V.reduce((a, b) => Math.hypot(b.x - x, b.y - y) < Math.hypot(a.x - x, a.y - y) ? b : a), q = C.sq(x, y), i = Math.round(dayTo);
  if (need && Math.hypot(v.x - x, v.y - y) * s < 26) return area(v.i);
  if (!q) return f.tip.hidden = true; f.mark = [q.x + .5, q.y + .5]; f.say(p, `<b>Near ${esc(v.name)}</b>${q.d[i]}% chance of water on ${day(D.river_days[i][0], { weekday: 'long' })}<br>${N(q.people)} people live in this square<br>Highest this week: ${q.lo}% to ${q.hi}%`);
};
const OPEN = {
  home() {
    const n = total('risk'), top = C.byDay.indexOf(Math.max(...C.byDay)), peak = D.river_days.reduce((a, r) => r[1] > a[1] ? r : a), cut = m.V.filter(v => v.hospital < 0).length;
    $('h-line').textContent = `People in ${D.district} who may be in danger this week`; count($('h-num'), n, about);
    $('h-sub').textContent = `That is about ${lakh(n)}. It could be as few as ${lakh(total('lo'))} or as many as ${lakh(total('hi'))}. Turn the model with your finger or mouse.`;
    $('doors').innerHTML = [['river', I.river, LEVEL[lev(peak[1])][0] + ' river', `Highest on ${day(peak[0], { weekday: 'long' })}`], ['losses', I.losses, `${cut} places cut off`, 'No dry road to a safe hospital'], ['people', I.people, D.tehsils[order()[0].i].name, 'This area has the most people in danger'], ['plan', I.plan, `${D.resources.camps} camps to open`, 'See where help should go first']].map(d => `<button type="button" data-go="${d[0]}">${d[1]}<b>${esc(d[2])}</b><span>${d[3]}</span></button>`).join('');
    const go = () => { try { model = new Model3D($('model'), C); if (!calm) setTimeout(() => at === 'home' && !touched && play(true), 1500); } catch (e) { flat(); } }, flat = () => { $('model').innerHTML = ''; mapOf('model', { villages: 'plain' }); };
    if (window.THREE) return go(); const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'; s.onload = go; s.onerror = flat; document.head.append(s);
  },
  river() {
    scene = new RiverScene($('rv'), C); const Y = Object.entries(D.river_years), wk = Math.max(...D.river_days.map(r => r[1])), z = D.scores.sizes, now = D.day.slice(0, 4), list = [...Y.filter(y => y[0] !== now), ['this week', wk]], mx = Math.max(...list.map(y => y[1])) * 1.06, pk = D.river_days.find(r => r[1] === wk);
    $('r-line').textContent = `The river will be ${LEVEL[lev(wk)][0].toLowerCase()} on ${day(pk[0], { weekday: 'long' })}`;
    $('years').innerHTML = list.map((y, i) => `<i style="height:${y[1] / mx * 100}%;animation-delay:${i * 18}ms" class="${i === list.length - 1 ? 'now' : ''}" title="${y[0]}: ${N(y[1])}"></i>`).join('') + z.map((s, i) => `<hr style="bottom:${s / mx * 100}%"><em style="bottom:calc(${s / mx * 100}% - 20px)">${LEVEL[i + 1][0]}</em>`).join(''); $('y0').textContent = list[0][0];
    $('levels').innerHTML = LEVEL.map((l, i) => `<div style="display:grid;grid-template-columns:20px minmax(0,1fr);gap:14px"><i style="background:${l[1]};border-radius:6px"></i><div><h3>${l[0]}${i ? `, from ${about(z[i - 1])}` : ''}</h3><p class="soft">${l[2]}</p></div></div>`).join('');
  },
  water() { const f = mapOf('m-water', { villages: 'plain' }); f.tap = info(f); const w = C.Q.filter(q => q.hi - q.lo > 30).length, all = C.Q.filter(q => q.hi >= D.scores.line * 100).length; $('w-sure').textContent = `We test a low, a middle and a high river forecast. In ${N(all - w)} squares the answers are close. In ${N(w)} squares they are far apart, so check those places yourself.`; },
  people() {
    const o = order(); $('p-line').textContent = `${o[0].name} needs help first: ${about(o[0].risk)} people are in danger`;
    $('teh').innerHTML = o.map((t, k) => { const x = Math.round(t.risk / t.people * 100); return `<button type="button" data-t="${t.i}"><h2>${esc(t.name)}</h2><b>${x} in 100</b><svg viewBox="0 0 200 104" role="img" aria-label="${x} of 100 people are in danger">${Array.from({ length: 100 }, (_, i) => `<use href="#man" class="${i < x ? 'x' : ''}" x="${(i % 20) * 10}" y="${Math.floor(i / 20) * 21}" width="9" height="17" style="animation-delay:${k * 120 + i * 9}ms"/>`).join('')}</svg><span>${about(t.risk)} people, between ${about(t.lo)} and ${about(t.hi)}</span></button>`; }).join('');
    const top = m.V.slice().sort((a, b) => b.need - a.need || b.risk - a.risk).slice(0, 10); $('top').innerHTML = top.map((v, i) => `<li><button type="button" data-v="${v.i}"><em>${i + 1}</em><span><b>${esc(v.name)}</b>, ${esc(D.tehsils[v.t].name)}</span><span>${about(v.risk)} people</span><small><i style="width:${v.need}%;animation-delay:${i * 70}ms"></i></small></button></li>`).join('');
    const f = mapOf('m-people', { villages: 'need' }); f.day = 5; f.tap = info(f, true);
    $('teh').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = m.V.find(v => v.town && v.t === +b.dataset.t), s = f.view().s; f.k = 2.2; const [a, c, d, e] = C.live, q = f.view().s; f.pan = [-(t.x - (a + d) / 2) * q, (t.y - (c + e) / 2) * q]; f.dirty = true; f.draw(); $('m-people').scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); });
  },
  losses() {
    const f = mapOf('m-loss', {}); f.day = 5; f.tap = info(f, true); const wet = m.R.filter(r => r.wet), hos = m.P.filter(p => p.kind === 'hospital'), sch = m.P.filter(p => p.kind === 'school'), cut = m.V.filter(v => v.hospital < 0), farm = total('farm');
    $('l-line').textContent = `${cut.length} places may have no dry road to a safe hospital`;
    const wave = (y, c) => `<path class="wave" fill="${c}" d="M0 ${y}q15-9 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0V150H0Z"/>`, sky = (c) => `<rect width="200" height="150" fill="${c}"/>`;
    const pic = { road: sky('#f3c9a5') + '<path d="M0 104H112L150 150H0Z" fill="#5a5470"/><path d="M6 111h20M40 111h20M74 111h20" stroke="#fff" stroke-width="3"/><g class="drive"><rect x="40" y="72" width="38" height="24" rx="3" fill="#c9341c"/><path d="M80 80h13l8 9v7H80z" fill="#24307a"/><circle cx="52" cy="98" r="7" fill="#161a3a"/><circle cx="90" cy="98" r="7" fill="#161a3a"/></g>' + `<g transform="translate(118 0)">${wave(106, '#3a6fc0')}</g>`, hospital: sky('#c5e2f3') + '<rect x="52" y="42" width="96" height="84" fill="#fff"/><path d="M118 42h30v84h-30z" fill="#d7dcef"/><g class="beat"><path d="M94 52h12v12h12v12h-12v12H94V76H82V64h12z" fill="#c9341c"/></g><rect x="90" y="98" width="20" height="28" fill="#24307a"/>' + wave(120, '#3a6fc0'), school: sky('#f6e3b0') + '<path d="M36 72 100 38l64 34z" fill="#b9683c"/><rect x="46" y="72" width="108" height="54" fill="#fff3d8"/><path d="M58 82h18v16H58zM124 82h18v16h-18z" fill="#24307a"/><rect x="90" y="88" width="20" height="38" fill="#7d4636"/><path d="M100 38V14" stroke="#161a3a" stroke-width="3"/><path class="sway" d="M101 14h26l-6 8 6 8h-26z" fill="#1d7a4c"/>' + wave(128, '#8fc4ea'), farm: sky('#fbe7c0') + '<circle cx="158" cy="34" r="17" fill="#e9b44c"/><path d="M0 100q100-24 200 0v50H0z" fill="#9c7a46"/>' + [14, 38, 62, 86, 110, 134, 158, 182].map((x, i) => `<g class="sway" style="animation-delay:${-i * .4}s"><path d="M${x} 118V74" stroke="#4d7a3a" stroke-width="4"/><path d="M${x} 72q-8-9 0-21 8 12 0 21M${x} 92q-12-2-13-13 11 1 13 13M${x} 92q12-2 13-13-11 1-13 13" fill="#d9a72f"/></g>`).join('') + wave(116, '#3a6fc0') };
    const T = { road: [`${wet.length} roads`, 'may go under water'], hospital: [`${hos.filter(h => h.state !== 'safe').length} hospitals`, `of ${hos.length} are in danger`], school: [`${sch.filter(h => h.state === 'safe').length} schools`, `of ${sch.length} should stay dry`], farm: [`${about(farm)} acres`, 'of farm land may flood'] };
    const text = { road: ['Roads', `${wet.length} of ${m.R.length} roads may be under water, and ${wet.filter(r => r.bridge).length} of them have a bridge.`, `This leaves ${cut.length} places and ${about(cut.reduce((a, v) => a + v.people, 0))} people with no dry road to a safe hospital. They need boats.`, '<span><i style="background:repeating-linear-gradient(90deg,#c9341c 0 5px,transparent 5px 9px);height:5px"></i>Under water</span><span><i style="background:#3d3a52;height:5px"></i>Dry</span>'], hospital: ['Hospitals', `${hos.filter(h => h.state === 'safe').length} hospitals should stay dry on all 7 days.`, 'Move patients and medicine out of the red ones before the water comes.', '<span><i style="background:#fff;border:2px solid #24307a"></i>Should stay dry</span><span><i style="background:#e9b44c"></i>Not sure</span><span><i style="background:#c9341c"></i>May flood</span>'], school: ['Schools', `${sch.filter(h => h.state === 'safe').length} schools should stay dry. Together they have room for ${about(sch.filter(h => h.state === 'safe').reduce((a, s) => a + s.places, 0))} people.`, 'A dry school can become a shelter, but an official must visit it and open it first.', '<span><i style="background:#fff;border:2px solid #24307a"></i>Should stay dry</span><span><i style="background:#e9b44c"></i>Not sure</span><span><i style="background:#c9341c"></i>May flood</span>'], farm: ['Farm land', `About ${about(farm)} acres may flood. The most is in ${byT('farm')[0].name}.`, 'Tell farmers early, so they can move animals, seed and stored grain to high ground.', '<span><i style="background:#3a6fc0"></i>Water on the land</span>'] };
    const pick = k => { lossKind = k; $('loss').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); f.show = k === 'road' ? { roads: 'loud', villages: 1 } : k === 'farm' ? {} : { places: k, roads: 1 }; f.dirty = true; f.draw(); const t = text[k]; $('l-text').innerHTML = `<h2>${t[0]}</h2><p>${t[1]}</p><p>${t[2]}</p><div class="key">${t[3]}</div>` + (k === 'farm' ? `<div class="bars">${byT('farm').map(q => `<div><span>${esc(q.name)}</span><i style="width:${q.farm / byT('farm')[0].farm * 100}%"></i><span>${Math.round(q.farm / 1000)}k</span></div>`).join('')}</div>` : ''); };
    $('loss').innerHTML = Object.keys(T).map(k => `<button type="button" data-k="${k}"><svg viewBox="0 0 200 150" aria-hidden="true">${pic[k]}</svg><div><b>${T[k][0]}</b>${T[k][1]}</div></button>`).join(''); $('loss').querySelectorAll('button').forEach(b => b.onclick = () => pick(b.dataset.k)); pick('road');
  },
  plan() {
    const f = mapOf('m-plan', { roads: 1, plan: P, closed: new Set(), open: new Set() }); f.day = 5;
    f.tap = (x, y, p, s) => {
      let best = [18, null]; const camp = P?.camps.find(c => Math.hypot(m.P[c.s].x - x, m.P[c.s].y - y) * s < 18); if (camp) return f.say(p, `<b>${esc(m.P[camp.s].name)}</b>${N(camp.people)} people come here`);
      for (const r of m.R) { if (r.wet) continue; const a = m.V[r.a], b = m.V[r.b], dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(a.x + t * dx - x, a.y + t * dy - y) * s; if (d < best[0]) best = [d, r]; }
      const r = best[1]; if (!r) return f.tip.hidden = true; if (fromReports().has(r.i)) return f.say(p, '<b>Closed by a checked report</b>Open the reports page to see it.'); const on = closed.has(r.i); on ? closed.delete(r.i) : closed.add(r.i); f.say(p, `<b>Road ${on ? 'open again' : 'closed'}</b>${esc(roadName(r))}`); change();
    };
    const H = [['camps', 'Camps', I.camp, 1], ['boats', 'Boats', I.boat, 10], ['tents', 'Tents', I.tent, 1000], ['teams', 'Medical teams', I.med, 1]];
    $('have').innerHTML = H.map(h => `<div><label for="i-${h[0]}">${h[2]}${h[1]}</label><div class="step"><button type="button" data-m="${h[0]}" data-by="${-h[3]}" aria-label="Fewer ${h[1]}">−</button><input id="i-${h[0]}" type="number" inputmode="numeric" min="0" max="100000"><button type="button" data-m="${h[0]}" data-by="${h[3]}" aria-label="More ${h[1]}">+</button></div></div>`).join('');
    $('have').querySelectorAll('button').forEach(b => b.onclick = () => { set(b.dataset.m, res[b.dataset.m] + +b.dataset.by); }); $('have').querySelectorAll('input').forEach(i => i.onchange = () => set(i.id.slice(2), +i.value));
    $('ok').onclick = async () => { if (!P) return; try { await Store.put('office', 'plan', { res, closed: [...closed], cut: [...allClosed()], refused: [...refused], at: new Date().toISOString(), people: P.people, camps: P.camps.length }); Store.note(`Approved the plan: ${P.camps.length} camps for ${N(P.people)} people`); say('Plan approved and saved'); } catch { say('Could not save. Only the owner or an editor can approve.'); } };
    $('undo').onclick = () => { res = { ...D.resources }; closed = new Set(); refused = new Set(); change(); }; $('xls').onclick = excel; fields(); if (P) drawPlan(); else think();
  },
  reports() {
    $('kinds').innerHTML = [['road', I.road, 'Road blocked'], ['water', I.river, 'Water is here'], ['need', I.help, 'Help needed']].map(k => `<button type="button" data-k="${k[0]}" aria-pressed="${k[0] === kind}">${k[1]}${k[2]}</button>`).join('');
    const pl = $('f-place'), roads = () => { const v = +pl.value; $('f-road').innerHTML = m.R.filter(r => r.a === v || r.b === v).map(r => `<option value="${r.i}">To ${esc(m.V[r.a === v ? r.b : r.a].name)}</option>`).join(''); }; pl.innerHTML = D.tehsils.map((t, i) => `<optgroup label="${esc(t.name)}">${m.V.filter(v => v.t === i).map(v => `<option value="${v.i}">${esc(v.name)}</option>`).join('')}</optgroup>`).join(''); pl.onchange = roads; roads();
    $('kinds').querySelectorAll('button').forEach(b => b.onclick = () => { kind = b.dataset.k; $('kinds').querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', q === b)); $('f-roadbox').hidden = kind !== 'road'; });
    $('form').onsubmit = async e => {
      e.preventDefault(); const v = +pl.value, road = kind === 'road' ? +$('f-road').value : null, text = $('f-text').value.trim(); if (/\d[\d\s-]{8,}/.test(text)) return say('Please take out the phone number');
      $('f-send').disabled = true; try { await Store.put('reports', Store.id(), { kind, v, road, text, at: new Date().toISOString(), by: Store.me || '' }); $('f-text').value = ''; say('Thank you. A person will check it.'); } catch { say('Could not send. You need permission to add reports.'); } $('f-send').disabled = false;
    }; drawReports();
  },
  trust() {
    const s = D.scores, u = s.test[s.best], f = mapOf('m-test', { test: 1 }), a = Math.round(u.found_share * 100), b = Math.round(u.false_share * 100), ok = a >= 80, ok2 = b <= 30;
    $('t-line').textContent = ok && ok2 ? 'It passed both tests' : ok || ok2 ? 'It passed one test and failed one' : 'It failed both tests'; $('t-sub').textContent = `We hid the ${s.test_year} flood from the computer and asked it to forecast that year. ${D.mode === 'practice' ? 'These scores come from invented floods, so they only show that the test works.' : ''}`;
    $('t-a').textContent = `Of 100 flooded squares, it found ${a}. The goal is 80.`; $('t-b').textContent = `Of 100 warnings, ${b} were false. The goal is 30 or fewer.`;
    const w = (e, n, c) => $(e).innerHTML = Array.from({ length: 100 }, (_, i) => `<i class="${i < n ? c : ''}" style="animation-delay:${i * 8}ms"></i>`).join(''); w('wa', a, 'y'); w('wb', b, 'n'); $('t-map').textContent = `The biggest day of the test: ${day(s.test_day, { day: 'numeric', month: 'long', year: 'numeric' })}`;
    $('models').innerHTML = Object.entries(s.test).map(([k, q]) => `<div class="${k === s.used ? 'use' : ''}"><span>${esc(s.names[k])}${k === s.used ? ' (in use)' : ''}</span><i style="width:${q.csi * 100}%"></i><span>${Math.round(q.csi * 100)}</span></div>`).join('');
    $('fresh').innerHTML = Object.entries(D.sources).map(([k, q]) => `<tr><td>${esc(k)}</td><td>${q.day ? day(q.day, { day: 'numeric', month: 'short' }) : 'None'}${q.ok ? '' : '<br><b style="color:var(--red)">Old: download failed</b>'}</td><td>${esc(q.note[0].toUpperCase() + q.note.slice(1))}</td></tr>`).join(''); drawLog();
  },
  public() { const f = $('n-form'); f.onsubmit = async e => { e.preventDefault(); try { await Store.put('office', 'notice', { text: $('n-text').value.trim(), at: new Date().toISOString() }); Store.note('Changed the official warning on the Urdu page'); say('The warning is on top now'); } catch { say('Could not save. Only the owner or an editor can do this.'); } }; if (notice) $('n-text').value = notice.text; }
};
const AGAIN = { public: drawPublic, reports: () => drawReports(), trust: () => drawLog() };
const byT = k => D.tehsils.map((t, i) => ({ i, name: t.name, ...Object.fromEntries(['people', 'risk', 'lo', 'hi', 'farm'].map(q => [q, m.V.reduce((a, v) => a + (v.t === i ? v[q] : 0), 0)])) })).sort((a, b) => b[k] - a[k]), order = () => byT('risk');
const roadName = r => `${m.V[r.a].name} to ${m.V[r.b].name}`;

/* ---------- one place ---------- */
function area(i) {
  const v = m.V[i], q = C.sq(v.x, v.y) || { d: [0, 0, 0, 0, 0, 0, 0] }, now = P?.moves.filter(x => x.v === i) || [], near = m.P.filter(p => p.v === i), why = [];
  if (v.hospital < 0) why.push('No dry road leads from here to a safe hospital.'); else why.push(`The nearest safe hospital is ${Math.round(v.hospital)} minutes away by dry road.`); why.push(`About ${Math.round(v.people ? v.risk / v.people * 100 : 0)} of every 100 people here are in danger.`); if (v.small) why.push('It is small and far from a town, so the plan protects its share of help.');
  $('area').innerHTML = `<div class="area"><header><div><h2>${esc(v.name)}</h2><p class="soft">${esc(D.tehsils[v.t].name)} tehsil · ${about(v.people)} people live here</p></div><button class="close" type="button" aria-label="Close">×</button></header>
<div class="facts"><div><b>${about(v.risk)}</b>people in danger<br><span class="soft">between ${about(v.lo)} and ${about(v.hi)}</span></div><div><b>${about(v.farm)} acres</b>of farm land may flood</div></div>
<div><h3>Chance of water, day by day</h3><div class="years" style="height:130px">${q.d.map((x, k) => `<i style="height:${Math.max(2, x)}%;background:#3a6fc0;animation-delay:${k * 60}ms"></i>`).join('')}</div><div class="dayrow" style="font-size:13px;text-align:center;margin-top:4px">${q.d.map((x, k) => `<span>${x}%<br>${day(D.river_days[k][0], { weekday: 'short' })}</span>`).join('')}</div></div>
<div><h3>Why it is on the list</h3>${why.map(w => `<p>${w}</p>`).join('')}</div>
<div><h3>Help in the plan</h3><p>${now.length ? now.map(x => `${N(x.n)} people go to ${esc(m.P[x.s].name)} by ${x.boat ? 'boat' : 'road'}.`).join(' ') : P ? 'This plan does not reach this place yet. Ask for more boats, camps and tents.' : 'Open the relief plan to see it.'}</p></div>
<div><h3>Hospitals and schools here</h3><p>${near.length ? near.map(p => `${esc(p.name)} (${p.state === 'safe' ? 'should stay dry' : p.state})`).join(', ') : 'None in the data.'}</p></div></div>`;
  $('area').querySelector('.close').onclick = () => $('area').close(); $('area').showModal();
}

/* ---------- plan ---------- */
const fromReports = () => new Set(reports.filter(r => r.kind === 'road' && checks.find(c => c.id === r.id)?.yes && m.R[r.road]).map(r => r.road)), allClosed = () => new Set([...closed, ...fromReports()]);
function set(k, n) { res[k] = Math.max(0, Math.min({ camps: 200, boats: 5000, tents: 100000, teams: 500 }[k], Math.round(n) || 0)); change(); }
function fields() { for (const k in res) if ($('i-' + k)) $('i-' + k).value = res[k]; }
let allCamps = false, lastAsk = null, extra = null;
function drawMore(a) { extra = a; const e = $('c-more'); if (!e) return; const mx = Math.max(...a.map(q => q.gain), 1), w = { camps: 'more camps', boats: 'more boats', tents: 'more tents' }; e.innerHTML = `<div class="bars">${a.slice().sort((x, y) => y.gain - x.gain).map((q, i) => `<div class="${i === 0 && q.gain > 99 ? 'use' : ''}"><span>${N(q.n)} ${w[q.k]}</span><i style="width:${q.gain / mx * 100}%"></i><span>${q.gain > 99 ? '+' + about(q.gain) : '0'}</span></div>`).join('')}</div>${mx < 100 ? '<p>One thing alone will not help. Add camps, boats and tents together.</p>' : ''}`; }
let wait; function change() { fields(); clearTimeout(wait); wait = setTimeout(think, 220); if ($('c-state')) $('c-state').textContent = 'Making a new plan…'; }
function think() {
  const q = { id: ++asked, res: { ...res }, closed: [...allClosed()], refused: [...refused] };
  if (worker === null) { try { worker = new Worker('planner.js'); worker.onmessage = e => { if (e.data.id !== asked) return; if (e.data.more) return drawMore(e.data.more); got(e.data.plan); worker.postMessage({ ...lastAsk, more: 1 }); }; worker.onerror = () => { worker = false; got(Planner.plan(D, m, res, [...allClosed()], { refused: [...refused] })); }; worker.postMessage({ D }); } catch { worker = false; } }
  lastAsk = q; if ($('c-more')) $('c-more').innerHTML = '<p class="soft">Trying a little more of each thing…</p>';
  if (!worker) setTimeout(() => q.id === asked && drawMore(Planner.more(D, m, q)), 60);
  worker ? worker.postMessage(q) : got(Planner.plan(D, m, q.res, q.closed, { refused: q.refused }));
}
function got(p) { P = p; if (opened.plan) drawPlan(); }
const mine = (r, c, f) => JSON.stringify([r.camps, r.boats, r.tents, r.teams, [...c].sort(), [...f].sort()]), same = () => !!approved?.res && mine(approved.res, approved.cut || [], approved.refused || []) === mine(res, allClosed(), refused);
function drawPlan() {
  const f = maps['m-plan'], cut = allClosed(); Object.assign(f.show, { plan: P, closed: cut, open: new Set(shelters.filter(s => s.open).map(s => +s.id)) }); f.dirty = true; f.draw();
  const days = P.boatHours / D.help.boat_hours; $('c-line').textContent = P.camps.length ? `${P.camps.length} camps can take ${about(P.people)} people to dry land` : 'Nothing can be planned with this';
  const got = new Map(); P.moves.forEach(q => got.set(q.v, (got.get(q.v) || 0) + q.n)); const rest = m.V.map(v => ({ v, n: v.risk - (got.get(v.i) || 0) })).filter(q => q.n > 99).sort((a, b) => b.n - a.n);
  if (!$('cf1')) $('c-facts').innerHTML = '<div><b id="cf1">0</b>people moved</div><div><b id="cf2">0</b>of them by boat</div><div><b id="cf3">0</b>litres of water a day</div><div><b id="cf4">0</b>tents used</div>';
  count($('cf1'), P.people, about); count($('cf2'), P.camps.reduce((a, c) => a + c.boat, 0), about); count($('cf3'), P.camps.reduce((a, c) => a + c.water, 0), about); count($('cf4'), P.camps.reduce((a, c) => a + c.tents, 0), about);
  $('c-rest').innerHTML = `<h3>${about(rest.reduce((a, q) => a + q.n, 0))} people in danger are not in this plan</h3><p>Ask for more help. The biggest gaps:</p><ul class="list">${rest.slice(0, 4).map(q => `<li style="padding:6px 0;display:flex;justify-content:space-between"><span>${esc(q.v.name)}</span><b>${about(q.n)}</b></li>`).join('')}</ul>`; if (extra) drawMore(extra);
  const mx = Math.max(P.reached, P.simple, .01); if (!$('b1')) $('race').innerHTML = '<div><span>This plan<b id="n1"></b></span><i id="b1" style="width:0"></i></div><div><span>Simple way<b id="n2"></b></span><i id="b2" style="width:0"></i></div>'; requestAnimationFrame(() => { $('b1').style.width = P.reached / mx * 100 + '%'; $('b2').style.width = P.simple / mx * 100 + '%'; }); $('n1').textContent = pc(P.reached); $('n2').textContent = pc(P.simple);
  $('c-fair').textContent = P.small.risk ? `Fair to small places: ${about(P.small.helped)} of ${about(P.small.risk)} people in danger in small, far villages get help.` : ''; const c = $('c-closed'); c.hidden = !cut.size; c.innerHTML = cut.size ? `<h3>Closed roads</h3>${[...cut].map(i => `<p>${esc(roadName(m.R[i]))}${closed.has(i) ? '' : ' (from a checked report)'}</p>`).join('')}` : '';
  $('c-state').textContent = same() ? `Approved on ${when(approved.at)}.` : approved ? 'This plan is different from the approved one.' : Store.edit ? 'Not approved yet.' : 'You can try things here. Only the owner or an editor can approve.'; $('ok').disabled = !Store.edit || !P.camps.length || same();
  $('camps').innerHTML = P.camps.slice(0, allCamps ? 999 : 6).map((c, i) => { const s = m.P[c.s], on = shelters.find(q => q.id === String(c.s))?.open, n = new Set(c.moves.map(q => q.v)).size, big = m.V[c.moves.slice().sort((a, b) => b.n - a.n)[0].v].name; return `<article class="camp ${on ? 'on' : ''}" style="animation-delay:${Math.min(i, 8) * 45}ms"><header><div><h3>${esc(s.name)}</h3><span class="soft">${esc(D.tehsils[m.V[s.v].t].name)}, room for ${N(s.places)}</span></div><b>${N(c.people)}</b></header><p>Should stay dry on all 7 days. Takes people from ${n} ${n === 1 ? 'place' : 'places'}, most from ${esc(big)}.</p><ul><li><b>${N(c.water)}</b>litres of water a day</li><li><b>${N(c.people)}</b>daily food packs</li><li><b>${N(c.tents)}</b>tents</li><li><b>${N(c.toilets)}</b>toilets</li><li><b>${N(c.teams)}</b>medical ${c.teams === 1 ? 'team' : 'teams'}</li><li><b>${pc(c.people ? c.boat / c.people : 0)}</b>come by boat</li></ul><footer><button type="button" class="btn ${on ? 'on' : ''}" data-open="${c.s}" ${Store.edit ? '' : 'disabled'}>${on ? 'Open. Tap to close' : 'Open for public'}</button><button type="button" class="btn" data-no="${c.s}">Do not use</button></footer></article>`; }).join('');
  if (P.camps.length > 6) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = allCamps ? 'Show fewer camps' : `Show all ${P.camps.length} camps`; b.onclick = () => { allCamps = !allCamps; drawPlan(); }; $('camps').append(b); }
  $('camps').querySelectorAll('[data-open]').forEach(b => b.onclick = async () => { const s = m.P[+b.dataset.open], on = shelters.find(q => q.id === b.dataset.open)?.open; b.disabled = true; try { await Store.put('shelters', String(s.i), { open: !on, name: s.name, at: new Date().toISOString() }); Store.note(`${on ? 'Closed' : 'Opened'} the camp ${s.name}`); say(on ? 'Camp closed. The public cannot see it now.' : 'Camp opened. It is on the Urdu page now.'); } catch { b.disabled = false; say('Could not save'); } });
  $('camps').querySelectorAll('[data-no]').forEach(b => b.onclick = () => { refused.add(+b.dataset.no); change(); say('Finding another place…'); });
}
async function excel() {
  const b = $('xls'); if (!P) return; b.disabled = true; b.textContent = 'Preparing…';
  try {
    if (!window.XLSX) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
    const X = window.XLSX, w = X.utils.book_new(), add = (n, r, c) => { const s = X.utils.aoa_to_sheet(r); s['!cols'] = c.map(x => ({ wch: x })); X.utils.book_append_sheet(w, s, n); };
    add('Summary', [['Relief plan', D.district], ['Note', D.mode === 'practice' ? 'PRACTICE DATA. NOT A REAL FLOOD.' : 'Research tool until experts approve it'], ['First day', D.day], ['Approved', same() ? when(approved.at) : 'No'], ['Camps', res.camps], ['Boats', res.boats], ['Tents', res.tents], ['Medical teams', res.teams], ['People moved', P.people], ['Need reached', Math.round(P.reached * 1000) / 10 + '%'], ['Simple way', Math.round(P.simple * 1000) / 10 + '%'], ['Closed roads', [...allClosed()].map(i => roadName(m.R[i])).join('; ') || 'None']], [18, 48]);
    add('Camps', [['Camp', 'Tehsil', 'People', 'Room', 'Water, litres a day', 'Food, kcal a day', 'Tents', 'Toilets', 'Medical teams', 'By boat', 'Open for public'], ...P.camps.map(c => [m.P[c.s].name, D.tehsils[m.V[m.P[c.s].v].t].name, c.people, m.P[c.s].places, c.water, c.food, c.tents, c.toilets, c.teams, c.boat, shelters.find(q => q.id === String(c.s))?.open ? 'Yes' : 'No'])], [18, 22, 9, 9, 18, 16, 8, 8, 14, 9, 14]);
    add('Movements', [['From', 'To', 'People', 'By', 'Route'], ...P.moves.map(q => [m.V[q.v].name, m.P[q.s].name, Math.round(q.n), q.boat ? 'Boat' : 'Road', q.path ? q.path.map(i => m.V[i].name).join(' > ') : 'By water'])], [18, 18, 9, 8, 60]);
    const data = X.write(w, { bookType: 'xlsx', type: 'array' }), name = `Relief plan ${D.district}.xlsx`, blob = new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); let dl = null; try { dl = await window.claude?.use?.('downloads'); } catch { }
    if (dl) await dl.save({ filename: name, data: blob }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  } catch { say('The file was not saved'); } b.disabled = false; b.textContent = 'Download Excel';
}

/* ---------- reports, record, public ---------- */
function drawReports() {
  if (!opened.reports) return; const state = r => checks.find(c => c.id === r.id), key = r => r.kind + r.v + (r.road ?? ''), seen = new Map(), out = [];
  for (const r of reports.slice().sort((a, b) => String(b.at).localeCompare(String(a.at)))) { const k = key(r); if (seen.has(k + (state(r)?.yes ?? ''))) { seen.get(k + (state(r)?.yes ?? '')).n++; continue; } const o = { r, n: 1 }; seen.set(k + (state(r)?.yes ?? ''), o); out.push(o); }
  $('r-list').innerHTML = out.slice(0, 40).map(({ r, n }) => { const s = state(r), v = m.V[r.v], rd = m.R[r.road]; return `<li><div><b>${{ road: 'Road blocked', water: 'Water is here', need: 'Help needed' }[r.kind] || 'Report'}</b>: ${esc(r.kind === 'road' && rd ? roadName(rd) : v?.name)}${n > 1 ? ` (${n} people said this)` : ''}</div>${r.text ? `<p>${esc(r.text)}</p>` : ''}<time>${when(r.at)} · ${s ? (s.yes ? 'Checked: true' + (r.kind === 'road' ? '. This road is closed in the plan.' : '') : 'Checked: not true') : 'Waiting for a check'}</time>${!s && Store.edit ? `<div class="bar"><button type="button" class="btn full" data-c="${esc(r.id)}" data-y="1">It is true</button><button type="button" class="btn" data-c="${esc(r.id)}">Not true</button></div>` : ''}</li>`; }).join('') || '<li>No reports yet. Send the first one to see how it changes the plan.</li>';
  $('r-list').querySelectorAll('[data-c]').forEach(b => b.onclick = async () => { const yes = !!b.dataset.y, r = reports.find(q => q.id === b.dataset.c); b.disabled = true; try { for (const q of reports.filter(q => key(q) === key(r) && !state(q))) await Store.put('checks', q.id, { yes, at: new Date().toISOString() }); Store.note(`Checked a report as ${yes ? 'true' : 'not true'}: ${r.kind === 'road' && m.R[r.road] ? roadName(m.R[r.road]) : m.V[r.v]?.name}`); say(yes && r.kind === 'road' ? 'Road closed. The plan is changing.' : 'Saved'); } catch (e) { say(typeof e.detail === 'string' ? e.detail : 'Could not save'); b.disabled = false; } });
}
function drawLog() { if (opened.trust) $('log').innerHTML = logs.slice().sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 25).map(l => `<li><span>${esc(l.what)}</span><time>${when(l.at)}</time></li>`).join('') || '<li>Nothing yet. Every approval, opened camp and checked report is written here.</li>'; }
let PUB = null; async function drawPublic() { try { PUB ||= await (await fetch('data/public.json')).json(); } catch { return; } const open = shelters.filter(s => s.open && m.P[+s.id]?.state === 'safe').map(s => ({ name: m.P[+s.id].name, x: m.P[+s.id].x, y: m.P[+s.id].y })); Awam.draw($('aw'), PUB, open, notice, Awam.now || 0); $('n-save').disabled = $('n-text').disabled = !Store.edit; }

/* ---------- clock ---------- */
function tick(now) {
  requestAnimationFrame(tick); if (document.hidden || !at) return;
  if (playing && now - playAt > 1500) { playAt = now; dayTo < 6 ? setDay(dayTo + 1) : play(false); }
  const d = dayTo - dayNow; if (d) dayNow = Math.abs(d) < .012 ? dayTo : dayNow + d * .075;
  if (at === 'home' && model) { model.day = dayNow; model.draw(now); }
  if (at === 'river' && scene) { scene.day = dayNow; scene.draw(now); }
  if (at === 'water' || (at === 'home' && maps.model)) { const f = maps[at === 'water' ? 'm-water' : 'model']; if (f && (f.day !== dayNow || f.mark)) { if (f.day !== dayNow) { f.day = dayNow; f.dirty = true; } f.draw(now); } }
  if (at === 'plan' && P && now - (tick.t || 0) > 33) { tick.t = now; maps['m-plan']?.draw(now); }
}

$('nav').innerHTML = `<header><b>Pakistan flood dashboard</b><span id="n-place"></span></header>` + PAGES.map(p => `<button type="button" data-p="${p[0]}">${I[p[0]]}<span>${p[1]}</span></button>`).join('') + '<div class="foot">Rescue 1122<br>PDMA Sindh 1736</div>';
if (innerWidth < 861) document.querySelectorAll('nav button span').forEach((s, i) => s.textContent = PAGES[i][2]);
load().then(() => {
  $('wait').remove(); $('n-place').textContent = `${D.district} district, ${day(D.day)}`; if (D.mode !== 'practice') $('test').textContent = 'Research tool until experts approve it. Follow the official NDMA and PDMA warnings first.';
  document.querySelectorAll('[data-next]').forEach(e => { const p = PAGES.find(q => q[0] === e.dataset.next); e.innerHTML = `<span class="soft">Finished here?</span><button type="button" class="btn full" data-go="${p[0]}">Next: ${p[1]} →</button>`; });
  document.addEventListener('pointerdown', () => touched = true); document.addEventListener('click', e => { const b = e.target.closest('[data-go],[data-p]'); if (b) show(b.dataset.go || b.dataset.p); const v = e.target.closest('[data-v]'); if (v) area(+v.dataset.v); });
  $('area').addEventListener('click', e => e.target === $('area') && $('area').close()); addEventListener('hashchange', () => show(location.hash.slice(1)));
  days(); show(location.hash.slice(1) || 'home'); requestAnimationFrame(tick);
  let seenPlan = false; Store.on('shelters', s => { shelters = s; if (P && opened.plan) drawPlan(); if (at === 'public') drawPublic(); }); Store.on('reports', s => { reports = s.filter(r => m.V[r.v]); drawReports(); if (opened.plan) think(); }); Store.on('checks', s => { const a = [...fromReports()].join(); checks = s; drawReports(); if (a !== [...fromReports()].join()) think(); }); Store.on('log', s => { logs = s; drawLog(); });
  Store.on('office', s => { approved = s.find(d => d.id === 'plan') || null; notice = s.find(d => d.id === 'notice') || null; if (approved && !seenPlan && approved.res) { seenPlan = true; res = { ...res, ...approved.res }; closed = new Set((approved.closed || []).filter(i => m.R[i])); refused = new Set(approved.refused || []); if (opened.plan) change(); } else if (opened.plan && P) drawPlan(); if (at === 'public') drawPublic(); if (notice && opened.public && document.activeElement !== $('n-text')) $('n-text').value = notice.text; });
  Store.start().then(() => { if (Store.server) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `${I.public}<span>Log out</span>`; b.onclick = async () => { await fetch('/logout', { method: 'POST' }); location.href = '/login.html'; }; $('nav').insertBefore(b, $('nav').querySelector('.foot')); } if (opened.plan && P) drawPlan(); if (at === 'public') drawPublic(); drawReports(); });
}).catch(e => { const w = $('wait'); if (w) w.textContent = 'The district data did not open. Please load the page again.'; console.error(e); });
}
