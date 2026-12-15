/* Brain & Mind Academy: shared login and Google Sheet link for the standalone pages
   (learn.html, disc.html, learning-style.html). Uses the same login as the main site
   (localStorage "bma-life-user" + Firebase) and the same Apps Script web app. */
(function () {
  'use strict';
  // keep "//" out of template literals (same rule as the main site)
  const GAS = 'https:' + '//script.google.com/macros/s/AKfycbxxN6EK7THP1_RXyOCiKKHKeHOfxhHR6a0vMjCINptxoUkcjdBIjndU4GjEUyXP9HrNuQ/exec';
  const FB_BASE = 'https:' + '//www.gstatic.com/firebasejs/10.12.2/';
  const get = (k, d) => { try { const v = localStorage.getItem('bma-life-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('bma-life-' + k, JSON.stringify(v)); } catch (e) {} };
  const me = () => get('user', null);
  const ready = u => !!(u && u.uid && u.profile);
  const rid = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  const loadJs = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  let fbP = null;
  function fb() {
    const FBC = window.BMA_FIREBASE;
    if (!FBC) return Promise.reject(new Error('no firebase'));
    if (!fbP) fbP = loadJs(FB_BASE + 'firebase-app-compat.js').then(() => loadJs(FB_BASE + 'firebase-auth-compat.js')).then(() => {
      if (!firebase.apps.length) firebase.initializeApp(FBC);
      const a = firebase.auth();
      return new Promise(ok => { const off = a.onAuthStateChanged(() => { off(); ok(a); }); });
    });
    return fbP;
  }
  async function idToken() { const u = me(); if (!u || !u.verified) return ''; try { const a = await fb(); return a.currentUser ? await a.currentUser.getIdToken() : ''; } catch (e) { return ''; } }
  function guestId() { let g = get('learn-guest', ''); if (!g) { g = 'G-' + rid(10); set('learn-guest', g); } return g; }
  function post(data) { return fetch(GAS, {method: 'POST', mode: 'no-cors', body: new URLSearchParams(Object.assign({website: ''}, data))}); }
  // one row in the "Life Usage" tab, same columns as the main site's self-checks
  function log(tool, ev, extra) {
    try {
      const u = me() || {uid: guestId(), login: 'guest'}, sch = get('school', null) || {}, t = Date.now();
      const row = Object.assign({kind: 'usage', event: ev, uid: u.uid, login: u.login || 'guest', name: u.name || '', contact: u.phone || u.email || '', age: u.age || '', role: u.role || '',
        school: sch.sc || u.school || '', cls: sch.cl || u.cls || '', pmobile: u.pmobile || '', tool: tool,
        device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop', sid: String(t), sig: tool + '-' + ev + '-' + u.uid + '-' + t}, extra || {});
      Object.keys(row).forEach(k => { if (row[k] != null && typeof row[k] === 'object') row[k] = JSON.stringify(row[k]); });
      idToken().then(idt => post(Object.assign(row, {idt}))).catch(() => {});
    } catch (e) {}
  }
  // the signed-in person's earlier rows, from any device (verified logins only)
  async function history() {
    const u = me(); if (!u || !u.verified) return [];
    try { const idt = await idToken(); if (!idt) return []; const d = await fetch(GAS + '?api=history&idt=' + encodeURIComponent(idt)).then(r => r.json()); return d && d.ok ? d.items || [] : []; } catch (e) { return []; }
  }
  function login(next) { set('next', next || location.pathname.split('/').pop() + location.hash); location.href = 'index.html#/login'; }
  function status() {
    const u = me();
    if (ready(u) && u.login !== 'guest') return {on: true, name: u.name || '', synced: !!u.verified};
    return {on: false, name: u && u.name || ''};
  }
  window.BMALink = {me, ready, log, history, login, status};
})();
