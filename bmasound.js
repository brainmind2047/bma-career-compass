// BMA Sound — soft UI sounds and generative calm music, synthesised live with the Web Audio API (no audio files).
// Public API: BMASound.setContext('assess'|'browse'), BMASound.play('tap'|'select'|'next'|'back'|'done'), BMASound.suggestMusic()
(function () {
'use strict';
if (window.BMASound) return;
const KEY = 'bma-sound';
let pref = {fx: true, music: false, asked: false};
try { pref = Object.assign(pref, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch (e) {} };
const AC = window.AudioContext || window.webkitAudioContext;
let ctx = null, master = null, fxBus = null, musicBus = null, reverb = null, context = 'browse';

function init() {
  if (ctx || !AC) return !!ctx;
  try {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    // soft reverb from a generated impulse
    reverb = ctx.createConvolver(); const len = ctx.sampleRate * 3, imp = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    reverb.buffer = imp; const rvGain = ctx.createGain(); rvGain.gain.value = 0.55; reverb.connect(rvGain); rvGain.connect(master);
    fxBus = ctx.createGain(); fxBus.gain.value = 0.5; fxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master); musicBus.connect(reverb);
  } catch (e) { ctx = null; }
  return !!ctx;
}
function resume() { if (ctx && ctx.state === 'suspended') ctx.resume(); }

// ---------- UI sounds ----------
function tone(freq, start, dur, opts) {
  opts = opts || {};
  const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o.type = opts.type || 'sine'; o.frequency.setValueAtTime(freq, start);
  if (opts.glide) o.frequency.exponentialRampToValueAtTime(freq * opts.glide, start + dur);
  f.type = 'lowpass'; f.frequency.value = opts.cut || 3200;
  const peak = opts.vol || 0.18;
  g.gain.setValueAtTime(0.0001, start); g.gain.exponentialRampToValueAtTime(peak, start + (opts.att || 0.008)); g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(f); f.connect(g); g.connect(fxBus); if (opts.rev) g.connect(reverb);
  o.start(start); o.stop(start + dur + 0.05);
}
const SOUNDS = {
  tap: t => { tone(1250, t, 0.06, {type: 'triangle', vol: 0.09, cut: 2600}); },
  select: t => { const notes = [523.25, 587.33, 659.25, 783.99, 880]; tone(notes[Math.floor(Math.random() * notes.length)], t, 0.28, {type: 'sine', vol: 0.16, rev: true}); tone(1046.5, t, 0.12, {type: 'triangle', vol: 0.04}); },
  next: t => { tone(659.25, t, 0.18, {vol: 0.13, rev: true}); tone(987.77, t + 0.09, 0.3, {vol: 0.13, rev: true}); },
  back: t => { tone(659.25, t, 0.16, {vol: 0.1}); tone(493.88, t + 0.08, 0.22, {vol: 0.1}); },
  done: t => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * 0.12, 1.4, {vol: 0.12, rev: true, att: 0.02})); }
};
let lastPlay = 0;
function play(name) {
  if (!pref.fx || !init()) return; resume();
  const now = ctx.currentTime; if (now - lastPlay < 0.035) return; lastPlay = now;
  (SOUNDS[name] || SOUNDS.tap)(now + 0.005);
}

// ---------- generative calm music ----------
const CHORDS = [[220.0, 261.63, 329.63, 392.0], [196.0, 246.94, 293.66, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 261.63, 329.63, 392.0]];
const BELLS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
let musicOn = false, timer = null, step = 0, voices = [];
function pad(chord, t, len) {
  chord.forEach((f, i) => {
    [0, 1].forEach(k => {
      const o = ctx.createOscillator(), g = ctx.createGain(), fl = ctx.createBiquadFilter();
      o.type = k ? 'triangle' : 'sine'; o.frequency.value = f * (k ? 1.003 : 0.997) / (i === 0 ? 2 : 1);
      fl.type = 'lowpass'; fl.frequency.value = 900;
      const v = (i === 0 ? 0.05 : 0.032) * (k ? 0.5 : 1);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 3.2); g.gain.setValueAtTime(v, t + len - 3.2); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 1.5);
      o.connect(fl); fl.connect(g); g.connect(musicBus); o.start(t); o.stop(t + len + 1.6); voices.push(o);
    });
  });
}
function bell(t) {
  const f = BELLS[Math.floor(Math.random() * BELLS.length)], o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
  o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 3.6); voices.push(o);
}
function scheduleBar() {
  const t = ctx.currentTime + 0.1, len = 9;
  pad(CHORDS[step % CHORDS.length], t, len); step++;
  for (let b = 0; b < 3; b++) if (Math.random() < 0.6) bell(t + 1 + Math.random() * (len - 2));
  voices = voices.filter(v => { try { return v.context && true; } catch (e) { return false; } }).slice(-80);
}
function startMusic() {
  if (musicOn || !init()) return; resume(); musicOn = true;
  musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(musicBus.gain.value, ctx.currentTime); musicBus.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 3);
  scheduleBar(); timer = setInterval(scheduleBar, 9000); ui();
}
function stopMusic(fast) {
  if (!musicOn || !ctx) return; musicOn = false; clearInterval(timer); timer = null;
  const t = ctx.currentTime; musicBus.gain.cancelScheduledValues(t); musicBus.gain.setValueAtTime(musicBus.gain.value, t); musicBus.gain.linearRampToValueAtTime(0, t + (fast ? 0.4 : 2.5));
  const vs = voices; voices = []; setTimeout(() => vs.forEach(v => { try { v.stop(); } catch (e) {} }), fast ? 500 : 2600); ui();
}
function syncMusic() { if (pref.music && context === 'assess') startMusic(); else stopMusic(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(true); else syncMusic(); });

