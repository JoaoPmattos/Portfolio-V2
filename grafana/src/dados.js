/* DADOS — modelo de dados simulados de cada painel, compartilhado com o MENU
   (o menu mostra os mesmos números que o painel mostra ao abrir). */
var DADOS = {};
DADOS.srv = (function () {
  var AMB = { PRD: 'PRODUÇÃO', HML: 'HOMOLOGAÇÃO', DB: 'BANCO DE DADOS', K8S: 'KUBERNETES' };
  var HOSTS = [
    ['web-01', 'PRD', 'NGINX · FRONT', 8], ['web-02', 'PRD', 'NGINX · FRONT', 8], ['web-03', 'PRD', 'NGINX · FRONT', 8],
    ['api-01', 'PRD', 'NODE · API REST', 16], ['api-02', 'PRD', 'NODE · API REST', 16], ['api-03', 'PRD', 'NODE · API REST', 16],
    ['cache-01', 'PRD', 'REDIS', 4], ['fila-01', 'PRD', 'RABBITMQ', 4],
    ['db-01', 'DB', 'POSTGRESQL · PRIMÁRIO', 32], ['db-02', 'DB', 'POSTGRESQL · RÉPLICA', 32], ['db-03', 'DB', 'MONGODB', 16],
    ['k8s-01', 'K8S', 'WORKER NODE', 16], ['k8s-02', 'K8S', 'WORKER NODE', 16], ['k8s-03', 'K8S', 'WORKER NODE', 16], ['k8s-04', 'K8S', 'WORKER NODE', 16],
    ['backup-01', 'DB', 'BACKUP · STORAGE', 8], ['monitor-01', 'PRD', 'PROMETHEUS', 8],
    ['hml-web-01', 'HML', 'NGINX · FRONT', 4], ['hml-api-01', 'HML', 'NODE · API REST', 4], ['hml-db-01', 'HML', 'POSTGRESQL', 8]
  ].map(function (h, i) {
    return { nome: h[0], amb: h[1], papel: h[2], vcpu: h[3], ip: '10.20.' + (h[1] === 'HML' ? 30 : h[1] === 'DB' ? 12 : h[1] === 'K8S' ? 16 : 10) + '.' + (11 + i), s: K.seed(h[0]) };
  });

  function metr(h, ms) {
    var m = K.diurno(K.minLocal(ms), 15), base = h.amb === 'HML' ? .35 : 1;
    var cpu = K.clamp(K.v(h.s, ms, 8, 62, .25) * (.45 + .75 * m) * base + (h.nome === 'api-02' ? 26 : 0), 2, 99);
    var mem = K.clamp(K.v(h.s + 3, ms, 42, 78, .08) + (h.amb === 'DB' ? 12 : 0), 5, 97);
    var disco = K.clamp(38 + (h.s % 47) + K.v(h.s + 9, ms, 0, 3, 0) + (h.nome === 'backup-01' ? 6 : 0), 10, 96);
    var io = K.clamp(K.v(h.s + 5, ms, .4, 7, .35) * (h.amb === 'DB' ? 2.2 : 1), 0, 40);
    return { cpu: cpu, mem: mem, disco: disco, io: io };
  }
  function online(h, ms) { return !(h.nome === 'hml-db-01' && Math.floor(K.minLocal(ms) / 50) % 3 === 0); }
  function problemas(at, amb, agora) {
    var probs = [];
    at.forEach(function (a) {
      var h = a.h, dur = 3 + (h.s % 170);
      if (!a.on) probs.push([4, h, 'HOST INACESSÍVEL (PING SEM RESPOSTA)', 2 + (Math.floor(K.minLocal(agora)) % 50)]);
      else {
        if (a.cpu >= 88) probs.push([4, h, 'CPU ACIMA DE 88% (' + K.n(a.cpu) + '%)', dur % 40 + 4]);
        else if (a.cpu >= 70) probs.push([2, h, 'CPU ACIMA DE 70% (' + K.n(a.cpu) + '%)', dur % 30 + 2]);
        if (a.mem >= 88) probs.push([3, h, 'MEMÓRIA ACIMA DE 88% (' + K.n(a.mem) + '%)', dur]);
        else if (a.mem >= 80) probs.push([1, h, 'MEMÓRIA ACIMA DE 80%', dur]);
        if (a.disco >= 88) probs.push([3, h, 'DISCO / COM ' + K.n(a.disco) + '% DE USO', dur * 3]);
        else if (a.disco >= 80) probs.push([1, h, 'DISCO / ACIMA DE 80%', dur * 2]);
      }
    });
    if (amb === 'TODOS' || amb === 'DB') probs.push([2, HOSTS[9], 'ATRASO DE REPLICAÇÃO > 5 S', 14]);
    if (amb === 'TODOS' || amb === 'PRD') probs.push([1, HOSTS[6], 'CERTIFICADO TLS VENCE EM 12 DIAS', 1440 * 3]);
    probs.sort(function (a, b) { return b[0] - a[0] || a[3] - b[3]; });
    return probs;
  }
  return { AMB: AMB, HOSTS: HOSTS, metr: metr, online: online, problemas: problemas };
})();
DADOS.rede = (function () {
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
  return { SITES: SITES, ROT: ROT, DEST: DEST, CORES: CORES, trafego: trafego, down: down };
})();
DADOS.vendas = (function () {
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
  return { CANAIS: CANAIS, CATS: CATS, PROD: PROD, UFS: UFS, NOMES: NOMES, ritmo: ritmo, hojeAte: hojeAte };
})();
DADOS.tokens = (function () {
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
  return { MOD: MOD, PROJ: PROJ, uso: uso, custo: custo, soma: soma, usd: usd };
})();

