// Consent banner and analytics, shared by the app and the static demo pages.
// Google Analytics loads only after the visitor accepts.
(function () {
  if (window.ymTrack) return;
  var GA_ID = 'G-C5F9GYFELK';
  var KEY = 'ym-consent';
  var live = location.hostname === 'yesmakr.com' || location.hostname === 'www.yesmakr.com';
  var started = false;
  var choice = null;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return choice; } }
  function save(v) { choice = v; try { localStorage.setItem(KEY, v); } catch (e) {} }
  function clean(v) { return /^[a-z0-9_-]{1,40}$/i.test(v || '') ? v : ''; }

  // Addresses can contain a personal question. Report only the page and template.
  function safeUrl(href) {
    try {
      var u = new URL(href, location.href);
      if (u.origin !== location.origin) return u.origin + '/';
      var t = clean(u.searchParams.get('template'));
      return u.origin + u.pathname + (t ? '?template=' + t : '');
    } catch (e) { return ''; }
  }
  function gtag() { window.dataLayer.push(arguments); }
  function setPage() { gtag('set', { page_location: safeUrl(location.href) }); }

  function start() {
    if (started || !live) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window['ga-disable-' + GA_ID] = false;
    // Runs before Google's own listener, so in-app page changes are cleaned too.
    ['pushState', 'replaceState'].forEach(function (name) {
      var original = history[name];
      history[name] = function () {
        var result = original.apply(this, arguments);
        setPage();
        return result;
      };
    });
    window.addEventListener('popstate', setPage);

    gtag('js', new Date());
    setPage();
    var config = { page_referrer: document.referrer ? safeUrl(document.referrer) : '' };
    var q = new URLSearchParams(location.search);
    var prospect = clean(q.get('p'));  // outreach link, e.g. ?p=r012
    var via = clean(q.get('via'));     // link copied or shared from the app
    if (prospect) {
      config.campaign_source = 'outreach';
      config.campaign_medium = 'dm';
      config.campaign_name = location.pathname.replace(/^\/|\/$/g, '') || 'home';
      config.campaign_content = prospect;
    } else if (via) {
      config.campaign_source = 'yesmakr';
      config.campaign_medium = 'shared_link';
      config.campaign_name = via;
    } else if (clean(q.get('utm_source'))) {
      config.campaign_source = clean(q.get('utm_source'));
      config.campaign_medium = clean(q.get('utm_medium')) || 'link';
      config.campaign_name = clean(q.get('utm_campaign')) || undefined;
    }
    gtag('config', GA_ID, config);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  var bar = null;
  function measure() { window.ymBannerHeight = bar ? bar.offsetHeight + 12 : 0; }
  function close() { if (bar) bar.remove(); bar = null; measure(); }
  function decide(v) {
    save(v);
    close();
    if (v === 'granted') { window['ga-disable-' + GA_ID] = false; start(); }
    else { window['ga-disable-' + GA_ID] = true; clearCookies(); }
  }
  function show() {
    if (bar) return;
    bar = document.createElement('div');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookie choice');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:520px;margin:0 auto;' +
      'display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:#fff;color:#1e293b;' +
      'box-shadow:0 8px 30px rgba(0,0,0,.28);font:500 13px/1.35 system-ui,sans-serif;text-align:left';
    var text = document.createElement('span');
    text.style.flex = '1';
    text.appendChild(document.createTextNode('Can we use analytics cookies to see what works? '));
    var a = document.createElement('a');
    a.href = '/privacy';
    a.textContent = 'Privacy';
    a.style.cssText = 'color:#4f46e5;text-decoration:underline';
    text.appendChild(a);
    bar.appendChild(text);
    [['Decline', 'denied'], ['Accept', 'granted']].forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = b[0];
      btn.style.cssText = 'cursor:pointer;border:1px solid #4f46e5;border-radius:10px;padding:10px 12px;' +
        'background:#fff;color:#4338ca;font:600 13px/1 system-ui,sans-serif';
      btn.addEventListener('click', function () { decide(b[1]); });
      bar.appendChild(btn);
    });
    document.body.appendChild(bar);
    measure();
  }

  window.ymTrack = function (name, params) { if (started && read() === 'granted') gtag('event', name, params || {}); };
  window.ymCookieSettings = show;
  window.addEventListener('resize', measure);
  var saved = read();
  if (saved === 'granted') start();
  else if (saved !== 'denied') show();
})();