// ---------- control pill ----------
const CSS = '.bms{position:fixed;right:14px;bottom:14px;z-index:9998;display:flex;gap:6px;font:600 13px/1 Figtree,system-ui,sans-serif}' +
  '.bms button{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(255,255,255,.18);background:rgba(11,31,58,.88);color:#fff;border-radius:999px;padding:9px 12px;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 6px 18px rgba(0,0,0,.18);min-height:38px}' +
  '.bms button[aria-pressed="false"]{opacity:.65}.bms .lbl{display:inline}@media(max-width:560px){.bms .lbl{display:none}.bms{bottom:10px;right:10px}}' +
  '.bms button.playing .ic{animation:bmsp 1.6s ease-in-out infinite}@keyframes bmsp{50%{transform:scale(1.25)}}' +
  '.bmsask{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:9999;background:#0b1f3a;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 14px 40px rgba(0,0,0,.3);display:flex;gap:10px;align-items:center;flex-wrap:wrap;max-width:min(520px,calc(100vw - 24px));font:500 15px/1.4 Figtree,system-ui,sans-serif}' +
  '.bmsask b{font-weight:800}.bmsask button{font:inherit;font-weight:800;border-radius:10px;padding:8px 14px;cursor:pointer;border:2px solid #f5a524}.bmsask .y{background:#f5a524;color:#0b1f3a}.bmsask .n{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}' +
  '@media print{.bms,.bmsask{display:none!important}}';
let box = null;
function ui() {
  if (!document.body) return;
  if (!box) {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    box = document.createElement('div'); box.className = 'bms'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Sound settings');
    box.innerHTML = '<button type="button" data-bms="fx"><span class="ic"></span><span class="lbl"></span></button><button type="button" data-bms="music"><span class="ic"></span><span class="lbl"></span></button>';
    document.body.appendChild(box);
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-bms]'); if (!b) return; e.stopPropagation(); init(); resume();
      if (b.dataset.bms === 'fx') { pref.fx = !pref.fx; save(); if (pref.fx) play('select'); }
      else { pref.music = !pref.music; pref.asked = true; save(); if (pref.music) { startMusic(); } else stopMusic(); }
      ui();
    });
  }
  const [fx, mu] = box.querySelectorAll('button');
  fx.setAttribute('aria-pressed', pref.fx); fx.querySelector('.ic').textContent = pref.fx ? '🔊' : '🔇'; fx.querySelector('.lbl').textContent = pref.fx ? 'Sounds on' : 'Sounds off'; fx.title = pref.fx ? 'Turn click sounds off' : 'Turn click sounds on';
  mu.setAttribute('aria-pressed', pref.music); mu.querySelector('.ic').textContent = '🎵'; mu.querySelector('.lbl').textContent = pref.music ? (musicOn ? 'Calm music on' : 'Calm music: in assessments') : 'Calm music off'; mu.title = pref.music ? 'Turn calm music off' : 'Play calm music during assessments';
  mu.classList.toggle('playing', musicOn);
}
function suggestMusic() {
  if (pref.asked || pref.music || !AC || document.querySelector('.bmsask')) return;
  const d = document.createElement('div'); d.className = 'bmsask'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Calm music');
  d.innerHTML = '<span>🎵 <b>Play soft, calming music</b> while you answer?</span><button type="button" class="y">Yes, play</button><button type="button" class="n">No thanks</button>';
  document.body.appendChild(d);
  d.addEventListener('click', e => {
    const y = e.target.closest('.y'), n = e.target.closest('.n'); if (!y && !n) return; e.stopPropagation();
    pref.asked = true; pref.music = !!y; save(); d.remove(); if (y) { init(); resume(); startMusic(); } ui();
  });
  setTimeout(() => { if (d.isConnected) { d.remove(); } }, 15000);
}
function setContext(c) {
  const prev = context; context = c === 'assess' ? 'assess' : 'browse';
  if (context === 'assess' && prev !== 'assess') suggestMusic();
  syncMusic(); ui();
}

// ---------- automatic click sounds ----------
document.addEventListener('click', e => {
  if (!pref.fx) return;
  const el = e.target.closest('button, a, [role="button"], [role="tab"], input[type="checkbox"], input[type="radio"], label.opt, summary');
  if (!el || el.closest('.bms, .bmsask') || el.disabled) return;
  const cls = ' ' + (el.className || '') + ' ', txt = (el.textContent || '').trim().toLowerCase();
  let s = 'tap';
  if (el.dataset.bmsSound) s = el.dataset.bmsSound;
  else if (/ (opt|need|chip|day|ch|opt-btn|lk|ans) /.test(cls) || el.matches('input[type="checkbox"], input[type="radio"], [aria-pressed], [role="radio"], [role="tab"]')) s = 'select';
  else if (/^(back|previous|पीछे|वापस)/.test(txt)) s = 'back';
  else if (/^(next|continue|see my|start|आगे|शुरू|submit|finish|i have paid|send)/.test(txt) || el.type === 'submit') s = 'next';
  play(s);
}, true);
document.addEventListener('input', e => { if (pref.fx && e.target.type === 'range' && Math.random() < 0.35) play('tap'); }, true);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ui); else ui();

window.BMASound = {play, setContext, suggestMusic, startMusic, stopMusic, prefs: () => Object.assign({}, pref)};
})();
