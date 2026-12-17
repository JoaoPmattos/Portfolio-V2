/* MENU: tela cheia no kiosk (o painel ocupa a janela inteira; Esc sai do kiosk e devolve o layout) */
(function () {
  var UID = 'pf-menu', host = htmlNode && htmlNode.host;
  var G = window.__pfMenuFs || (window.__pfMenuFs = {});
  G.host = host;
  if (G.timer) return;
  function estilo() {
    if (document.getElementById('pf-menu-fs')) return;
    var st = document.createElement('style');
    st.id = 'pf-menu-fs';
    st.textContent =
      'body[data-pf-fs]{overflow:hidden !important}' +
      'body[data-pf-fs] [data-testid="data-testid dashboard controls"]{display:none !important}' +
      'body[data-pf-fs] [data-pf-fs-item]{position:fixed !important;top:0 !important;left:0 !important;width:100vw !important;height:100vh !important;transform:none !important;z-index:1000 !important;margin:0 !important}' +
      'body[data-pf-fs] [data-pf-fs-item] [class*="panel-content"]{padding:0 !important}' +
      'body[data-pf-fs] [data-pf-fs-item] section{border:0 !important;border-radius:0 !important}' +
      'body[data-pf-fs] [data-pf-fs-item] [class*="panel-content"] > div,' +
      'body[data-pf-fs] [data-pf-fs-item] [class*="panel-content"] > div div:has(> [data-pf-fs-host]),' +
      'body[data-pf-fs] [data-pf-fs-host]{width:100% !important;height:100% !important;max-width:none !important;max-height:none !important}';
    document.head.appendChild(st);
  }
  function noMenuKiosk() {
    var q = window.location.search;
    return window.location.pathname.indexOf('/d/' + UID) === 0 && /[?&]kiosk(?:[=&]|$)/i.test(q) && !/[?&](editPanel|viewPanel|editview)=/i.test(q);
  }
  var ultimo = null;
  function tick() {
    var h = G.host, ligar = !!(h && h.isConnected && noMenuKiosk()), item = h && h.closest ? h.closest('.react-grid-item') : null;
    if (ligar) {
      estilo(); document.body.setAttribute('data-pf-fs', '');
      if (item) item.setAttribute('data-pf-fs-item', '');
      h.setAttribute('data-pf-fs-host', '');
    } else if (ultimo !== false) {
      document.body.removeAttribute('data-pf-fs');
      var m = document.querySelectorAll('[data-pf-fs-item],[data-pf-fs-host]');
      for (var i = 0; i < m.length; i++) { m[i].removeAttribute('data-pf-fs-item'); m[i].removeAttribute('data-pf-fs-host'); }
    }
    ultimo = ligar;
  }
  tick(); G.timer = setInterval(tick, 400);
})();
