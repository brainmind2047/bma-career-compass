/* Brain & Mind Academy — social media links.
   Paste each full link between the quotes (for example 'https://www.instagram.com/brainmindacademy/').
   Leave a link empty to hide that icon. When every link is empty, the "Follow us" block stays hidden. */
window.BMA_SOCIAL = {
  instagram: 'https://www.instagram.com/brainmindacademy/',
  facebook: '',
  youtube: '',
  linkedin: '',
  x: '',
  whatsapp: 'https://wa.me/919838793949'   // WhatsApp is always shown with the others
};

(function () {
  var S = window.BMA_SOCIAL || {};
  var ICON = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M10 9v6l5.2-3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M7 10h2.2v7H7zM8.1 6.6a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6zM10.8 10h2.1v1c.4-.7 1.2-1.2 2.4-1.2 2 0 2.7 1.3 2.7 3.3V17h-2.2v-3.4c0-.9-.2-1.7-1.2-1.7s-1.5.7-1.5 1.7V17h-2.3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h4.6l3.9 5.4L17.2 4H20l-6.2 7.2L20.5 20h-4.6l-4.2-5.8L6.6 20H3.8l6.6-7.6z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path fill="currentColor" d="M9.2 8.3c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.3 1.7 2.3 2.2.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.2-.7 1.5-.6.4-1.4.5-2.4.1-1.6-.6-3-1.8-3.9-3.3-.7-1.1-.9-2.3-.2-3.4z"/></svg>'
  };
  var NAME = {instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', linkedin: 'LinkedIn', x: 'X (Twitter)', whatsapp: 'WhatsApp'};
  window.bmaSocialHtml = function (label) {
    var keys = ['instagram', 'facebook', 'youtube', 'linkedin', 'x'].filter(function (k) { return /^https:\/\//.test(S[k] || ''); });
    if (!keys.length) return '';
    keys.push('whatsapp');
    return '<div class="social"><p class="social-h">' + (label || 'Follow us') + '</p><div class="social-row">' + keys.map(function (k) {
      return '<a href="' + S[k] + '" target="_blank" rel="noopener" aria-label="Brain &amp; Mind Academy on ' + NAME[k] + ' (opens in a new tab)" title="' + NAME[k] + '">' + ICON[k] + '</a>';
    }).join('') + '</div></div>';
  };
  // Static pages: fill any <div data-social></div>
  var fill = function () { document.querySelectorAll('[data-social]').forEach(function (el) { el.innerHTML = window.bmaSocialHtml(el.getAttribute('data-social') || ''); }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
