/* MONITORAMENTO DE IA — consumo de tokens de LLM por projeto (dados simulados).
   Preços por milhão de tokens são uma TABELA DE EXEMPLO configurável, não preços oficiais. */
(function () {
  var MOD = {
    /* ent/sai = US$ por milhão de tokens — VALORES DE EXEMPLO, ajuste para a sua tabela */
    OPUS: { nome: 'CLAUDE OPUS', cor: '#9b5cff', peso: .22, ent: 10, sai: 50, lat: 9 },
    SONNET: { nome: 'CLAUDE SONNET', cor: '#38a5f0', peso: .55, ent: 2, sai: 10, lat: 4.5 },
    HAIKU: { nome: 'CLAUDE HAIKU', cor: '#22c55e', peso: .23, ent: .5, sai: 2.5, lat: 1.4 }
  };
  var PROJ = [
    ['CHATBOT DE SUPORTE', 'SONNET', 1], ['RESUMO DE DOCUMENTOS', 'HAIKU', .62], ['REVISÃO DE CÓDIGO', 'OPUS', .48], ['CLASSIFICAÇÃO DE E-MAILS', 'HAIKU', .55],
    ['AGENTE SQL INTERNO', 'SONNET', .41], ['GERADOR DE RELATÓRIOS', 'SONNET', .33], ['TRADUÇÃO DE CONTEÚDO', 'HAIKU', .29], ['PESQUISA JURÍDICA', 'OPUS', .22]
  ];
  function uso(ms, mod) { /* tokens por minuto */
    var m = K.minLocal(ms), d = K.diurno(m, 15);
    var ks = mod === 'TODOS' ? Object.keys(MOD) : [mod], r = { ent: 0, sai: 0, req: 0, cache: 0 };
    ks.forEach(function (k) {
      var b = MOD[k].peso * 52000 * (.08 + .92 * d) * K.v(K.seed(k), ms, .7, 1.3, .35);
      r.ent += b; r.sai += b * K.v(K.seed(k) + 1, ms, .12, .22, .2); r.req += b / 2600;
      r.cache += b * K.v(K.seed(k) + 2, ms, .38, .62, .1);
    });
    return r;
  }
  function custo(ms, mod) {
    var ks = mod === 'TODOS' ? Object.keys(MOD) : [mod], c = 0;
    ks.forEach(function (k) { var u = uso(ms, k); c += (u.ent - u.cache * .9) / 1e6 * MOD[k].ent + u.sai / 1e6 * MOD[k].sai; });
    return c;
  }
  function soma(a, b, mod, f) { var s = 0; for (var t = a; t < b; t += 6e5) s += f(t, mod) * 10; return s; }
  function usd(v) { return 'US$ ' + K.n(v, 2); }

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
      { id: 'uso', ico: 'atividade', tit: 'CONSUMO NO PERÍODO', sub: 'A CADA 5 MIN · ENTRADA × SAÍDA', ajuda: 'Tokens enviados (entrada) e gerados (saída) a cada 5 minutos. Troque para CUSTO no topo para ver o gasto estimado no mesmo intervalo. A tabela de preços usada é de exemplo e pode ser configurada no código.' },
      { id: 'mod', ico: 'pizza', tit: 'CUSTO POR MODELO', sub: 'PARTICIPAÇÃO NO GASTO DE HOJE', ajuda: 'Quanto cada modelo representa no custo estimado do dia. Modelos maiores custam mais por token, então pesam mais no gasto mesmo com menos chamadas.' },
      { id: 'proj', ico: 'grade', tit: 'TOKENS POR PROJETO', sub: 'HOJE · ENTRADA + SAÍDA', ajuda: 'Projetos internos que mais consumiram tokens no dia.' },
      { id: 'req', ico: 'lista', tit: 'ÚLTIMAS REQUISIÇÕES', sub: 'AMOSTRA EM TEMPO REAL', ajuda: 'Amostra das chamadas mais recentes. Status 200 é sucesso, 429 é limite de taxa atingido e 529 é sobrecarga momentânea (vermelho).' }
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