/* Resumo de cada painel para o MENU: 3 números, status e o destaque do momento.
   Usa as mesmas funções e regras dos painéis, com o filtro padrão (TODOS). */
DADOS.resumo = function (agora) {
  function pct(d) { return (d >= 0 ? '+' : '-') + K.n(Math.abs(d), 1) + '%'; }
  var r = {};

  /* servidores */
  (function () {
    var S = DADOS.srv;
    var at = S.HOSTS.map(function (h) { var m = S.metr(h, agora); m.h = h; m.on = S.online(h, agora); return m; });
    var on = at.filter(function (a) { return a.on; });
    var cpu = on.reduce(function (s, a) { return s + a.cpu; }, 0) / (on.length || 1);
    var probs = S.problemas(at, 'TODOS', agora), crit = probs.filter(function (p) { return p[0] === 4; }).length;
    var st = crit ? 'crit' : probs.some(function (p) { return p[0] >= 2; }) ? 'aten' : 'ok';
    r['pf-servidores'] = {
      st: st, selo: crit ? crit + (crit > 1 ? ' CRÍTICOS' : ' CRÍTICO') : st === 'aten' ? 'ATENÇÃO' : 'TUDO OK',
      nums: [[on.length + '/' + at.length, 'HOSTS ONLINE'], [K.n(cpu, 1) + '%', 'CPU MÉDIA'], [String(probs.length), 'ALERTAS ATIVOS']],
      dest: probs.length ? [probs[0][0] === 4 ? 'crit' : probs[0][0] >= 2 ? 'aten' : 'info', probs[0][1].nome.toUpperCase() + ' · ' + probs[0][2]] : ['ok', 'NENHUM ALERTA ATIVO'],
      alertas: probs.filter(function (p) { return p[0] >= 2; }).map(function (p) { return [p[0] === 4 ? 'crit' : 'aten', p[1].nome.toUpperCase(), p[2]]; })
    };
  })();

  /* rede */
  (function () {
    var N = DADOS.rede;
    var at = N.ROT.map(function (x) { var t = N.trafego(x, agora); t.r = x; t.down = N.down(x, agora); return t; });
    var vivos = at.filter(function (a) { return !a.down; }), caidos = at.filter(function (a) { return a.down; });
    var lat = N.DEST.reduce(function (a, d, i) { return a + K.v(i + 40, agora, d[1], d[2], .4); }, 0) / N.DEST.length;
    var perda = K.v(77, agora, 0, .6, .5) + (caidos.length ? .4 : 0);
    var maior = vivos.map(function (a) { return { nome: a.r.nome, v: K.clamp(a.dl / a.r.cap * 100 + (a.r.nome === 'RTR-ARQ-01' ? 28 : 0), 1, 99) }; })
      .sort(function (a, b) { return b.v - a.v; })[0];
    var st = caidos.length ? 'crit' : (perda >= .5 || maior.v >= 90) ? 'aten' : 'ok';
    var al = caidos.map(function (a) { return ['crit', a.r.nome, 'EQUIPAMENTO FORA DO AR']; });
    if (maior.v >= 90) al.push(['aten', maior.nome, 'LINK COM ' + K.n(maior.v) + '% DE OCUPAÇÃO']);
    if (perda >= .5) al.push(['aten', 'REDE', 'PERDA DE PACOTES EM ' + K.n(perda, 2) + '%']);
    r['pf-rede'] = {
      st: st, selo: caidos.length ? caidos.length + ' FORA DO AR' : st === 'aten' ? 'ATENÇÃO' : 'TUDO OK',
      nums: [[vivos.length + '/' + at.length, 'EQUIPAMENTOS UP'], [K.n(lat, 1) + ' ms', 'LATÊNCIA MÉDIA'], [K.n(perda, 2) + '%', 'PERDA DE PACOTES']],
      dest: caidos.length ? ['crit', caidos[0].r.nome + ' · FORA DO AR'] : [maior.v >= 70 ? 'aten' : 'info', 'MAIOR OCUPAÇÃO · ' + maior.nome + ' · ' + K.n(maior.v, 1) + '%'],
      alertas: al
    };
  })();

  /* vendas */
  (function () {
    var V = DADOS.vendas, h = V.hojeAte(agora, 'TODOS'), o = V.hojeAte(agora, 'TODOS', 1);
    var conv = K.v(55 + K.seed('TODOS'), agora, 2.1, 3.4, .3), d = (h.receita / o.receita - 1) * 100;
    var st = d <= -8 ? 'aten' : 'ok';
    r['pf-vendas'] = {
      st: st, selo: st === 'aten' ? 'ABAIXO DE ONTEM' : 'TUDO OK',
      nums: [['R$ ' + K.curto(h.receita), 'FATURAMENTO HOJE'], [K.n(h.pedidos), 'PEDIDOS HOJE'], [K.n(conv, 2) + '%', 'CONVERSÃO']],
      dest: [st === 'aten' ? 'aten' : 'info', 'FATURAMENTO ' + pct(d) + ' VS ONTEM NO MESMO HORÁRIO'],
      alertas: st === 'aten' ? [['aten', 'VENDAS', 'FATURAMENTO ' + pct(d) + ' VS ONTEM']] : []
    };
  })();

  /* tokens */
  (function () {
    var T = DADOS.tokens, ini = new Date(agora); ini.setHours(0, 0, 0, 0); ini = +ini;
    var ent = T.soma(ini, agora, 'TODOS', function (t, m) { return T.uso(t, m).ent; });
    var cch = T.soma(ini, agora, 'TODOS', function (t, m) { return T.uso(t, m).cache; });
    var req = T.soma(ini, agora, 'TODOS', function (t, m) { return T.uso(t, m).req; });
    var gasto = T.soma(ini, agora, 'TODOS', T.custo), ont = T.soma(ini - 864e5, agora - 864e5, 'TODOS', T.custo);
    var d = (gasto / ont - 1) * 100, st = d >= 20 ? 'aten' : 'ok';
    r['pf-tokens'] = {
      st: st, selo: st === 'aten' ? 'CUSTO EM ALTA' : 'TUDO OK',
      nums: [[T.usd(gasto), 'CUSTO HOJE'], [K.n(req), 'REQUISIÇÕES'], [K.n(cch / ent * 100, 1) + '%', 'CACHE HIT']],
      dest: [st === 'aten' ? 'aten' : 'info', 'CUSTO ' + pct(d) + ' VS ONTEM NO MESMO HORÁRIO'],
      alertas: st === 'aten' ? [['aten', 'IA', 'CUSTO ' + pct(d) + ' VS ONTEM']] : []
    };
  })();
  return r;
};
