/* MENU — home do Grafana do portfólio (tela cheia, padrão MENU visual)
   Fundo com feixes de luz, brilhos e partículas. No centro, o resumo ao vivo (relógio, visão geral,
   cada painel e alertas); à direita, botões rápidos em 2 grupos que abrem os painéis.
   Animação de entrada só na 1ª carga. */
(function () {
  var GRUPOS = [
    { n: '01', nome: 'INFRAESTRUTURA', sub: 'SERVIDORES, LINKS E ROTEADORES', cards: [
      { uid: 'pf-servidores', ico: 'servidor', cor: '#22d3ee', tit: 'SERVIDORES', pasta: 'MONITORAMENTO DE SERVIDORES' },
      { uid: 'pf-rede', ico: 'roteador', cor: '#7c5cff', tit: 'REDE E ROTEADORES', pasta: 'MONITORAMENTO DE REDE' }
    ] },
    { n: '02', nome: 'NEGÓCIO E IA', sub: 'VENDAS E CONSUMO DE MODELOS', cards: [
      { uid: 'pf-vendas', ico: 'carrinho', cor: '#ff5c5c', tit: 'VENDAS E-COMMERCE', pasta: 'MONITORAMENTO DE VENDAS' },
      { uid: 'pf-tokens', ico: 'raio', cor: '#e86ad6', tit: 'CONSUMO DE TOKENS · IA', pasta: 'MONITORAMENTO DE IA' }
    ] }
  ];
  var STACK = ['GRAFANA 12', 'HTML GRAPHICS', 'SVG', 'JAVASCRIPT', 'CSS'];
  var ROT = { ok: 'TUDO OK', aten: 'ATENÇÃO', crit: 'CRÍTICO' };
  var R = htmlNode, raiz = K.$('#pf');
  if (!raiz) return;

  function card(c, i, gi) {
    var ord = gi * 2 + (i % 2);
    return '<button class="mn-card" data-uid="' + c.uid + '" style="--c:' + c.cor + ';--i:' + ord + '">' +
      '<span class="mn-brilho"></span><span class="mn-ic">' + K.ico(c.ico) + '</span>' +
      '<span class="mn-c-nome"><span class="mn-c-tit">' + K.esc(c.tit) + '</span><span class="mn-c-pasta">' + K.esc(c.pasta) + '</span><span class="mn-c-info">–</span></span>' +
      '<span class="mn-st"><i></i><b></b></span><span class="mn-seta">→</span></button>';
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
      '<aside class="mn-lado">' +
        '<div class="mn-cab"><div class="mn-marca-tit">' +
          '<div class="mn-logo"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>PORTFÓLIO · DADOS SIMULADOS</span></div></div>' +
          '<div class="mn-tit"><span class="k">CENTRAL DE</span><h1>MONITORAMENTO</h1><span class="ln"></span><span class="s">DATA LAB · DADOS SIMULADOS · ESCOLHA UM PAINEL AO LADO</span></div></div>' +
          '<div class="mn-rel"><b class="h">--:--:--</b><span class="d"></span></div></div>' +
        '<div class="mn-geral"><span class="mn-rot">VISÃO GERAL · 4 PAINÉIS</span><div class="mn-cont">' +
          ['ok', 'aten', 'crit'].map(function (k) {
            return '<div class="' + k + '" data-k="' + k + '" role="button" tabindex="0" title="Ver os painéis ' + ROT[k].toLowerCase() + '"><b>0</b><span>' + ROT[k] + '</span></div>';
          }).join('') + '</div></div>' +
        '<div class="mn-feed"><div class="mn-agora"><span class="mn-rot">AGORA EM CADA PAINEL</span><ul></ul></div>' +
          '<div class="mn-alertas"><span class="mn-rot">ALERTAS EM DESTAQUE</span><ul></ul></div></div>' +
        '<div class="mn-lado-pe"><span class="vivo">AO VIVO · ATUALIZA A CADA 1 MIN</span>' +
        '<div class="mn-botoes"><button class="mn-ajuda" type="button" aria-label="Como foi feito" title="Como foi feito"><i>?</i><span><em>COMO FOI FEITO</em></span></button>' +
        '<button class="mn-recolher" type="button" aria-pressed="false"><i>‹</i><span><em>SÓ AS PASTAS</em></span></button></div>' +
        '<span class="assin">FEITO POR JOÃO PEREIRA</span></div>' +
      '</aside>' +
      '<main class="mn-grupos"><div class="mn-hub">' +
        '<div class="mn-logo"><span class="pf-selo">JP</span><div><b>CENTRAL DE MONITORAMENTO</b><span>DATA LAB · DADOS SIMULADOS</span></div></div>' +
        '<div class="mn-rel"><b class="h">--:--:--</b><span class="d"></span></div></div>' + GRUPOS.map(function (g, gi) {
        return '<section class="mn-grupo" style="--g:' + gi + '"><div class="mn-g-cab"><span class="n">' + g.n + '</span><div><b>' + g.nome + '</b><span>' + g.sub + '</span></div><i></i></div>' +
          '<div class="mn-cards">' + g.cards.map(function (c, i) { return card(c, i, gi); }).join('') + '</div></section>';
      }).join('') + '</main>' +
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

    /* recolher: logo e relógio vão para o centro com as pastas em 2×2; a lateral fica só com os problemas (a escolha fica salva) */
    var app = K.$('.mn-app', raiz), btRec = K.$('.mn-recolher', raiz);
    function recolher(on, anima) {
      app.classList.toggle('recolhido', on);
      btRec.setAttribute('aria-pressed', on ? 'true' : 'false');
      btRec.title = on ? 'Mostrar a central de monitoramento' : 'Recolher a central e ver só as pastas';
      K.txt(btRec.querySelector('i'), on ? '›' : '‹');
      K.txt(btRec.querySelector('em'), on ? 'MOSTRAR RESUMO' : 'SÓ AS PASTAS');
      btRec.setAttribute('aria-label', on ? 'Mostrar resumo' : 'Só as pastas');
      if (anima) { app.classList.remove('troca'); void app.offsetWidth; app.classList.add('troca'); setTimeout(function () { app.classList.remove('troca'); }, 1100); }
    }
    recolher(true, false);   /* sempre abre no modo menu (pastas no centro) */
    btRec.addEventListener('click', function () { recolher(!app.classList.contains('recolhido'), true); });

    /* alertas: clicar (ou Enter) abre o painel do alerta */
    var ulAl = K.$('.mn-alertas ul', raiz), irAlerta = function (e) {
      var li = e.target.closest('li[data-uid]'); if (li) window.top.location.href = K.link(li.getAttribute('data-uid'));
    };
    ulAl.addEventListener('click', irAlerta);
    ulAl.addEventListener('keydown', function (e) { if (e.key === 'Enter') irAlerta(e); });

    /* contadores: clicar abre um modal com o que está ok, em atenção e crítico */
    K.$$('.mn-cont > div', raiz).forEach(function (el) {
      var abre = function () { modalStatus(el.getAttribute('data-k')); };
      el.addEventListener('click', abre);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(); } });
    });
    function modalStatus(k) {
      var d = R.__mnRes; if (!d) return;
      var m = K.modal('VISÃO GERAL DOS PAINÉIS', '<div class="mn-ms"><div class="mn-ms-abas">' + ['crit', 'aten', 'ok'].map(function (s) {
        return '<button type="button" data-st="' + s + '" data-k="' + s + '"><i></i>' + ROT[s] + '<b>' + d.porSt[s].length + '</b></button>';
      }).join('') + '</div><ul class="mn-ms-lista"></ul></div>', 'atividade');
      m.classList.add('mn-ms-modal');
      var ul = K.$('.mn-ms-lista', m);
      function mostra(s) {
        K.$$('.mn-ms-abas button', m).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === s); });
        var itens = d.porSt[s];
        ul.innerHTML = itens.length ? itens.map(function (p) {
          return '<li data-st="' + s + '"><div class="mn-ms-cab"><i></i><b>' + K.esc(p.nome) + '</b><em>' + K.esc(p.selo) + '</em></div>' +
            (p.alertas.length ? '<ol>' + p.alertas.map(function (a) { return '<li data-st="' + a[0] + '">' + K.esc(a[1] + ' · ' + a[2]) + '</li>'; }).join('') + '</ol>'
              : '<p>' + K.esc(p.dest) + '</p><p class="nada">NENHUM ALERTA NESTE PAINEL</p>') +
            '<button type="button" class="mn-ms-ir" data-uid="' + p.uid + '">ABRIR PAINEL →</button></li>';
        }).join('') : '<li class="vazio">NENHUM PAINEL ' + (s === 'ok' ? 'TUDO OK' : 'EM ' + ROT[s]) + ' AGORA</li>';
        K.$$('.mn-ms-ir', ul).forEach(function (b) { b.addEventListener('click', function () { window.top.location.href = K.link(b.getAttribute('data-uid')); }); });
      }
      K.$$('.mn-ms-abas button', m).forEach(function (b) { b.addEventListener('click', function () { mostra(b.getAttribute('data-k')); }); });
      mostra(k);
    }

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
        '<p class="intro">Projeto pessoal: dashboards feitos para o portfólio, com marca fictícia e dados simulados, sem nenhuma biblioteca de gráficos. O menu segue a identidade visual do meu portfólio.</p>' + topo +
        '<div class="mn-dest">' + dest.map(function (d) { return '<div style="--c:' + d[0] + '"><b>' + d[1] + '</b><span>' + d[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="mn-pe"><div class="mn-stack">' + STACK.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' + link + '</div></div>', 'ajuda');
    });
  }

  if (raiz.__montado !== 'menu') { montar(); raiz.__montado = 'menu'; }

  /* números ao vivo: os mesmos cálculos dos painéis (DADOS.resumo) */
  var RES = DADOS.resumo(K.agora()), NOME = {}, conta = { ok: 0, aten: 0, crit: 0 }, todos = [], agora = [], porSt = { ok: [], aten: [], crit: [] };
  R.__mnLista.forEach(function (c) { NOME[c.uid] = c.tit; });
  K.$$('.mn-card', raiz).forEach(function (el) {
    var uid = el.getAttribute('data-uid'), x = RES[uid]; if (!x) return;
    el.setAttribute('data-st', x.st); el.setAttribute('title', NOME[uid] + ' · ' + x.selo); conta[x.st]++;
    K.txt(K.$('.mn-st b', el), x.selo);
    K.txt(K.$('.mn-c-info', el), x.nums[0][0] + ' ' + x.nums[0][1]);
    agora.push('<li data-st="' + x.st + '"><i></i><div><b>' + K.esc(NOME[uid]) + '</b><span>' + K.esc(x.dest[1]) + '</span></div>' +
      '<p class="mn-ag-n">' + x.nums.map(function (n) { return '<span><b>' + K.esc(n[0]) + '</b><small>' + K.esc(n[1]) + '</small></span>'; }).join('') + '</p><em>' + K.esc(x.selo) + '</em></li>');
    x.alertas.forEach(function (a) { todos.push([a[0], NOME[uid], a[1] + ' · ' + a[2], uid]); });
    porSt[x.st].push({ uid: uid, nome: NOME[uid], selo: x.selo, dest: x.dest[1], alertas: x.alertas });
  });
  R.__mnRes = { porSt: porSt };
  ['ok', 'aten', 'crit'].forEach(function (k) { K.txt(K.$('.mn-cont .' + k + ' b', raiz), conta[k]); K.$('.mn-cont .' + k, raiz).classList.toggle('zero', !conta[k]); });
  K.set(K.$('.mn-agora ul', raiz), agora.join(''));
  todos.sort(function (a, b) { return (b[0] === 'crit') - (a[0] === 'crit'); });
  K.set(K.$('.mn-alertas ul', raiz), todos.length ? todos.slice(0, 8).map(function (a) {
    return '<li data-st="' + a[0] + '" data-uid="' + a[3] + '" tabindex="0" title="Abrir o painel ' + K.esc(a[1]) + '"><i></i><div><b>' + K.esc(a[1]) + '</b><span>' + K.esc(a[2]) + '</span></div><u>→</u></li>';
  }).join('') : '<li data-st="ok"><i></i><div><b>TUDO CERTO</b><span>NENHUM ALERTA NOS PAINÉIS</span></div></li>');

  /* relógio grande pt-BR */
  function tick() {
    var d = new Date(), rel = K.$$('.mn-rel');   /* relógio da central e o do centro (modo recolhido) */
    if (!rel.length) return;
    var sem = d.toLocaleDateString('pt-BR', { weekday: 'long' }).split('-')[0].toUpperCase();
    var mes = d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase();
    var hora = d.toLocaleTimeString('pt-BR'), data = sem + ' · ' + ('0' + d.getDate()).slice(-2) + ' ' + mes + ' ' + d.getFullYear();
    rel.forEach(function (r) { K.txt(r.querySelector('.h'), hora); K.txt(r.querySelector('.d'), data); });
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
