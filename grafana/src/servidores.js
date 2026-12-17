/* MONITORAMENTO DE SERVIDORES — infraestrutura fictícia (dados simulados) */
(function () {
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

  var D = {
    id: 'servidores', titulo: 'MONITORAMENTO DE SERVIDORES', sub: 'INFRAESTRUTURA · 20 HOSTS · 4 AMBIENTES', voltar: '/d/pf-menu',
    barra: '<div class="pf-chips"><span class="pf-rot">AMBIENTE</span>' +
      ['TODOS', 'PRD', 'DB', 'K8S', 'HML'].map(function (a, i) { return '<button class="pf-chip' + (i ? '' : ' on') + '" data-amb="' + a + '">' + (AMB[a] || a) + '</button>'; }).join('') + '</div>' +
      '<div class="pf-chips"><span class="pf-rot">ORDENAR HOSTS</span><button class="pf-chip on" data-ord="cpu">CPU</button><button class="pf-chip" data-ord="mem">MEMÓRIA</button><button class="pf-chip" data-ord="nome">NOME</button></div>',
    kpis: [
      { id: 'on', cor: '#22c55e', ico: 'servidor', lab: 'HOSTS ONLINE', uni: '', desc: '' },
      { id: 'cpu', cor: '#38a5f0', ico: 'cpu', lab: 'CPU MÉDIA', uni: '%', desc: '' },
      { id: 'mem', cor: '#9b5cff', ico: 'camadas', lab: 'MEMÓRIA MÉDIA', uni: '%', desc: '' },
      { id: 'disco', cor: '#facc15', ico: 'disco', lab: 'DISCO MAIS CHEIO', uni: '%', desc: '' },
      { id: 'al', cor: '#fb923c', ico: 'alerta', lab: 'ALERTAS ATIVOS', uni: '', desc: '' }
    ],
    areas: '"uso uso hosts" "prob disco hosts"', colunas: '1fr 1fr 1.45fr', linhas: '1.05fr 1fr',
    blocos: [
      { id: 'uso', ico: 'atividade', tit: 'USO MÉDIO DOS RECURSOS', sub: 'MÉDIA DOS HOSTS FILTRADOS · JANELA DO PAINEL', ajuda: 'Média de CPU, memória e I/O wait dos hosts do ambiente selecionado. Passe o mouse para ver o valor de cada ponto e clique nas pílulas da legenda para esconder ou mostrar uma série.' },
      { id: 'hosts', ico: 'servidor', tit: 'HOSTS', sub: 'CLIQUE EM UM HOST PARA VER O DETALHE', ajuda: 'Cada cartão é um servidor. As barras mudam de cor nos limiares: amarelo a partir de 70% e vermelho a partir de 88%. A linha mostra a CPU nas últimas horas.' },
      { id: 'prob', ico: 'alerta', tit: 'PROBLEMAS EM ABERTO', sub: 'GERADOS PELOS LIMIARES', ajuda: 'Lista de alertas abertos, do mais grave para o mais leve. Vermelho só aparece para severidade crítica.' },
      { id: 'disco', ico: 'disco', tit: 'CAPACIDADE DE DISCO', sub: 'SISTEMAS DE ARQUIVOS MAIS CHEIOS', ajuda: 'Ocupação do volume principal de cada host, do mais cheio para o mais vazio.' }
    ],
    rodape: '<span class="p vivo">ATUALIZA A CADA 1 MIN</span><span class="p">LIMIARES: ATENÇÃO 70% · CRÍTICO 88%</span><span class="p">DADOS FICTÍCIOS GERADOS NO NAVEGADOR</span>',
    aoMontar: function () {
      var raiz = K.$('#pf');
      raiz.__amb = 'TODOS'; raiz.__ord = 'cpu';
      K.$$('.pf-chip', raiz).forEach(function (c) {
        c.addEventListener('click', function () {
          var grupo = c.hasAttribute('data-amb') ? 'amb' : 'ord';
          K.$$('.pf-chip[data-' + grupo + ']', raiz).forEach(function (x) { x.classList.toggle('on', x === c); });
          raiz['__' + grupo] = c.getAttribute('data-' + grupo);
          var b = K.bloco('hosts'); b.__pg = 0;
          render();
        });
      });
      K.corpo('hosts').addEventListener('click', function (e) {
        var c = e.target.closest('.pf-card'); if (c) detalhe(HOSTS.filter(function (h) { return h.nome === c.getAttribute('data-h'); })[0]);
      });
    }
  };

  function detalhe(h) {
    var X = K.janela(72), m = K.modal(h.nome.toUpperCase() + ' · ' + h.papel,
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem" class="info"></div><div class="pf-corpo graf" style="min-height:0"></div>', 'servidor');
    m.querySelector('.corpo').style.gridTemplateRows = 'auto 1fr';
    var a = metr(h, K.agora());
    m.querySelector('.info').innerHTML = [['IP', h.ip], ['AMBIENTE', AMB[h.amb]], ['VCPU', h.vcpu], ['UPTIME', (12 + h.s % 140) + ' DIAS']].map(function (x) {
      return '<div class="pf-kpi" style="padding:.55rem .8rem"><div class="pf-lab"><span>' + x[0] + '</span><b style="font-size:.9rem">' + x[1] + '</b></div></div>';
    }).join('');
    K.linhas(m.querySelector('.graf'), {
      id: 'det' + h.nome, x: X, fmt: function (v) { return K.n(v, 1) + '%'; }, fmtEixo: function (v) { return K.n(v) + '%'; }, max: 100,
      series: [
        { nome: 'CPU', cor: '#38a5f0', y: X.map(function (t) { return metr(h, t).cpu; }), resumo: K.n(a.cpu, 1) + '%' },
        { nome: 'MEMÓRIA', cor: '#9b5cff', y: X.map(function (t) { return metr(h, t).mem; }), resumo: K.n(a.mem, 1) + '%' },
        { nome: 'I/O WAIT', cor: '#facc15', y: X.map(function (t) { return metr(h, t).io; }), resumo: K.n(a.io, 1) + '%', area: false }
      ]
    });
  }

  function render() {
    K.montar(D);
    var raiz = K.$('#pf'), agora = K.agora(), amb = raiz.__amb || 'TODOS';
    var lista = HOSTS.filter(function (h) { return amb === 'TODOS' || h.amb === amb; });
    var at = lista.map(function (h) { var m = metr(h, agora); m.h = h; m.on = online(h, agora); return m; });
    var on = at.filter(function (a) { return a.on; });
    function media(k, arr) { arr = arr || on; return arr.reduce(function (s, a) { return s + a[k]; }, 0) / (arr.length || 1); }

    /* problemas */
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
    var SEV = { 4: ['CRÍTICO', '#ef4444'], 3: ['ALTO', '#fb923c'], 2: ['MÉDIO', '#facc15'], 1: ['AVISO', '#38a5f0'] };

    var maxD = at.slice().sort(function (a, b) { return b.disco - a.disco; })[0];
    K.kpi('on', on.length + '/' + at.length, on.length === at.length ? 'TODOS RESPONDENDO' : (at.length - on.length) + ' HOST SEM RESPOSTA');
    K.kpi('cpu', K.n(media('cpu'), 1), 'ONTEM NESTE HORÁRIO ' + K.n(media('cpu') * .93, 1) + '%');
    K.kpi('mem', K.n(media('mem'), 1), K.n(on.reduce(function (s, a) { return s + a.h.vcpu * 4; }, 0)) + ' GB ALOCADOS');
    K.kpi('disco', K.n(maxD.disco, 1), maxD.h.nome.toUpperCase());
    K.kpi('al', probs.length, probs.filter(function (p) { return p[0] === 4; }).length + ' CRÍTICOS');

    /* uso médio */
    var X = K.janela(72);
    var serie = function (k) { return X.map(function (t) { var arr = lista.filter(function (h) { return online(h, t); }).map(function (h) { return metr(h, t); }); return media(k, arr); }); };
    var sc = serie('cpu'), sm = serie('mem'), si = serie('io');
    K.linhas(K.corpo('uso'), {
      id: 'uso', x: X, fmt: function (v) { return K.n(v, 1) + '%'; }, fmtEixo: function (v) { return K.n(v) + '%'; }, max: 100,
      series: [
        { nome: 'CPU', cor: '#38a5f0', y: sc, resumo: 'PICO ' + K.n(Math.max.apply(null, sc)) + '%' },
        { nome: 'MEMÓRIA', cor: '#9b5cff', y: sm, resumo: 'PICO ' + K.n(Math.max.apply(null, sm)) + '%' },
        { nome: 'I/O WAIT', cor: '#facc15', y: si, area: false, resumo: 'MÉDIA ' + K.n(media('io', si.map(function (v) { return { io: v }; })), 1) + '%' }
      ]
    });

    /* hosts */
    var ord = raiz.__ord || 'cpu';
    var hs = at.slice().sort(function (a, b) { return ord === 'nome' ? (a.h.nome < b.h.nome ? -1 : 1) : (b.on - a.on) || (b[ord] - a[ord]); });
    hs.sort(function (a, b) { return a.on - b.on; });
    if (ord !== 'nome') hs = hs.filter(function (a) { return !a.on; }).concat(hs.filter(function (a) { return a.on; }).sort(function (a, b) { return b[ord] - a[ord]; }));
    var X2 = K.janela(30);
    var el = K.corpo('hosts');
    K.paginar('hosts', hs.length, 9, function (a, b) {
      var h = '<div class="pf-cards" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr)">';
      for (var i = a; i < b; i++) {
        var x = hs[i], cor = !x.on ? '#ef4444' : Math.max(x.cpu, x.mem, x.disco) >= 88 ? '#fb923c' : Math.max(x.cpu, x.mem) >= 70 ? '#facc15' : '#22c55e';
        var st = !x.on ? K.status('OFFLINE', '#ef4444', 'crit') : K.status('ONLINE', '#22c55e', 'vivo');
        function met(rot, val) { var c = K.cor3(val, 70, 88); return '<div class="pf-met"><span>' + rot + '</span><div class="pf-trilho" style="--c:' + c + '"><i style="width:' + val.toFixed(1) + '%"></i></div><b>' + (x.on ? K.n(val) + '%' : '–') + '</b></div>'; }
        h += '<div class="pf-card" data-h="' + x.h.nome + '" style="--c:' + cor + '"><div class="topo"><div class="nome">' + x.h.nome.toUpperCase() + '<span>' + x.h.papel + ' · ' + x.h.ip + '</span></div>' + st + '</div>' +
          met('CPU', x.on ? x.cpu : 0) + met('MEM', x.on ? x.mem : 0) + met('DISCO', x.disco) +
          '<div class="pf-spark">' + (x.on ? K.spark(X2.map(function (t) { return metr(x.h, t).cpu; }), '#38a5f0', 100) : '') + '</div></div>';
      }
      for (; i < a + 9; i++) h += '<div style="visibility:hidden"></div>';
      K.set(el, h + '</div>');
    });

    /* problemas */
    K.tabela('prob', ['SEVERIDADE', 'HOST', 'PROBLEMA', 'HÁ'], probs.map(function (p) {
      var s = SEV[p[0]], d = p[3] >= 1440 ? Math.round(p[3] / 1440) + ' D' : p[3] >= 60 ? Math.floor(p[3] / 60) + ' H ' + (p[3] % 60) + ' MIN' : p[3] + ' MIN';
      return [K.status(s[0], s[1], p[0] === 4 ? 'crit' : ''), p[1].nome.toUpperCase(), '<span style="display:block;text-align:left;color:#fff;font-size:.62rem">' + p[2] + '</span>', d];
    }), 5);
    var tb = K.$('[data-b="prob"] table'); if (tb) tb.querySelectorAll('th')[2].style.width = '46%';

    /* disco */
    K.ranking('disco', at.slice().sort(function (a, b) { return b.disco - a.disco; }).map(function (a) {
      var tot = a.h.amb === 'DB' ? 2000 : a.h.amb === 'K8S' ? 500 : 250;
      return { nome: a.h.nome.toUpperCase(), det: '/ · ' + K.n(tot * a.disco / 100) + ' DE ' + K.n(tot) + ' GB', v: a.disco, cor: K.cor3(a.disco, 80, 90) };
    }), 5, function (v) { return K.n(v, 1) + '%'; });
  }
  render();
})();
