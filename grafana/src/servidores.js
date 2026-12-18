/* MONITORAMENTO DE SERVIDORES — infraestrutura fictícia (dados simulados) */
(function () {
  var _d = DADOS.srv, AMB = _d.AMB, HOSTS = _d.HOSTS, metr = _d.metr, online = _d.online;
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
      { id: 'uso', ico: 'atividade', tit: 'USO MÉDIO DOS RECURSOS', sub: 'MÉDIA DOS HOSTS FILTRADOS · JANELA DO PAINEL', ajuda: { txt: 'Média de CPU, memória e I/O wait dos hosts do ambiente escolhido no topo, ao longo da janela do painel. Serve para ver se o ambiente inteiro está mais carregado do que o normal.',
        ler: [['#38a5f0', 'CPU', 'Quanto do processador está ocupado, em média.'], ['#9b5cff', 'MEMÓRIA', 'RAM em uso, em média entre os hosts.'], ['#facc15', 'I/O WAIT', 'Tempo que a CPU passa esperando o disco. Se sobe, o disco está lento.']],
        usar: ['Passe o mouse no gráfico para ver o valor de cada série naquele horário.', 'Clique nas pílulas da legenda para esconder ou mostrar uma série.', 'Troque o AMBIENTE no topo para filtrar os hosts.'] } },
      { id: 'hosts', ico: 'servidor', tit: 'HOSTS', sub: 'CLIQUE EM UM HOST PARA VER O DETALHE', ajuda: { txt: 'Cada cartão é um servidor, com barras de uso que mudam de cor nos limiares e uma linha com a CPU das últimas horas.',
        ler: [['#22c55e', 'NORMAL', 'Abaixo de 70% de uso.'], ['#facc15', 'ATENÇÃO', 'De 70% a 88%: vale acompanhar.'], ['#ef4444', 'CRÍTICO', 'A partir de 88%: precisa de ação.']],
        usar: ['Clique em um cartão para abrir o detalhe do host, com o histórico de CPU, memória e I/O.', 'Use ORDENAR HOSTS no topo para ordenar por CPU, memória ou nome.', 'Quando houver mais hosts, use as setas para passar as páginas.'] } },
      { id: 'prob', ico: 'alerta', tit: 'PROBLEMAS EM ABERTO', sub: 'GERADOS PELOS LIMIARES', ajuda: { txt: 'Alertas abertos agora, gerados quando um host passa dos limiares. Do mais grave para o mais leve, com há quanto tempo está aberto.',
        ler: [['#ef4444', 'CRÍTICO', 'Parada ou risco imediato. Único caso em vermelho.'], ['#fb923c', 'ALTO', 'Impacto provável se não for tratado.'], ['#facc15', 'MÉDIO', 'Degradação, ainda sem impacto.'], ['#38a5f0', 'AVISO', 'Informativo, só para acompanhar.']],
        usar: ['Passe o mouse nas linhas para destacar o alerta.', 'Role a tabela quando houver mais alertas do que cabem.'] } },
      { id: 'disco', ico: 'disco', tit: 'CAPACIDADE DE DISCO', sub: 'SISTEMAS DE ARQUIVOS MAIS CHEIOS', ajuda: { txt: 'Ocupação do volume principal de cada host, do mais cheio para o mais vazio, com o espaço usado e o total em GB.',
        ler: [['#22c55e', 'TRANQUILO', 'Abaixo de 80% ocupado.'], ['#facc15', 'ATENÇÃO', 'De 80% a 90%: planejar limpeza ou aumento.'], ['#ef4444', 'CRÍTICO', 'A partir de 90%: risco de o disco encher.']],
        usar: ['Passe o mouse em uma barra para ver o valor exato.', 'Quando houver mais, use as setas para ver os próximos hosts.'] } }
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

    /* problemas (regras em DADOS.srv.problemas, as mesmas que o MENU usa) */
    var probs = _d.problemas(at, amb, agora);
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
