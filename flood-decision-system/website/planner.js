/* The relief planner in the browser. Same rules as flood/plan.py, but a fast search in place of the exact solver.
   tests/test_planner.py compares the two. */
(function (root) {
  const rows = D => {
    const V = D.villages.map((r, i) => Object.fromEntries([['i', i], ...D.village_cols.map((c, k) => [c, r[k]])]));
    const R = D.roads.map((r, i) => ({ i, a: r[0], b: r[1], km: r[2], min: r[3], main: r[4], bridge: r[5], wet: r[6], chance: r[7] }));
    const P = D.places.map((r, i) => ({ i, kind: r[0], name: r[1], v: r[2], x: r[3], y: r[4], places: r[5], state: r[6], chance: r[7] }));
    return { V, R, P };
  };

  /* shortest dry road from one village; returns minutes and the road used to reach each village */
  function dijkstra(n, near, from, limit = Infinity) {
    const min = new Float64Array(n).fill(Infinity), via = new Int32Array(n).fill(-1), heap = [];
    const push = q => { let i = heap.push(q) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= q[0]) break; heap[i] = heap[p]; i = p; } heap[i] = q; };
    const pop = () => { const top = heap[0], q = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= q[0]) break; heap[i] = heap[c]; i = c; } heap[i] = q; } return top; };
    for (const s of [].concat(from)) { min[s] = 0; push([0, s]); }
    while (heap.length) {
      const [d, u] = pop(); if (d > min[u]) continue;
      for (const r of near[u]) { const t = r.a === u ? r.b : r.a, m = d + r.min; if (m < min[t] && m <= limit) { min[t] = m; via[t] = r.i; push([m, t]); } }
    }
    return { min, via };
  }
  function net(V, R, closed, dry = true) {
    const near = V.map(() => []);
    for (const r of R) if ((!dry || !r.wet) && !closed.has(r.i)) { near[r.a].push(r); near[r.b].push(r); }
    return near;
  }
  /* villages with no dry road to a safe hospital */
  function hospitals(m, closed) {
    const from = [...new Set(m.P.filter(p => p.kind === 'hospital' && p.state === 'safe').map(p => p.v))];
    return dijkstra(m.V.length, net(m.V, m.R, closed), from).min;
  }

  function plan(D, m, res, closedList = [], opt = {}) {
    const { V, R, P } = m, H = D.help, closed = new Set(closedList), near = net(V, R, closed), sites = P.filter(p => p.places > 0 && p.state === 'safe' && !(opt.refused || []).includes(p.i));
    const L = [], tree = {};
    for (const s of sites) {
      const t = tree[s.i] = dijkstra(V.length, near, s.v, H.camp_minutes);
      for (const v of V) {
        if (v.risk <= 0) continue;
        if (t.min[v.i] < Infinity) L.push({ v: v.i, s: s.i, w: v.w, boat: 0, small: v.small });
        else { const km = Math.hypot(v.x - s.x, v.y - s.y); if (km <= H.boat_km) L.push({ v: v.i, s: s.i, w: v.w, boat: (2 * km / H.boat_kmh + .5) / H.boat_seats, small: v.small }); }
      }
    }
    const seats = res.tents * H.people_per_tent, hours = res.boats * H.boat_hours * H.move_days;
    const reach = new Set(L.map(l => l.v)), sum = f => [...reach].reduce((a, i) => a + (f(V[i]) ? V[i].risk : 0), 0), all = sum(() => 1), part = all ? H.fair_share * sum(v => v.small) / all : 0;
    /* places with few choices go first, so that easy ones do not take their room */
    const dv = new Float64Array(V.length), ds = new Float64Array(P.length);
    for (const l of L) if (!l.boat) { dv[l.v]++; ds[l.s] += V[l.v].risk; }
    const order = lam => L.slice().sort((a, b) => (b.w - lam * b.boat) - (a.w - lam * a.boat) || a.boat - b.boat || dv[a.v] - dv[b.v] || ds[a.s] - ds[b.s]);
    const left = new Float64Array(V.length), room = new Float64Array(P.length), open = new Uint8Array(P.length);
    function fill(list, keep, fair = true) {
      let score = 0, total = 0, boat = hours, tents = seats, cap = 0; const moves = [];
      for (const v of V) left[v.i] = v.risk;
      for (const s of sites) { room[s.i] = open[s.i] ? s.places : 0; cap += room[s.i]; }
      const take = (l, most) => { if (!open[l.s]) return 0; let q = Math.min(left[l.v], room[l.s], tents, most); if (l.boat) q = Math.min(q, boat / l.boat); if (q < .5) return 0; left[l.v] -= q; room[l.s] -= q; tents -= q; boat -= q * l.boat; score += q * l.w; total += q; if (keep) moves.push({ v: l.v, s: l.s, n: q, boat: l.boat > 0 }); return q; };
      if (fair) { let quota = part * Math.min(seats, cap); for (const l of list) if (l.small && quota > 0) quota -= take(l, quota); }
      for (const l of list) { if (tents < .5) break; take(l, Infinity); }
      return keep ? { score, total, moves, boat: hours - boat } : score;
    }
    const pick = (lam, fair, fixed) => {
      const list = order(lam); open.fill(0); let now = 0;
      if (fixed) { fixed.forEach(j => open[j] = 1); return { list, score: fill(list, false, fair), set: fixed }; }
      const set = [];
      for (let k = 0; k < Math.min(res.camps, sites.length); k++) { let best = null; for (const s of sites) if (!open[s.i]) { open[s.i] = 1; const q = fill(list, false, fair); open[s.i] = 0; if (!best || q > best[0] + .01) best = [q, s.i]; } if (!best || best[0] <= now + .01) break; now = best[0]; open[best[1]] = 1; set.push(best[1]); }
      for (let round = 0; round < 2; round++) { let better = false; for (let k = 0; k < set.length; k++) for (const s of sites) if (!open[s.i]) { open[set[k]] = 0; open[s.i] = 1; const q = fill(list, false, fair); if (q > now + .5) { now = q; set[k] = s.i; better = true; } else { open[set[k]] = 1; open[s.i] = 0; } } if (!better) break; }
      return { list, score: now, set };
    };
    const tries = [0, 4, 9], bestOf = (fair, fixed) => tries.map(l => pick(l, fair, fixed)).reduce((a, b) => b.score > a.score + .01 ? b : a);
    const finish = (b, fair) => { let r = null; for (const l of [0, 1, 2, 4, 6, 9, 14, 20, 40]) { open.fill(0); b.set.forEach(j => open[j] = 1); const q = fill(order(l), true, fair); if (!r || q.score > r.score) r = q; } return r; };
    const need = V.reduce((a, v) => a + v.risk * v.w, 0);
    const b = sites.length ? bestOf(true) : { set: [] }, a = sites.length ? finish(b, true) : { score: 0, total: 0, moves: [], boat: 0 };
    /* the simple way: camps nearest to the big towns */
    const towns = V.filter(v => v.town).map(t => sites.slice().sort((p, q) => Math.hypot(p.x - t.x, p.y - t.y) - Math.hypot(q.x - t.x, q.y - t.y)).map(p => p.i)), simple = [];
    for (let k = 0; k < sites.length; k++) for (const o of towns) if (!simple.includes(o[k]) && simple.length < res.camps) simple.push(o[k]);
    const sm = simple.length ? finish({ set: simple }, false) : { score: 0 };
    const camps = b.set.map(j => {
      const mv = a.moves.filter(q => q.s === j), n = Math.round(mv.reduce((x, q) => x + q.n, 0));
      return { s: j, people: n, moves: mv, water: n * H.water_litres, food: n * H.food_kcal, tents: Math.ceil(n / H.people_per_tent), toilets: Math.ceil(n / H.people_per_toilet), boat: Math.round(mv.filter(q => q.boat).reduce((x, q) => x + q.n, 0)) };
    }).filter(c => c.people > 0).sort((x, y) => y.people - x.people);
    camps.forEach((c, k) => c.teams = Math.floor(res.teams / camps.length) + (k < res.teams % camps.length ? 1 : 0));
    /* the roads each village takes, for the map */
    const path = (v, s) => { const t = tree[s], out = [v]; let u = v; while (t.via[u] >= 0) { const r = R[t.via[u]]; u = r.a === u ? r.b : r.a; out.push(u); } return out; };
    for (const q of a.moves) q.path = q.boat ? null : path(q.v, q.s);
    const small = V.filter(v => v.small);
    return { camps, moves: a.moves, people: Math.round(a.total), reached: need ? a.score / need : 0, simple: need ? sm.score / need : 0, boatHours: a.boat, boatShare: hours ? a.boat / hours : 0, tentShare: seats ? a.total / seats : 0, sites: sites.length,
      small: { risk: small.reduce((x, v) => x + v.risk, 0), helped: Math.round(a.moves.filter(q => V[q.v].small).reduce((x, q) => x + q.n, 0)) } };
  }
  /* what would help most: makes the plan again with a little more of one thing */
  const more = (D, m, q) => { const now = plan(D, m, q.res, q.closed, { refused: q.refused }).people; return [['camps', 5], ['boats', 50], ['tents', 5000]].map(([k, n]) => ({ k, n, gain: Math.max(0, plan(D, m, { ...q.res, [k]: q.res[k] + n }, q.closed, { refused: q.refused }).people - now) })); };
  root.Planner = { rows, plan, hospitals, more };
  /* as a worker, so that the page never stops while it thinks */
  if (typeof WorkerGlobalScope !== 'undefined' && root instanceof WorkerGlobalScope) { let D, m; root.onmessage = e => { const q = e.data; if (q.D) { D = q.D; m = rows(D); return; } if (q.more) root.postMessage({ id: q.id, more: more(D, m, q) }); else root.postMessage({ id: q.id, plan: plan(D, m, q.res, q.closed, { refused: q.refused }) }); }; }
})(typeof window === 'undefined' ? globalThis : window);
