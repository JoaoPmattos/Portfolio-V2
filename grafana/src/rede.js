/* MONITORAMENTO DE REDE — roteadores e links de uma empresa fictícia (dados simulados) */
(function () {
  var SITES = { SP: 'SÃO PAULO', CPS: 'CAMPINAS', RP: 'RIBEIRÃO PRETO', ARQ: 'ARARAQUARA' };
  var ROT = [
    ['RTR-CORE-01', 'SP', 'NÚCLEO', 10000], ['RTR-CORE-02', 'SP', 'NÚCLEO', 10000], ['RTR-BORDA-01', 'SP', 'BORDA · OPERADORA A', 5000],
    ['RTR-BORDA-02', 'SP', 'BORDA · OPERADORA B', 5000], ['RTR-CPS-01', 'CPS', 'FILIAL', 1000], ['SW-CPS-01', 'CPS', 'DISTRIBUIÇÃO', 1000],
    ['RTR-RP-01', 'RP', 'FILIAL', 1000], ['SW-RP-01', 'RP', 'DISTRIBUIÇÃO', 1000], ['RTR-ARQ-01', 'ARQ', 'FILIAL', 500],
    ['SW-ARQ-01', 'ARQ', 'DISTRIBUIÇÃO', 500], ['FW-SP-01', 'SP', 'FIREWALL', 10000], ['WLC-SP-01', 'SP', 'WI-FI CONTROLLER', 1000]
  ].map(function (r) { return { nome: r[0], site: r[1], papel: r[2], cap: r[3], s: K.seed(r[0]) }; });
  var DEST = [['DATACENTER SP', 4, 9], ['DNS PÚBLICO', 9, 18], ['CDN DE VÍDEO', 12, 26], ['NUVEM US-EAST', 110, 145], ['FILIAL CAMPINAS', 6, 14], ['FILIAL RIBEIRÃO', 11, 22]];
  var CORES = ['#38a5f0', '#22c55e', '#9b5cff', '#facc15', '#fb923c', '#7dd3fc'];

  function trafego(r, ms) {
    var d = K.diurno(K.minLocal(ms), 15), u = r.cap * (r.papel.indexOf('BORDA') >= 0 || r.papel === 'NÚCLEO' || r.papel === 'FIREWALL' ? .55 : .42);
    var dl = u * (.12 + .88 * d) * K.v(r.s, ms, .55, 1, .2), ul = dl * K.v(r.s + 2, ms, .18, .38, .15);
    return { dl: dl, ul: ul, cpu: K.clamp(K.v(r.s + 4, ms, 8, 55, .3) * (.6 + d * .6), 2, 99), lat: K.v(r.s + 6, ms, 1, 6, .4) };
  }
  function down(r, ms) { return r.nome === 'SW-ARQ-01' && Math.floor(K.minLocal(ms) / 40) % 4 === 1; }

  var D = {
    id: 'rede', titulo: 'MONITORAMENTO DE REDE', sub: 'ROTEADORES, SWITCHES E LINKS · 4 SITES', voltar: true,
    barra: K.chips('site', 'SITE', [['TODOS', 'TODOS']].concat(Object.keys(SITES).map(function (k) { return [k, SITES[k]]; }))) +
      K.chips('un', 'UNIDADE', [['bps', 'BITS/S'], ['pct', '% DO LINK']]),
    kpis: [
      { id: 'dl', cor: '#22c55e', ico: 'baixo', lab: 'DOWNLOAD AGORA', desc: '' },
      { id: 'ul', cor: '#38a5f0', ico: 'cima', lab: 'UPLOAD AGORA', desc: '' },
      { id: 'lat', cor: '#9b5cff', ico: 'relogio', lab: 'LATÊNCIA MÉDIA', uni: 'MS', desc: '' },
      { id: 'perda', cor: '#facc15', ico: 'atividade', lab: 'PERDA DE PACOTES', uni: '%', desc: '' },
      { id: 'up', cor: '#fb923c', ico: 'roteador', lab: 'EQUIPAMENTOS UP', desc: '' }
    ],
    areas: '"traf traf rot" "lat top rot"', colunas: '1fr 1fr 1.35fr', linhas: '1.05fr 1fr',
    blocos: [
      { id: 'traf', ico: 'atividade', tit: 'TRÁFEGO AGREGADO', sub: 'SOMA DOS EQUIPAMENTOS DO SITE · ENTRADA × SAÍDA', ajuda: 'Download (entrada) em verde e upload (saída) em azul, somando as interfaces de uplink dos equipamentos filtrados. Use o seletor de unidade para ver em bits por segundo ou em % da capacidade contratada.' },
      { id: 'rot', ico: 'roteador', tit: 'EQUIPAMENTOS', sub: 'STATUS, CPU E TRÁFEGO ATUAL', ajuda: 'Inventário dos equipamentos com status em tempo real. Equipamento fora do ar aparece primeiro, com borda vermelha pulsando.' },
      { id: 'lat', ico: 'relogio', tit: 'LATÊNCIA POR DESTINO', sub: 'PING A CADA 5 MIN', ajuda: 'Tempo de resposta médio até destinos importantes. Destinos fora do país têm latência maior por natureza.' },
      { id: 'top', ico: 'barras', tit: 'TOP INTERFACES', sub: 'MAIOR OCUPAÇÃO DO LINK', ajuda: 'Interfaces com maior uso em relação à capacidade. Acima de 70% fica amarelo, acima de 90% vermelho.' }
    ],
    rodape: '<span class="p vivo">ATUALIZA A CADA 1 MIN</span><span class="p">ENTRADA EM VERDE · SAÍDA EM AZUL</span><span class="p">DADOS FICTÍCIOS GERADOS NO NAVEGADOR</span>'
  };

  D.render = function () {
    K.montar(D);
    var agora = K.agora(), site = K.f('site', 'TODOS'), pct = K.f('un', 'bps') === 'pct';
    var lista = ROT.filter(function (r) { return site === 'TODOS' || r.site === site; });
    var cap = lista.reduce(function (a, r) { return a + r.cap; }, 0);
    var at = lista.map(function (r) { var t = trafego(r, agora); t.r = r; t.down = down(r, agora); return t; });
    var vivos = at.filter(function (a) { return !a.down; });
    var dl = vivos.reduce(function (a, t) { return a + t.dl; }, 0), ul = vivos.reduce(function (a, t) { return a + t.ul; }, 0);
    var latM = DEST.reduce(function (a, d, i) { return a + K.v(i + 40, agora, d[1], d[2], .4); }, 0) / DEST.length;
    var perda = K.v(77, agora, 0, .6, .5) + (vivos.length < at.length ? .4 : 0);

    function un(v) { return K.bits(v).split(' '); }
    K.kpi('dl', un(dl)[0], 'PICO HOJE ' + K.bits(dl * 1.31)); K.$('[data-k="dl"] .uni').textContent = un(dl)[1];
    K.kpi('ul', un(ul)[0], 'PICO HOJE ' + K.bits(ul * 1.27)); K.$('[data-k="ul"] .uni').textContent = un(ul)[1];
    K.kpi('lat', K.n(latM, 1), 'MÉDIA DE ' + DEST.length + ' DESTINOS');
    K.kpi('perda', K.n(perda, 2), perda < .5 ? 'DENTRO DO ESPERADO' : 'ACIMA DO NORMAL');
    K.kpi('up', vivos.length + '/' + at.length, vivos.length === at.length ? 'TODOS RESPONDENDO' : (at.length - vivos.length) + ' FORA DO AR');

    var X = K.janela(72);
    var sDl = X.map(function (t) { return lista.reduce(function (a, r) { return a + (down(r, t) ? 0 : trafego(r, t).dl); }, 0); });
    var sUl = X.map(function (t) { return lista.reduce(function (a, r) { return a + (down(r, t) ? 0 : trafego(r, t).ul); }, 0); });
    var fx = pct ? function (v) { return K.n(v / cap * 100, 1) + '%'; } : K.bits;
    K.linhas(K.corpo('traf'), {
      id: 'traf', x: X, fmt: fx, fmtEixo: pct ? function (v) { return K.n(v / cap * 100) + '%'; } : function (v) { return v >= 1000 ? K.n(v / 1000, 1) + 'G' : K.n(v) + 'M'; }, margemEsq: 46,
      series: [
        { nome: 'DOWNLOAD', cor: '#22c55e', y: sDl, resumo: 'PICO ' + fx(Math.max.apply(null, sDl)) },
        { nome: 'UPLOAD', cor: '#38a5f0', y: sUl, resumo: 'PICO ' + fx(Math.max.apply(null, sUl)) }
      ]
    });

    var ord = at.slice().sort(function (a, b) { return b.down - a.down || b.dl - a.dl; });
    K.tabela('rot', ['EQUIPAMENTO', 'SITE', 'CPU', 'DOWN / UP', 'STATUS'], ord.map(function (a) {
      var c = K.cor3(a.cpu, 70, 88);
      return [a.r.nome + '<span>' + a.r.papel + '</span>', SITES[a.r.site],
        a.down ? '–' : '<b style="color:' + c + '">' + K.n(a.cpu) + '%</b>',
        a.down ? '–' : '<b style="color:#22c55e">' + (pct ? K.n(a.dl / a.r.cap * 100) + '%' : K.bits(a.dl)) + '</b><span style="color:#38a5f0">' + (pct ? K.n(a.ul / a.r.cap * 100) + '%' : K.bits(a.ul)) + '</span>',
        a.down ? K.status('DOWN', '#ef4444', 'crit') : K.status('UP', '#22c55e', 'vivo')];
    }), 9);

    var X2 = K.janela(36);
    K.linhas(K.corpo('lat'), {
      id: 'lat', x: X2, fmt: function (v) { return K.n(v, 1) + ' MS'; }, fmtEixo: function (v) { return K.n(v) + ' MS'; }, margemEsq: 50,
      series: DEST.map(function (d, i) { return { nome: d[0], cor: CORES[i], area: false, y: X2.map(function (t) { return K.v(i + 40, t, d[1], d[2], .4); }) }; })
    });

    var ifs = [];
    at.forEach(function (a) {
      if (a.down) return;
      ['UPLINK', 'LAN'].forEach(function (nm, j) {
        var occ = K.clamp(a.dl / a.r.cap * 100 * (j ? .55 : 1) + (a.r.nome === 'RTR-ARQ-01' && !j ? 28 : 0), 1, 99);
        ifs.push({ nome: a.r.nome + ' · ' + (j ? 'GI0/2' : 'TE0/1'), det: nm + ' · ' + K.bits(a.r.cap * (j ? .5 : 1)), v: occ, cor: K.cor3(occ, 70, 90) });
      });
    });
    K.ranking('top', ifs.sort(function (a, b) { return b.v - a.v; }), 5, function (v) { return K.n(v, 1) + '%'; });
  };
  D.render();
})();
