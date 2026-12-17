/* MENU — home do Grafana do portfólio (tela cheia, padrão MENU visual)
   Fundo com feixes de luz, brilhos e partículas; cards em 2 grupos que entram em cascata,
   inclinam seguindo o cursor e abrem o painel. Animação de entrada só na 1ª carga. */
(function () {
  var GRUPOS = [
    { n: '01', nome: 'INFRAESTRUTURA', sub: 'SERVIDORES, LINKS E ROTEADORES', cards: [
      { uid: 'pf-servidores', ico: 'servidor', cor: '#22d3ee', tit: 'SERVIDORES', pasta: 'MONITORAMENTO DE SERVIDORES', mini: 'linha',
        txt: 'CPU, memória, disco e alertas de 20 hosts em 4 ambientes, com detalhe de cada host em modal.', fatos: [['20', 'HOSTS'], ['4', 'AMBIENTES'], ['5', 'KPIS']] },
      { uid: 'pf-rede', ico: 'roteador', cor: '#7c5cff', tit: 'REDE E ROTEADORES', pasta: 'MONITORAMENTO DE REDE', mini: 'linha',
        txt: 'Tráfego de entrada e saída, latência por destino e ocupação de links em 4 sites.', fatos: [['12', 'EQUIPAMENTOS'], ['4', 'SITES'], ['6', 'DESTINOS']] }
    ] },
    { n: '02', nome: 'NEGÓCIO E IA', sub: 'VENDAS E CONSUMO DE MODELOS', cards: [
      { uid: 'pf-vendas', ico: 'carrinho', cor: '#ff5c5c', tit: 'VENDAS E-COMMERCE', pasta: 'MONITORAMENTO DE VENDAS', mini: 'barra',
        txt: 'Faturamento por hora em colunas 2.5D, categorias em pizza 2.5D, produtos campeões e pedidos.', fatos: [['3', 'CANAIS'], ['5', 'CATEGORIAS'], ['12', 'PRODUTOS']] },
      { uid: 'pf-tokens', ico: 'raio', cor: '#e86ad6', tit: 'CONSUMO DE TOKENS · IA', pasta: 'MONITORAMENTO DE IA', mini: 'barra',
        txt: 'Tokens de entrada, saída e cache, custo por modelo e por projeto, e as últimas requisições.', fatos: [['3', 'MODELOS'], ['8', 'PROJETOS'], ['US$', 'CUSTO']] }
    ] }
  ];
  var STACK = ['GRAFANA 12', 'HTML GRAPHICS', 'SVG', 'JAVASCRIPT', 'CSS'];
  var R = htmlNode, raiz = K.$('#pf');
  if (!raiz) return;

  /* ---------- miniaturas ---------- */
  function mini(c, i) {
    var X = K.janela(24);
    var y = X.map(function (t) { return K.v(i * 13 + 5, t, 25, 90, .08); });
    if (c.mini === 'barra') {
      var W = 220, H = 56, n = 12, w = W / n * .62, dx = 5, dy = 3, s = '';
      var mn = Math.min.apply(null, y), mx = Math.max.apply(null, y), amp = (mx - mn) || 1;
      for (var k = 0; k < n; k++) {
        var v = (.3 + .7 * (y[k * 2] - mn) / amp) * (H - 10), x = k * W / n + 2;
        s += '<g class="mn-cx" style="--i:' + k + '">' + K.caixa(x, H - v, w, v, dx, dy, c.cor) + '</g>';
      }
      return '<svg viewBox="0 -4 ' + (W + 8) + ' ' + (H + 4) + '" preserveAspectRatio="none">' + s + '</svg>';
    }
    var N = y.length, d = y.map(function (v, k) { return (k ? 'L' : 'M') + (k * 220 / (N - 1)).toFixed(1) + ' ' + (54 - v / 100 * 48).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 220 56" preserveAspectRatio="none"><path d="' + d + ' L220 56 L0 56Z" fill="' + c.cor + '" opacity=".14"/>' +
      '<path class="mn-trilha" pathLength="1000" d="' + d + '" fill="none" stroke="' + c.cor + '" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
      '<circle class="mn-pt" cx="220" cy="' + (54 - y[N - 1] / 100 * 48).toFixed(1) + '" r="3.2" fill="' + c.cor + '"/></svg>';
  }

  function card(c, i, gi) {
    var ord = gi * 2 + (i % 2);
    var corpo = '<div class="mn-c-top"><span class="mn-ic">' + K.ico(c.ico) + '</span><span class="mn-num">0' + (ord + 1) + '</span></div>' +
      '<div class="mn-c-tit">' + K.esc(c.tit) + '</div><div class="mn-c-pasta">' + K.esc(c.pasta) + '</div>' +
      '<p class="mn-c-txt">' + K.esc(c.txt) + '</p>';
    if (c.uid) {
      corpo += '<div class="mn-fatos">' + c.fatos.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>' +
        '<div class="mn-mini" data-m="' + ord + '"></div>';
    }
    corpo += '<div class="mn-cta"><span>ABRIR PAINEL</span><i>→</i></div>';
    return '<button class="mn-card" data-ord="' + ord + '" style="--c:' + c.cor + ';--i:' + ord + '">' +
      '<span class="mn-brilho"></span>' + corpo + '</button>';
  }

  function montar() {
    var parts = '';
    for (var p = 0; p < 26; p++) {
      parts += '<i style="--x:' + (K.hash(p + 1) * 100).toFixed(1) + '%;--y:' + (K.hash(p + 40) * 100).toFixed(1) + '%;--d:' + (8 + K.hash(p + 80) * 10).toFixed(1) + 's;--t:' + (-K.hash(p + 120) * 10).toFixed(1) + 's;--s:' + (1.5 + K.hash(p + 160) * 2.5).toFixed(1) + 'px"></i>';
    }
    var feixes = ['M-50 700 C 300 520, 650 760, 1000 520 S 1500 300, 1700 380', 'M-50 220 C 350 120, 600 360, 950 260 S 1450 60, 1700 160',
      'M-50 860 C 420 720, 760 900, 1150 760 S 1500 640, 1700 700', 'M200 -40 C 260 260, 520 420, 760 940'];
    var html = '<div class="mn">' +
      '<div class="mn-fundo"><span class="mn-blob a"></span><span class="mn-blob b"></span><span class="mn-blob c"></span>' +
      '<svg class="mn-feixes" viewBox="0 0 1600 900" preserveAspectRatio="none"><defs><linearGradient id="mnGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1600" y2="0">' +
        '<stop offset="0" stop-color="#ff5c5c"/><stop offset=".5" stop-color="#7c5cff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>' + feixes.map(function (d, k) {
        return '<path d="' + d + '" class="base"/><path d="' + d + '" class="luz" style="--k:' + k + '"/>';
      }).join('') + '</svg><div class="mn-parts">' + parts + '</div><div class="mn-marca">JP</div></div>' +
      '<div class="mn-app">' +
      '<header class="mn-top"><div class="mn-logo"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>PORTFÓLIO · DADOS SIMULADOS</span></div></div>' +
      '<div class="mn-tit"><span class="k">CENTRAL DE</span><h1>MONITORAMENTO</h1><span class="ln"></span><span class="s">ESCOLHA UM PAINEL PARA ABRIR</span></div>' +
      '<div class="mn-dir"><button class="mn-ajuda" type="button" title="Como foi feito" aria-label="Como foi feito">?</button>' +
      '<div class="mn-rel"><b class="h">--:--:--</b><span class="d"></span></div></div></header>' +
      '<main class="mn-grupos">' + GRUPOS.map(function (g, gi) {
        return '<section class="mn-grupo" style="--g:' + gi + '"><div class="mn-g-cab"><span class="n">' + g.n + '</span><div><b>' + g.nome + '</b><span>' + g.sub + '</span></div><i></i></div>' +
          '<div class="mn-cards">' + g.cards.map(function (c, i) { return card(c, i, gi); }).join('') + '</div></section>';
      }).join('') + '</main>' +
      '<footer class="mn-rod"><span class="vivo">AO VIVO · ATUALIZA A CADA 1 MIN</span><span>HTML GRAPHICS · SVG · JAVASCRIPT</span><span>DADOS FICTÍCIOS GERADOS NO NAVEGADOR</span><span class="assin">FEITO POR JOÃO PEREIRA</span></footer>' +
      '</div></div>';
    raiz.className = 'pf mn-raiz anim';
    raiz.innerHTML = html;
    setTimeout(function () { raiz.classList.remove('anim'); }, 2600);

    var lista = [];
    GRUPOS.forEach(function (g) { g.cards.forEach(function (c) { lista.push(c); }); });
    K.$$('.mn-card', raiz).forEach(function (el, k) {
      var c = lista[k];
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--ry', (px * 9).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-py * 7).toFixed(2) + 'deg');
        el.style.setProperty('--mx', ((px + .5) * 100).toFixed(1) + '%'); el.style.setProperty('--my', ((py + .5) * 100).toFixed(1) + '%');
      });
      el.addEventListener('mouseleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
      el.addEventListener('click', function (e) {
        var r = el.getBoundingClientRect(), o = document.createElement('span');
        o.className = 'mn-onda'; o.style.left = (e.clientX - r.left) + 'px'; o.style.top = (e.clientY - r.top) + 'px';
        el.appendChild(o); setTimeout(function () { o.remove(); }, 700);
        setTimeout(function () { window.top.location.href = K.link(c.uid); }, 260);
      });
    });
    R.__mnLista = lista;

    /* botão ? — como foi feito + código-fonte (demo) ou lista completa (Grafana) */
    K.$('.mn-ajuda', raiz).addEventListener('click', function () {
      var link = window.PF_DEMO && window.PF_DEMO.codigo
        ? '<a class="mn-link" href="' + window.PF_DEMO.codigo + '" target="_blank" rel="noopener">VER CÓDIGO-FONTE NO GITHUB →</a>'
        : '<a class="mn-link" href="/dashboards?tag=portfolio" target="_top">VER TODAS AS DASHBOARDS →</a>';
      var no = function (c, et, tit, txt) { return '<div class="mn-no" style="--c:' + c + '"><span class="et">' + et + '</span><b>' + tit + '</b><span>' + txt + '</span></div>'; };
      var fio = function (d) { return '<svg class="mn-fio" viewBox="0 0 40 100" preserveAspectRatio="none"><path d="' + d + '"/><path class="fluxo" d="' + d + '"/></svg>'; };
      var topo = '<div class="mn-topo">' +
        no('#ff5c5c', '01 · INÍCIO', 'ARQUIVOS-FONTE', 'Um kit comum (kit.js e kit.css) e um arquivo por painel') +
        fio('M0 50 L40 50') +
        no('#e86ad6', '02 · BUILD', 'SCRIPT NODE', 'Junta HTML, CSS e JS e gera cada painel') +
        fio('M0 50 C20 50 20 22 40 22 M0 50 C20 50 20 78 40 78') +
        '<div class="mn-par">' + no('#7c5cff', '03 · SAÍDA', 'GRAFANA', 'JSON pronto para importar, painel HTML Graphics') +
        no('#7c5cff', '03 · SAÍDA', 'WEB', 'Esta demo, publicada no GitHub Pages') + '</div>' +
        fio('M0 22 C20 22 20 50 40 50 M0 78 C20 78 20 50 40 50') +
        no('#22d3ee', '04 · FIM', 'NAVEGADOR', 'Dados simulados e gráficos SVG atualizando ao vivo') + '</div>';
      var dest = [['#ff5c5c', 'GRÁFICOS', 'SVG desenhado à mão: linhas com mira, colunas e pizza em 2.5D, legenda clicável.'],
        ['#e86ad6', 'INTERAÇÃO', 'Filtros por chips, paginação com setas e detalhe de host em modal.'],
        ['#7c5cff', 'RESPONSIVO', 'No celular os painéis se reorganizam empilhados.'],
        ['#22d3ee', 'DADOS', 'Simulados e determinísticos: o mesmo minuto gera sempre o mesmo valor.']];
      K.modal('COMO FOI FEITO', '<div class="mn-sobre">' +
        '<p class="intro">Dashboards que fiz para o portfólio, no mesmo padrão visual que uso no trabalho com Grafana, sem nenhuma biblioteca de gráficos.</p>' + topo +
        '<div class="mn-dest">' + dest.map(function (d) { return '<div style="--c:' + d[0] + '"><b>' + d[1] + '</b><span>' + d[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="mn-pe"><div class="mn-stack">' + STACK.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' + link + '</div></div>', 'ajuda');
    });
  }

  if (raiz.__montado !== 'menu') { montar(); raiz.__montado = 'menu'; }

  /* miniaturas (refresh troca sem piscar) */
  K.$$('.mn-mini', raiz).forEach(function (el) { var k = +el.getAttribute('data-m'); K.set(el, mini(R.__mnLista[k], k)); });

  /* relógio grande pt-BR */
  function tick() {
    var d = new Date(), h = K.$('.mn-rel .h'), dd = K.$('.mn-rel .d');
    if (!h) return;
    K.txt(h, d.toLocaleTimeString('pt-BR'));
    var sem = d.toLocaleDateString('pt-BR', { weekday: 'long' }).split('-')[0].toUpperCase();
    var mes = d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase();
    K.txt(dd, sem + ' · ' + ('0' + d.getDate()).slice(-2) + ' ' + mes + ' ' + d.getFullYear());
  }
  if (R.__rel) clearInterval(R.__rel);
  R.__rel = setInterval(tick, 1000); tick();

  /* escala proporcional: desenhado em 1600×900 */
  function escala() {
    var app = K.$('.mn-app'); if (!app) return;
    /* celular: sem escala, o layout empilhado do menu.css assume */
    if (window.matchMedia && matchMedia('(max-width: 760px)').matches) { app.style.zoom = app.style.width = app.style.height = ''; return; }
    var W = raiz.clientWidth, H = raiz.clientHeight; if (!W || !H) return;
    var s = Math.max(.6, Math.min(1.6, Math.min(W / 1600, H / 900)));
    app.style.zoom = s; app.style.width = (W / s) + 'px'; app.style.height = (H / s) + 'px';
  }
  escala();
  if (!R.__mnRo && window.ResizeObserver) { R.__mnRo = new ResizeObserver(escala); R.__mnRo.observe(raiz); }
})();
