/* Keeps approvals, reports and the record. On the shared online dashboard everyone sees them; opened from a folder they stay on this device. */
const Store = {
  db: null, server: false, edit: false, local: false, me: null, subs: {}, L: {},
  async start() {
    let user = null; try { this.db = await window.claude?.use?.('db') || null; user = await window.claude?.use?.('user') || null; } catch { this.db = null; }
    if (this.db) { try { this.edit = user ? (await user.canEdit()) === true : false; this.me = user ? await user.id?.() : null; } catch { this.edit = false; } }
    else if (!window.claude && await this.office()) { this.server = true; setInterval(() => document.hidden || this.office().then(() => this.tell()), 15000); }
    else { this.local = true; this.edit = !window.claude; try { this.L = JSON.parse(localStorage.getItem('flood-office') || '{}'); } catch { } }
    for (const [c, fs] of Object.entries(this.subs)) fs.forEach(f => this.listen(c, f));
  },
  on(col, f) { (this.subs[col] ||= []).push(f); },
  listen(col, f) { if (this.db) this.db.collection(col).onSnapshot(s => f(s.docs.map(d => ({ id: d.id, ...d.data() }))), () => f([])); else f(Object.entries(this.L[col] || {}).map(([id, d]) => ({ id, ...d }))); },
  /* the project's own server (flood/api.py): it knows who is logged in and checks every right again */
  async office() { try { const r = await fetch('/office', { headers: { Accept: 'application/json' } }); if (!r.ok || !r.headers.get('content-type')?.includes('json')) return false; const d = await r.json(); this.edit = d.role !== 'volunteer'; this.me = d.name; this.L = d.data; return true; } catch { return false; } },
  tell() { for (const [c, fs] of Object.entries(this.subs)) fs.forEach(f => this.listen(c, f)); },
  async post(url, body) { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }); if (!r.ok) throw Object.assign(Error(r.status), { detail: (await r.json().catch(() => ({}))).detail }); return r.json(); },
  async send(col, id, d) {
    if (col === 'shelters') await this.post(`/shelters/${id}`, { yes: d.open }); else if (col === 'reports') await this.post('/reports', { kind: d.kind, road: d.road, place: d.v, text: d.text }); else if (col === 'checks') await this.post(`/reports/${id}/check`, { yes: d.yes });
    else if (id === 'notice') await this.post('/notice', { text: d.text }); else if (id === 'plan') { const p = await this.post('/plans', { ...d.res, closed_roads: d.closed, refused: d.refused }); await this.post(`/plans/${p.id}/approve`); }
    await this.office(); this.tell();
  },
  async put(col, id, data) { if (this.server) return this.send(col, id, data); if (this.db) return this.db.collection(col).doc(id).set(data); (this.L[col] ||= {})[id] = data; this.keep(col); },
  keep(col) { try { localStorage.setItem('flood-office', JSON.stringify(this.L)); } catch { } for (const f of this.subs[col] || []) this.listen(col, f); },
  id: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  note(what) { if (this.edit && !this.server) return this.put('log', this.id(), { at: new Date().toISOString(), what: String(what).slice(0, 300) }).catch(() => { }); }
};
