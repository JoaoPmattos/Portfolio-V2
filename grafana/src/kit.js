/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();
