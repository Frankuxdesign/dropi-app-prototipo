/* Shared tab bar to move between the DropiAPP prototypes. Include right after <body>. */
(function () {
  if (document.documentElement.classList.contains('app')) return;   // modo app en el celular: sin barra de prototipos
  // una pestaña por JTBD (trabajo del vendedor); push, widget y agrupadas son puntos de contacto dentro de su trabajo
  var TABS = [
    ['portada/', 'Portada'],
    ['acceso/', 'Ingresar'],
    ['accesos-rapidos/', 'Qué atender hoy'],
    ['novedades/', 'Resolver novedades'],
    ['tracking/', 'Seguir pedidos'],
    ['rentabilidad/', 'Escalar o pausar'],
    ['prueba-la-app/', 'Prueba la app'],
  ];
  var ALIAS = { empezar: 'ingresar', avisos: 'atender', riesgo: 'atender', negocios: 'atender', novedades: 'novedad', despachar: 'pedidos', operacion: 'ganancia', productos: 'ganancia', plata: 'ganancia' };
  var SLUG = { portada: 'portada', ingresar: 'acceso', novedad: 'novedades', atender: 'accesos-rapidos', pedidos: 'tracking', ganancia: 'rentabilidad' };
  var H = 52;
  var parts = location.pathname.split('/'), here = decodeURIComponent(parts.pop()) || 'index.html';
  if (here === 'index.html' && parts.length && TABS.some(function (t) { return t[0] === parts[parts.length - 1] + '/'; })) here = parts[parts.length - 1] + '/';
  if (here === 'appstore.html') {
    var hj = (location.hash.match(/^#([a-z]+)(?![=\w])/i) || [])[1];
    var j = (location.search.match(/job=(\w+)/) || [])[1] || hj || (/flujo=1/.test(location.search) ? 'ingresar' : 'portada');
    j = ALIAS[j] || j;
    here = (SLUG[j] || 'portada') + '/';
  }
  // push, widget y agrupadas son puntos de contacto del JTBD 2
  if (here === 'brief.html') here = 'portada/';   // el brief se abre desde la portada
  if (here === 'push.html' || here === 'widget.html' || here === 'agrupadas.html') here = 'accesos-rapidos/';

  var css = document.createElement('style');
  css.textContent =
    // subnav estilo Apple: translúcido, nombre a la izquierda, enlaces de texto y el actual en negro con un indicador
    '.proto-tabs{position:fixed;left:0;right:0;top:0;height:' + H + 'px;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:24px;' +
    'padding:0 max(24px,calc((100% - 1180px)/2));box-sizing:border-box;background:rgba(245,245,247,.78);-webkit-backdrop-filter:saturate(180%) blur(20px);' +
    'backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,.08);' +
    'font:14px/1.2 -apple-system,"SF Pro Text",Inter,system-ui,sans-serif;color:#1D1D1F;-webkit-font-smoothing:antialiased}' +
    '.proto-tabs b{flex:none;font-size:21px;font-weight:600;letter-spacing:-.02em}' +
    '.proto-tabs .seg{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;min-width:0}' +
    '.proto-tabs .seg::-webkit-scrollbar{display:none}' +
    '.proto-tabs a{position:relative;flex:none;padding:8px 12px;color:rgba(29,29,31,.72);text-decoration:none;font-size:13px;font-weight:400;letter-spacing:-.01em;' +
    'white-space:nowrap;transition:color 160ms ease}' +
    '.proto-tabs a::after{content:"";position:absolute;left:12px;right:12px;bottom:-9px;height:2px;border-radius:1px;background:#1D1D1F;opacity:0;transform:scaleX(.6);transition:opacity 200ms ease,transform 200ms cubic-bezier(.23,1,.32,1)}' +
    '@media (hover:hover) and (pointer:fine){.proto-tabs a:hover{color:#1D1D1F}}' +
    '.proto-tabs a[aria-current="page"]{color:#1D1D1F;font-weight:600}' +
    '.proto-tabs a[aria-current="page"]::after{opacity:1;transform:none}' +
    '.proto-tabs a:focus-visible{outline:2px solid #ff6102;outline-offset:2px;border-radius:6px}' +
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
