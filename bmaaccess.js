/* Brain & Mind Academy — paid reports, sale prices, coupons and free access by email (shared by every BMA page).
   The score, safety alerts and helplines always stay free. The rest of a report opens when one of these is true:
   - the person is logged in with a Google email that BMA added to the "Free access" list (everything free),
   - they used an all-access code (BMA-ALL-…) or bought the all-reports pass,
   - they used a gift code (BMA-GIFT-…) or paid for this report.
   Prices can be changed in the Google Sheet tab "Prices"; the values below are only the fallback. */
(function () {
  'use strict';
  var EXEC = 'https://script.google.com/macros/s/AKfycbxxN6EK7THP1_RXyOCiKKHKeHOfxhHR6a0vMjCINptxoUkcjdBIjndU4GjEUyXP9HrNuQ/exec';
  var WA = '919838793949';
  var HUB = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/bmaaccess\.js.*$/, '') : './'; })();
  var STUDENT = ['sel', 'friction', 'netsafe', 'respect', 'nourish', 'choices', 'digital', 'aspirant', 'college', 'money', 'family', 'move', 'habits', 'focus'];
  var ADULT = ['burnout', 'couple', 'homeclimate', 'clarity', 'parent', 'balance', 'shift', 'encore', 'early', 'jobready', 'workplace', 'wheel'];
  var PRICES = {pass: ['All reports for 1 year', 3999, 1999], personality: ['Personality Compass report', 999, 499], disc: ['DISC report', 999, 499],
    learnstyle: ['Learning Style report', 599, 299], calm: ['Calm Mind report', 799, 399], kys: ['Know Your Style learning hub', 1999, 999], compass: ['Career Compass report', 2999, 1999]};
  STUDENT.forEach(function (k) { PRICES[k] = PRICES[k] || ['Full report', 399, 199]; });
  ADULT.forEach(function (k) { PRICES[k] = PRICES[k] || ['Full report', 799, 399]; });
  var FREE = {schoolaudit: 1};
  var INCLUDES = {kys: ['disc', 'learnstyle']}; /* buying the hub also opens these reports */
  var LS = 'bma-access';
  function load() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} }
  var st = load();
  if (st.prices) Object.keys(st.prices).forEach(function (k) { PRICES[k] = st.prices[k]; });
  var hi = function () { var l = (document.documentElement.getAttribute('data-lang') || document.documentElement.lang || '').toLowerCase(); return l.indexOf('hi') === 0; };
  var inr = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); };
  var URLCODE = (function () { try { var c = (new URLSearchParams(location.search).get('code') || '').trim().toUpperCase(); return /^BMA-[A-Z]+-[A-Z0-9]+$/.test(c) ? c : ''; } catch (e) { return ''; } })();
  function price(item) { return PRICES[item] || null; }
  function isFree(item) { return !!FREE[item] || !price(item); }
  function unlocked(item) { if (isFree(item)) return true; var s = st; if (s.all && (!s.until || s.until > Date.now())) return true; var its = s.items || []; if (its.indexOf(item) >= 0) return true; return its.some(function (k) { return (INCLUDES[k] || []).indexOf(item) >= 0; }); }

  // ---- login (shares the hub's Google login on this site) ----
  var fbP = null;
  function loadJs(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function auth() {
    if (!window.BMA_FIREBASE) return Promise.resolve(null);
    if (!fbP && window.bmaFb) fbP = window.bmaFb().then(function (a) { return new Promise(function (ok) { var off = a.onAuthStateChanged(function () { off(); ok(a); }); setTimeout(function () { ok(a); }, 4000); }); }).catch(function () { return null; });
    if (!fbP) {
      var B = 'https://www.gstatic.com/firebasejs/10.12.2/';
      fbP = (window.firebase && firebase.auth ? Promise.resolve() : loadJs(B + 'firebase-app-compat.js').then(function () { return loadJs(B + 'firebase-auth-compat.js'); }))
        .then(function () { if (!firebase.apps.length) firebase.initializeApp(window.BMA_FIREBASE); var a = firebase.auth(); return new Promise(function (ok) { var off = a.onAuthStateChanged(function () { off(); ok(a); }); setTimeout(function () { ok(a); }, 4000); }); })
        .catch(function () { return null; });
    }
    return fbP;
  }
  function idt() { return auth().then(function (a) { return a && a.currentUser ? a.currentUser.getIdToken() : ''; }).catch(function () { return ''; }); }
  function email() { return auth().then(function (a) { return a && a.currentUser ? (a.currentUser.email || '') : ''; }); }
  function rpc(fn, args) { return fetch(EXEC, {method: 'POST', body: new URLSearchParams({rpc: fn, args: JSON.stringify(args)})}).then(function (r) { return r.json(); }).then(function (j) { if (!j || j.ok === false) throw new Error((j && j.error) || 'Could not connect'); return j.v; }); }

  var listeners = [];
  function changed() { listeners.forEach(function (f) { try { f(); } catch (e) {} }); }
  var refreshing = null;
  function refresh() {
    if (refreshing) return refreshing;
    refreshing = idt().then(function (t) { return rpc('access', [t]); }).then(function (v) {
      v = typeof v === 'string' ? JSON.parse(v) : v;
      st = {email: v.email || '', all: !!v.all, until: v.until || 0, items: v.items || [], prices: v.prices || null, t: Date.now()};
      if (v.prices) Object.keys(v.prices).forEach(function (k) { PRICES[k] = v.prices[k]; });
      save(st); changed(); return st;
    }).catch(function () { return st; }).then(function (x) { refreshing = null; return x; });
    return refreshing;
  }
  var upiP = null;
  function upi() { if (!upiP) upiP = fetch(EXEC + '?api=config').then(function (r) { return r.json(); }).catch(function () { return {}; }); return upiP; }

  function tag(item) {
    var p = price(item); if (!p || FREE[item]) return '<span class="bma-tag bma-free">' + (hi() ? 'मुफ़्त' : 'Free') + '</span>';
    var off = Math.round((1 - p[2] / p[1]) * 100);
    return '<span class="bma-tag"><s>' + inr(p[1]) + '</s> <b>' + inr(p[2]) + '</b> <em>' + off + '% ' + (hi() ? 'छूट' : 'off') + '</em></span>';
  }
  function panel(item, title, copy) {
    var p = price(item), pp = price('pass'), H = hi();
    var t = function (en, h) { return H ? h : en; };
    var name = title || (p && p[0]) || 'Full report';
    return '<section class="bma-lock" data-bma-item="' + esc(item) + '" role="region" aria-label="' + esc(t('Unlock the full report', 'पूरी रिपोर्ट खोलें')) + '">' +
      '<div class="bma-lock-h"><span aria-hidden="true">🔒</span><div><h3>' + esc(copy ? t(copy.h[0], copy.h[1]) : t('Your full report is ready', 'आपकी पूरी रिपोर्ट तैयार है')) + '</h3>' +
      '<p>' + esc(copy ? t(copy.p[0], copy.p[1]) : t('Your score and any safety advice are above, free. Unlock the rest: your score in each area, what is driving it, your step-by-step plan, the 30-day tracker, ready scripts and the PDF.', 'आपका स्कोर और सुरक्षा सलाह ऊपर मुफ़्त है। बाकी खोलें: हर क्षेत्र का स्कोर, उसकी वजहें, कदम-दर-कदम योजना, 30-दिन का ट्रैकर, तैयार वाक्य और PDF।')) + '</p></div></div>' +
      '<div class="bma-buy"><div class="bma-opt"><b>' + esc(name) + '</b> ' + tag(item) + '<button type="button" class="bma-btn" data-bma-pay="' + esc(item) + '">' + esc(t('Pay', 'भुगतान करें')) + ' ' + inr(p[2]) + '</button></div>' +
      (pp && item !== 'pass' ? '<div class="bma-opt"><b>' + esc(t('All reports for 1 year', 'सभी रिपोर्ट 1 साल के लिए')) + '</b> ' + tag('pass') + '<button type="button" class="bma-btn ghost" data-bma-pay="pass">' + esc(t('Pay', 'भुगतान करें')) + ' ' + inr(pp[2]) + '</button></div>' : '') + '</div>' +
      '<div class="bma-pay" hidden></div>' +
      '<form class="bma-code" novalidate><label>' + esc(t('Have a coupon code?', 'कूपन कोड है?')) + ' <input maxlength="24" autocapitalize="characters" autocomplete="off" placeholder="BMA-GIFT-XXXXX"' + (URLCODE ? ' value="' + esc(URLCODE) + '"' : '') + '></label><button type="submit" class="bma-btn ghost">' + esc(t('Apply', 'लगाएँ')) + '</button></form>' +
      '<p class="bma-msg" role="status"></p>' +
      '<p class="bma-small">' + esc(t('Have free access from BMA? ', 'क्या BMA ने आपको मुफ़्त पहुँच दी है? ')) + '<a class="bma-login" href="' + HUB + '#/login">' + esc(t('Log in with your Google email', 'अपने Google ईमेल से लॉग इन करें')) + '</a>' + esc(t(' — everything opens automatically.', ' — सब कुछ अपने आप खुल जाएगा।')) + ' <button type="button" class="bma-link" data-bma-refresh>' + esc(t('Check again', 'फिर से जाँचें')) + '</button></p></section>';
  }
  function bindPanel(el, item, onOpen) {
    var msg = el.querySelector('.bma-msg'), H = hi();
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bma-pay]');
      if (b) {
        var it = b.getAttribute('data-bma-pay'), p = price(it), box = el.querySelector('.bma-pay'); box.hidden = false;
        box.innerHTML = '<p>' + (H ? 'लोड हो रहा है…' : 'Loading…') + '</p>';
        Promise.all([upi(), email()]).then(function (r) {
          var c = r[0] || {}, em = r[1] || st.email || '', note = 'BMA ' + (p[0] || it);
          var link = c.upi ? 'upi://pay?pa=' + encodeURIComponent(c.upi) + '&pn=' + encodeURIComponent(c.name || 'Brain and Mind Academy') + '&am=' + p[2] + '&cu=INR&tn=' + encodeURIComponent(note.slice(0, 40)) : '';
          var wtxt = 'Hello BMA, I have paid ' + inr(p[2]) + ' for: ' + (p[0] || it) + ' (' + it + ').' + (em ? ' My email: ' + em + '.' : '') + ' Screenshot attached. Please unlock it.';
          box.innerHTML = '<ol><li>' + (link ? '<a class="bma-btn" href="' + esc(link) + '">' + (H ? 'UPI ऐप से ' : 'Pay ') + inr(p[2]) + (H ? ' भुगतान करें' : ' with any UPI app') + '</a>' : '') +
            (c.upi ? ' <span class="bma-small">' + (H ? 'या इस UPI ID पर भेजें: ' : 'or send to UPI ID: ') + '<b>' + esc(c.upi) + '</b></span>' : '') + '</li>' +
            '<li>' + (H ? 'भुगतान का स्क्रीनशॉट WhatsApp पर भेजें: ' : 'Send the payment screenshot on WhatsApp: ') + '<a class="bma-btn ghost" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(wtxt) + '">WhatsApp BMA</a></li>' +
            '<li>' + (H ? 'हम कुछ घंटों में आपको अनलॉक कोड भेजेंगे। ऊपर कूपन बॉक्स में लगाएँ।' : 'We send you an unlock code within a few hours. Enter it in the coupon box.') + '</li></ol>';
        });
        return;
      }
      if (e.target.closest('[data-bma-refresh]')) { msg.textContent = H ? 'जाँच हो रही है…' : 'Checking…'; refresh().then(function () { if (unlocked(item)) onOpen(); else msg.textContent = st.email ? (H ? 'इस ईमेल (' + st.email + ') के लिए अभी मुफ़्त पहुँच नहीं है।' : 'No free access yet for ' + st.email + '.') : (H ? 'कृपया पहले Google से लॉग इन करें।' : 'Please log in with Google first.'); }); }
    });
    el.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); var code = el.querySelector('input').value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
      if (code.length < 6) { msg.textContent = H ? 'कृपया पूरा कोड लिखें।' : 'Please enter the full code.'; return; }
      msg.textContent = H ? 'कोड जाँच रहे हैं…' : 'Checking the code…';
      idt().then(function (t) {
        if (!t) { msg.innerHTML = (H ? 'कोड लगाने के लिए पहले Google से लॉग इन करें, ताकि यह आपके अकाउंट में सुरक्षित रहे: ' : 'Please log in with Google first, so the unlock is saved to your account: ') + '<a href="' + HUB + '#/login">' + (H ? 'लॉग इन' : 'Log in') + '</a>'; return; }
        return rpc('redeem', [t, code, item]).then(function (v) { v = typeof v === 'string' ? JSON.parse(v) : v; msg.textContent = (v && v.message) || (H ? 'खुल गया!' : 'Unlocked!'); return refresh(); }).then(function () { if (unlocked(item)) onOpen(); });
      }).catch(function (err) { msg.textContent = err.message || (H ? 'यह कोड काम नहीं कर रहा।' : 'That code did not work.'); });
    });
  }
  /* Lock part of a report.
     container: the element that holds the report's sections.
     keep: function(childElement, index) -> true to keep it visible (score, safety, helplines).  */
  function gate(container, item, keep, title) {
    if (!container || isFree(item)) return;
    var kids = Array.prototype.slice.call(container.children).filter(function (c) { return !c.classList.contains('bma-lock'); });
    var hidden = [], firstHidden = null;
    function close() {
      if (unlocked(item)) return open();
      kids.forEach(function (c, i) { if (!keep(c, i)) { c.classList.add('bma-hidden'); hidden.push(c); if (!firstHidden) firstHidden = c; } });
      var old = container.querySelector('.bma-lock'); if (old) old.remove();
      if (!hidden.length) return;
      var w = document.createElement('div'); w.innerHTML = panel(item, title); var el = w.firstChild;
      container.insertBefore(el, firstHidden); bindPanel(el, item, open);
      document.querySelectorAll('[data-bma-pdf]').forEach(function (b) { b.classList.add('bma-hidden'); });
    }
    function open() {
      hidden.forEach(function (c) { c.classList.remove('bma-hidden'); }); hidden = [];
      var l = container.querySelector('.bma-lock'); if (l) l.remove();
      document.querySelectorAll('[data-bma-pdf]').forEach(function (b) { b.classList.remove('bma-hidden'); });
    }
    close();
    var me = function () { if (unlocked(item)) open(); };
    listeners.push(me);
    if (!st.t || Date.now() - st.t > 60000) refresh();
  }
  /* For a whole page or course section: draw the lock panel inside el (copy = {h: [en, hi], p: [en, hi]}); onOpen runs once it is unlocked. */
  function lock(el, item, title, copy, onOpen) {
    if (!el) return; if (unlocked(item)) { onOpen && onOpen(); return; }
    el.innerHTML = panel(item, title, copy); bindPanel(el.firstChild, item, function () { onOpen && onOpen(); });
    if (!st.t || Date.now() - st.t > 60000) refresh();
  }
  /* For pages that redraw themselves: lock the report whenever it appears.
     o = {item, sel, when: () => true when the report is on screen, keep: (child, i) => true to keep visible, title} */
  function auto(o) {
    var box = document.querySelector(o.sel); if (!box) return;
    var busy = false;
    function check() {
      if (busy) return; busy = true;
      try { if (o.when() && !box.querySelector('.bma-lock') && !unlocked(o.item)) gate(box, o.item, o.keep, o.title); } finally { busy = false; }
    }
    new MutationObserver(function () { setTimeout(check, 0); }).observe(box, {childList: true});
    check();
  }
  var css = document.createElement('style');
  css.textContent = '.bma-hidden{display:none!important}.bma-lock{border:2px solid #2E7D7A;border-radius:22px;background:#F6FBF9;padding:20px 22px;margin:16px 0}.bma-lock-h{display:flex;gap:12px;align-items:flex-start}.bma-lock-h span{font-size:28px;line-height:1}.bma-lock h3{margin:0 0 4px}.bma-lock p{margin:.3em 0}' +
    '.bma-buy{display:grid;gap:10px;margin:14px 0}.bma-opt{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:#fff;border:1px solid rgba(31,59,69,.14);border-radius:16px;padding:12px 14px}.bma-opt>b{flex:1 1 180px}' +
    '.bma-tag{display:inline-flex;gap:6px;align-items:baseline;font-size:15px}.bma-tag s{color:#7a8a8f}.bma-tag b{font-size:18px;color:#1F3B45}.bma-tag em{font-style:normal;background:#F2C4A0;color:#5a2d0c;border-radius:999px;padding:2px 8px;font-size:12.5px;font-weight:700}.bma-free{background:#EAF5F0;color:#1d5c3f;border-radius:999px;padding:2px 10px;font-weight:700;font-size:13px}' +
    '.bma-btn{display:inline-block;background:#2E7D7A;color:#fff!important;border:0;border-radius:999px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer;text-decoration:none;min-height:42px}.bma-btn.ghost{background:#fff;color:#2E7D7A!important;border:1.5px solid #2E7D7A}' +
    '.bma-code{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;margin:10px 0 4px}.bma-code input{display:block;margin-top:4px;padding:10px 12px;border-radius:12px;border:1px solid rgba(31,59,69,.25);font:inherit;min-width:220px;text-transform:uppercase}' +
    '.bma-msg{font-weight:600;color:#1F3B45;min-height:1.2em}.bma-small{font-size:14.5px;color:#4F6268}.bma-link{background:none;border:0;color:#2E7D7A;text-decoration:underline;font:inherit;cursor:pointer;padding:0}.bma-pay{background:#fff;border-radius:14px;padding:6px 14px;border:1px dashed #2E7D7A}.bma-pay ol{margin:8px 0;padding-left:20px}.bma-pay li{margin:8px 0}';
  document.head.appendChild(css);
  window.BMAAccess = {gate: gate, auto: auto, lock: lock, tag: tag, price: price, unlocked: unlocked, refresh: refresh, isFree: isFree, prices: function () { return PRICES; }, state: function () { return st; }, onChange: function (f) { listeners.push(f); }};
})();
