// Brain & Mind Academy hub: admin (loaded on demand)
(function () {
'use strict';
const {store, esc, nav, footer, viewer, waLink, SITE, app, fb, GAS_URL, loadLib, route, me, ready, siteHi, setSiteLang} = window.BMAHub;
// ---- Admin page (#/admin): BMA staff only. Sign in with Google; the server checks the email on every request. ----
const ADM = {tab: 'overview', q: '', rows: null, off: 0, ov: null, email: '', busy: false};
const ADM_TABS = [
  ['overview', 'Overview'], ['results', 'Test results'], ['progress', 'In progress'], ['students', 'Students & PINs'],
  ['payments', 'Payments'], ['youth', 'Self-check results'], ['usage', 'Self-check activity'], ['users', 'Hub users'],
  ['leads', 'Leads & bookings'], ['questions', 'Question box'], ['reminders', 'Scholarship reminders'],
  ['free', 'Free access'], ['coupons', 'Coupons'], ['unlocks', 'Unlocks'], ['prices', 'Prices'], ['log', 'Admin log']];
const ADM_COLS = {
  results: ['Saved at', 'Student ID', 'Name', 'Class', 'School', 'Contact', 'Recommended stream', 'Career 1', 'Wellbeing'],
  progress: ['Last saved', 'Student ID', 'Name', 'Class', 'School', 'Mobile', 'Parts done', 'Status'],
  students: ['Student ID', 'Name', 'Mobile', 'Created', 'Created by', 'Last login', 'Failed tries', 'Status'],
  payments: ['Saved at', 'Order ID', 'Plan', 'Amount (₹)', 'Student name', 'Mobile', 'UTR', 'Status', 'Student ID'],
  youth: ['Saved at', 'Tool', 'Age band', 'School code', 'Class', 'Index (0–100)', 'Band', 'PHQ-4', 'Red flag'],
  usage: ['Saved at', 'Event', 'Name', 'Contact', 'Age', 'Role', 'Tool', 'Index', 'Band', 'PHQ-4', 'Red flag'],
  users: ['User ID', 'Login', 'Name', 'Mobile', 'Email', 'Age', 'Role', 'School code', 'Last seen', 'Uses'],
  leads: ['Saved at', 'Name', 'Mobile', 'Class', 'Interested in', 'Message', 'Status', 'Source'],
  questions: null, reminders: null, unlocks: null, prices: null, log: null,
  free: ['Email', 'Name', 'Note', 'Added', 'Valid till'],
  coupons: ['Code', 'Label', 'Uses allowed', 'Used', 'Expires', 'Status', 'Last used by', 'Last used at']};
const ADM_HELP = {
  results: 'Every finished Career Compass test. Open a report to see it in full and download the PDF.',
  progress: 'Students who started the test but have not sent their results yet.',
  students: 'Every Career Compass login. "Created by" shows who joined with a free code; they see a summary only until you give them the full report.',
  payments: 'Check that the money has arrived in your bank or UPI app before you verify a payment.',
  youth: 'Results of the self-checks in the hub (anonymous unless the person was logged in).',
  usage: 'Each start and finish of a hub check by logged-in users.',
  free: 'People on this list see every report in the hub for free when they log in with this Google email.',
  coupons: 'Coupon codes. Gift opens any one report, All-access opens everything for 1 year, Paid unlock is for someone who paid by UPI, Free is a Career Compass test code (summary only).'};

async function admCall(fn, ...args) {
  const a = await fb(); const u = a && a.currentUser; if (!u) throw new Error('Please sign in with Google first.');
  const idt = await u.getIdToken();
  const r = await fetch(GAS_URL, {method: 'POST', body: new URLSearchParams({rpc: fn, args: JSON.stringify([idt].concat(args))})});
  const j = await r.json(); if (!j || j.ok === false) throw new Error((j && j.error) || 'The server did not answer.');
  return typeof j.v === 'string' && /^[[{]/.test(j.v) && fn !== 'adminResult' ? JSON.parse(j.v) : j.v;
}
function adminPage() {
  if (window.BMASound) BMASound.setContext('browse');
  app.innerHTML = nav('') + `<main class="calm adm"><section class="sec"><div class="admtop"><div><p class="kicker">Brain &amp; Mind Academy · staff only</p><h1>Admin</h1></div><div id="admwho" class="small"></div></div>
    <div id="admbody"><p class="small">Checking your sign-in…</p></div></section></main>
    <dialog id="admdlg" class="admdlg"><div id="admdlgbody"></div><p><button class="btn ghost" type="button" id="admclose">Close</button></p></dialog>` + footer();
  document.getElementById('admclose').onclick = () => document.getElementById('admdlg').close();
  fb().then(a => { if (!a) throw new Error('Sign-in is not available right now.'); return new Promise(ok => { const off = a.onAuthStateChanged(u => { off(); ok(u); }); setTimeout(() => ok(a.currentUser), 5000); }); })
    .then(u => u ? admStart() : admSignIn()).catch(e => admSignIn(e.message));
}
function admSignIn(msg) {
  document.getElementById('admwho').innerHTML = '';
  document.getElementById('admbody').innerHTML = `<section class="card narrowc"><h3>Sign in to continue</h3><p>Use the BMA Google account. Only admin accounts can see student data.</p>
    ${msg ? `<p class="err" role="alert">${esc(msg)}</p>` : ''}<button class="btn gbtn" id="admg" type="button">Sign in with Google</button></section>`;
  document.getElementById('admg').onclick = () => fb().then(a => a.signInWithPopup(new firebase.auth.GoogleAuthProvider())).then(() => admStart()).catch(e => admSignIn(/popup|cancel/i.test(String(e && (e.code || e.message))) ? 'Sign-in was closed. Please try again.' : (e.message || 'Sign-in failed.')));
}
function admStart() {
  admCall('adminOverview').then(ov => {
    ADM.ov = ov; ADM.email = ov.email;
    document.getElementById('admwho').innerHTML = `Signed in as <b>${esc(ov.email)}</b> · <button class="link" id="admout" type="button">Sign out</button>`;
    document.getElementById('admout').onclick = () => fb().then(a => a.signOut()).then(() => admSignIn());
    admRender();
  }).catch(e => {
    document.getElementById('admbody').innerHTML = `<section class="card narrowc"><h3>No access</h3><p class="err">${esc(e.message)}</p><p>Sign in with the BMA Google account instead.</p><button class="btn ghost" id="admsw" type="button">Use another account</button></section>`;
    document.getElementById('admsw').onclick = () => fb().then(a => a.signOut()).then(() => admSignIn());
  });
}
function admRender() {
  const c = (ADM.ov && ADM.ov.counts) || {};
  const tabs = `<nav class="admtabs" aria-label="Admin sections">${ADM_TABS.map(([k, t]) => `<button type="button" class="admtab${ADM.tab === k ? ' on' : ''}" data-tab="${k}" aria-pressed="${ADM.tab === k}">${t}${k !== 'overview' && c[k] != null ? ` <span>${c[k]}</span>` : ''}</button>`).join('')}</nav>`;
  document.getElementById('admbody').innerHTML = tabs + '<div id="admpane"></div>';
  document.querySelectorAll('.admtab').forEach(b => b.onclick = () => { ADM.tab = b.dataset.tab; ADM.q = ''; ADM.rows = null; ADM.off = 0; admRender(); });
  if (ADM.tab === 'overview') admOverview(); else admTable();
}
function admOverview() {
  const o = ADM.ov, c = o.counts, P = document.getElementById('admpane');
  const tile = (k, n, label, warn) => `<button type="button" class="admtile${warn && n ? ' warn' : ''}" data-go="${k}"><b>${n}</b><span>${label}</span></button>`;
  P.innerHTML = `<div class="admtiles">
    ${tile('payments', o.pendingPay, 'payments to verify', 1)}${tile('results', o.followUps, 'test results with a wellbeing follow-up', 1)}${tile('progress', o.chatAlerts, 'chat safety alerts', 1)}${tile('youth', o.redFlags, 'self-check red flags', 1)}
    ${tile('results', c.results, 'tests finished')}${tile('progress', c.progress, 'tests in progress')}${tile('students', c.students, 'student logins')}${tile('youth', c.youth, 'self-check results')}
    ${tile('users', c.users, 'hub users')}${tile('leads', c.leads, 'leads & bookings')}${tile('questions', c.questions, 'questions')}${tile('coupons', c.coupons, 'coupon codes')}</div>
    <p class="small">Everything here comes live from the BMA Google Sheet. Changes you make are saved there and listed in the Admin log.</p>`;
  P.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { ADM.tab = b.dataset.go; ADM.rows = null; admRender(); });
}
function admForms(k) {
  if (k === 'students') return `<details class="card admform"><summary>Add a student, reset a PIN or unlock</summary>
      <form id="fadd" class="admrow"><input name="name" placeholder="Student name" required><input name="mob" placeholder="Mobile (10 digits)" inputmode="numeric" maxlength="10" required><button class="btn" type="submit">Add student</button></form>
      <form id="freset" class="admrow"><input name="who" placeholder="Student ID or mobile" required><button class="btn ghost" type="submit" name="op" value="reset">Reset PIN</button><button class="btn ghost" type="submit" name="op" value="unlock">Unlock</button></form>
      <div id="fout"></div></details>`;
  if (k === 'free') return `<form id="ffree" class="card admform admrow"><input name="email" type="email" placeholder="Google email" required><input name="name" placeholder="Name (optional)"><input name="note" placeholder="Note, e.g. school partner"><label class="small">Valid till <input name="till" type="date"></label><button class="btn" type="submit">Give free access</button><div id="fout" class="full"></div></form>`;
  if (k === 'coupons') return `<form id="fcoup" class="card admform admrow"><select name="kind"><option value="gift">Gift — any one report</option><option value="all">All-access — everything for 1 year</option><option value="paid">Paid unlock — paid by UPI</option><option value="free">Career Compass test (summary only)</option></select>
      <input name="n" type="number" min="1" max="100" value="5" aria-label="How many"><input name="label" placeholder="Label, e.g. who they are for"><button class="btn" type="submit">Make codes</button><div id="fout" class="full"></div></form>`;
  return '';
}
function admTable() {
  const k = ADM.tab, P = document.getElementById('admpane');
  P.innerHTML = `${ADM_HELP[k] ? `<p class="small">${ADM_HELP[k]}</p>` : ''}${admForms(k)}
    <div class="admsearch"><input id="admq" type="search" placeholder="Search…" value="${esc(ADM.q)}" aria-label="Search"><button class="btn ghost" id="admref" type="button">Refresh</button></div>
    <p class="small" id="admcount">Loading…</p><div class="admwrap"><table class="admtbl"><thead id="admhead"></thead><tbody id="admrows"></tbody></table></div><p><button class="btn ghost" id="admmore" type="button" hidden>Show more</button></p>`;
  let t; document.getElementById('admq').oninput = e => { clearTimeout(t); t = setTimeout(() => { ADM.q = e.target.value; ADM.rows = null; ADM.off = 0; admLoad(); }, 350); };
  document.getElementById('admref').onclick = () => { ADM.rows = null; ADM.off = 0; admLoad(); admCall('adminOverview').then(o => { ADM.ov = o; }); };
  document.getElementById('admmore').onclick = () => { ADM.off += 100; admLoad(true); };
  admBindForms(k); admLoad();
}
function admLoad(more) {
  const k = ADM.tab;
  admCall('adminRows', k, ADM.q, ADM.off).then(d => {
    if (k !== ADM.tab) return;
    ADM.head = d.head; ADM.rows = more && ADM.rows ? ADM.rows.concat(d.rows) : d.rows;
    const want = ADM_COLS[k] ? ADM_COLS[k].filter(h => d.head.includes(h)) : d.head.slice(0, 8);
    const idx = want.map(h => d.head.indexOf(h)), H = h => d.head.indexOf(h);
    document.getElementById('admcount').textContent = d.total ? `${d.matched} of ${d.total} rows${ADM.q ? ' match' : ''} · newest first` : 'Nothing here yet.';
    document.getElementById('admhead').innerHTML = `<tr>${want.map(h => `<th>${esc(h)}</th>`).join('')}${k === 'free' ? '<th>Share link</th>' : ''}<th></th></tr>`;
    document.getElementById('admrows').innerHTML = ADM.rows.map(r => {
      const v = h => H(h) >= 0 ? r.c[H(h)] : '';
      const flag = /FOLLOW|^high/i.test(v('Wellbeing') + v('Status')) || /yes|true/i.test(v('Red flag'));
      const acts = [`<button class="link" data-row="${r.n}">Details</button>`];
      if (k === 'results') acts.unshift(`<button class="btn sm" data-open="${r.n}">Open report</button>`);
      if (k === 'students') { acts.push(`<button class="link" data-st="reset" data-id="${esc(v('Student ID'))}">Reset PIN</button>`, `<button class="link" data-st="unlock" data-id="${esc(v('Student ID'))}">Unlock</button>`); if (/^Free code/i.test(v('Created by'))) acts.push(`<button class="link" data-st="full" data-id="${esc(v('Student ID'))}">Give full report</button>`); }
      if (k === 'payments' && !/^(Verified|Rejected)/.test(v('Status'))) acts.unshift(`<button class="btn sm" data-pay="verify" data-id="${esc(v('Order ID'))}">Verify</button> <button class="link" data-pay="reject" data-id="${esc(v('Order ID'))}">Reject</button>`);
      if (k === 'free' && v('Email').toLowerCase() !== 'brainmindspn@gmail.com') acts.push(`<button class="link" data-free="${esc(v('Email'))}">Remove</button>`);
      if (k === 'coupons' && /^Active/.test(v('Status'))) acts.push(`<button class="link" data-stop="${esc(v('Code'))}">Stop</button>`);
      const share = k === 'free' ? `<td class="acts">${admShare(v('Name'), v('Valid till'))}</td>` : '';
      return `<tr${flag ? ' class="flag"' : ''}>${idx.map(i => `<td>${esc(r.c[i])}</td>`).join('')}${share}<td class="acts">${acts.join(' ')}</td></tr>`;
    }).join('');
    document.getElementById('admmore').hidden = ADM.rows.length >= d.matched;
    admBindRows(k);
  }).catch(e => { document.getElementById('admcount').innerHTML = `<span class="err">${esc(e.message)}</span>`; });
}
const ADM_ACCESS_URL = 'https://mindhug.space/#/access';
function admShareText(name, till) { return `Hello${name ? ' ' + name : ''}, Brain & Mind Academy has given you full access to MindHug: all our programmes and reports${till ? ' (valid till ' + till + ')' : ''}. Open ${ADM_ACCESS_URL} and log in with Google using the same email address you shared with us.`; }
function admShare(name, till) { return `<button class="link" data-share-copy="${esc(admShareText(name, till))}">Copy link</button> <a class="link" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(admShareText(name, till))}">WhatsApp</a>`; }
function admDlg(html) { document.getElementById('admdlgbody').innerHTML = html; document.getElementById('admdlg').showModal(); }
function admOut(html) { const o = document.getElementById('fout'); if (o) o.innerHTML = html; else admDlg(html); }
const admLogin = (r, title) => `<div class="admok"><h3>${title}</h3><p>Student: <b>${esc(r.name || '')}</b><br>Student ID: <b>${esc(r.id)}</b><br>PIN: <b>${esc(r.pin)}</b></p><p class="small">Note the PIN now: it is stored only in a secure scrambled form.</p>
  ${r.mobile ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/91${esc(r.mobile)}?text=${encodeURIComponent('Namaste! Your BMA Career Compass login:\nStudent ID: ' + r.id + '\nPIN: ' + r.pin + '\nStart here: https://brainmind2047.github.io/bma-career-compass/test.html\n\n— Brain & Mind Academy, +91 9838793949')}">Send on WhatsApp</a>` : ''}</div>`;
function admConfirm(b, text, go) {
  if (b.dataset.sure) { b.disabled = true; go().finally(() => { b.disabled = false; }); return; }
  const old = b.textContent; b.dataset.sure = 1; b.textContent = text; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = old; } }, 6000);
}
function admBindRows(k) {
  const R = document.getElementById('admrows');
  R.querySelectorAll('[data-row]').forEach(b => b.onclick = () => admCall('adminRow', k, +b.dataset.row).then(o => admDlg(`<h3>Details</h3><dl class="admdl">${Object.entries(o).map(([h, v]) => `<dt>${esc(h)}</dt><dd>${esc(v).slice(0, 4000)}</dd>`).join('')}</dl>`)).catch(e => admDlg(`<p class="err">${esc(e.message)}</p>`)));
  R.querySelectorAll('[data-open]').forEach(b => b.onclick = () => {
    const w = window.open('', '_blank'); b.textContent = 'Opening…';
    admCall('adminResult', +b.dataset.open).then(j => { try { localStorage.setItem('bma-admin-view', j); } catch (e) {} const url = 'test.html#adminview'; if (w) w.location.href = url; else location.href = url; })
      .catch(e => { if (w) w.close(); admDlg(`<p class="err">${esc(e.message)}</p>`); }).finally(() => { b.textContent = 'Open report'; });
  });
  R.querySelectorAll('[data-st]').forEach(b => b.onclick = () => {
    const op = b.dataset.st, label = {reset: 'Tap again to reset the PIN', unlock: 'Tap again to unlock', full: 'Tap again: give the full report'}[op];
    admConfirm(b, label, () => admCall('adminStudent', op, b.dataset.id).then(r => { admDlg(op === 'reset' ? admLogin(r, 'New PIN') : `<p>${esc(r.message)}</p>`); if (op === 'full') admLoad(); }).catch(e => admDlg(`<p class="err">${esc(e.message)}</p>`)));
  });
  R.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (b.dataset.pay === 'reject') { admDlg(`<h3>Reject payment ${esc(id)}</h3><label>Reason<input id="rjwhy" value="amount not received"></label><p><button class="btn" id="rjgo" type="button">Reject</button></p>`);
      document.getElementById('rjgo').onclick = () => admCall('adminPay', id, 'reject', document.getElementById('rjwhy').value, false).then(r => { admDlg(`<p>${esc(r.message)}</p><a class="btn" target="_blank" rel="noopener" href="${esc(r.wa)}">Message the parent on WhatsApp</a>`); admLoad(); }).catch(e => admDlg(`<p class="err">${esc(e.message)}</p>`)); return; }
    admDlg(`<h3>Verify payment ${esc(id)}</h3><label class="chk"><input type="checkbox" id="vfok"> I have checked that this money has arrived in the BMA bank / UPI account.</label><label class="chk"><input type="checkbox" id="vfmail" checked> Also email the login to the parent (if they gave an email)</label><p class="err" id="vferr"></p><p><button class="btn" id="vfgo" type="button">Verify and create the login</button></p>`);
    document.getElementById('vfgo').onclick = () => { if (!document.getElementById('vfok').checked) { document.getElementById('vferr').textContent = 'Please confirm the money has arrived first.'; return; }
      document.getElementById('vfgo').disabled = true;
      admCall('adminPay', id, 'verify', '', document.getElementById('vfmail').checked).then(r => { admDlg(`<div class="admok"><h3>Payment verified</h3><p>${r.existing ? 'Existing student — PIN reset.' : 'New login created.'}<br>Student ID: <b>${esc(r.id)}</b><br>PIN: <b>${esc(r.pin)}</b><br>Referral code: <b>${esc(r.code)}</b>${r.mailed ? '<br>Login emailed to ' + esc(r.email) : ''}${r.session ? '<br>Session requested: ' + esc(r.session) + ' — call to fix the time.' : ''}</p>${r.refNote ? `<p class="warn">${esc(r.refNote)}</p>` : ''}<a class="btn" target="_blank" rel="noopener" href="${esc(r.wa)}">Send the login on WhatsApp</a></div>`); admLoad(); })
        .catch(e => { document.getElementById('vferr').textContent = e.message; document.getElementById('vfgo').disabled = false; }); };
  });
  R.querySelectorAll('[data-share-copy]').forEach(b => b.onclick = () => { const txt = b.dataset.shareCopy, done = () => { b.textContent = 'Copied ✓'; setTimeout(() => { b.textContent = 'Copy link'; }, 2000); }; if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done).catch(() => admDlg(`<p>Copy this message:</p><textarea class="admcodes" readonly rows="4">${esc(txt)}</textarea>`)); else admDlg(`<p>Copy this message:</p><textarea class="admcodes" readonly rows="4">${esc(txt)}</textarea>`); });
  R.querySelectorAll('[data-free]').forEach(b => b.onclick = () => admConfirm(b, 'Tap again to remove', () => admCall('adminFree', 'remove', b.dataset.free).then(r => { admOut(`<p>${esc(r.message)}</p>`); admLoad(); }).catch(e => admOut(`<p class="err">${esc(e.message)}</p>`))));
  R.querySelectorAll('[data-stop]').forEach(b => b.onclick = () => admConfirm(b, 'Tap again to stop', () => admCall('adminStopCoupon', b.dataset.stop).then(r => { admOut(`<p>${esc(r.message)}</p>`); admLoad(); }).catch(e => admOut(`<p class="err">${esc(e.message)}</p>`))));
}
function admBindForms(k) {
  const f = id => document.getElementById(id), busy = (form, on) => form.querySelectorAll('button').forEach(x => { x.disabled = on; });
  if (k === 'students') {
    f('fadd').onsubmit = e => { e.preventDefault(); const F = e.target; busy(F, true); admCall('adminStudent', 'add', F.name.value, F.mob.value).then(r => { admOut(admLogin(r, 'Student added')); F.reset(); admLoad(); }).catch(er => admOut(`<p class="err">${esc(er.message)}</p>`)).finally(() => busy(F, false)); };
    f('freset').onsubmit = e => { e.preventDefault(); const F = e.target, op = (e.submitter && e.submitter.value) || 'reset'; busy(F, true); admCall('adminStudent', op, F.who.value).then(r => admOut(op === 'reset' ? admLogin(r, 'New PIN') : `<p>${esc(r.message)}</p>`)).catch(er => admOut(`<p class="err">${esc(er.message)}</p>`)).finally(() => busy(F, false)); };
  }
  if (k === 'free') f('ffree').onsubmit = e => { e.preventDefault(); const F = e.target; busy(F, true); admCall('adminFree', 'add', F.email.value, F.name.value, F.note.value, F.till.value).then(r => { admOut(`<p class="admok">${esc(r.message)}</p>`); F.reset(); admLoad(); }).catch(er => admOut(`<p class="err">${esc(er.message)}</p>`)).finally(() => busy(F, false)); };
  if (k === 'coupons') f('fcoup').onsubmit = e => { e.preventDefault(); const F = e.target; busy(F, true); admCall('adminCoupons', F.kind.value, F.n.value, F.label.value).then(r => { admOut(`<div class="admok"><p><b>${r.codes.length} codes made</b> (valid till ${esc(r.expires)}):</p><textarea class="admcodes" readonly rows="${Math.min(10, r.codes.length)}">${esc(r.codes.join('\n'))}</textarea><p><button class="btn ghost" type="button" id="cpy">Copy codes</button></p></div>`); const c = f('cpy'); if (c) c.onclick = () => navigator.clipboard.writeText(r.codes.join('\n')).then(() => { c.textContent = 'Copied'; }); admLoad(); }).catch(er => admOut(`<p class="err">${esc(er.message)}</p>`)).finally(() => busy(F, false)); };
}

window.adminPage = adminPage;
})();
