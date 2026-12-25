/* The Urdu page for everyone. Used by index.html and by the light page urdu.html. Shows only shelters that an official opened. */
const Awam = {
  levels: [
    ['پانی کا امکان کم', '#5fa9d6', '#10233f', ['ضروری کاغذات، دوائیں اور پینے کا پانی ایک تھیلے میں تیار رکھیں۔', 'سرکاری اعلان سنتے رہیں۔', 'دریا، نہر اور نالے کے کنارے سے دور رہیں۔']],
    ['ہوشیار رہیں', '#f0b93f', '#2b1c00', ['کاغذات، دوائیں، پینے کا پانی اور ٹارچ تیار رکھیں۔ فون چارج کر لیں۔', 'اناج اور جانور اونچی جگہ پر پہنچائیں۔', 'گھر والوں کے ساتھ طے کریں کہ کس راستے سے نکلنا ہے۔', 'سرکاری اعلان سنتے رہیں۔']],
    ['خطرہ زیادہ ہے', '#b84c0d', '#ffffff', ['سرکاری حکم ملے یا پانی قریب آتا نظر آئے تو فوراً نکلیں، دیر نہ کریں۔', 'بچوں، بزرگوں، بیماروں اور حاملہ خواتین کو پہلے محفوظ جگہ پہنچائیں۔', 'بہتے پانی میں نہ چلیں اور نہ گاڑی چلائیں۔', 'بجلی کا مین سوئچ بند کریں۔ گیلے ہاتھوں سے نہ چھوئیں۔']],
    ['خطرہ بہت زیادہ ہے', '#b3230f', '#ffffff', ['سرکاری حکم ملتے ہی، یا پانی قریب آتا نظر آئے تو، اونچی جگہ یا کھلے کیمپ میں چلے جائیں۔', 'پانی گھر تک پہنچ جائے تو چھت یا سب سے اونچی جگہ پر جائیں اور 1122 پر فون کریں۔', 'بہتے پانی میں نہ چلیں اور نہ گاڑی چلائیں۔', 'گرے ہوئے بجلی کے تار سے دور رہیں۔']]],
  level(t) { const s = t.risk / t.people; return s < .05 ? 0 : s < .2 ? 1 : s < .4 ? 2 : 3; },
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  draw(el, P, open, notice, pick) {
    const t = P.tehsils[pick] || P.tehsils[0], [name, bg, ink, steps] = this.levels[this.level(t)], e = this.esc;
    const near = open.map(s => ({ ...s, km: Math.hypot(s.x - t.x, s.y - t.y) })).sort((a, b) => a.km - b.km).slice(0, 3);
    el.innerHTML = `
<section class="aw-notice"><h2>سرکاری اعلان</h2><p>${notice?.text ? e(notice.text) : 'یہاں ابھی کوئی سرکاری اعلان نہیں لکھا گیا۔ تازہ وارننگ کے لیے NDMA، PDMA سندھ یا ضلعی انتظامیہ کا اعلان دیکھیں۔'}</p><p class="aw-small">سرکاری اعلان اور اس صفحے میں فرق ہو تو سرکاری اعلان مانیں۔</p></section>
${P.mode === 'practice' ? '<p class="aw-test">یہ مشق ہے، اصل وارننگ نہیں۔ یہاں کی معلومات فرضی ہیں۔</p>' : ''}
<h1>آپ کس علاقے میں ہیں؟</h1>
<div class="aw-pick">${P.tehsils.map((q, i) => `<button type="button" data-aw="${i}" aria-pressed="${i === P.tehsils.indexOf(t)}">${e(q.ur)}</button>`).join('')}</div>
<section class="aw-level" style="background:${bg};color:${ink}"><p>${e(t.ur)}، اگلے 7 دن</p><strong>${name}</strong><p>یہ اندازہ ہے۔ کم خطرے کا مطلب یہ نہیں کہ آپ محفوظ ہیں۔</p></section>
<h2>اب کیا کریں</h2><ol class="aw-steps">${steps.map(s => `<li>${s}</li>`).join('')}</ol>
<h2>قریبی کھلا کیمپ</h2>${near.length ? `<ul class="aw-camps">${near.map(s => `<li><b>${e(s.name)}</b> <span>${e(t.ur)} شہر سے تقریباً ${Math.round(s.km)} کلومیٹر</span></li>`).join('')}</ul>` : '<p class="aw-none">ابھی کسی افسر نے کوئی کیمپ منظور نہیں کیا۔ کیمپ کا پتہ 1122 یا 1736 سے پوچھیں۔</p>'}
<h2>مدد کے لیے فون کریں</h2><div class="aw-phones"><a href="tel:1122"><b>1122</b><span>ریسکیو</span></a><a href="tel:1736"><b>1736</b><span>PDMA سندھ</span></a></div>
<p class="aw-small">یہ تحقیقی نظام ہے۔ ماہرین کی منظوری تک اسے صرف مدد کے طور پر دیکھیں۔</p>`;
    el.querySelectorAll('[data-aw]').forEach(b => b.onclick = () => { this.draw(el, P, open, notice, +b.dataset.aw); el.querySelector(`[data-aw="${b.dataset.aw}"]`).focus(); this.now = +b.dataset.aw; });
  }
};
