/* Two living pictures: the 3D model of the district, and the river with its levels. */
class Model3D {
  constructor(box, C) {
    this.C = C; this.box = box; this.day = 0; this.turn = .55; this.tilt = .7; this.spin = !C.calm; const T = this.T = window.THREE;
    this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); box.prepend(this.r.domElement);
    const s = this.scene = new T.Scene(), { Q, W, H, D, m } = C; this.cam = new T.PerspectiveCamera(30, 1, 1, 900);
    s.add(new T.HemisphereLight(0xffffff, 0x7a6ab0, .8)); const sun = new T.DirectionalLight(0xfff1d6, 1.15); sun.position.set(-60, 90, 40); s.add(sun);
    this.root = new T.Group(); s.add(this.root); const cx = this.cx = 58, cy = this.cy = H / 2 + 4, tall = h => .6 + Math.pow(Math.max(0, h - 29) / 1000, .62) * 26;
    const box1 = new T.BoxGeometry(.93, 1, .93); box1.translate(0, .5, 0); const o = new T.Object3D(), col = new T.Color();
    const land = new T.InstancedMesh(box1, new T.MeshLambertMaterial(), Q.length), a = new T.Color(0xf0dfb8), b = new T.Color(0xb9683c), c2 = new T.Color(0x7d4636);
    Q.forEach((q, i) => { const h = q.top = tall(q.h), t = Math.min(1, (q.h - 40) / 700); o.position.set(q.x + .5 - cx, 0, cy - q.y - .5); o.scale.set(1, h, 1); o.updateMatrix(); land.setMatrixAt(i, o.matrix); t < .4 ? col.lerpColors(a, b, Math.max(0, t / .4)) : col.lerpColors(b, c2, (t - .4) / .6); col.offsetHSL(0, 0, ((q.x * 7 + q.y * 13) % 5 - 2) * .008); land.setColorAt(i, col); });
    this.root.add(land);
    this.wet = Q.filter(q => Math.max(...q.d) >= 8); this.sea = new T.InstancedMesh(box1, new T.MeshPhongMaterial({ color: 0xffffff, shininess: 90, specular: 0x335577 }), this.wet.length); this.sea.frustumCulled = land.frustumCulled = false; this.root.add(this.sea);
    /* the Indus */
    this.river = new T.Group(); for (const l of D.river.slice(1)) { const pts = l.map(([x, y]) => new T.Vector3(x - cx, 1, cy - y)); if (pts.length < 2) continue; const g = new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 6, 1.5, 6); g.scale(1, .35, 1); this.river.add(new T.Mesh(g, new T.MeshPhongMaterial({ color: 0x4fa6de, shininess: 80 }))); } this.root.add(this.river);
    /* villages: little houses */
    const hs = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial({ color: 0xffffff }), m.V.length); m.V.forEach((v, i) => { const q = C.sq(v.x, v.y), k = v.town ? 2.6 : .8 + Math.min(.8, v.people / 12000); o.position.set(v.x - cx, (q ? q.top : 1) + k * .5 + .3, cy - v.y); o.scale.set(k, k, k); o.updateMatrix(); hs.setMatrixAt(i, o.matrix); hs.setColorAt(i, col.set(v.town ? 0xc9341c : 0xffffff)); }); this.root.add(hs);
    this.tags = m.V.filter(v => v.town).map(v => { const e = document.createElement('span'); e.className = 'tag'; e.textContent = v.name.replace(' town', '').replace('Khairpur Nathan Shah', 'K. N. Shah'); box.append(e); const q = C.sq(v.x, v.y); return { e, p: new T.Vector3(v.x - cx, (q ? q.top : 1) + 5, cy - v.y) }; });
    this.o = o; this.fill(0); this.hand(); new ResizeObserver(() => this.size()).observe(box); this.size();
  }
  size() { const w = this.box.clientWidth, h = this.box.clientHeight; if (!w || !h) return; this.r.setSize(w, h); this.cam.aspect = w / h; this.far = w / h > 1.1 ? 262 : w / h > .8 ? 265 : 330; this.shift = w > 900; this.cam.updateProjectionMatrix(); this.last = 0; }
  hand() {
    let from = null; const e = this.r.domElement; e.style.touchAction = 'pan-y';
    e.addEventListener('pointerdown', q => { from = [q.clientX, q.clientY]; this.spin = false; e.setPointerCapture(q.pointerId); });
    e.addEventListener('pointermove', q => { if (!from) return; this.turn += (q.clientX - from[0]) * .008; if (q.pointerType === 'mouse') this.tilt = Math.max(.3, Math.min(1.35, this.tilt + (q.clientY - from[1]) * .005)); from = [q.clientX, q.clientY]; });
    for (const n of ['pointerup', 'pointercancel']) e.addEventListener(n, () => from = null);
  }
  fill(now) {
    const a = Math.floor(this.day), b = Math.min(6, a + 1), t = this.day - a, o = this.o, c = new this.T.Color(), lo = new this.T.Color(0x8fd0f2), hi = new this.T.Color(0x1f3fa8);
    this.wet.forEach((q, i) => { const p = (q.d[a] * (1 - t) + q.d[b] * t) / 100, on = p > .08, up = on ? .35 + p * 1.9 + (this.C.calm ? 0 : Math.sin(now / 620 + q.x * .55 + q.y * .35) * .22 * p) : 0; o.position.set(q.x + .5 - this.cx, on ? q.top - .05 : -5, this.cy - q.y - .5); o.scale.set(1.07, Math.max(.01, up), 1.07); o.updateMatrix(); this.sea.setMatrixAt(i, o.matrix); this.sea.setColorAt(i, c.lerpColors(lo, hi, p)); });
    this.sea.instanceMatrix.needsUpdate = true; this.sea.instanceColor.needsUpdate = true;
  }
  draw(now) {
    if (this.last && now - this.last < 32) return; const dt = this.last ? now - this.last : 16; this.last = now; if (this.spin) this.turn = .55 + Math.sin(now / 9000) * .35;
    this.fill(now); const f = this.far, s = Math.sin(this.tilt), c = Math.cos(this.tilt); this.cam.position.set(Math.sin(this.turn) * c * f, s * f, Math.cos(this.turn) * c * f); this.cam.lookAt(0, 0, 0); this.cam.setViewOffset(this.box.clientWidth, this.box.clientHeight, this.shift ? -this.box.clientWidth * .215 : 0, 0, this.box.clientWidth, this.box.clientHeight);
    this.r.render(this.scene, this.cam); const v = new this.T.Vector3(); for (const t of this.tags) { v.copy(t.p).project(this.cam); t.e.style.transform = `translate(${t.e.textContent[1] === '.' ? -88 : -50}%,-100%) translate(${(v.x + 1) / 2 * this.box.clientWidth}px,${(1 - v.y) / 2 * this.box.clientHeight}px)`; }
  }
}

