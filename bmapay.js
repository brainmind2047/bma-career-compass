// BMA payments — UPI QR / UPI app link, UTR confirmation, referral code, preferred counselling slot.
// Shared by the website and the Career Compass app. Config: window.BMA_PAY = {upi, name, exec, ingas, site}.
(function () {
'use strict';
// ====== Settings for copies NOT served by Google Apps Script (Apps Script uses Script Properties instead) ======
const DEFAULT_UPI = 'kal1388@axisbank';                         // e.g. 'brainmind@okaxis' — BMA's UPI ID; empty = WhatsApp booking only
const DEFAULT_UPI_NAME = 'Brain & Mind Academy';
const WA = '9838793949';
// =============================================================================================================

const PLANS = {
  report:  {en:'Career Compass Report', hi:'करियर कम्पास रिपोर्ट', price:999, was:1999},
  counsel: {en:'Report + Counselling', hi:'रिपोर्ट + काउंसलिंग', price:2499, was:3999, session:true},
  mentor:  {en:'Family Mentorship', hi:'परिवार मेंटरशिप', price:5999, was:8999, session:true},
  retest:  {en:'Re-test', hi:'दोबारा टेस्ट', price:499, was:999}
};
const REF_OFF = 200;

// ---------------- QR code (byte mode, error correction M) ----------------
const ECC_M = [-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26];
const BLK_M = [-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16];
function rawModules(v) { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }
function dataCw(v) { return Math.floor(rawModules(v) / 8) - ECC_M[v] * BLK_M[v]; }
function gmul(x, y) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
function rsDivisor(d) { const r = new Array(d).fill(0); r[d - 1] = 1; let root = 1; for (let i = 0; i < d; i++) { for (let j = 0; j < d; j++) { r[j] = gmul(r[j], root); if (j + 1 < d) r[j] ^= r[j + 1]; } root = gmul(root, 2); } return r; }
function rsRem(data, div) { const r = new Array(div.length).fill(0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= gmul(c, f); }); } return r; }
function qr(text) {
  const bytes = Array.from(new TextEncoder().encode(text));
  let v = 1; for (; v <= 20; v++) { const cc = v <= 9 ? 8 : 16; if (4 + cc + bytes.length * 8 <= dataCw(v) * 8) break; }
  if (v > 20) throw new Error('Text too long for QR');
  const bits = []; const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
  put(4, 4); put(bytes.length, v <= 9 ? 8 : 16); bytes.forEach(b => put(b, 8));
  const cap = dataCw(v) * 8; put(0, Math.min(4, cap - bits.length)); put(0, (8 - bits.length % 8) % 8);
  for (let p = 0xEC; bits.length < cap; p ^= 0xEC ^ 0x11) put(p, 8);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  // error correction + interleave
  const nb = BLK_M[v], el = ECC_M[v], raw = Math.floor(rawModules(v) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb), div = rsDivisor(el);
  const blocks = []; for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k + shortLen - el + (i < nShort ? 0 : 1)); k += d.length; const e = rsRem(d, div); if (i < nShort) d.push(0); blocks.push(d.concat(e)); }
  const cw = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - el || j >= nShort) cw.push(b[i]); });
  // modules
  const size = v * 4 + 17, M = [...Array(size)].map(() => new Array(size).fill(false)), F = [...Array(size)].map(() => new Array(size).fill(false));
  const set = (x, y, d) => { M[y][x] = d; F[y][x] = true; };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([x, y]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4); } });
  if (v > 1) { const n = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, pos = [6]; for (let p = size - 7; pos.length < n; p -= step) pos.splice(1, 0, p);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) continue; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(pos[i] + dx, pos[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); } }
  const fmt = mask => { const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = ((d << 10) | r) ^ 0x5412, g = i => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i)); set(8, size - 8, true); };
  fmt(0);
  if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const bit = ((b >>> i) & 1) === 1, a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bit); set(c, a, bit); } }
  let i = 0; for (let right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) { const x = right - j, up = ((right + 1) & 2) === 0, y = up ? size - 1 - vert : vert; if (!F[y][x] && i < cw.length * 8) { M[y][x] = ((cw[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; } } }
  const maskFn = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
  const apply = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!F[y][x] && maskFn[m](x, y)) M[y][x] = !M[y][x]; };
  const penalty = () => { let p = 0, dark = 0;
    for (let a = 0; a < size; a++) { let rx = 1, ry = 1; for (let b = 1; b < size; b++) { if (M[a][b] === M[a][b - 1]) { rx++; if (rx === 5) p += 3; else if (rx > 5) p++; } else rx = 1; if (M[b][a] === M[b - 1][a]) { ry++; if (ry === 5) p += 3; else if (ry > 5) p++; } else ry = 1; } }
    for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
    M.forEach(r => r.forEach(c => { if (c) dark++; })); p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10; return p; };
  let best = 0, bestP = Infinity; for (let m = 0; m < 8; m++) { apply(m); fmt(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } apply(m); }
  apply(best); fmt(best);
  return {size, get: (x, y) => M[y][x]};
}
function qrSvg(text, px) {
  const q = qr(text), n = q.size + 8; let d = '';
  for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) if (q.get(x, y)) d += `M${x + 4},${y + 4}h1v1h-1z`;
  return `<svg xmlns="http:/\/www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="${px}" height="${px}" shape-rendering="crispEdges" role="img" aria-label="UPI QR code"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

// ---------------- dialog ----------------
const cfg = () => Object.assign({upi:DEFAULT_UPI, name:DEFAULT_UPI_NAME, exec:'', ingas:false, site:''}, window.BMA_PAY || {});
const hi = () => { const L = typeof window.BMA_LANG === 'function' ? window.BMA_LANG() : window.BMA_LANG; return L === 'hi' || (L == null && document.documentElement.lang === 'hi'); };
const T = (en, h) => hi() ? h : en;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rupee = n => '₹' + Number(n).toLocaleString('en-IN');
const isPhone = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const waLink = msg => 'https://wa.me/91' + WA + '?text=' + encodeURIComponent(msg);
const orderId = () => 'BMA-' + Date.now().toString(36).slice(-5).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
const pol = h => { const s = cfg().site; return (s ? s.replace(/#.*$/, '') : '') + '#' + h; };

const CSS = `
.bp-dlg{border:0;padding:0;border-radius:18px;width:min(520px,calc(100vw - 24px));max-height:calc(100dvh - 24px);background:light-dark(#fff,#111a2e);color:light-dark(#0f1b2d,#e6edf7);box-shadow:0 24px 70px rgba(0,0,0,.35);font:16px/1.5 Figtree,'Noto Sans Devanagari',system-ui,sans-serif;color-scheme:inherit}
.bp-dlg::backdrop{background:rgba(5,14,30,.6)}
.bp-in{padding:22px 22px 20px;overflow:auto;max-height:calc(100dvh - 24px);box-sizing:border-box}
.bp-x{position:absolute;top:10px;right:10px;width:38px;height:38px;border-radius:50%;border:0;background:light-dark(#eef2f8,#1b2740);color:inherit;font-size:22px;line-height:1;cursor:pointer}
.bp-dlg h2{margin:0 40px 2px 0;font-size:22px;line-height:1.25}
.bp-sum{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:6px 0 14px}
.bp-sum b{font-size:28px}.bp-sum s{color:light-dark(#55657a,#9aabc0)}.bp-off{font-size:12.5px;font-weight:800;background:#f5a524;color:#0b1f3a;border-radius:999px;padding:3px 9px}
.bp-dlg label{display:block;font-size:14px;font-weight:700;margin:10px 0 4px}
.bp-dlg input,.bp-dlg select{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border-radius:10px;border:1px solid light-dark(#cfd8e6,#2b3b5c);background:light-dark(#fff,#0b1220);color:inherit}
.bp-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bp-ref{display:grid;grid-template-columns:1fr auto;gap:8px}
.bp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:800;border-radius:12px;padding:12px 18px;border:2px solid #1d4ed8;background:#1d4ed8;color:#fff;cursor:pointer;text-decoration:none;min-height:48px}
.bp-btn.amber{background:#f5a524;border-color:#f5a524;color:#0b1f3a}.bp-btn.ghost{background:transparent;color:light-dark(#1d4ed8,#7ea6ff);border-color:currentColor}
.bp-btn[disabled]{opacity:.6;cursor:wait}
.bp-full{width:100%;margin-top:14px}
.bp-dlg .bp-chk{display:flex;gap:10px;align-items:flex-start;font-size:14px;font-weight:500;margin-top:14px}.bp-dlg .bp-chk input{width:20px;height:20px;flex:none;margin-top:2px}
.bp-dlg a{color:light-dark(#1d4ed8,#7ea6ff)}
.bp-dlg a.bp-btn{color:#fff}.bp-dlg a.bp-btn.amber{color:#0b1f3a}.bp-dlg a.bp-btn.ghost{color:light-dark(#1d4ed8,#7ea6ff)}
.bp-note{font-size:13.5px;color:light-dark(#55657a,#9aabc0);margin:8px 0 0}
.bp-err{color:light-dark(#b42318,#ff8a80);font-size:14px;font-weight:700;min-height:1.2em;margin:8px 0 0}
.bp-ok{color:light-dark(#0f7a52,#4fd39b);font-size:14px;font-weight:700}
.bp-pay{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center;margin:10px 0}
.bp-qr{background:#fff;border-radius:12px;padding:6px;line-height:0;border:1px solid #e3e9f2}
.bp-steps{margin:0;padding-left:20px;font-size:14.5px}.bp-steps li{margin:3px 0}
.bp-id{font-family:ui-monospace,Menlo,monospace;font-weight:700;background:light-dark(#f4f7fc,#101a2c);border-radius:8px;padding:2px 8px;word-break:break-all}
.bp-amt{font-size:30px;font-weight:800;margin:0}
@media(max-width:520px){.bp-pay{grid-template-columns:1fr;justify-items:center}.bp-steps{justify-self:stretch}.bp-row{grid-template-columns:1fr}}
`;
let dlg, st;
function ensure() {
  if (dlg) return;
  const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  dlg = document.createElement('dialog'); dlg.className = 'bp-dlg'; dlg.setAttribute('aria-labelledby', 'bp-h');
  document.body.appendChild(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}
function amount() { return st.plan.price - (st.refOk ? REF_OFF : 0); }
function head() {
  const p = st.plan, off = Math.round((1 - p.price / p.was) * 100);
  return `<button class="bp-x" type="button" aria-label="${T('Close', 'बंद करें')}" data-bp="close">×</button>
  <h2 id="bp-h">${esc(T(p.en, p.hi))}</h2>
  <div class="bp-sum"><b>${rupee(amount())}</b><s>${rupee(p.was)}</s><span class="bp-off">${st.refOk ? T('Referral applied', 'रेफ़रल लागू') : off === 50 ? off + T('% off', '% छूट') : T('Save ', '') + rupee(p.was - p.price) + T('', ' की बचत')}</span></div>`;
}
function step1() {
  const p = st.plan, d = st.d, tm = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const grades = ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'College', 'Other'];
  dlg.innerHTML = `<div class="bp-in">${head()}
  <form id="bp-f" novalidate>
    <label for="bp-n">${T('Student’s name', 'छात्र का नाम')}</label><input id="bp-n" autocomplete="name" value="${esc(d.name)}" required maxlength="60">
    <div class="bp-row"><div><label for="bp-m">${T('Parent’s mobile (WhatsApp)', 'अभिभावक का मोबाइल (WhatsApp)')}</label><input id="bp-m" inputmode="tel" autocomplete="tel-national" maxlength="14" value="${esc(d.mobile)}" required></div>
    <div><label for="bp-g">${T('Class', 'कक्षा')}</label><select id="bp-g">${grades.map(g => `<option value="${g}" ${d.grade === g ? 'selected' : ''}>${g.replace('Class', T('Class', 'कक्षा')).replace('College', T('College', 'कॉलेज')).replace('Other', T('Other', 'अन्य'))}</option>`).join('')}</select></div></div>
    <label for="bp-e">${T('Email for receipt (optional)', 'रसीद के लिए ईमेल (वैकल्पिक)')}</label><input id="bp-e" type="email" autocomplete="email" value="${esc(d.email)}" maxlength="80">
    ${p.session ? `<div class="bp-row"><div><label for="bp-dt">${T('Preferred session date', 'सत्र की पसंदीदा तारीख़')}</label><input id="bp-dt" type="date" min="${tm}" value="${esc(d.date)}"></div>
    <div><label for="bp-sl">${T('Preferred time', 'पसंदीदा समय')}</label><select id="bp-sl">${['10:00–12:00', '14:00–16:00', '17:00–19:00'].map(s => `<option ${d.slot === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div></div>
    <label for="bp-md">${T('Session mode', 'सत्र का तरीका')}</label><select id="bp-md"><option value="Online video call">${T('Online video call', 'ऑनलाइन वीडियो कॉल')}</option><option value="At the BMA centre" ${d.mode === 'At the BMA centre' ? 'selected' : ''}>${T('At the BMA centre', 'BMA केंद्र पर')}</option></select>
    <p class="bp-note">${T('BMA confirms the exact time on WhatsApp after payment.', 'भुगतान के बाद BMA WhatsApp पर सही समय पक्का करता है।')}</p>` : ''}
    <label for="bp-r">${T('Referral code (optional)', 'रेफ़रल कोड (वैकल्पिक)')}</label>
    <div class="bp-ref"><input id="bp-r" value="${esc(d.ref)}" maxlength="12" autocapitalize="characters" placeholder="BMA-XXXXX"><button class="bp-btn ghost" type="button" data-bp="ref">${T('Apply', 'लागू करें')}</button></div>
    <p class="bp-note" id="bp-rm">${st.refMsg || ''}</p>
    <label class="bp-chk"><input type="checkbox" id="bp-c" ${d.consent ? 'checked' : ''}><span>${T(`I am the parent / guardian (or the student is 18+). I agree to the <a href="${pol('terms')}" target="_blank" rel="noopener">terms &amp; refund policy</a> and the <a href="${pol('privacy')}" target="_blank" rel="noopener">privacy policy</a>.`, `मैं माता-पिता / अभिभावक हूँ (या छात्र 18+ है)। मैं <a href="${pol('terms')}" target="_blank" rel="noopener">शर्तों व रिफ़ंड नीति</a> और <a href="${pol('privacy')}" target="_blank" rel="noopener">गोपनीयता नीति</a> से सहमत हूँ।`)}</span></label>
    <p class="bp-err" id="bp-er" role="alert"></p>
    <button class="bp-btn amber bp-full" type="submit">${T('Continue to pay ', 'भुगतान के लिए आगे बढ़ें ') + rupee(amount())}</button>
    <p class="bp-note">${T('Fees in Indian rupees. No GST is charged. Pay by any UPI app.', 'शुल्क भारतीय रुपये में। कोई GST नहीं लगता। किसी भी UPI ऐप से भुगतान करें।')}</p>
  </form></div>`;
  dlg.querySelector('#bp-f').addEventListener('submit', e => { e.preventDefault(); next1(); });
}
function grab() {
  const v = id => { const el = dlg.querySelector(id); return el ? el.value.trim() : ''; };
  Object.assign(st.d, {name:v('#bp-n'), mobile:v('#bp-m').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''), grade:v('#bp-g'), email:v('#bp-e'), date:v('#bp-dt'), slot:v('#bp-sl'), mode:v('#bp-md'), ref:v('#bp-r').toUpperCase(), consent:(dlg.querySelector('#bp-c') || {}).checked});
}
function next1() {
  grab(); const d = st.d, er = m => { dlg.querySelector('#bp-er').textContent = m; };
  if (d.name.length < 2) return er(T('Please enter the student’s name.', 'कृपया छात्र का नाम लिखें।'));
  if (!/^[6-9]\d{9}$/.test(d.mobile)) return er(T('Please enter a valid 10-digit mobile number.', 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।'));
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return er(T('Please check the email address.', 'कृपया ईमेल पता जाँचें।'));
  if (st.plan.session && !d.date) return er(T('Please choose a preferred session date.', 'कृपया सत्र की तारीख़ चुनें।'));
  if (!d.consent) return er(T('Please tick the consent box to continue.', 'आगे बढ़ने के लिए सहमति पर टिक करें।'));
  if (d.ref && !st.refOk && !st.refNoted) { st.refNoted = /^BMA-[A-Z0-9]{5}$/.test(d.ref); }
  st.order = st.order || orderId(); step2();
}
function upiUrl() {
  const c = cfg(), note = (st.order + ' ' + st.plan.en).slice(0, 50);
  return 'upi://pay?pa=' + encodeURIComponent(c.upi) + '&pn=' + encodeURIComponent(c.name) + '&am=' + amount().toFixed(2) + '&cu=INR&tn=' + encodeURIComponent(note);
}
function waMsg(utr) {
  const d = st.d, p = st.plan;
  return [`Hello BMA, ${utr ? 'I have paid for' : 'I would like to book'} ${p.en} (${rupee(amount())}).`, `Order: ${st.order}`, `Student: ${d.name} (${d.grade})`, `Mobile: ${d.mobile}`,
    d.email ? `Email: ${d.email}` : '', p.session && d.date ? `Preferred session: ${d.date}, ${d.slot}, ${d.mode}` : '', d.ref ? `Referral code: ${d.ref}` : '', utr ? `UPI reference (UTR): ${utr}` : ''].filter(Boolean).join('\n');
}
function step2() {
  const c = cfg();
  if (!c.upi) {
    dlg.innerHTML = `<div class="bp-in">${head()}
      <p>${T('Online UPI payment is being set up. Send this booking to BMA on WhatsApp and we will share the payment details right away.', 'ऑनलाइन UPI भुगतान शुरू किया जा रहा है। यह बुकिंग WhatsApp पर BMA को भेजें, हम तुरंत भुगतान की जानकारी भेजेंगे।')}</p>
      <p>${T('Order', 'ऑर्डर')}: <span class="bp-id">${st.order}</span></p>
      <a class="bp-btn amber bp-full" target="_blank" rel="noopener" href="${waLink(waMsg(''))}">${T('Send booking on WhatsApp', 'बुकिंग WhatsApp पर भेजें')}</a>
      <button class="bp-btn ghost bp-full" type="button" data-bp="back">${T('Back', 'वापस')}</button></div>`;
    return;
  }
  const url = upiUrl(); let svg = ''; try { svg = qrSvg(url, 196); } catch (e) { svg = ''; }
  dlg.innerHTML = `<div class="bp-in">${head()}
    <p class="bp-amt">${T('Pay ', 'भुगतान करें ') + rupee(amount())}</p>
    <p class="bp-note">${T('Order', 'ऑर्डर')}: <span class="bp-id">${st.order}</span></p>
    <div class="bp-pay">${svg ? `<div class="bp-qr">${svg}</div>` : ''}
      <ol class="bp-steps"><li>${isPhone() ? T('Tap “Pay with UPI app” — or scan the QR from another phone.', '“UPI ऐप से भुगतान करें” दबाएँ — या दूसरे फ़ोन से QR स्कैन करें।') : T('Scan the QR with Google Pay, PhonePe, Paytm, BHIM or your bank app.', 'Google Pay, PhonePe, Paytm, BHIM या बैंक ऐप से QR स्कैन करें।')}</li>
      <li>${T('Check the name shows', 'जाँचें कि नाम दिखे')} <b>${esc(c.name)}</b> ${T('and the amount is', 'और राशि')} <b>${rupee(amount())}</b>.</li>
      <li>${T('After paying, enter the 12-digit UPI reference number (UTR) below.', 'भुगतान के बाद नीचे 12 अंकों का UPI रेफ़रेंस नंबर (UTR) लिखें।')}</li></ol></div>
    ${isPhone() ? `<a class="bp-btn bp-full" href="${esc(url)}">${T('Pay with UPI app', 'UPI ऐप से भुगतान करें')}</a>` : ''}
    <p class="bp-note">${T('UPI ID', 'UPI ID')}: <span class="bp-id">${esc(c.upi)}</span> <button class="bp-btn ghost" style="min-height:34px;padding:4px 10px;font-size:13px" type="button" data-bp="copy">${T('Copy', 'कॉपी')}</button></p>
    <label for="bp-u">${T('UPI reference number (UTR, 12 digits)', 'UPI रेफ़रेंस नंबर (UTR, 12 अंक)')}</label>
    <input id="bp-u" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="e.g. 412345678901">
    <p class="bp-note">${T('Find it in your UPI app under the payment details (“UPI Ref No.” or “UTR”).', 'यह आपके UPI ऐप में भुगतान विवरण में मिलेगा (“UPI Ref No.” या “UTR”)।')}</p>
    <p class="bp-err" id="bp-er" role="alert"></p>
    <button class="bp-btn amber bp-full" type="button" data-bp="paid">${T('I have paid — confirm', 'मैंने भुगतान कर दिया — पुष्टि करें')}</button>
    <button class="bp-btn ghost bp-full" type="button" data-bp="back">${T('Back', 'वापस')}</button></div>`;
}
function send(rec) {
  const c = cfg();
  if (c.ingas && window.google && google.script && google.script.run) return new Promise((ok, no) => google.script.run.withSuccessHandler(ok).withFailureHandler(no).savePayment(JSON.stringify(rec)));
  if (c.exec && /script\.google/.test(c.exec)) { const f = new URLSearchParams(Object.assign({kind:'payment'}, rec)); return fetch(c.exec, {method:'POST', mode:'no-cors', body:f}).then(() => 'sent'); }
  return Promise.resolve('none');
}
function paid() {
  const u = (dlg.querySelector('#bp-u').value || '').replace(/\D/g, ''), er = m => { dlg.querySelector('#bp-er').textContent = m; };
  if (!/^\d{12}$/.test(u)) return er(T('The UTR is a 12-digit number — please check it in your UPI app.', 'UTR 12 अंकों का नंबर है — कृपया UPI ऐप में जाँचें।'));
  const b = dlg.querySelector('[data-bp="paid"]'); b.disabled = true; b.textContent = T('Confirming…', 'पुष्टि हो रही है…');
  const d = st.d, rec = {order:st.order, plan:st.key, amount:amount(), name:d.name, mobile:d.mobile, email:d.email, grade:d.grade, date:d.date || '', slot:d.slot || '', mode:d.mode || '', ref:d.ref || '', utr:u, source:st.source, consent:'yes'};
  send(rec).then(r => step3(u, r), err => { b.disabled = false; b.textContent = T('I have paid — confirm', 'मैंने भुगतान कर दिया — पुष्टि करें'); er(String((err && err.message) || err).replace(/^(Error|Exception):\s*/, '')); });
}
function step3(utr, r) {
  const saved = r !== 'none';
  dlg.innerHTML = `<div class="bp-in"><button class="bp-x" type="button" aria-label="${T('Close', 'बंद करें')}" data-bp="close">×</button>
    <h2 id="bp-h">${T('Thank you!', 'धन्यवाद!')}</h2>
    <p class="bp-ok">${T('Payment details received', 'भुगतान का विवरण मिल गया')} · ${T('Order', 'ऑर्डर')} <span class="bp-id">${st.order}</span></p>
    <p>${T('BMA will check the payment (usually within a few hours, at most one working day) and send the student’s login on WhatsApp to', 'BMA भुगतान जाँचकर (आमतौर पर कुछ घंटों में, अधिकतम एक कार्यदिवस) छात्र का लॉगिन WhatsApp पर भेजेगा:')} <b>${esc(st.d.mobile)}</b>.</p>
    ${st.plan.session ? `<p>${T('Your counselling session request:', 'आपका काउंसलिंग सत्र अनुरोध:')} <b>${esc(st.d.date)}, ${esc(st.d.slot)}</b> · ${esc(st.d.mode)}</p>` : ''}
    <p>${saved ? T('To speed things up, you can also send the payment screenshot on WhatsApp.', 'जल्दी के लिए, भुगतान का स्क्रीनशॉट WhatsApp पर भी भेज सकते हैं।') : T('<b>Important:</b> please send these details on WhatsApp so BMA can match your payment.', '<b>ज़रूरी:</b> कृपया ये विवरण WhatsApp पर भेजें ताकि BMA आपका भुगतान मिला सके।')}</p>
    <a class="bp-btn ${saved ? 'ghost' : 'amber'} bp-full" target="_blank" rel="noopener" href="${waLink(waMsg(utr))}">${T('Send on WhatsApp', 'WhatsApp पर भेजें')}</a>
    <button class="bp-btn bp-full" type="button" data-bp="close">${T('Done', 'ठीक है')}</button></div>`;
  try { localStorage.removeItem('bma-pay-draft'); } catch (e) {}
}
function checkRef() {
  grab(); const code = st.d.ref, c = cfg(), m = dlg.querySelector('#bp-rm');
  st.refOk = false; st.refNoted = false;
  if (!/^BMA-[A-Z0-9]{5}$/.test(code)) { st.refMsg = T('Referral codes look like BMA-AB12C.', 'रेफ़रल कोड ऐसा दिखता है: BMA-AB12C'); step1(); return; }
  if (c.ingas && window.google && google.script && google.script.run) {
    m.textContent = T('Checking…', 'जाँच हो रही है…');
    google.script.run.withSuccessHandler(r => { const o = JSON.parse(r); st.refOk = !!o.ok; st.refMsg = o.ok ? T(`Code applied: ${rupee(REF_OFF)} off.`, `कोड लागू: ${rupee(REF_OFF)} की छूट।`) : T('This code is not valid.', 'यह कोड मान्य नहीं है।'); step1(); })
      .withFailureHandler(() => { st.refNoted = true; st.refMsg = T('Code noted — BMA will refund ₹200 after checking it.', 'कोड नोट हुआ — जाँच के बाद BMA ₹200 वापस करेगा।'); step1(); }).checkReferral(code);
  } else { st.refNoted = true; st.refMsg = T(`Code noted — BMA refunds ${rupee(REF_OFF)} to you after checking it.`, `कोड नोट हुआ — जाँच के बाद BMA आपको ${rupee(REF_OFF)} वापस करेगा।`); step1(); }
}
function open(key, opts) {
  ensure(); opts = opts || {};
  const plan = PLANS[key]; if (!plan) throw new Error('Unknown plan ' + key);
  let draft = {}; try { draft = JSON.parse(localStorage.getItem('bma-pay-draft') || '{}'); } catch (e) {}
  st = {key, plan, source:opts.source || 'Website', d:Object.assign({name:'', mobile:'', grade:'Class 10', email:'', date:'', slot:'', mode:'', ref:'', consent:false}, draft, opts.prefill || {}), refOk:false, refNoted:false, refMsg:'', order:null};
  step1(); dlg.showModal(); setTimeout(() => { const n = dlg.querySelector('#bp-n'); if (n && !n.value) n.focus(); }, 30);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-bp]'); if (!t || !dlg || !dlg.contains(t)) return;
  const a = t.dataset.bp;
  if (a === 'close') dlg.close(); else if (a === 'ref') checkRef(); else if (a === 'back') { step1(); } else if (a === 'paid') paid();
  else if (a === 'copy') { const c = cfg().upi; (navigator.clipboard ? navigator.clipboard.writeText(c) : Promise.reject()).then(() => { t.textContent = T('Copied', 'कॉपी हुआ'); }, () => { t.textContent = c; }); }
});
document.addEventListener('input', e => { if (!dlg || !dlg.contains(e.target) || !st || !dlg.querySelector('#bp-f')) return; try { grab(); const {name, mobile, grade, email} = st.d; localStorage.setItem('bma-pay-draft', JSON.stringify({name, mobile, grade, email})); } catch (x) {} });
window.BMAPay = {open, plans:PLANS, qrSvg, qr, refOff:REF_OFF};
})();
