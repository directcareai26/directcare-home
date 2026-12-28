/*! DirectCare AI — first-party heatmap + journeys (owner, 2026-12-18).
 *
 * Records, per page view: where people click (as a share of the page's width/height), how far
 * down they scroll, how long they are actively on the page and on each tenth of it. Sends it to
 * the DirectCare portal (portal.directcare.ai/api/site/beacon), which stores it for the portal's
 * "Website" page. NO third party receives any of this: no GA4, Meta, TikTok, Pinterest, Clarity.
 *
 * Never recorded: anything typed (a click on a form field is recorded as just "input"), the
 * query string or #fragment, the full referrer (host only), an IP address (the portal does not
 * store one). The visitor id is random, lives only for the tab session (sessionStorage, no
 * cookie), and is NOT the id dc-signal.js gives the ad platforms.
 *
 * App users: a visit that lands with utm_source=app is flagged "from the app" for the rest of
 * the tab session (group-level). If the member opened the site through the app's handoff link,
 * the portal also set an HttpOnly dca_app cookie; the browser attaches it to these beacons and
 * the portal maps it to the member. This script cannot read that cookie and never sees who.
 *
 * Off when: Global Privacy Control is on, the browser is automated, or the page is framed.
 */
(function (w, d) {
  'use strict';
  if (w.__dcHeat) return;
  w.__dcHeat = 1;
  var nav = w.navigator || {};
  if (nav.globalPrivacyControl === true || nav.webdriver) return;
  try { if (w.top !== w.self) return; } catch (e) { return; }

  var ENDPOINT = 'https://portal.directcare.ai/api/site/beacon';
  var IDLE_MS = 30000, TICK_MS = 1000, SESSION_IDLE_MS = 30 * 60 * 1000, MAX_CLICKS = 60;

  function uuid() {
    if (w.crypto && w.crypto.randomUUID) return w.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
  function getCookie(n) {
    var m = d.cookie.match('(^|;)\\s*' + n + '\\s*=\\s*([^;]+)');
    return m ? decodeURIComponent(m[2]) : null;
  }
  function setCookie(n, v, days) {
    d.cookie = n + '=' + encodeURIComponent(v) + ';max-age=' + (days * 86400) + ';path=/;SameSite=Lax' +
      (location.protocol === 'https:' ? ';Secure' : '');
  }
  function store(k, v) { try { if (v === undefined) return w.sessionStorage.getItem(k); w.sessionStorage.setItem(k, v); } catch (e) { return null; } }

  // ---------------------------------------------------------------- ids
  // Session-scoped on purpose (compliance review 2026-12-18): a long-lived id on condition pages
  // is a "persistent unique identifier" under Washington's My Health My Data Act. No cookie.
  var visitor = store('dca_hv');
  if (!/^[0-9a-f-]{36}$/i.test(visitor || '')) { visitor = uuid(); store('dca_hv', visitor); }

  var now = Date.now(), sess = null;
  try { sess = JSON.parse(store('dca_hs') || 'null'); } catch (e) { sess = null; }
  if (!sess || !sess.id || now - (sess.t || 0) > SESSION_IDLE_MS) sess = { id: uuid(), t: now };
  function touchSession() { sess.t = Date.now(); store('dca_hs', JSON.stringify(sess)); }
  touchSession();

  var params = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { params[k] = v; }); } catch (e) {}
  if (params.utm_source === 'app') store('dca_hfa', '1');
  var fromApp = store('dca_hfa') === '1';

  var ref = '';
  try { var rh = d.referrer ? new URL(d.referrer).hostname : ''; if (rh && rh !== location.hostname) ref = rh; } catch (e) {}

  var pv = {
    v: 1, pv: uuid(), s: sess.id, a: visitor, p: location.pathname,
    r: ref, u: { s: params.utm_source || '', m: params.utm_medium || '', c: params.utm_campaign || '' },
    fa: fromApp ? 1 : 0, ms: 0, at: 0, b: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  };

  // ---------------------------------------------------------------- geometry
  function docH() { var e = d.documentElement, b = d.body; return Math.max(e.scrollHeight, b ? b.scrollHeight : 0, 1); }
  function docW() { var e = d.documentElement; return Math.max(e.scrollWidth, e.clientWidth, 1); }
  function geometry() { pv.vw = w.innerWidth | 0; pv.vh = w.innerHeight | 0; pv.ph = docH() | 0; }
  function scrollDepth() {
    var reached = Math.round(((w.scrollY || w.pageYOffset || 0) + w.innerHeight) / docH() * 1000);
    if (reached > pv.ms) pv.ms = Math.min(1000, reached);
  }

  // ---------------------------------------------------------------- active time
  var lastInput = Date.now(), dirty = true;
  function input() { lastInput = Date.now(); }
  ['scroll', 'pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel'].forEach(function (t) {
    w.addEventListener(t, input, { passive: true, capture: true });
  });
  w.addEventListener('scroll', scrollDepth, { passive: true });

  setInterval(function () {
    if (d.visibilityState !== 'visible' || Date.now() - lastInput > IDLE_MS) return;
    pv.at += TICK_MS;
    // Split this second across the tenths of the page that are on screen, by overlap.
    var H = docH(), top = (w.scrollY || 0) / H, bot = ((w.scrollY || 0) + w.innerHeight) / H, span = Math.max(bot - top, 0.0001);
    for (var i = 0; i < 10; i++) {
      var ov = Math.min(bot, (i + 1) / 10) - Math.max(top, i / 10);
      if (ov > 0) pv.b[i] += Math.round(TICK_MS * ov / span);
    }
    dirty = true;
    touchSession();
  }, TICK_MS);

  // ---------------------------------------------------------------- clicks
  var clicks = [], recent = [];
  function label(el) {
    if (!el) return '';
    var tag = el.tagName.toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return tag; // never a value
    if (tag === 'a' && el.href) {
      try {
        var u = new URL(el.href, location.href);
        if (u.protocol === 'tel:' || u.protocol === 'mailto:' || u.protocol === 'sms:') return u.protocol.replace(':', ' link');
        return (u.hostname === location.hostname ? '' : u.hostname) + u.pathname;
      } catch (e) { return 'link'; }
    }
    var t = (el.innerText || el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 60) || tag;
  }
  function isIntake(el) {
    if (!el || el.tagName.toLowerCase() !== 'a' || !el.href) return false;
    try {
      var u = new URL(el.href, location.href);
      return /(^|\.)tellescope\.com$/.test(u.hostname) || (u.hostname === location.hostname && /\/start\/?$/.test(u.pathname));
    } catch (e) { return false; }
  }
  d.addEventListener('click', function (ev) {
    if (clicks.length >= MAX_CLICKS) return;
    var el = ev.target && ev.target.closest ? ev.target.closest('a,button,[role="button"],input,select,textarea,label,summary') : null;
    var x = Math.round(ev.pageX / docW() * 1000), y = Math.round(ev.pageY / docH() * 1000);
    var t = Date.now(), kind = isIntake(el) ? 1 : 0;
    recent = recent.filter(function (r) { return t - r[0] < 700 && Math.abs(r[1] - ev.pageX) < 30 && Math.abs(r[2] - ev.pageY) < 30; });
    recent.push([t, ev.pageX, ev.pageY]);
    if (kind === 0 && recent.length >= 3) kind = 2; // rage click
    // [data-heat-quiet]: which item was tapped would reveal a health answer. Log the block's centre, no text.
    var lab = label(el), quiet = ev.target && ev.target.closest ? ev.target.closest('[data-heat-quiet]') : null;
    if (quiet) {
      var q = quiet.getBoundingClientRect(); lab = '';
      x = Math.round((q.left + (w.scrollX || 0) + q.width / 2) / docW() * 1000);
      y = Math.round((q.top + (w.scrollY || 0) + q.height / 2) / docH() * 1000);
    }
    clicks.push([Math.max(0, Math.min(1000, x)), Math.max(0, Math.min(1000, y)), lab, kind]);
    dirty = true;
    if (kind === 1 || clicks.length >= 15) flush();
  }, true);

  // ---------------------------------------------------------------- send
  function flush() {
    if (!dirty && !clicks.length) return;
    geometry();
    scrollDepth();
    pv.c = clicks.splice(0, MAX_CLICKS);
    var body = JSON.stringify(pv);
    dirty = false;
    try {
      if (nav.sendBeacon && nav.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { w.fetch(ENDPOINT, { method: 'POST', body: body, keepalive: true, credentials: 'include', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }); } catch (e) {}
  }

  setTimeout(flush, 3000);              // the page view itself, once the layout has settled
  setInterval(function () { if (dirty && d.visibilityState === 'visible') flush(); }, 30000);
  d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden') flush(); });
  w.addEventListener('pagehide', flush);
})(window, document);
