/* MONITORAMENTO DE IA — consumo de tokens de LLM por projeto (dados simulados).
   Preços por milhão de tokens são uma TABELA DE EXEMPLO configurável, não preços oficiais. */
(function () {
  var _d = DADOS.tokens, MOD = _d.MOD, PROJ = _d.PROJ, uso = _d.uso, custo = _d.custo, soma = _d.soma, usd = _d.usd;
  var D = {
    id: 'tokens', titulo: 'CONSUMO DE TOKENS · IA', sub: 'USO DE LLM POR PROJETO, MODELO E CUSTO ESTIMADO', voltar: true,
    barra: K.chips('mod', 'MODELO', [['TODOS', 'TODOS']].concat(Object.keys(MOD).map(function (k) { return [k, MOD[k].nome]; }))) +
      K.chips('ver', 'GRÁFICO', [['tok', 'TOKENS'], ['usd', 'CUSTO']]),
    kpis: [
      { id: 'ent', cor: '#38a5f0', ico: 'baixo', lab: 'TOKENS DE ENTRADA', desc: '' },
      { id: 'sai', cor: '#22c55e', ico: 'cima', lab: 'TOKENS DE SAÍDA', desc: '' },
      { id: 'cache', cor: '#9b5cff', ico: 'camadas', lab: 'CACHE HIT', uni: '%', desc: '' },
      { id: 'req', cor: '#facc15', ico: 'mensagem', lab: 'REQUISIÇÕES HOJE', desc: '' },
      { id: 'usd', cor: '#fb923c', ico: 'dinheiro', lab: 'CUSTO ESTIMADO HOJE', desc: '' }
    ],
    areas: '"uso uso mod" "proj req req"', colunas: '1fr 1fr 1fr', linhas: '1.05fr 1fr',
    blocos: [
      { id: 'uso', ico: 'atividade', tit: 'CONSUMO NO PERÍODO', sub: 'A CADA 5 MIN · ENTRADA × SAÍDA', ajuda: { txt: 'Tokens enviados e gerados a cada 5 minutos. A tabela de preços usada é de exemplo e pode ser configurada no código.',
        ler: [['#38a5f0', 'ENTRADA', 'Tokens enviados aos modelos (perguntas e contexto).'], ['#22c55e', 'SAÍDA', 'Tokens gerados pelos modelos (respostas).']],
        usar: ['Troque GRÁFICO no topo para CUSTO e veja o gasto estimado no mesmo intervalo.', 'Troque o MODELO no topo para ver um modelo só.', 'Passe o mouse para ver os valores de cada intervalo e clique na legenda para esconder uma série.'] } },
      { id: 'mod', ico: 'pizza', tit: 'CUSTO POR MODELO', sub: 'PARTICIPAÇÃO NO GASTO DE HOJE', ajuda: { txt: 'Quanto cada modelo representa no custo estimado de hoje. Modelos maiores custam mais por token, então pesam mais no gasto mesmo com menos chamadas.',
        ler: [['#9b5cff', 'FATIA', 'Cada fatia é um modelo; o tamanho é a parte dele no gasto.'], ['#38a5f0', 'LEGENDA', 'Ao lado, cada modelo com a sua porcentagem do gasto.']],
        usar: ['Passe o mouse em uma fatia para ver o valor.'] } },
      { id: 'proj', ico: 'grade', tit: 'TOKENS POR PROJETO', sub: 'HOJE · ENTRADA + SAÍDA', ajuda: { txt: 'Projetos internos que mais consumiram tokens hoje, somando entrada e saída.',
        ler: [['#38a5f0', 'BARRA', 'O tamanho é proporcional ao projeto que mais consumiu.']],
        usar: ['Passe o mouse em uma barra para ver o número exato.', 'Quando houver mais, use as setas para ver os próximos projetos.'] } },
      { id: 'req', ico: 'lista', tit: 'ÚLTIMAS REQUISIÇÕES', sub: 'AMOSTRA EM TEMPO REAL', ajuda: { txt: 'Amostra das chamadas mais recentes, com projeto, tokens de entrada e saída, latência, custo e status.',
        ler: [['#22c55e', '200', 'Sucesso.'], ['#facc15', '429', 'Limite de taxa atingido: chamadas demais em pouco tempo.'], ['#ef4444', '529', 'Sobrecarga momentânea do serviço.']],
        usar: ['Passe o mouse nas linhas para destacar a requisição.', 'Role a tabela para ver mais chamadas.'] } }
    ],
    rodape: '<span class="p vivo">ATUALIZA A CADA 1 MIN</span><span class="p">PREÇOS: TABELA DE EXEMPLO CONFIGURÁVEL</span><span class="p">DADOS FICTÍCIOS GERADOS NO NAVEGADOR</span>'
  };

  D.render = function () {
    K.montar(D);
    var agora = K.agora(), mod = K.f('mod', 'TODOS'), ver = K.f('ver', 'tok');
    var ini = new Date(agora); ini.setHours(0, 0, 0, 0); ini = +ini;
    var ent = soma(ini, agora, mod, function (t, m) { return uso(t, m).ent; }), sai = soma(ini, agora, mod, function (t, m) { return uso(t, m).sai; });
    var cch = soma(ini, agora, mod, function (t, m) { return uso(t, m).cache; }), req = soma(ini, agora, mod, function (t, m) { return uso(t, m).req; });
    var gasto = soma(ini, agora, mod, custo), ont = soma(ini - 864e5, agora - 864e5, mod, custo);
    var ag = uso(agora, mod);
    K.kpi('ent', K.curto(ent), K.curto(ag.ent) + ' POR MINUTO AGORA');
    K.kpi('sai', K.curto(sai), K.curto(ag.sai) + ' POR MINUTO AGORA');
    K.kpi('cache', K.n(cch / ent * 100, 1), K.curto(cch) + ' TOKENS REAPROVEITADOS');
    K.kpi('req', K.n(req), K.n(ag.req, 1) + ' POR MINUTO AGORA');
    var dd = (gasto / ont - 1) * 100;
    K.kpi('usd', usd(gasto), 'VS ONTEM NO MESMO HORÁRIO', (dd >= 0 ? '+' : '-') + K.n(Math.abs(dd), 1) + '%');

    var X = K.janela(72);
    var cfg = ver === 'usd' ? {
      fmt: usd, fmtEixo: function (v) { return '$' + K.n(v, v < 10 ? 1 : 0); },
      series: (mod === 'TODOS' ? Object.keys(MOD) : [mod]).map(function (k) { return { nome: MOD[k].nome, cor: MOD[k].cor, y: X.map(function (t) { return custo(t, k) * 5; }) }; })
    } : {
      fmt: function (v) { return K.curto(v, 2); }, fmtEixo: function (v) { return K.curto(v, 0); },
      series: [
        { nome: 'ENTRADA', cor: '#38a5f0', y: X.map(function (t) { return uso(t, mod).ent * 5; }) },
        { nome: 'SAÍDA', cor: '#22c55e', y: X.map(function (t) { return uso(t, mod).sai * 5; }) },
        { nome: 'CACHE', cor: '#9b5cff', area: false, tracejado: true, y: X.map(function (t) { return uso(t, mod).cache * 5; }) }
      ]
    };
    cfg.series.forEach(function (s) { s.resumo = 'Σ ' + cfg.fmt(s.y.reduce(function (a, b) { return a + b; }, 0)); });
    cfg.id = 'uso' + ver; cfg.x = X; cfg.margemEsq = 50; cfg.empilhado = ver === 'usd'; if (ver === 'usd') cfg.tipo = 'barra';
    if (ver === 'usd') { cfg.x = K.janela(36); cfg.series.forEach(function (s, i) { var k = mod === 'TODOS' ? Object.keys(MOD)[i] : mod; s.y = cfg.x.map(function (t) { return custo(t, k) * 10; }); }); }
    K.linhas(K.corpo('uso'), cfg);

    var itens = Object.keys(MOD).map(function (k) { return { nome: MOD[k].nome, cor: MOD[k].cor, v: soma(ini, agora, k, custo) }; });
    K.rosca(K.corpo('mod'), { itens: itens, fmt: usd, centro: usd(itens.reduce(function (a, b) { return a + b.v; }, 0)).replace('US$ ', '$'), centroSub: 'TODOS OS MODELOS' });

    var tot = ent + sai, base = PROJ.filter(function (p) { return mod === 'TODOS' || p[1] === mod; });
    var pesoT = base.reduce(function (a, p) { return a + p[2]; }, 0);
    K.ranking('proj', base.map(function (p, i) {
      var v = tot * p[2] / pesoT * K.v(i + 80, agora, .9, 1.1, .1), c = MOD[p[1]].cor;
      return { nome: p[0], det: MOD[p[1]].nome, v: v, cor: c, tip: K.linhaTip(c, 'Tokens', K.curto(v, 2)) + K.linhaTip(c, 'Modelo', MOD[p[1]].nome) };
    }).sort(function (a, b) { return b.v - a.v; }), 5, function (v) { return K.curto(v); });

    var reqs = [], s0 = Math.floor(agora / 15000);
    for (var k = 0; reqs.length < 18 && k < 300; k++) {
      var s = s0 - k, p = PROJ[Math.floor(K.hash(s * 1.3) * PROJ.length)];
      if (mod !== 'TODOS' && p[1] !== mod) continue;
      if (K.hash(s * 2.1) > .55) continue;
      var md = MOD[p[1]], e = Math.round(800 + K.hash(s + .4) * 14000), o = Math.round(e * (.05 + K.hash(s + .6) * .3));
      var r = K.hash(s + .8), st = r < .93 ? ['200', '#22c55e'] : r < .985 ? ['429', '#facc15'] : ['529', '#ef4444'];
      var lat = md.lat * (.6 + K.hash(s + .1) * .9) * (o / 1500 + .5);
      reqs.push([K.hhmm(s * 15000) + '<span>' + new Date(s * 15000).toLocaleTimeString('pt-BR').slice(-2) + 'S</span>', p[0] + '<span>' + md.nome + '</span>',
        K.n(e), K.n(o), K.n(lat, 1) + ' S', usd((e / 1e6 * md.ent) + (o / 1e6 * md.sai)), K.status(st[0], st[1], st[0] === '529' ? 'crit' : '')]);
    }
    K.tabela('req', ['HORA', 'PROJETO', 'ENTRADA', 'SAÍDA', 'LATÊNCIA', 'CUSTO', 'STATUS'], reqs, 6);
    var tb = K.$('[data-b="req"] table'); if (tb) tb.querySelectorAll('th')[1].style.width = '30%';
  };
  D.render();
})();
