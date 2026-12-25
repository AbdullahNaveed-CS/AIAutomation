/* The flat map. Draws the real borders, the squares, the water of each day, roads, places and the moving plan. */
class FloodMap {
  constructor(box, C) {
    this.box = box; this.C = C; this.day = 0; this.show = {}; this.k = 1; this.pan = [0, 0]; this.dirty = true;
    box.innerHTML = '<canvas tabindex="0" role="img"></canvas><div class="zoom"><button type="button" aria-label="Zoom in">+</button><button type="button" aria-label="Zoom out">−</button></div><div class="tip" hidden></div>';
    this.cv = box.querySelector('canvas'); this.cv.setAttribute('aria-label', box.dataset.label || 'Map of the district'); this.g = this.cv.getContext('2d'); this.still = document.createElement('canvas');
    this.tip = box.querySelector('.tip');
    const [a, b] = box.querySelectorAll('.zoom button'); a.onclick = () => this.zoom(1.5); b.onclick = () => this.zoom(1 / 1.5);
    new ResizeObserver(() => this.size()).observe(box);
    this.hand(); this.land(); this.size();
  }
  size() {
    const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return;
    this.d = Math.min(devicePixelRatio || 1, 2); this.w = w; this.h = h;
    for (const c of [this.cv, this.still]) { c.width = w * this.d; c.height = h * this.d; }
    this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px'; this.dirty = true; this.draw();
  }
  view() {                                                   // starts on the part where people live
    const [x0, y0, x1, y1] = this.C.live, s = Math.min(this.w / (x1 - x0), this.h / (y1 - y0)) * this.k;
    return { s, ox: this.w / 2 - (x0 + x1) / 2 * s + this.pan[0], oy: this.h / 2 + (y0 + y1) / 2 * s + this.pan[1] };
  }
  at(x, y) { const v = this.V; return [v.ox + x * v.s, v.oy - y * v.s]; }
  back(px, py) { const v = this.V; return [(px - v.ox) / v.s, (v.oy - py) / v.s]; }
  zoom(f, cx = this.w / 2, cy = this.h / 2) {
    const k = Math.min(8, Math.max(.6, this.k * f)), r = k / this.k, bx = this.w / 2, by = this.h / 2;
    this.pan = [(this.pan[0] - (cx - bx)) * r + (cx - bx), (this.pan[1] - (cy - by)) * r + (cy - by)]; this.k = k; this.tip.hidden = true; this.dirty = true; this.draw();
  }
  hand() {
    const P = new Map(); let moved = 0, gap = 0; const c = this.cv, pos = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    c.addEventListener('pointerdown', e => { P.set(e.pointerId, pos(e)); moved = 0; if (P.size === 2) { const [a, b] = [...P.values()]; gap = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    c.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) return; const was = P.get(e.pointerId), now = pos(e); P.set(e.pointerId, now);
      moved += Math.hypot(now[0] - was[0], now[1] - was[1]);
      if (P.size === 2) { const [a, b] = [...P.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) this.zoom(g / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = g; }
      else if (moved > 6) { this.pan[0] += now[0] - was[0]; this.pan[1] += now[1] - was[1]; this.tip.hidden = true; this.dirty = true; this.draw(); }
    });
    const up = e => { const p = P.get(e.pointerId); P.delete(e.pointerId); if (p && moved < 7 && e.type === 'pointerup' && this.tap) this.tap(...this.back(...p), p, this.V.s); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('pointerleave', up);
    c.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, ...pos(e)); }, { passive: false });
    c.addEventListener('keydown', e => { const m = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key]; if (m) { e.preventDefault(); this.pan[0] += m[0]; this.pan[1] += m[1]; this.dirty = true; this.draw(); } else if (e.key === '+' || e.key === '=') this.zoom(1.5); else if (e.key === '-') this.zoom(1 / 1.5); });
  }
  say(p, html) { const t = this.tip; t.innerHTML = html; t.hidden = false; t.style.left = Math.max(8, Math.min(this.w - t.offsetWidth - 8, p[0] - t.offsetWidth / 2)) + 'px'; t.style.top = (p[1] - t.offsetHeight - 14 < 8 ? p[1] + 16 : p[1] - t.offsetHeight - 14) + 'px'; }

  /* land colour with a soft shadow from the hills */
  land() {
    const { Q, W, H } = this.C, c = this.ground = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), im = g.createImageData(W, H), hh = new Float32Array(W * H).fill(NaN);
    for (const q of Q) hh[q.y * W + q.x] = q.h;
    for (const q of Q) {
      const i = q.y * W + q.x, l = hh[i - 1], d = hh[i + W], sh = Math.max(-1, Math.min(1, ((isNaN(l) ? q.h : l) - q.h - (isNaN(d) ? q.h : d) + q.h) / -90)), t = Math.min(1, Math.max(0, (q.h - 45) / 600));
      const base = [236 - 62 * t, 221 - 86 * t, 188 - 92 * t], j = ((H - 1 - q.y) * W + q.x) * 4; for (let k = 0; k < 3; k++) im.data[j + k] = base[k] + sh * 34; im.data[j + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    this.wet = document.createElement('canvas'); this.wet.width = W; this.wet.height = H;
  }
  water() {
    const { Q, W, H } = this.C, g = this.wet.getContext('2d'), im = g.createImageData(W, H), a = Math.floor(this.day), b = Math.min(6, a + 1), t = this.day - a;
    for (const q of Q) {
      const j = ((H - 1 - q.y) * W + q.x) * 4;
      if (this.show.test) { const r = q.real, m = q.marked, c = r && m ? [36, 48, 122] : r ? [201, 52, 28] : m ? [122, 190, 232] : null; if (c) { im.data.set([...c, 255], j); } continue; }
      const p = q.d[a] * (1 - t) + q.d[b] * t; if (p < 3) continue; const u = Math.min(1, p / 90);
      im.data[j] = 132 - 104 * u; im.data[j + 1] = 200 - 128 * u; im.data[j + 2] = 238 - 80 * u; im.data[j + 3] = 255 * Math.min(1, .15 + u * 1.15);
    }
    g.putImageData(im, 0, 0);
  }
  paths() {
    if (this.P) return this.P; const mk = rings => { const p = new Path2D(); for (const r of rings) { r.forEach(([x, y], i) => i ? p.lineTo(x, -y) : p.moveTo(x, -y)); p.closePath(); } return p; };
    const D = this.C.D, river = new Path2D(); for (const l of D.river) l.forEach(([x, y], i) => i ? river.lineTo(x, -y) : river.moveTo(x, -y));
    return this.P = { all: mk(D.tehsils.flatMap(t => t.rings)), each: D.tehsils.map(t => mk(t.rings)), river };
  }
  draw(now = performance.now()) {
    if (!this.w || !this.box.offsetParent) return;
    this.V = this.view();
    if (this.dirty) { this.dirty = false; this.base(); }
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.drawImage(this.still, 0, 0); g.setTransform(this.d, 0, 0, this.d, 0, 0);
    if (this.show.plan) this.moving(g, now);
    if (this.mark) { const [x, y] = this.at(...this.mark), r = 9 + 4 * Math.sin(now / 260); g.strokeStyle = '#c9341c'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }
  }
  base() {
    const { D, m, W, H } = this.C, g = this.still.getContext('2d'), v = this.V, P = this.paths(), S = this.show; this.water();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.still.width, this.still.height);
    const km = () => g.setTransform(v.s * this.d, 0, 0, v.s * this.d, v.ox * this.d, v.oy * this.d), px = () => g.setTransform(this.d, 0, 0, this.d, 0, 0);
    km(); g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = '#5fa9d6'; g.lineWidth = Math.max(2.2, 7 / v.s); g.stroke(P.river);
    g.save(); g.shadowColor = 'rgba(16,20,60,.35)'; g.shadowBlur = 18 * this.d; g.shadowOffsetY = 6 * this.d; g.fillStyle = '#ecddbc'; g.fill(P.all); g.restore();
    g.save(); g.clip(P.all); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(this.ground, 0, -H, W, H); if (!S.dry) { g.imageSmoothingEnabled = !S.test && v.s < 14; g.drawImage(this.wet, 0, -H, W, H); } g.restore();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2 / v.s; for (const p of P.each) g.stroke(p);
    px();
    const line = (r, c, w, dash) => { const a = this.at(m.V[r.a].x, m.V[r.a].y), b = this.at(m.V[r.b].x, m.V[r.b].y); g.setLineDash(dash || []); g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
    if (S.roads) { const cut = S.closed || new Set(); for (const r of m.R) line(r, '#fff', r.main ? 5.5 : 3.5); for (const r of m.R) cut.has(r.i) ? line(r, '#c9341c', 5) : r.wet ? line(r, S.roads === 'loud' ? '#c9341c' : 'rgba(201,52,28,.5)', r.main ? 3 : 1.6, [4, 5]) : line(r, '#3d3a52', r.main ? 3 : 1.6); g.setLineDash([]); }
    const dot = (x, y, r, c, ring = '#fff') => { const p = this.at(x, y); g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fillStyle = c; g.fill(); if (ring) { g.strokeStyle = ring; g.lineWidth = 1.5; g.stroke(); } return p; };
    if (S.villages) for (const q of m.V) if (!q.town) dot(q.x, q.y, S.villages === 'need' ? 2 + q.need / 11 : 3, S.villages === 'need' ? (q.hospital < 0 ? '#c9341c' : '#e08a2e') : S.villages !== 'plain' && q.hospital < 0 ? '#c9341c' : '#3d3a52');
    if (S.places) for (const q of m.P) if (q.kind === S.places) dot(q.x, q.y, 5.5, q.state === 'safe' ? '#fff' : q.state === 'not sure' ? '#e9b44c' : '#c9341c', '#24307a');
    if (S.plan) for (const q of S.plan.camps) this.tent(g, ...this.at(m.P[q.s].x, m.P[q.s].y), S.open?.has(q.s));
    if (!S.plan) this.names(g);
    const rv = D.river[1]?.[0] || D.river[0][0], p = this.at(rv[0], rv[1]); if (p[0] < this.w - 20 && p[1] > 20) { g.fillStyle = this.C.ink(); g.font = '500 13px "Readex Pro",sans-serif'; g.textAlign = p[0] > this.w - 90 ? 'right' : 'left'; g.fillText('Indus', p[0] + (p[0] > this.w - 90 ? -8 : 10), p[1]); }
  }
  names(g) {
    g.textAlign = 'center'; g.font = '600 14px "Readex Pro",sans-serif'; g.lineJoin = 'round';
    for (const t of this.C.m.V) if (t.town) { const p = this.at(t.x, t.y), n = t.name.replace(' town', '').replace('Khairpur Nathan Shah', 'K. N. Shah'); g.fillStyle = '#161a3a'; g.beginPath(); g.arc(p[0], p[1], 6, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); g.lineWidth = 4; g.strokeText(n, p[0], p[1] - 12); g.fillText(n, p[0], p[1] - 12); }
  }
  tent(g, x, y, open) {
    g.save(); g.translate(x, y - 5); g.beginPath(); g.moveTo(-12, 10); g.lineTo(0, -11); g.lineTo(12, 10); g.closePath(); g.fillStyle = open ? '#1d7a4c' : '#fff'; g.fill(); g.lineWidth = 2; g.lineJoin = 'round'; g.strokeStyle = '#161a3a'; g.stroke(); g.beginPath(); g.moveTo(-4, 10); g.lineTo(0, 0); g.lineTo(4, 10); g.closePath(); g.fillStyle = '#161a3a'; g.fill(); g.restore();
  }
  moving(g, now) {
    const m = this.C.m, still = this.C.calm;
    this.show.plan.moves.forEach((q, i) => {
      const pts = (q.boat ? [m.V[q.v], m.P[q.s]] : [...q.path.map(j => m.V[j]), m.P[q.s]]).map(p => this.at(p.x, p.y));
      g.strokeStyle = q.boat ? 'rgba(36,48,122,.55)' : 'rgba(224,122,30,.85)'; g.lineWidth = 1.4 + Math.min(4, q.n / 900); g.setLineDash(q.boat ? [2, 6] : []); g.lineDashOffset = still ? 0 : -now / 60; g.beginPath(); pts.forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]);
      let len = 0; const seg = pts.slice(1).map((p, j) => { const l = Math.hypot(p[0] - pts[j][0], p[1] - pts[j][1]); len += l; return l; }); if (len < 6) return;
      let t = still ? len * .5 : ((now / 26 + i * 47) % (len + 30)); if (t > len) return; let j = 0; while (j < seg.length - 1 && t > seg[j]) t -= seg[j++]; const a = pts[j], b = pts[j + 1], f = seg[j] ? Math.min(1, t / seg[j]) : 0, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, flip = b[0] < a[0] ? -1 : 1;
      g.save(); g.translate(x, y + (still ? 0 : q.boat ? Math.sin(now / 200 + i) : 0)); g.scale(flip, 1); g.strokeStyle = '#fff'; g.lineWidth = 1.5;
      if (q.boat) { g.beginPath(); g.moveTo(-9, -1); g.lineTo(9, -1); g.quadraticCurveTo(6, 6, 0, 6); g.quadraticCurveTo(-7, 6, -9, -1); g.fillStyle = '#24307a'; g.fill(); g.stroke(); g.fillStyle = '#c9341c'; for (const k of [-4, 0, 4]) { g.beginPath(); g.arc(k, -3, 1.8, 0, 7); g.fill(); } }
      else { g.fillStyle = '#e07a1e'; g.beginPath(); g.rect(-8, -6, 10, 8); g.rect(3, -3, 5, 5); g.fill(); g.stroke(); g.fillStyle = '#161a3a'; for (const k of [-5, 5]) { g.beginPath(); g.arc(k, 3, 2, 0, 7); g.fill(); } }
      g.restore();
    });
    for (const q of this.show.plan.camps) this.tent(g, ...this.at(m.P[q.s].x, m.P[q.s].y), this.show.open?.has(q.s));
    this.names(g);
  }
}
