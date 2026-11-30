/* Shared tab bar to move between the DropiAPP prototypes. Include right after <body>. */
(function () {
  if (document.documentElement.classList.contains('app')) return;   // modo app en el celular: sin barra de prototipos
  // una pestaña por JTBD (trabajo del vendedor); push, widget y agrupadas son puntos de contacto dentro de su trabajo
  var TABS = [
    ['appstore.html?job=ingresar', '1 · Ingresar'],
    ['appstore.html?job=atender', '2 · Qué atender hoy'],
    ['appstore.html?job=novedad', '3 · Resolver novedades'],
    ['appstore.html?job=pedidos', '4 · Seguir pedidos'],
    ['appstore.html?job=ganancia', '5 · Escalar o pausar'],
  ];
  var ALIAS = { empezar: 'ingresar', avisos: 'atender', riesgo: 'atender', negocios: 'atender', novedades: 'novedad', despachar: 'pedidos', operacion: 'ganancia', productos: 'ganancia', plata: 'ganancia' };
  var H = 52;
  var here = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  if (here === 'appstore.html') {
    var j = (location.search.match(/job=(\w+)/) || [])[1] || (/flujo=1/.test(location.search) ? 'ingresar' : 'atender');
    here += '?job=' + (ALIAS[j] || j);
  }
  // push, widget y agrupadas son puntos de contacto del JTBD 2
  if (here === 'push.html' || here === 'widget.html' || here === 'agrupadas.html') here = 'appstore.html?job=atender';

  var css = document.createElement('style');
  css.textContent =
    '.proto-tabs{position:fixed;left:0;right:0;top:0;height:' + H + 'px;z-index:1000;display:flex;align-items:center;gap:16px;' +
    'padding:0 16px;box-sizing:border-box;background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(20px) saturate(180%);' +
    'backdrop-filter:blur(20px) saturate(180%);border-bottom:1px solid #e3e7f1;' +
    'font:14px/1.2 -apple-system,"SF Pro Text",Inter,system-ui,sans-serif;color:#1d243f}' +
    '.proto-tabs b{flex:none;font-size:14px;letter-spacing:-.01em}' +
    '.proto-tabs .seg{display:flex;gap:2px;padding:3px;border-radius:11px;background:#eceff5;overflow-x:auto;scrollbar-width:none;min-width:0}' +
    '.proto-tabs .seg::-webkit-scrollbar{display:none}' +
    '.proto-tabs a{flex:none;padding:7px 14px;border-radius:8px;color:#4a5272;text-decoration:none;font-weight:500;font-size:13px;' +
    'white-space:nowrap;transition:background 120ms ease,color 120ms ease}' +
    '.proto-tabs a:hover{color:#1d243f}' +
    '.proto-tabs a:active{transform:scale(.97)}' +
    '.proto-tabs a[aria-current="page"]{background:#fff;color:#1d243f;font-weight:600;box-shadow:0 1px 3px rgba(29,36,63,.14)}' +
    '.proto-tabs a:focus-visible{outline:2px solid #ff6102;outline-offset:1px}' +
    'html body.has-tabs{height:calc(100% - ' + H + 'px)!important;margin-top:' + H + 'px!important}' +
    '@media (max-width:600px){.proto-tabs b{display:none}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'proto-tabs';
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', 'Prototipos');
  var title = document.createElement('b');
  title.textContent = 'DropiAPP';
  var seg = document.createElement('div');
  seg.className = 'seg';
  TABS.forEach(function (t) {
    var a = document.createElement('a');
    a.href = t[0];
    a.textContent = t[1];
    if (t[0] === here) a.setAttribute('aria-current', 'page');
    seg.appendChild(a);
  });
  bar.appendChild(title);
  bar.appendChild(seg);
  document.body.prepend(bar);
  document.body.classList.add('has-tabs');
  var cur = seg.querySelector('[aria-current]');
  if (cur && cur.scrollIntoView) cur.scrollIntoView({ inline: 'nearest', block: 'nearest' });
})();