class RiverScene {
  constructor(cv, C) { this.cv = cv; this.C = C; this.day = 0; this.drops = Array.from({ length: 150 }, (_, i) => [((i * 73) % 151) / 151, ((i * 37) % 101) / 101, .7 + ((i * 17) % 10) / 16]); new ResizeObserver(() => this.size()).observe(cv.parentElement); this.size(); }
  size() { const b = this.cv.parentElement; this.w = b.clientWidth; this.h = b.clientHeight; if (!this.w) return; const d = Math.min(devicePixelRatio || 1, 2); this.cv.width = this.w * d; this.cv.height = this.h * d; this.cv.style.cssText = `width:${this.w}px;height:${this.h}px`; this.g = this.cv.getContext('2d'); this.g.scale(d, d); }
  static up(f, s) { const k = [0, .34, .52, .72, 1], a = [0, ...s, s[2] * 1.35]; for (let i = 0; i < 4; i++) if (f <= a[i + 1]) return k[i] + (k[i + 1] - k[i]) * (f - a[i]) / (a[i + 1] - a[i]); return 1; }
  draw(now) {
    const { w, h, g } = this; if (!w || !g || !this.cv.offsetParent) return; const D = this.C.D, a = Math.floor(this.day), b = Math.min(6, a + 1), t = this.day - a, mix = k => D.river_days[a][k] * (1 - t) + D.river_days[b][k] * t, flow = mix(1), rain = mix(4), calm = this.C.calm, tm = calm ? 0 : now;
    const bed = h * .95, top = h * .3, Y = u => bed - (bed - top) * u, lev = RiverScene.up(flow, D.scores.sizes), y = Y(lev), wet = Math.min(1, rain / 50);
    const sky = g.createLinearGradient(0, 0, 0, h * .8); sky.addColorStop(0, `rgb(${120 - 60 * wet},${178 - 74 * wet},${224 - 78 * wet})`); sky.addColorStop(1, `rgb(${246 - 90 * wet},${222 - 60 * wet},${190 - 10 * wet})`); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = `rgba(255,214,120,${.95 - wet})`; g.beginPath(); g.arc(w * .2, h * .17, Math.min(34, w * .06), 0, 7); g.fill();
    const cloud = (x, y, s) => { g.beginPath(); g.arc(x, y, 18 * s, 0, 7); g.arc(x + 22 * s, y - 10 * s, 23 * s, 0, 7); g.arc(x + 48 * s, y, 19 * s, 0, 7); g.rect(x, y, 48 * s, 19 * s); g.fill(); }; g.fillStyle = `rgb(${255 - 120 * wet},${255 - 112 * wet},${255 - 92 * wet})`; for (let i = 0; i < 5; i++) cloud(((i * .27 * w + tm * .008 * (1 + i % 3)) % (w + 160)) - 90, h * (.1 + .05 * (i % 3)), .8 + .25 * (i % 3));
    /* far bank with palms */
    g.fillStyle = '#c9a56e'; g.beginPath(); g.moveTo(0, Y(.98)); for (let x = 0; x <= w; x += 20) g.lineTo(x, Y(.93) + Math.sin(x / 90) * 5); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    const palm = (x, y, s) => { g.strokeStyle = '#6b4a2f'; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5 * s, y - 24 * s, x + 2 * s, y - 48 * s); g.stroke(); g.strokeStyle = '#3e6b3d'; g.lineWidth = 3.5 * s; const sw = calm ? 0 : Math.sin(tm / 900 + x) * 3 * (1 + wet * 2); for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * .62; g.beginPath(); g.moveTo(x + 2 * s, y - 48 * s); g.quadraticCurveTo(x + 2 * s + Math.cos(an) * 14 * s, y - 48 * s + Math.sin(an) * 18 * s, x + 2 * s + Math.cos(an) * 26 * s + sw, y - 40 * s + Math.sin(an) * 8 * s); g.stroke(); } };
    for (const [x, s] of [[.06, .8], [.34, .7], [.39, .9], [.62, .75]]) palm(w * x, Y(.94), s);
    /* near bank on the right: houses stand at different heights */
    const X = w * .52, bank = [[0, 0], [.08, .3], [.2, .37], [.32, .55], [.5, .6], [.62, .78], [.86, .82], [1, .84]]; g.fillStyle = '#a97f4c'; g.beginPath(); g.moveTo(X, h); for (const [bx, by] of bank) g.lineTo(X + bx * (w - X), Y(by)); g.lineTo(w, h); g.fill();
    const house = (x, base, s, c) => { const hh = 34 * s; g.fillStyle = c; g.fillRect(x, base - hh, 46 * s, hh); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x + 32 * s, base - hh, 14 * s, hh); g.fillStyle = '#7a4a33'; g.fillRect(x - 3 * s, base - hh - 5 * s, 52 * s, 6 * s); g.fillStyle = '#3b2a2a'; g.fillRect(x + 8 * s, base - 20 * s, 10 * s, 20 * s); g.fillStyle = base - 10 > y ? '#24307a' : '#ffd98a'; g.fillRect(x + 23 * s, base - 24 * s, 7 * s, 8 * s); };
    const hw = w - X, sc = Math.max(.62, Math.min(1.1, hw / 420)); house(X + hw * .1, Y(.33), sc * .85, '#e3c79b'); house(X + hw * .36, Y(.565), sc * .95, '#f0dcb6'); house(X + hw * .66, Y(.785), sc, '#e9cfa3');
    /* water */
    for (let k = 0; k < 3; k++) { const base = y + k * 9, G = g.createLinearGradient(0, base, 0, h); G.addColorStop(0, ['rgba(126,190,222,.75)', 'rgba(74,140,196,.75)', 'rgba(38,66,150,.82)'][k]); G.addColorStop(1, 'rgba(24,34,96,.95)'); g.fillStyle = G; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) g.lineTo(x, base + Math.sin(x / (46 + k * 14) + tm / (620 + k * 160)) * (3 + lev * 5) + Math.sin(x / 21 - tm / 500) * 1.6); g.lineTo(w, h); g.fill(); }
    /* boat */
    const bx = w * .27 + (calm ? 0 : Math.sin(tm / 5200) * w * .08), by = y + Math.sin(bx / 46 + tm / 620) * 5; g.save(); g.translate(bx, by); g.rotate(calm ? 0 : Math.sin(tm / 800) * .05); g.scale(sc, sc); g.fillStyle = '#7a3322'; g.beginPath(); g.moveTo(-46, -8); g.quadraticCurveTo(0, 6, 50, -16); g.quadraticCurveTo(38, 14, 6, 15); g.quadraticCurveTo(-34, 14, -46, -8); g.fill(); g.strokeStyle = '#4a2a20'; g.lineWidth = 3; g.beginPath(); g.moveTo(4, 2); g.lineTo(4, -58); g.stroke(); g.fillStyle = '#fff6e2'; g.beginPath(); g.moveTo(7, -58); g.quadraticCurveTo(42, -36, 40, -12); g.lineTo(7, -8); g.fill(); g.restore();
    if (rain > 2) { g.strokeStyle = 'rgba(225,238,255,.75)'; g.lineWidth = 1.4; g.beginPath(); const n = Math.min(150, rain * 2.6); for (let i = 0; i < n; i++) { const [px, py, v] = this.drops[i], yy = ((py * h + tm * .5 * v) % (h + 20)) - 10, xx = (px * (w + 80) - yy * .16 + 60) % (w + 60); if (yy < y + 6) { g.moveTo(xx, yy); g.lineTo(xx - 3, yy + 13); } } g.stroke(); }
    /* the measuring pole */
    const px = Math.max(30, w * .47), pw = 16, cs = ['#5fa9d6', '#e9b44c', '#e07a1e', '#c9341c'], ks = [0, .34, .52, .72, 1], ns = ['Normal', 'High', 'Very high', 'Extreme']; g.textAlign = 'right'; g.font = '600 14px "Readex Pro",sans-serif';
    for (let i = 0; i < 4; i++) { g.fillStyle = cs[i]; g.fillRect(px, Y(ks[i + 1]), pw, Y(ks[i]) - Y(ks[i + 1])); const ty = (Y(ks[i + 1]) + Y(ks[i])) / 2 + 5; g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.9)'; g.strokeText(ns[i], px - 9, ty); g.fillStyle = '#161a3a'; g.fillText(ns[i], px - 9, ty); } g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(px, Y(1), pw, Y(0) - Y(1));
    g.fillStyle = '#161a3a'; g.beginPath(); g.moveTo(px + pw + 2, y); g.lineTo(px + pw + 16, y - 9); g.lineTo(px + pw + 16, y + 9); g.fill();
  }
}
