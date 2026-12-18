/* EN (international) contact + USD price renderer. Replaces LINE on /en/ pages.
 * Reads window.FACELIORA_SITE_CONFIG (site-config.js). No SDK, no storage, no network request.
 * - <template data-contact-slot>: renders Email (always), WhatsApp and "Book a video call" (only when their https URL is set).
 * - [data-usd-price="key"]: shows "US$<amount> / month" when USD_PRICES[key] is a plain number; otherwise keeps the HTML fallback ("Quoted in US dollars"). */
(function () {
  'use strict';
  var cfg = window.FACELIORA_SITE_CONFIG || {};
  function https(u) { u = typeof u === 'string' ? u.trim() : ''; return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : ''; }
  var email = typeof cfg.CONTACT_EMAIL === 'string' && /^[^\s@<>"]+@[^\s@<>"]+$/.test(cfg.CONTACT_EMAIL) ? cfg.CONTACT_EMAIL : 'hello@faceliora.com';
  var items = [['mailto:' + email, 'Email ' + email, '']];
  var wa = https(cfg.WHATSAPP_URL), bk = https(cfg.BOOKING_URL);
  if (wa) items.push([wa, 'Chat on WhatsApp', 'wa']);
  if (bk) items.push([bk, 'Book a video call', 'bk']);
  var slots = document.querySelectorAll('template[data-contact-slot]');
  for (var i = 0; i < slots.length; i++) {
    for (var j = 0; j < items.length; j++) {
      var a = document.createElement('a');
      a.className = 'quiet contact-intl';
      a.href = items[j][0];
      a.textContent = items[j][1];
      if (items[j][2]) { a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', items[j][1] + ' (opens in a new tab)'); }
      slots[i].parentNode.insertBefore(a, slots[i]);
    }
  }
  var P = cfg.USD_PRICES || {};
  var els = document.querySelectorAll('[data-usd-price]');
  for (var k = 0; k < els.length; k++) {
    var v = P[els[k].getAttribute('data-usd-price')];
    if (typeof v === 'number' && v > 0 || /^\d+(\.\d{1,2})?$/.test(String(v || ''))) {
      var n = Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
      els[k].textContent = 'US$' + n + (els[k].getAttribute('data-usd-unit') || '');
    }
  }
})();
