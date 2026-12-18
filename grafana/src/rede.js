/* MONITORAMENTO DE REDE — roteadores e links de uma empresa fictícia (dados simulados) */
(function () {
  var _d = DADOS.rede, SITES = _d.SITES, ROT = _d.ROT, DEST = _d.DEST, CORES = _d.CORES, trafego = _d.trafego, down = _d.down;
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
      { id: 'traf', ico: 'atividade', tit: 'TRÁFEGO AGREGADO', sub: 'SOMA DOS EQUIPAMENTOS DO SITE · ENTRADA × SAÍDA', ajuda: { txt: 'Tráfego somado das interfaces de uplink dos equipamentos do site escolhido, ao longo da janela do painel.',
        ler: [['#22c55e', 'DOWNLOAD', 'Entrada: o que chega da internet.'], ['#38a5f0', 'UPLOAD', 'Saída: o que é enviado para fora.']],
        usar: ['Troque a UNIDADE no topo para ver em bits por segundo ou em % da capacidade contratada.', 'Troque o SITE no topo para ver só uma unidade.', 'Passe o mouse para ver o valor de cada horário e clique na legenda para esconder uma série.'] } },
      { id: 'rot', ico: 'roteador', tit: 'EQUIPAMENTOS', sub: 'STATUS, CPU E TRÁFEGO ATUAL', ajuda: { txt: 'Inventário dos equipamentos de rede com status, CPU e tráfego atual. Equipamento fora do ar aparece primeiro.',
        ler: [['#22c55e', 'UP', 'Respondendo normalmente.'], ['#ef4444', 'DOWN', 'Fora do ar: borda vermelha pulsando.']],
        usar: ['Passe o mouse nas linhas para destacar o equipamento.', 'Troque o SITE no topo para filtrar.', 'Role a tabela para ver todos.'] } },
      { id: 'lat', ico: 'relogio', tit: 'LATÊNCIA POR DESTINO', sub: 'PING A CADA 5 MIN', ajuda: { txt: 'Tempo de resposta médio (ping a cada 5 min) até destinos importantes. Destinos fora do país têm latência maior por natureza.',
        ler: [['#9b5cff', 'LINHA', 'Cada cor é um destino; quanto mais alto, mais lenta a resposta.'], ['#facc15', 'PICOS', 'Subidas curtas costumam ser congestionamento momentâneo.']],
        usar: ['Passe o mouse para comparar os destinos no mesmo horário.', 'Clique na legenda para esconder ou mostrar um destino.'] } },
      { id: 'top', ico: 'barras', tit: 'TOP INTERFACES', sub: 'MAIOR OCUPAÇÃO DO LINK', ajuda: { txt: 'As interfaces com maior uso em relação à capacidade do link, da mais ocupada para a menos ocupada.',
        ler: [['#22c55e', 'NORMAL', 'Até 70% do link.'], ['#facc15', 'ATENÇÃO', 'Acima de 70%.'], ['#ef4444', 'CRÍTICO', 'Acima de 90%: link saturando.']],
        usar: ['Passe o mouse em uma barra para ver o valor exato.', 'Quando houver mais, use as setas para ver as próximas interfaces.'] } }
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
