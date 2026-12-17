/* MONITORAMENTO DE VENDAS — loja online fictícia (dados simulados) */
(function () {
  var CANAIS = { SITE: ['SITE', 1], APP: ['APLICATIVO', .72], MKT: ['MARKETPLACE', .48] };
  var CATS = [['CALÇADOS', '#38a5f0', 1], ['VESTUÁRIO', '#22c55e', .86], ['ACESSÓRIOS', '#9b5cff', .44], ['ELETRÔNICOS', '#facc15', .38], ['CASA', '#fb923c', .27]];
  var PROD = [
    ['TÊNIS CORRIDA AIRFLEX', 'CALÇADOS', 389.9], ['JAQUETA CORTA-VENTO', 'VESTUÁRIO', 279.9], ['FONE BLUETOOTH PRO', 'ELETRÔNICOS', 459], ['MOCHILA URBANA 25L', 'ACESSÓRIOS', 219.9],
    ['CAMISETA DRY BASIC', 'VESTUÁRIO', 79.9], ['TÊNIS CASUAL COURT', 'CALÇADOS', 299.9], ['SMARTWATCH FIT 2', 'ELETRÔNICOS', 699], ['GARRAFA TÉRMICA 1L', 'CASA', 119.9],
    ['BONÉ ABA CURVA', 'ACESSÓRIOS', 89.9], ['MOLETOM CAPUZ', 'VESTUÁRIO', 199.9], ['LUMINÁRIA LED MESA', 'CASA', 149.9], ['CHINELO SLIDE', 'CALÇADOS', 69.9]
  ];
  var UFS = ['SP', 'SP', 'SP', 'MG', 'RJ', 'PR', 'RS', 'SC', 'BA', 'GO', 'DF', 'PE'];
  var NOMES = ['ANA L.', 'BRUNO S.', 'CARLA M.', 'DIEGO R.', 'ELISA T.', 'FÁBIO C.', 'GABRIELA P.', 'HEITOR A.', 'ÍRIS N.', 'JÚLIO F.', 'LARA V.', 'MATEUS O.', 'NINA B.', 'OTÁVIO G.', 'PAULA D.', 'RAFAEL K.'];

  /* pedidos por minuto (perfil de e-commerce: pico 20-21h, vale de madrugada) */
  function ritmo(ms, canal) {
    var m = K.minLocal(ms), d = K.diurno(m, 20.5) * .75 + K.diurno(m, 12.5) * .35;
    var mult = canal === 'TODOS' ? 2.2 : CANAIS[canal][1];
    return 1.9 * d * mult * K.v(K.seed(canal) + 3, ms, .8, 1.2, .35);
  }
  function hojeAte(ms, canal, dia) { /* receita acumulada do dia até ms, em blocos de 10 min */
    var ini = new Date(ms); ini.setHours(0, 0, 0, 0); var t0 = +ini - (dia || 0) * 864e5, fim = ms - (dia || 0) * 864e5, s = 0, p = 0;
    for (var t = t0; t < fim; t += 6e5) { var q = ritmo(t, canal) * 10; p += q; s += q * K.v(91, t, 180, 260, .5); }
    return { pedidos: p, receita: s };
  }

  var D = {
    id: 'vendas', titulo: 'MONITORAMENTO DE VENDAS', sub: 'LOJA ONLINE · SITE, APLICATIVO E MARKETPLACE', voltar: true,
    barra: K.chips('canal', 'CANAL', [['TODOS', 'TODOS']].concat(Object.keys(CANAIS).map(function (k) { return [k, CANAIS[k][0]]; }))) +
      K.chips('cmp', 'COMPARAR COM', [['1', 'ONTEM'], ['7', 'SEMANA PASSADA']]),
    kpis: [
      { id: 'rec', cor: '#22c55e', ico: 'dinheiro', lab: 'FATURAMENTO HOJE', desc: '' },
      { id: 'ped', cor: '#38a5f0', ico: 'carrinho', lab: 'PEDIDOS HOJE', desc: '' },
      { id: 'tkt', cor: '#9b5cff', ico: 'tendencia', lab: 'TICKET MÉDIO', desc: '' },
      { id: 'conv', cor: '#facc15', ico: 'atividade', lab: 'CONVERSÃO', uni: '%', desc: '' },
      { id: 'cli', cor: '#fb923c', ico: 'usuarios', lab: 'CLIENTES NOVOS', desc: '' }
    ],
    areas: '"fat fat cat" "top ped ped"', colunas: '1fr 1fr 1fr', linhas: '1.05fr 1fr',
    blocos: [
      { id: 'fat', ico: 'barras', tit: 'FATURAMENTO POR HORA', sub: 'HOJE × PERÍODO DE COMPARAÇÃO', ajuda: 'Receita de cada hora do dia. A barra azul é hoje e a roxa é o mesmo horário no período de comparação escolhido no topo (ontem ou 7 dias atrás). Horas que ainda não chegaram ficam vazias.' },
      { id: 'cat', ico: 'pizza', tit: 'VENDAS POR CATEGORIA', sub: 'PARTICIPAÇÃO NA RECEITA DE HOJE', ajuda: 'Divisão da receita do dia entre as categorias da loja. Passe o mouse na rosca para ver o valor.' },
      { id: 'top', ico: 'pacote', tit: 'PRODUTOS MAIS VENDIDOS', sub: 'UNIDADES HOJE', ajuda: 'Ranking dos produtos por unidades vendidas hoje, no canal filtrado.' },
      { id: 'ped', ico: 'lista', tit: 'ÚLTIMOS PEDIDOS', sub: 'TEMPO REAL', ajuda: 'Pedidos mais recentes. Status: PAGO (aprovado), AGUARDANDO (boleto/pix pendente) e RECUSADO (pagamento negado). Vermelho só para recusado.' }
    ],
    rodape: '<span class="p vivo">ATUALIZA A CADA 1 MIN</span><span class="p">VALORES EM REAIS (R$)</span><span class="p">LOJA E DADOS FICTÍCIOS</span>'
  };

  D.render = function () {
    K.montar(D);
    var agora = K.agora(), canal = K.f('canal', 'TODOS'), cmp = +K.f('cmp', '1'), rotCmp = cmp === 1 ? 'ONTEM' : '7 DIAS ATRÁS';
    var h = hojeAte(agora, canal), o = hojeAte(agora, canal, cmp);
    function delta(a, b) { var d = (a / b - 1) * 100; return (d > -0.05 ? '+' : '-') + K.n(Math.abs(d), 1) + '%'; }
    var tk = h.receita / Math.max(1, h.pedidos), tko = o.receita / Math.max(1, o.pedidos);
    var conv = K.v(55 + K.seed(canal), agora, 2.1, 3.4, .3), novos = Math.round(h.pedidos * .23);
    K.kpi('rec', 'R$ ' + K.curto(h.receita), 'VS ' + rotCmp, delta(h.receita, o.receita));
    K.kpi('ped', K.n(h.pedidos), 'VS ' + rotCmp, delta(h.pedidos, o.pedidos));
    K.kpi('tkt', K.brl(tk), 'VS ' + rotCmp, delta(tk, tko));
    K.kpi('conv', K.n(conv, 2), 'SESSÕES QUE VIRARAM PEDIDO');
    K.kpi('cli', K.n(novos), 'PRIMEIRA COMPRA HOJE');

    /* barras por hora */
    var ini = new Date(agora); ini.setHours(0, 0, 0, 0); var X = [], yh = [], yo = [];
    for (var i = 0; i < 24; i++) {
      var t0 = +ini + i * 36e5, t1 = Math.min(t0 + 36e5, agora);
      X.push(t0);
      var a = t1 > t0 ? hojeAte(t1, canal).receita - hojeAte(t0, canal).receita : 0;
      var b = hojeAte(t0 + 36e5, canal, cmp).receita - hojeAte(t0, canal, cmp).receita;
      yh.push(a); yo.push(b);
    }
    K.linhas(K.corpo('fat'), {
      id: 'fat', tipo: 'barra', x: X, fmt: function (v) { return K.brl(v, 0); }, fmtEixo: function (v) { return 'R$ ' + K.curto(v); }, margemEsq: 58,
      rotX: function (t) { return ('0' + new Date(t).getHours()).slice(-2) + 'H'; },
      rotTip: function (t) { var hh = new Date(t).getHours(); return ('0' + hh).slice(-2) + ':00 – ' + ('0' + hh).slice(-2) + ':59'; },
      series: [
        { nome: 'HOJE', cor: '#38a5f0', y: yh, resumo: K.brl(h.receita, 0) },
        { nome: rotCmp, cor: '#9b5cff', y: yo, resumo: K.brl(hojeAte(+ini + 864e5 - 1, canal, cmp).receita, 0) }
      ]
    });

    /* rosca */
    var itens = CATS.map(function (c, i) { return { nome: c[0], cor: c[1], v: h.receita * c[2] * K.v(i + 60, agora, .85, 1.15, .2) }; });
    var tot = itens.reduce(function (s, x) { return s + x.v; }, 0);
    itens.forEach(function (x) { x.v = x.v / tot * h.receita; });
    K.rosca(K.corpo('cat'), { itens: itens, fmt: function (v) { return K.brl(v, 0); }, centro: 'R$ ' + K.curto(h.receita), centroSub: 'RECEITA HOJE' });

    /* produtos */
    var prods = PROD.map(function (p, i) {
      var u = Math.round(h.pedidos * (.16 - i * .011) * K.v(i + 20, agora, .8, 1.2, .15));
      var c = CATS.filter(function (c) { return c[0] === p[1]; })[0][1];
      return { nome: p[0], det: p[1] + ' · ' + K.brl(p[2]), v: Math.max(1, u), cor: c, tip: K.linhaTip(c, 'Unidades', K.n(Math.max(1, u))) + K.linhaTip(c, 'Receita', K.brl(Math.max(1, u) * p[2], 0)) };
    }).sort(function (a, b) { return b.v - a.v; });
    K.ranking('top', prods, 5, function (v) { return K.n(v) + ' UN'; });

    /* últimos pedidos: um a cada ~intervalo médio, com semente pelo minuto */
    var peds = [], t = Math.floor(agora / 60000);
    var chaves = Object.keys(CANAIS);
    for (var k = 0; peds.length < 18 && k < 400; k++) {
      var m = t - k, hs = K.hash(m * 3.7 + K.seed(canal));
      if (hs > Math.min(.95, ritmo(m * 60000, canal) * .5)) continue;
      var c = canal === 'TODOS' ? chaves[Math.floor(K.hash(m) * 3)] : canal;
      var nItens = 1 + Math.floor(K.hash(m + .5) * 3), pr = PROD[Math.floor(K.hash(m + .7) * PROD.length)];
      var r = K.hash(m + .9), st = r < .78 ? ['PAGO', '#22c55e'] : r < .94 ? ['AGUARDANDO', '#facc15'] : ['RECUSADO', '#ef4444'];
      peds.push(['#' + (480000 + m % 100000), NOMES[Math.floor(K.hash(m + .2) * NOMES.length)] + '<span>' + UFS[Math.floor(K.hash(m + .3) * UFS.length)] + ' · ' + CANAIS[c][0] + '</span>',
        '<span style="display:block;text-align:left;color:#fff;font-size:.62rem">' + pr[0] + (nItens > 1 ? ' + ' + (nItens - 1) : '') + '</span>',
        '<b>' + K.brl(pr[2] * (1 + (nItens - 1) * .6)) + '</b>', K.hhmm(m * 60000), K.status(st[0], st[1], st[0] === 'RECUSADO' ? 'crit' : '')]);
    }
    K.tabela('ped', ['PEDIDO', 'CLIENTE', 'ITENS', 'VALOR', 'HORA', 'STATUS'], peds, 6);
    var tb = K.$('[data-b="ped"] table'); if (tb) tb.querySelectorAll('th')[2].style.width = '30%';
  };
  D.render();
})();
