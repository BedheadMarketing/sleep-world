/* Keeps the demo self-contained: links to sleepworld.com (or any outside site)
   go to the matching section of this demo, or show a short note instead of leaving. */
(function () {
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? new URL('../', me).href : new URL('./', location.href).href;
  var MAP = [
    [/TEM-ADA-(3XM|5M|E6M)-MED/i, 'tempur-adapt.html'],
    [/^\/sale\/(bedding|furniture)-deals/, 'sale.html#more'],
    [/^\/sale\//, 'sale.html'],
    [/^\/mattresses\/(twin|twin-xl|full|queen|king|eastern-king|cal-king\w*)\/?$/, 'index.html#sizes'],
    [/^\/mattresses\/(hybrid|memory-foam|innerspring|bed-in-box)\/?$/, 'index.html#best'],
    [/^\/mattresses\/[a-z-]+\/?$/, 'brands.html'],
    [/^\/mattresses\/?$/, 'index.html#best'],
    [/^\/(topbrands|brands)/, 'brands.html'],
    [/adjustable-foundations|\/foundations\//, 'index.html#adjust'],
    [/financing/, 'index.html#financing'],
    [/^\/(locations|stores|contact-us)/, 'index.html#store'],
    [/sleepmatch|bed-mattress-guides|mattress-quiz/, 'index.html#match'],
    [/mattress-by-size/, 'index.html#sizes'],
    [/about-us/, 'index.html#about'],
    [/^\/?$/, 'index.html']
  ];
  function note(msg) {
    var d = document, t = d.getElementById('toast');
    if (!t) {
      t = d.getElementById('demo-note');
      if (!t) {
        t = d.createElement('div'); t.id = 'demo-note';
        t.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#132e4d;color:#fff;padding:12px 18px;border-radius:12px;font:14px/1.4 Lexend,system-ui,sans-serif;z-index:2147483000;opacity:0;transition:opacity .25s;pointer-events:none;max-width:90vw;text-align:center';
        d.body.appendChild(t);
      }
      t.textContent = msg; t.style.opacity = 1;
      clearTimeout(note.t); note.t = setTimeout(function () { t.style.opacity = 0; }, 2600);
      return;
    }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(note.t); note.t = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function go(rel) {
    var url = ROOT + rel, w = window;
    try { if (w.parent !== w && w.parent.location.href) w = w.parent; } catch (e) { w = window; }
    try { w.location.href = url; } catch (e) { location.href = url; }
  }
  var IN_FRAME = window.parent !== window;
  function target(u) {
    if (!/sleepworld\.com$/i.test(u.hostname)) return null;
    var p = u.pathname + u.search;
    for (var i = 0; i < MAP.length; i++) if (MAP[i][0].test(p)) return MAP[i][1];
    return null;
  }
  function msgFor(u) {
    if (/^(mailto|tel):/.test(u.protocol)) return 'In the live site this starts a call or email.';
    if (/sleepworld\.com$/i.test(u.hostname) && /\/cart/.test(u.pathname)) return 'Your cart opens here on the live site.';
    if (/sleepworld\.com$/i.test(u.hostname) && /\.html/.test(u.pathname)) return 'This page isn\u2019t part of the demo yet.';
    return 'That page isn\u2019t part of this demo yet.';
  }
  /* rewrite every outside link so it can never leave the demo */
  function scrub(a) {
    var href = a.getAttribute('href');
    if (!href || /^(#|javascript:)/i.test(href)) return;
    var u; try { u = new URL(href, location.href); } catch (e) { return; }
    var ext = /^(mailto|tel):/.test(u.protocol) || (/^https?:$/.test(u.protocol) && u.origin !== location.origin);
    if (!ext) return;
    a.setAttribute('data-live-href', href);
    a.removeAttribute('target');
    var rel = target(u);
    if (rel && !IN_FRAME) { a.setAttribute('href', ROOT + rel); a.removeAttribute('data-demo-off'); a.removeAttribute('data-demo-go'); }
    else if (rel) { a.setAttribute('href', '#'); a.setAttribute('data-demo-go', rel); }
    else { a.setAttribute('href', '#'); a.setAttribute('data-demo-off', msgFor(u)); }
  }
  function scrubAll(root) { (root.querySelectorAll ? root : document).querySelectorAll('a[href]').forEach(scrub); if (root.matches && root.matches('a[href]')) scrub(root); }
  function start() {
    scrubAll(document);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'attributes') { if (m.target.matches && m.target.matches('a[href]')) scrub(m.target); }
        else m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scrubAll(n); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    scrub(a);
    var off = a.getAttribute('data-demo-off'), go2 = a.getAttribute('data-demo-go');
    if (!off && !go2) return;
    e.preventDefault();
    if (a.hasAttribute('data-finder') || a.hasAttribute('data-open') || a.hasAttribute('data-toast')) return;
    if (go2) { go(go2); return; }
    note(off);
  }, true);
  window.addEventListener('auxclick', function (e) { var a = e.target.closest && e.target.closest('a[data-demo-off],a[data-demo-go]'); if (a) e.preventDefault(); }, true);
})();
