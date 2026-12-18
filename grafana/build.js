/* Monta os JSONs das dashboards (HTML Graphics) a partir de src/.
   Uso: node grafana/build.js  → grava em grafana/dashboards/<PASTA>/<uid>.json
   O Grafana local lê essa pasta por provisionamento (foldersFromFilesStructure). */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'src');
const OUT = path.join(__dirname, 'dashboards');
const ler = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');

const DASHS = [
  { arq: 'menu.js', uid: 'pf-menu', titulo: 'MENU', pasta: '', h: 27, css: 'menu.css', init: 'menu.init.js' },
  { arq: 'servidores.js', uid: 'pf-servidores', titulo: 'SERVIDORES', pasta: 'MONITORAMENTO DE SERVIDORES', h: 27 },
  { arq: 'rede.js', uid: 'pf-rede', titulo: 'ROTEADORES E LINKS', pasta: 'MONITORAMENTO DE REDE', h: 27 },
  { arq: 'vendas.js', uid: 'pf-vendas', titulo: 'VENDAS E-COMMERCE', pasta: 'MONITORAMENTO DE VENDAS', h: 27 },
  { arq: 'tokens.js', uid: 'pf-tokens', titulo: 'CONSUMO DE TOKENS (IA)', pasta: 'MONITORAMENTO DE IA', h: 27 }
];

const onInit = `/* fontes no <head> (link dentro do shadow DOM não registra a fonte) */
(function () {
  try {
    if (!document.getElementById('pf-inter')) {
      var l = document.createElement('link');
      l.id = 'pf-inter'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800;900&display=swap';
      document.head.appendChild(l);
    }
  } catch (e) {}
})();`;

function painel(d, codigo) {
  return {
    id: 1, type: 'gapit-htmlgraphics-panel', title: '', transparent: true,
    gridPos: { h: d.h, w: 24, x: 0, y: 0 },
    datasource: { type: 'grafana-testdata-datasource', uid: 'testdata' },
    targets: [{ refId: 'A', datasource: { type: 'grafana-testdata-datasource', uid: 'testdata' }, scenarioId: 'random_walk', seriesCount: 1 }],
    pluginVersion: '2.2.3',
    options: {
      SVGBaseFix: true, add100Percentage: true, calcsMutation: 'standard', centerAlignContent: false, codeData: '{}',
      css: ler('kit.css') + (d.css ? '\n' + ler(d.css) : ''), dynamicData: true, dynamicFieldDisplayValues: false, dynamicHtmlGraphics: false, dynamicProps: false,
      html: '<div class="pf" id="pf"></div>', onInit: onInit + (d.init ? '\n' + ler(d.init) : ''), onInitOnResize: false, onRender: ler('kit.js') + '\n\n' + ler('dados.js') + '\n\n' + codigo,
      overflow: 'hidden', panelupdateOnMount: true, renderOnMount: true, rootCSS: '', useGrafanaScrollbar: false,
      reduceOptions: { calcs: ['lastNotNull'], fields: '', values: false }
    }
  };
}

fs.rmSync(OUT, { recursive: true, force: true });
for (const d of DASHS) {
  if (!fs.existsSync(path.join(SRC, d.arq))) { console.log('pulando', d.arq); continue; }
  const dash = {
    uid: d.uid, title: d.titulo, tags: ['portfolio', 'dados-simulados'], editable: true, graphTooltip: 0,
    schemaVersion: 42, refresh: '1m', time: { from: 'now-6h', to: 'now' }, timezone: 'browser',
    timepicker: {}, templating: { list: [] }, annotations: { list: [] }, links: [],
    panels: [painel(d, ler(d.arq))]
  };
  const dir = path.join(OUT, d.pasta);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, d.uid + '.json'), JSON.stringify(dash, null, 2));
  console.log('ok', path.join(d.pasta, d.uid + '.json'));
}
/* espelho para o Grafana local (caminho sem acento, lido pelo provisionamento) */
const LOCAL = 'D:/02_PROJETOS/Projetos Front-End/Grafana Portfolio/dashboards';
if (fs.existsSync(path.dirname(LOCAL))) {
  /* sobrescreve sem apagar a pasta raiz: o watcher do Grafana perde a pasta se ela for recriada */
  fs.cpSync(OUT, LOCAL, { recursive: true, force: true });
}

/* ---------- versão ao vivo para o portfólio (sem Grafana) ----------
   Gera <raiz do site>/dashboards-ao-vivo/: index.html (casca, de grafana/demo.html)
   e dashboards.js, com o mesmo kit + código de cada painel embrulhado numa função
   (htmlNode, data), exatamente como o HTML Graphics chama o onRender. */
const DEMO = path.join(__dirname, '..', 'dashboards-ao-vivo');
fs.mkdirSync(DEMO, { recursive: true });
let js = '/* Gerado por grafana/build.js — não edite à mão. */\nwindow.PF_DASHS = {};\n';
for (const d of DASHS) {
  js += `\nwindow.PF_DASHS[${JSON.stringify(d.uid)}] = {\n  titulo: ${JSON.stringify(d.titulo)},\n` +
    `  css: ${JSON.stringify(ler('kit.css').replace(/^\uFEFF/, '') + (d.css ? '\n' + ler(d.css) : ''))},\n` +
    `  render: function (htmlNode, data) {\n${ler('kit.js')}\n\n${ler('dados.js')}\n\n${ler(d.arq)}\n  }\n};\n`;
}
fs.writeFileSync(path.join(DEMO, 'dashboards.js'), js);
fs.copyFileSync(path.join(__dirname, 'demo.html'), path.join(DEMO, 'index.html'));
console.log('ok dashboards-ao-vivo/');
