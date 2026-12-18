/* Gerado por grafana/build.js — não edite à mão. */
window.PF_DASHS = {};

window.PF_DASHS["pf-menu"] = {
  titulo: "MENU",
  css: "/* =========================================================\n   KIT VISUAL â€” dashboards do portfÃ³lio (HTML Graphics)\n   PadrÃ£o: cards rgba(0,0,0,.2) + borda .12, Inter negrito,\n   MAIÃšSCULAS, hovers suaves, scrollbar branca, nada de\n   medida fixa em px nos blocos (rem / % / grid).\n   ========================================================= */\n:host { background: transparent; }\n\n.pf {\n  --azul: #38a5f0; --verde: #22c55e; --roxo: #9b5cff; --amarelo: #facc15;\n  --laranja: #fb923c; --verm: #ef4444; --cinza: #94a3b8;\n  --mut: rgba(255,255,255,.62); --card: rgba(0,0,0,.2); --bd: rgba(255,255,255,.12);\n  --ease: .4s cubic-bezier(.2,.8,.2,1);\n  position: relative; width: 100%; height: 100%; box-sizing: border-box;\n  padding: .9rem; display: flex; flex-direction: column; gap: .8rem;\n  font-family: Inter, Helvetica, Arial, sans-serif; font-weight: 600; color: #fff;\n  text-transform: uppercase; letter-spacing: .01em; overflow: hidden;\n  background:\n    radial-gradient(120% 90% at 0% 0%, rgba(11,58,95,.55), transparent 60%),\n    radial-gradient(100% 80% at 100% 100%, rgba(5,22,36,.55), transparent 60%);\n  border-radius: 1.2rem;\n}\n.pf * { box-sizing: border-box; }\n.pf, .pf * { scrollbar-width: auto !important; scrollbar-color: auto !important; }\n.pf ::-webkit-scrollbar { width: .45rem; height: .45rem; }\n.pf ::-webkit-scrollbar-thumb { background: #fff; border-radius: 1rem; }\n.pf ::-webkit-scrollbar-track { background: transparent; }\n.pf small { font-size: .62em; font-weight: 700; color: var(--mut); text-transform: none; }\n.pf svg { display: block; }\n\n/* ---------- barra de controles ---------- */\n.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: .8rem; flex-wrap: wrap; }\n.pf-chips { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rot { font-size: .7rem; color: var(--mut); padding-right: .6rem; margin-right: .2rem; border-right: 1px solid var(--bd); }\n.pf-chip {\n  font: inherit; font-size: .72rem; color: #fff; cursor: pointer;\n  padding: .42rem .9rem; border-radius: 999px; border: 1px solid var(--bd);\n  background: rgba(255,255,255,.06); transition: all var(--ease);\n}\n.pf-chip:hover { border-color: var(--azul); transform: translateY(-2px); box-shadow: 0 .4rem 1rem rgba(56,165,240,.2); }\n.pf-chip.on { background: var(--azul); border-color: var(--azul); color: #04121f; }\n.pf-chip[hidden] { display: none !important; }\n\n/* ---------- KPIs horizontais ---------- */\n.pf-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(14.5rem, 1fr)); gap: .7rem; }\n.pf-kpi { min-width: 0;\n  display: flex; align-items: center; gap: .65rem; padding: .7rem .8rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-kpi:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .6rem 1.4rem rgba(0,0,0,.35); }\n.pf-ico {\n  flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; display: grid; place-items: center;\n  color: var(--c, var(--azul)); background: color-mix(in srgb, var(--c, var(--azul)) 16%, transparent);\n  border: 1px solid color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); transition: all var(--ease);\n}\n.pf-ico svg { width: 1.15rem; height: 1.15rem; }\n.pf-kpi:hover .pf-ico { background: var(--c, var(--azul)); color: #04121f; }\n.pf-num { font-size: clamp(1.05rem, 1.25vw, 1.65rem); font-weight: 800; line-height: 1; white-space: nowrap; }\n.pf-div { align-self: stretch; width: 1px; background: var(--bd); }\n.pf-lab { display: flex; flex-direction: column; gap: .2rem; min-width: 5.6rem; flex: 1; }\n.pf-lab b { font-size: clamp(.66rem, .28vw + .42rem, .74rem); font-weight: 800; }\n.pf-lab span { font-size: .64rem; color: var(--mut); line-height: 1.3; }\n.pf-delta { font-size: .64rem; font-weight: 800; }\n.pf-delta.up { color: var(--verde); } .pf-delta.dn { color: var(--laranja); }\n\n/* ---------- grade principal e blocos ---------- */\n.pf-grid { flex: 1; min-height: 0; display: grid; gap: .8rem; }\n.pf-bloco {\n  position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  padding: .8rem .95rem; transition: border-color var(--ease), box-shadow var(--ease);\n  overflow: hidden;\n}\n.pf-bloco::before {\n  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 2px;\n  background: linear-gradient(90deg, transparent, var(--azul), transparent);\n  transform: scaleX(0); transition: transform var(--ease);\n}\n.pf-bloco:hover { border-color: rgba(56,165,240,.45); box-shadow: 0 .8rem 1.8rem rgba(0,0,0,.3); }\n.pf-bloco:hover::before { transform: scaleX(1); }\n.pf-cab { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; min-height: 2rem; }\n.pf-cab .pf-ico { width: 2rem; height: 2rem; }\n.pf-cab .pf-ico svg { width: .95rem; height: .95rem; }\n.pf-bloco:hover .pf-cab .pf-ico { background: var(--azul); color: #04121f; }\n.pf-tit { font-size: .8rem; font-weight: 800; }\n.pf-sub { font-size: .62rem; color: var(--mut); font-weight: 600; }\n.pf-cab .pf-dir { margin-left: auto; display: flex; gap: .4rem; align-items: center; }\n.pf-corpo { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n\n/* botÃ£o (i) e paginaÃ§Ã£o */\n.pf-btn {\n  font: inherit; cursor: pointer; width: 1.75rem; height: 1.75rem; border-radius: 50%;\n  display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.06);\n  border: 1px solid var(--bd); transition: all var(--ease); padding: 0;\n}\n.pf-btn svg { width: .85rem; height: .85rem; }\n.pf-btn:hover { background: var(--azul); border-color: var(--azul); color: #04121f; transform: translateY(-2px); }\n.pf-btn[disabled] { opacity: .35; pointer-events: none; }\n.pf-dots { display: flex; gap: .3rem; align-items: center; }\n.pf-dot { width: .45rem; height: .45rem; border-radius: 999px; background: rgba(255,255,255,.3); transition: all var(--ease); }\n.pf-dot.on { width: 1.2rem; background: var(--azul); }\n\n/* ---------- legenda (pÃ­lulas) ---------- */\n.pf-leg { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: center; margin-top: .55rem; }\n.pf-pil {\n  display: inline-flex; align-items: center; gap: .4rem; font: inherit; font-size: .64rem; color: #fff;\n  padding: .28rem .7rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd);\n  cursor: pointer; transition: all var(--ease);\n}\n.pf-pil i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }\n.pf-pil:hover { border-color: var(--c); }\n.pf-pil.off { opacity: .4; }\n.pf-chart { flex: 1; min-height: 0; position: relative; }\n.pf-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.pf-ax { font-size: 10px; font-weight: 700; fill: rgba(255,255,255,.6); font-family: Inter, sans-serif; }\n.pf-grade { stroke: rgba(255,255,255,.08); stroke-dasharray: 3 4; }\n.pf-base { stroke: rgba(255,255,255,.35); }\n.pf-mira { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 3; }\n\n/* ---------- tooltip ---------- */\n.pf-tip {\n  position: absolute; z-index: 80; pointer-events: none; opacity: 0; transform: translateY(4px);\n  transition: opacity .15s ease, transform .15s ease; min-width: 9rem; max-width: 18rem;\n  padding: .55rem .7rem; border-radius: .8rem; font-size: .66rem; line-height: 1.5;\n  background: rgba(8,24,38,.97); border: 1px solid rgba(56,165,240,.45); box-shadow: 0 .8rem 1.6rem rgba(0,0,0,.45);\n}\n.pf-tip.on { opacity: 1; transform: none; }\n.pf-tip .h { font-weight: 800; margin-bottom: .25rem; color: var(--azul); }\n.pf-tip .l { display: flex; align-items: center; gap: .45rem; }\n.pf-tip .l i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); flex: none; }\n.pf-tip .l b { margin-left: auto; padding-left: .8rem; }\n\n/* ---------- listas / barras ---------- */\n.pf-lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: .35rem; overflow: clip; }\n.pf-lin {\n  flex: 1 1 auto; min-height: 2.3rem; max-height: 3.6rem; display: flex; align-items: center; gap: .7rem;\n  padding: .3rem .75rem; border-radius: .75rem; background: rgba(255,255,255,.035);\n  border: 1px solid rgba(255,255,255,.06); transition: all var(--ease); font-size: .7rem;\n}\n.pf-lin:hover { border-color: var(--c, var(--azul)); transform: translateX(3px); background: rgba(56,165,240,.07); }\n.pf-lin .nm { flex: 0 0 34%; min-width: 0; line-height: 1.25; }\n.pf-lin .nm span { display: block; font-size: .6rem; color: var(--mut); }\n.pf-trilho { flex: 1; height: .5rem; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }\n.pf-trilho i { display: block; height: 100%; border-radius: 999px; background: var(--c, var(--azul)); transform-origin: left; }\n.pf-lin .vl { flex: 0 0 auto; min-width: 4.5rem; text-align: right; font-weight: 800; }\n\n/* status */\n.pf-st { display: inline-flex; align-items: center; gap: .35rem; font-size: .6rem; font-weight: 800; padding: .2rem .55rem; border-radius: 999px; border: 1px solid var(--c); color: var(--c); white-space: nowrap; }\n.pf-st::before { content: \"\"; width: .45rem; height: .45rem; border-radius: 50%; background: var(--c); }\n.pf-st.vivo::before { animation: pfPulso 1.6s ease-in-out infinite; }\n.pf-st.crit { animation: pfBorda 1.6s ease-in-out infinite; }\n@keyframes pfPulso { 0%,100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 70%, transparent); } 50% { box-shadow: 0 0 0 .35rem transparent; } }\n@keyframes pfBorda { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.0); } 50% { box-shadow: 0 0 0 .2rem rgba(239,68,68,.35); } }\n\n/* ---------- cartÃµes de item (hosts, destinos) ---------- */\n.pf-cards { flex: 1; min-height: 0; display: grid; gap: .6rem; }\n.pf-card {\n  min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: .45rem; padding: .65rem .75rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem; cursor: pointer;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-card:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .7rem 1.5rem rgba(0,0,0,.35); }\n.pf-card .topo { display: flex; align-items: flex-start; justify-content: space-between; gap: .5rem; }\n.pf-card .nome { font-size: .78rem; font-weight: 800; line-height: 1.2; }\n.pf-card .nome span { display: block; font-size: .58rem; color: var(--mut); margin-top: .15rem; }\n.pf-met { display: grid; grid-template-columns: 3.2rem 1fr 2.8rem; align-items: center; gap: .45rem; font-size: .6rem; }\n.pf-met b { text-align: right; font-size: .66rem; }\n.pf-spark { flex: 1; min-height: 1.6rem; position: relative; }\n.pf-spark svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n\n/* ---------- tabela ---------- */\n.pf-tab { width: 100%; height: 100%; border-collapse: separate; border-spacing: 0 .3rem; table-layout: fixed; font-size: .68rem; }\n.pf-tab th { font-size: .6rem; color: var(--mut); font-weight: 800; text-align: center; padding: 0 .4rem .2rem; }\n.pf-tab td { text-align: center; padding: .35rem .4rem; background: rgba(255,255,255,.035); transition: background var(--ease); }\n.pf-tab td:first-child { border-radius: .7rem 0 0 .7rem; text-align: left; padding-left: .8rem; }\n.pf-tab td:last-child { border-radius: 0 .7rem .7rem 0; }\n.pf-tab tr:hover td { background: rgba(56,165,240,.1); }\n.pf-tab td span:not(.pf-st) { display: block; font-size: .58rem; color: var(--mut); }\n\n/* ---------- rosca ---------- */\n.pf-rosca { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1rem; }\n.pf-rosca .g { flex: 0 0 auto; height: 100%; aspect-ratio: 1; max-height: 13rem; position: relative; }\n.pf-rosca .g svg { width: 100%; height: 100%; }\n.pf-rosca .g .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }\n.pf-rosca .g .c b { font-size: 1.25rem; font-weight: 800; }\n.pf-rosca .g .c span { font-size: .58rem; color: var(--mut); }\n.pf-rosca .lst { flex: 1; min-width: 0; align-self: stretch; }\n.pf-arco { transition: opacity var(--ease), stroke-width var(--ease); cursor: pointer; }\n.pf-arco:hover { stroke-width: 15; }\n\n/* ---------- modal ---------- */\n.pf-modal { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(2,8,14,.72); backdrop-filter: blur(3px); animation: pfFade .25s ease; }\n.pf-modal .cx { width: min(92%, 62rem); height: min(88%, 36rem); display: flex; flex-direction: column; padding: 1rem 1.1rem; border-radius: 1.2rem; background: rgba(8,24,38,.98); border: 1px solid var(--bd); box-shadow: 0 1.5rem 3rem rgba(0,0,0,.6); }\n.pf-modal .cx > .pf-cab .x:hover { background: var(--verm); border-color: var(--verm); color: #fff; }\n.pf-modal .corpo { flex: 1; min-height: 0; display: grid; gap: .7rem; }\n/* modal de ajuda: do tamanho do conteúdo */\n.pf-modal.pf-modal-aj .cx { width: min(92%, 31rem); height: auto; max-height: 88%; overflow-y: auto; }\n.pf-modal.pf-modal-aj .corpo { flex: none; }\n.pf-aj { display: flex; flex-direction: column; gap: .85rem; }\n.pf-aj-sub { align-self: flex-start; font-size: .56rem; font-weight: 800; letter-spacing: .12em; color: var(--azul); padding: .25rem .6rem; border-radius: 999px;\n  background: rgba(56,165,240,.1); border: 1px solid rgba(56,165,240,.35); }\n.pf-modal .pf-aj-o { font-size: .74rem; }\n.pf-aj-sec { display: flex; flex-direction: column; gap: .45rem; }\n.pf-aj-rot { font-size: .56rem; font-weight: 800; letter-spacing: .16em; color: var(--mut); }\n.pf-aj-ler, .pf-aj-usar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }\n.pf-aj-ler li { --c: var(--azul); display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: .5rem; padding: .45rem .65rem; border-radius: .65rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--c); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s; }\n.pf-aj-ler li:hover { transform: translateX(3px); background: color-mix(in srgb, var(--c) 8%, transparent); }\n.pf-aj-ler i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 .45rem var(--c); }\n.pf-aj-ler b { font-size: .6rem; letter-spacing: .1em; color: var(--c); white-space: nowrap; }\n.pf-aj-ler span, .pf-aj-usar li { font-size: .66rem; line-height: 1.5; text-transform: none; font-weight: 500; color: rgba(255,255,255,.82); }\n.pf-aj-usar li { position: relative; padding-left: 1rem; }\n.pf-aj-usar li::before { content: '→'; position: absolute; left: 0; color: var(--azul); font-weight: 800; }\n.pf-aj-pe { padding-top: .6rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .52rem; letter-spacing: .14em; color: var(--mut); }\n.pf-modal p { margin: 0; font-size: .72rem; line-height: 1.6; text-transform: none; color: rgba(255,255,255,.85); font-weight: 500; }\n@keyframes pfFade { from { opacity: 0; } to { opacity: 1; } }\n\n/* ---------- rodapÃ© ---------- */\n.pf-rod { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rod .p { font-size: .6rem; padding: .3rem .75rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd); color: var(--mut); }\n.pf-rod .p.vivo { border-color: var(--azul); color: #fff; }\n.pf-rod .p:last-child { margin-left: auto; }\n\n/* ---------- entrada (sÃ³ na 1Âª carga) ---------- */\n.pf.anim .pf-kpi, .pf.anim .pf-bloco { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-kpi:nth-child(2) { animation-delay: .05s; } .pf.anim .pf-kpi:nth-child(3) { animation-delay: .1s; }\n.pf.anim .pf-kpi:nth-child(4) { animation-delay: .15s; } .pf.anim .pf-kpi:nth-child(5) { animation-delay: .2s; }\n.pf.anim .pf-kpi:nth-child(6) { animation-delay: .25s; }\n.pf.anim .pf-bloco:nth-child(2) { animation-delay: .12s; } .pf.anim .pf-bloco:nth-child(3) { animation-delay: .2s; }\n.pf.anim .pf-bloco:nth-child(4) { animation-delay: .28s; }\n.pf.anim .pf-trilho i { animation: pfBarra 1s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-linha:not([stroke-dasharray]) { stroke-dasharray: 1000; animation: pfDesenha 1.4s ease both; }\n@keyframes pfSobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@keyframes pfBarra { from { transform: scaleX(0); } }\n@keyframes pfDesenha { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }\n@media (prefers-reduced-motion: reduce) { .pf *, .pf { animation: none !important; transition: none !important; } }\n\n/* ---------- cabeÃ§alho: LOGO | TÃTULO | RELÃ“GIO + filete ---------- */\n.pf-hdr { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: .1rem .2rem .75rem; }\n.pf-hdr::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--azul) 20%, var(--azul) 80%, transparent); }\n.pf-marca { display: flex; align-items: center; gap: .65rem; }\n.pf-selo { width: 2.6rem; height: 2.6rem; border-radius: .8rem; display: grid; place-items: center; font-weight: 900; font-size: 1rem; color: #04121f; background: linear-gradient(135deg, #7cc8ff, var(--azul)); box-shadow: 0 .4rem 1.2rem rgba(56,165,240,.35); }\n.pf-marca > div b { display: block; font-size: .9rem; font-weight: 900; letter-spacing: .06em; }\n.pf-marca > div span { display: block; font-size: .58rem; color: var(--mut); letter-spacing: .12em; }\n.pf-hdr h1 { margin: 0; text-align: center; font-size: 1.45rem; font-weight: 900; letter-spacing: .04em; line-height: 1.1; }\n.pf-hdr h1 + p { margin: .25rem 0 0; text-align: center; font-size: .66rem; color: var(--mut); letter-spacing: .1em; }\n.pf-rel { justify-self: end; display: grid; grid-template-columns: auto auto; column-gap: .55rem; align-items: center; text-align: right; }\n.pf-rel .h { font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; letter-spacing: .05em; }\n.pf-rel .d { grid-column: 1 / -1; font-size: .6rem; color: var(--mut); letter-spacing: .12em; margin-top: .15rem; }\n.pf-vivo { width: .55rem; height: .55rem; border-radius: 50%; background: var(--verde); animation: pfVivo 2s infinite; }\n@keyframes pfVivo { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 70% { box-shadow: 0 0 0 .45rem rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }\n.pf-voltar { font: inherit; font-size: .62rem; color: #fff; text-decoration: none; margin-left: .6rem; padding: .3rem .7rem; border-radius: 999px; border: 1px solid var(--bd); background: rgba(255,255,255,.05); transition: all var(--ease); }\n.pf-voltar:hover { border-color: var(--azul); background: rgba(56,165,240,.15); }\n\n/* ---------- 2.5D ---------- */\n.pf-piso { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.1); stroke-width: 1; }\n.pf-col { transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-col.on { transform: translateY(-4px); filter: brightness(1.22) drop-shadow(0 0 6px rgba(56,165,240,.45)); }\n.pf-cx { transform-box: fill-box; transform-origin: 50% 100%; }\n.pf.anim .pf-cx { animation: pfCresce .9s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 35ms + .25s); }\n@keyframes pfCresce { from { transform: scaleY(0); } }\n\n.pf-rosca.d3 .g { aspect-ratio: 120 / 84; max-height: 16rem; }\n.pf-rosca.d3 .g .c { inset: auto 0 auto 0; top: 40.5%; transform: translateY(-50%); }\n.pf-rosca.d3 .g .c b { font-size: .82rem; }\n.pf-rosca.d3 .g .c span { font-size: .46rem; }\n.pf-fat { cursor: pointer; transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-fat:hover { transform: translate(var(--ox), var(--oy)); filter: brightness(1.2); }\n.pf.anim .pf-fat { animation: pfCai .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .3s); }\n@keyframes pfCai { from { opacity: 0; transform: translateY(-14px); } }\n\n/* barras horizontais como tubo: trilho afundado + luz em cima/sombra embaixo */\n.pf-trilho { box-shadow: inset 0 2px 3px rgba(0,0,0,.55), inset 0 -1px 0 rgba(255,255,255,.06); height: .6rem; }\n.pf-trilho i { background: linear-gradient(180deg, color-mix(in srgb, var(--c, var(--azul)) 55%, #fff) 0%, var(--c, var(--azul)) 42%, color-mix(in srgb, var(--c, var(--azul)) 55%, #000) 100%);\n  box-shadow: 0 0 8px color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); }\n@media (prefers-reduced-motion: reduce) { .pf.anim .pf-cx, .pf.anim .pf-fat { animation: none; } }\n\n/* =========================================================\n   CELULAR (até 760px): mesmo painel, layout empilhado.\n   O .pf vira a área de rolagem — funciona igual no Grafana\n   (painel com overflow hidden) e na demo do portfólio.\n   ========================================================= */\n@media (max-width: 760px) {\n  .pf { padding: .7rem .7rem 4.2rem; gap: .7rem; overflow-x: hidden; overflow-y: auto; border-radius: 0; -webkit-overflow-scrolling: touch; }\n  .pf > * { flex-shrink: 0; min-width: 0; max-width: 100%; }\n  .pf ::-webkit-scrollbar { width: .25rem; height: .25rem; }\n\n  /* cabeçalho: marca + relógio em cima, título embaixo */\n  .pf-hdr { grid-template-columns: 1fr auto; row-gap: .55rem; padding-bottom: .65rem; }\n  .pf-hdr > div:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }\n  .pf-hdr h1 { font-size: 1.05rem; }\n  .pf-hdr h1 + p { font-size: .56rem; letter-spacing: .06em; }\n  .pf-selo { width: 2.1rem; height: 2.1rem; font-size: .85rem; border-radius: .65rem; }\n  .pf-marca { gap: .5rem; }\n  .pf-marca > div b { font-size: .74rem; }\n  .pf-rel .h { font-size: 1.05rem; }\n  .pf-rel .d { display: none; }\n  .pf-voltar { margin-left: .3rem; padding: .35rem .7rem; }\n\n  /* filtros: uma linha que rola para o lado */\n  .pf-bar { flex-direction: column; align-items: stretch; gap: .45rem; }\n  .pf-chips { flex-wrap: nowrap; overflow-x: auto; min-width: 0; max-width: 100%; padding-bottom: .2rem; scrollbar-width: none !important; }\n  .pf-chips::-webkit-scrollbar { display: none; }\n  .pf-chip, .pf-rot { flex: none; }\n\n  /* KPIs em 2 colunas */\n  .pf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n  .pf-kpi { flex-wrap: wrap; gap: .35rem .5rem; padding: .6rem .65rem; }\n  .pf-kpi .pf-ico { width: 2rem; height: 2rem; }\n  .pf-kpi .pf-ico svg { width: .95rem; height: .95rem; }\n  .pf-num { font-size: 1.15rem; }\n  .pf-kpi .pf-div { display: none; }\n  .pf-lab { flex: 1 1 100%; min-width: 0; }\n  .pf-lab b { font-size: .64rem; }\n  .pf-lab span { font-size: .58rem; }\n  .pf-kpis .pf-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }\n\n  /* blocos um embaixo do outro, com altura própria */\n  .pf-grid { display: flex; flex-direction: column; flex: none; gap: .7rem; }\n  .pf-bloco { height: 19rem; flex: none; padding: .7rem .75rem; }\n  .pf-cab { flex-wrap: wrap; row-gap: .35rem; }\n  .pf-sub { font-size: .56rem; }\n  .pf-lin { font-size: .64rem; padding: .3rem .6rem; gap: .5rem; }\n  .pf-lin .nm { flex-basis: 38%; }\n  .pf-lin .vl { min-width: 3.6rem; }\n\n  /* cartões (hosts): 2 por linha, altura natural */\n  .pf-bloco:has(.pf-leg) { height: 21.5rem; }\n  .pf-bloco:has(.pf-cards) { height: auto; }\n  .pf-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto; }\n  .pf-card .pf-spark { flex: none; height: 1.8rem; }\n  .pf-cards > div[style*=\"hidden\"] { display: none; }\n  .pf-card { padding: .55rem .6rem; }\n  .pf-card .topo { flex-direction: column; gap: .3rem; }\n  .pf-met { grid-template-columns: 2.6rem 1fr 2.2rem; gap: .3rem; font-size: .54rem; }\n\n  /* tabelas: rolam para o lado dentro do bloco */\n  .pf-bloco:has(.pf-tab) .pf-corpo { overflow-x: auto; }\n  .pf-bloco:has(.pf-tab) { height: auto; }\n  .pf-tab { min-width: 34rem; height: auto; }\n\n  /* rosca/pizza: gráfico em cima, lista embaixo */\n  .pf-bloco:has(.pf-rosca) { height: auto; }\n  .pf-rosca { flex-direction: column; gap: .6rem; }\n  .pf-rosca .g { height: 10.5rem; max-height: none; }\n  .pf-rosca.d3 .g { height: auto; width: min(100%, 17rem); }\n  .pf-rosca .lst { align-self: stretch; }\n\n  /* modal ocupa a tela */\n  .pf-modal { position: fixed; }\n  .pf-modal .cx { width: 94%; height: auto; max-height: 86%; overflow-y: auto; }\n  .pf-modal .info { grid-template-columns: repeat(2, 1fr) !important; }\n  .pf-modal .graf { min-height: 14rem !important; }\n\n  .pf-rod { gap: .35rem; }\n  .pf-rod .p:last-child { margin-left: 0; }\n}\n\n/* legenda da pizza: nome e % em cima, barra embaixo (o nome não corta em colunas estreitas) */\n.pf-rosca .lst .pf-lin { flex-wrap: wrap; row-gap: .4rem; }\n.pf-rosca .lst .pf-lin .nm { flex: 1 1 auto; min-width: 0; }\n.pf-rosca .lst .pf-lin .nm .pf-st { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n.pf-rosca .lst .pf-lin .vl { min-width: 0; }\n.pf-rosca .lst .pf-lin .pf-trilho { flex: 1 0 100%; order: 3; }\n\n/* tabelas: colunas pelo conteúdo; status e nomes não quebram nem invadem a coluna vizinha */\n.pf-tab { table-layout: auto; }\n.pf-tab th, .pf-tab td { white-space: nowrap; }\n.pf-tab th.pf-solto, .pf-tab td.pf-solto { white-space: normal; width: 100%; }\n/* no celular a tabela pode rolar; no desktop a página já é calculada para caber (regra abaixo) */\n.pf-corpo:has(> .pf-tab) { overflow-y: auto; overflow-x: hidden; }\n@media (min-width: 761px) { .pf-corpo:has(> .pf-tab) { overflow-y: hidden; } }   /* tabelas paginadas: a página já cabe no bloco, sem rolagem */\n\n/* =========================================================\n   MENU VISUAL — tela cheia (desenhado em 1600×900, escala por zoom)\n   ========================================================= */\n.pf.mn-raiz { padding: 0; gap: 0; border-radius: 0; background: radial-gradient(circle at 50% 30%, #1b1530 0%, #0e0c16 48%, #08080b 100%);\n  --azul: #7c5cff; /* modal e botões do kit no tom do portfólio */ }\n.mn { position: absolute; inset: 0; overflow: hidden; }\n\n/* ---------- fundo ---------- */\n.mn-fundo { position: absolute; inset: 0; pointer-events: none; }\n.mn-blob { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .45; animation: mnFlutua 16s ease-in-out infinite alternate; }\n.mn-blob.a { width: 40vw; height: 40vw; left: -10vw; top: -14vw; background: #ff5c5c; opacity: .3; }\n.mn-blob.b { width: 34vw; height: 34vw; right: -8vw; bottom: -14vw; background: #7c5cff; animation-delay: -6s; opacity: .32; }\n.mn-blob.c { width: 22vw; height: 22vw; left: 46vw; top: 30vh; background: #22d3ee; animation-delay: -11s; opacity: .14; }\n@keyframes mnFlutua { to { transform: translate(4vw, 3vh) scale(1.12); } }\n.mn-feixes { position: absolute; inset: 0; width: 100%; height: 100%; }\n.mn-feixes path { fill: none; vector-effect: non-scaling-stroke; }\n.mn-feixes .base { stroke: rgba(124,92,255,.06); stroke-width: 1; }\n.mn-feixes .luz { stroke: url(#mnGrad); stroke-width: 1.2; stroke-linecap: round; stroke-dasharray: 110 2600; opacity: .45;\n  animation: mnFeixe 9s linear infinite; animation-delay: calc(var(--k) * -2.3s); }\n@keyframes mnFeixe { from { stroke-dashoffset: 2740; } to { stroke-dashoffset: 0; } }\n.mn-parts i { position: absolute; left: var(--x); top: var(--y); width: var(--s); height: var(--s); border-radius: 50%; background: #d7ccff;\n  box-shadow: 0 0 6px #7c5cff; opacity: 0; animation: mnParticula var(--d) linear infinite; animation-delay: var(--t); }\n@keyframes mnParticula { 0% { opacity: 0; transform: translateY(0); } 15% { opacity: .8; } 85% { opacity: .5; } 100% { opacity: 0; transform: translateY(-14vh); } }\n.mn-marca { position: absolute; right: -2vw; bottom: -9vh; font-size: 38vh; font-weight: 900; letter-spacing: -.06em; color: rgba(255,255,255,.025); line-height: 1; }\n\n/* ---------- app: resumo ao vivo no centro + botões rápidos à direita ---------- */\n.mn-app { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) 470px; gap: 34px; padding: 30px 40px; }\n\n.mn-lado { display: flex; flex-direction: column; gap: 18px; min-height: 0; padding: 30px 34px 24px; border-radius: 1.5rem;\n  background: linear-gradient(170deg, rgba(28,22,44,.72), rgba(12,11,18,.78)); border: 1px solid rgba(255,255,255,.12);\n  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 14px 40px rgba(0,0,0,.35); position: relative; overflow: hidden; }\n.mn-lado::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: linear-gradient(90deg, #ff5c5c, #7c5cff, #22d3ee); opacity: .85; }\n.mn-cab { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }\n.mn-marca-tit { display: flex; align-items: center; gap: 22px; min-width: 0; }\n.mn-marca-tit .mn-logo > div { display: none; }\n.mn-marca-tit .mn-logo .pf-selo { width: 70px; height: 70px; border-radius: 20px; font-size: 26px; }\n.mn-logo { display: flex; align-items: center; gap: 12px; }\n.mn-logo .pf-selo { width: 50px; height: 50px; border-radius: 15px; font-size: 19px; }\n.mn-logo b { display: block; font-size: 18px; font-weight: 900; letter-spacing: .04em; }\n.mn-logo span { font-size: 10px; color: var(--mut); letter-spacing: .08em; }\n.mn-tit { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; }\n.mn-tit .k { font-size: 12px; letter-spacing: .45em; color: #ff8a8a; font-weight: 800; }\n.mn-tit h1 { margin: 0; font-size: 44px; line-height: 1; font-weight: 900; letter-spacing: .03em;\n  background: linear-gradient(100deg, #fff 0%, #fff 38%, #c9b8ff 50%, #fff 62%, #fff 100%); background-size: 250% 100%;\n  -webkit-background-clip: text; background-clip: text; color: transparent; animation: mnBrilhoTxt 6s ease-in-out infinite; }\n@keyframes mnBrilhoTxt { 0%, 100% { background-position: 100% 0; } 50% { background-position: 0 0; } }\n.mn-tit .ln { width: 160px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, #ff5c5c, #7c5cff, transparent); margin: 8px 0 2px; }\n.mn-tit .s { font-size: 10.5px; color: var(--mut); letter-spacing: .2em; }\n.mn-rel { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; padding: 16px 22px; border-radius: 1rem; background: rgba(0,0,0,.22); border: 1px solid rgba(255,255,255,.08); }\n.mn-rel .h { font-size: 52px; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: .02em; line-height: 1; }\n.mn-rel .d { font-size: 11.5px; color: #c9b8ff; letter-spacing: .14em; }\n\n.mn-rot { font-size: 10px; font-weight: 800; letter-spacing: .18em; color: rgba(255,255,255,.55); }\n[data-st=\"ok\"] { --st: #22c55e; } [data-st=\"aten\"] { --st: #facc15; } [data-st=\"crit\"] { --st: #ef4444; } [data-st=\"info\"] { --st: #c9b8ff; }\n.mn-geral { display: flex; flex-direction: column; gap: 10px; }\n.mn-cont { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }\n.mn-cont div { --st: #22c55e; display: flex; align-items: center; gap: 14px; padding: 11px 20px; border-radius: 1rem;\n  background: color-mix(in srgb, var(--st) 8%, rgba(0,0,0,.22)); border: 1px solid color-mix(in srgb, var(--st) 30%, transparent); transition: opacity .4s; }\n.mn-cont .aten { --st: #facc15; } .mn-cont .crit { --st: #ef4444; }\n.mn-cont div { cursor: pointer; transition: opacity .4s, transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s, border-color .3s; }\n.mn-cont div:hover, .mn-cont div:focus-visible { outline: none; transform: translateY(-3px); border-color: var(--st);\n  box-shadow: 0 10px 22px rgba(0,0,0,.35), 0 0 18px color-mix(in srgb, var(--st) 30%, transparent); }\n.mn-cont div.zero { opacity: .45; }\n.mn-cont div.zero:hover { opacity: .8; }\n\n/* modal dos contadores: abas por status e a lista de painéis */\n.mn-raiz .pf-modal.mn-ms-modal .cx { width: min(94%, 34rem); }\n.mn-ms { display: flex; flex-direction: column; gap: 14px; }\n.mn-ms-abas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.mn-ms-abas button { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 10px; border-radius: 999px; cursor: pointer;\n  font: 800 10px Inter, sans-serif; letter-spacing: .1em; color: rgba(255,255,255,.75);\n  background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.1); transition: background .3s, border-color .3s, color .3s, transform .3s; }\n.mn-ms-abas button i { width: 8px; height: 8px; border-radius: 50%; background: var(--st); box-shadow: 0 0 8px var(--st); }\n.mn-ms-abas button b { font-size: 12px; color: var(--st); }\n.mn-ms-abas button:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--st) 60%, transparent); }\n.mn-ms-abas button.on { color: #fff; background: color-mix(in srgb, var(--st) 16%, transparent); border-color: var(--st); }\n.mn-ms-lista { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }\n.mn-ms-lista > li { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border-radius: 1rem; background: rgba(0,0,0,.22);\n  border: 1px solid rgba(255,255,255,.08); border-left: 3px solid var(--st); animation: pfSobe .35s cubic-bezier(.2,.8,.2,1) backwards; }\n.mn-ms-lista > li.vazio { align-items: center; border-left-color: rgba(255,255,255,.15); font-size: 11px; letter-spacing: .12em; color: rgba(255,255,255,.6); }\n.mn-ms-cab { display: flex; align-items: center; gap: 10px; }\n.mn-ms-cab i { width: 8px; height: 8px; border-radius: 50%; background: var(--st); box-shadow: 0 0 8px var(--st); }\n.mn-ms-cab b { flex: 1; font-size: 13px; letter-spacing: .06em; }\n.mn-ms-cab em { font-style: normal; font-size: 9px; font-weight: 800; letter-spacing: .1em; color: var(--st); padding: 4px 9px; border-radius: 999px;\n  background: color-mix(in srgb, var(--st) 12%, transparent); border: 1px solid color-mix(in srgb, var(--st) 40%, transparent); }\n.mn-ms-lista p { margin: 0; font-size: 11.5px; line-height: 1.45; color: rgba(255,255,255,.8); }\n.mn-ms-lista p.nada { font-size: 9.5px; letter-spacing: .12em; color: rgba(255,255,255,.45); }\n.mn-ms-lista ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }\n.mn-ms-lista ol li { position: relative; padding-left: 16px; font-size: 11px; line-height: 1.4; color: rgba(255,255,255,.85); }\n.mn-ms-lista ol li::before { content: ''; position: absolute; left: 2px; top: 5px; width: 6px; height: 6px; border-radius: 50%; background: var(--st); }\n.mn-ms-ir { align-self: flex-end; padding: 6px 14px; border-radius: 999px; cursor: pointer; font: 800 9.5px Inter, sans-serif; letter-spacing: .12em; color: #fff;\n  background: linear-gradient(120deg, #ff5c5c, #7c5cff); border: 0; transition: transform .3s, box-shadow .3s; }\n.mn-ms-ir:hover { transform: translateX(3px); box-shadow: 0 .4rem 1rem rgba(124,92,255,.4); }\n.mn-cont b { font-size: 32px; font-weight: 900; line-height: 1; color: var(--st); font-variant-numeric: tabular-nums; }\n.mn-cont span { font-size: 11px; letter-spacing: .12em; color: rgba(255,255,255,.8); }\n\n.mn-feed { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px; }\n.mn-agora, .mn-alertas { display: flex; flex-direction: column; gap: 10px; min-height: 0; }\n.mn-agora { flex: 1; }\n.mn-feed ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }\n.mn-agora ul { flex: 1; }\n.mn-agora li { flex: 1; max-height: 72px; gap: 16px; padding: 9px 16px; }\n.mn-alertas ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.mn-app:not(.recolhido) .mn-alertas li:nth-child(n+5) { display: none; }   /* modo aberto: 4 alertas; recolhido: até 8 */\n.mn-ag-n { flex: none; margin: 0; display: flex; gap: 8px; }\n.mn-ag-n span { width: 124px; display: flex; flex-direction: column; gap: 4px; padding: 6px 10px; border-radius: .7rem; background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06); }\n.mn-feed .mn-ag-n b { font-size: 17px; font-weight: 900; color: #fff; letter-spacing: 0; font-variant-numeric: tabular-nums; }\n.mn-ag-n small { font-size: 8.5px; letter-spacing: .06em; color: rgba(255,255,255,.55); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.mn-feed li { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: .9rem; background: rgba(0,0,0,.22);\n  border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--st); min-width: 0; }\n.mn-feed li i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--st); box-shadow: 0 0 10px var(--st); }\n.mn-feed li[data-st=\"crit\"] i { animation: pfVivo 1.4s infinite; }\n.mn-feed li div { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n.mn-feed li b { font-size: 10.5px; letter-spacing: .12em; color: var(--st); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.mn-agora li b { color: #fff; }\n.mn-feed li span { font-size: 12px; line-height: 1.35; color: rgba(255,255,255,.85); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.mn-feed li em { flex: none; min-width: 104px; text-align: center; font-style: normal; font-size: 9px; font-weight: 800; letter-spacing: .1em; color: var(--st); padding: 4px 9px; border-radius: 999px;\n  background: color-mix(in srgb, var(--st) 12%, transparent); border: 1px solid color-mix(in srgb, var(--st) 40%, transparent); }\n\n/* alertas: hover na cor do status e seta para abrir o painel */\n.mn-alertas li { position: relative; cursor: pointer; transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s, border-color .3s, box-shadow .3s; }\n.mn-alertas li[data-uid]:hover, .mn-alertas li[data-uid]:focus-visible { outline: none; transform: translateX(4px);\n  background: color-mix(in srgb, var(--st) 10%, rgba(0,0,0,.25)); border-color: color-mix(in srgb, var(--st) 45%, transparent); border-left-color: var(--st);\n  box-shadow: 0 8px 20px rgba(0,0,0,.3), 0 0 16px color-mix(in srgb, var(--st) 22%, transparent); }\n.mn-alertas li i { transition: transform .3s; }\n.mn-alertas li[data-uid]:hover i { transform: scale(1.35); }\n.mn-alertas li u { flex: none; align-self: center; text-decoration: none; font-weight: 800; font-size: 15px; color: var(--st); opacity: 0; transform: translateX(-6px);\n  transition: opacity .3s, transform .3s cubic-bezier(.2,.8,.2,1); }\n.mn-alertas li[data-uid]:hover u, .mn-alertas li[data-uid]:focus-visible u { opacity: 1; transform: none; }\n.mn-alertas li:not([data-uid]) { cursor: default; }\n\n.mn-lado-pe { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 14px; font-size: 10.5px; letter-spacing: .1em; }\n.mn-lado-pe .vivo { color: #8ff0b3; display: flex; align-items: center; gap: 8px; }\n.mn-lado-pe .vivo::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #22c55e; animation: pfVivo 2s infinite; }\n.mn-lado-pe .assin { color: rgba(255,255,255,.4); }\n\n/* ---------- botões rápidos ---------- */\n.mn-grupos { min-height: 0; width: 100%; display: flex; flex-direction: column; justify-content: center; gap: 30px; }\n.mn-grupo { display: flex; flex-direction: column; gap: 12px; }\n.mn-g-cab { display: flex; align-items: center; gap: 12px; }\n.mn-g-cab .n { font-size: 26px; font-weight: 900; color: transparent; -webkit-text-stroke: 1.3px rgba(201,184,255,.85); line-height: 1; }\n.mn-g-cab b { display: block; font-size: 13px; font-weight: 900; letter-spacing: .08em; }\n.mn-g-cab div span { font-size: 9.5px; color: var(--mut); letter-spacing: .1em; }\n.mn-g-cab i { flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,92,92,.6), rgba(124,92,255,.35), transparent); transform-origin: left; }\n.mn-cards { display: flex; flex-direction: column; gap: 12px; }\n\n.mn-card {\n  --c: #7c5cff; --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%;\n  position: relative; overflow: hidden; text-align: left; font: inherit; color: #fff; cursor: pointer;\n  display: flex; align-items: center; gap: 16px; padding: 18px 22px 18px 20px; min-height: 92px;\n  border-radius: 1.2rem; background: linear-gradient(160deg, rgba(24,20,36,.86), rgba(12,11,18,.9)); border: 1px solid rgba(255,255,255,.12);\n  box-shadow: inset 3px 0 0 var(--c), 0 10px 26px rgba(0,0,0,.3);\n  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);\n  transform: perspective(900px) rotateX(calc(var(--rx) * .5)) rotateY(calc(var(--ry) * .3)); will-change: transform;\n  transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s, box-shadow .35s;\n}\n.mn-card::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .35s;\n  background: radial-gradient(320px circle at var(--mx) var(--my), color-mix(in srgb, var(--c) 22%, transparent), transparent 65%); }\n.mn-card:hover, .mn-card:focus-visible { transform: perspective(900px) rotateX(calc(var(--rx) * .5)) rotateY(calc(var(--ry) * .3)) translateX(-6px); outline: none;\n  border-color: color-mix(in srgb, var(--c) 70%, transparent); box-shadow: inset 3px 0 0 var(--c), 0 16px 34px rgba(0,0,0,.45), 0 0 24px color-mix(in srgb, var(--c) 30%, transparent); }\n.mn-card:hover::after, .mn-card:focus-visible::after { opacity: 1; }\n.mn-card:active { transform: perspective(900px) scale(.985); }\n.mn-brilho { position: absolute; top: 0; bottom: 0; width: 40%; left: -60%; pointer-events: none; transform: skewX(-18deg);\n  background: linear-gradient(90deg, transparent, rgba(255,255,255,.10), transparent); }\n.mn-card:hover .mn-brilho { animation: mnVarre .9s ease; }\n@keyframes mnVarre { to { left: 130%; } }\n.mn-ic { flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; color: var(--c);\n  background: color-mix(in srgb, var(--c) 15%, transparent); border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);\n  box-shadow: 0 0 18px color-mix(in srgb, var(--c) 22%, transparent); transition: transform .45s cubic-bezier(.2,.8,.2,1); }\n.mn-ic svg { width: 22px; height: 22px; }\n.mn-card:hover .mn-ic { transform: rotate(-8deg) scale(1.1); }\n.mn-c-nome { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }\n.mn-c-tit { font-size: 16px; font-weight: 900; letter-spacing: .03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.mn-c-pasta { display: none; }\n.mn-st b { display: none; }\n.mn-c-info { font-size: 10.5px; letter-spacing: .06em; color: rgba(255,255,255,.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.mn-st { --st: #22c55e; flex: none; width: 12px; height: 12px; border-radius: 50%; display: grid; place-items: center; }\n.mn-card[data-st=\"aten\"] .mn-st { --st: #facc15; } .mn-card[data-st=\"crit\"] .mn-st { --st: #ef4444; }\n.mn-st i { width: 10px; height: 10px; border-radius: 50%; background: var(--st); box-shadow: 0 0 10px var(--st); }\n.mn-card[data-st=\"crit\"] .mn-st i { animation: pfVivo 1.4s infinite; }\n.mn-card[data-st=\"crit\"] { border-color: rgba(239,68,68,.45); }\n.mn-seta { flex: none; font-size: 20px; font-weight: 800; color: var(--c); opacity: .6; transition: transform .35s cubic-bezier(.2,.8,.2,1), opacity .35s; }\n.mn-card:hover .mn-seta, .mn-card:focus-visible .mn-seta { opacity: 1; transform: translateX(5px); }\n.mn-stack { margin-top: auto; display: flex; flex-wrap: wrap; gap: 6px; }\n.mn-stack span { font-size: 10px; padding: 5px 10px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); color: #e4dcff; background: color-mix(in srgb, var(--c) 10%, transparent); }\n.mn-onda { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: rgba(255,255,255,.45); pointer-events: none; animation: mnOnda .7s ease-out forwards; }\n@keyframes mnOnda { to { transform: scale(60); opacity: 0; } }\n\n.mn-sobre { display: flex; flex-direction: column; gap: 1.1rem; }\n.mn-sobre .intro { font-size: .84rem !important; color: rgba(255,255,255,.8) !important; }\n\n/* topologia: fonte → build → (grafana | web) → navegador */\n.mn-topo { display: grid; grid-template-columns: 1fr 34px 1fr 46px 1.15fr 46px 1fr; align-items: stretch; padding: 1rem; border-radius: 1rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.08); }\n.mn-no { --c: #7c5cff; align-self: center; display: flex; flex-direction: column; gap: .25rem; padding: .7rem .75rem; border-radius: .8rem;\n  background: color-mix(in srgb, var(--c) 12%, rgba(14,12,20,.95)); border: 1px solid color-mix(in srgb, var(--c) 55%, transparent);\n  box-shadow: 0 0 18px color-mix(in srgb, var(--c) 18%, transparent); transition: transform .3s; }\n.mn-no:hover { transform: translateY(-3px); }\n.mn-no .et { font-size: .58rem; font-weight: 900; letter-spacing: .14em; color: var(--c); }\n.mn-no b { font-size: .8rem; font-weight: 900; letter-spacing: .04em; }\n.mn-no span { font-size: .64rem; line-height: 1.4; color: rgba(255,255,255,.7); text-transform: none; }\n.mn-par { display: flex; flex-direction: column; justify-content: space-between; gap: .7rem; }\n.mn-par .mn-no { align-self: stretch; }\n.mn-fio { width: 100%; height: 100%; overflow: visible; }\n.mn-fio path { fill: none; stroke: rgba(201,184,255,.35); stroke-width: 1.6; vector-effect: non-scaling-stroke; }\n.mn-fio .fluxo { stroke: #c9b8ff; stroke-dasharray: 5 9; animation: mnFluxo 1.2s linear infinite; filter: drop-shadow(0 0 3px #7c5cff); }\n@keyframes mnFluxo { to { stroke-dashoffset: -14; } }\n\n/* destaques em 2 colunas */\n.mn-dest { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; }\n.mn-dest div { padding: .65rem .8rem; border-radius: .8rem; background: rgba(255,255,255,.035); border: 1px solid rgba(255,255,255,.08); border-left: 3px solid var(--c); }\n.mn-dest b { display: block; font-size: .7rem; letter-spacing: .1em; color: var(--c); margin-bottom: .2rem; }\n.mn-dest span { font-size: .74rem; line-height: 1.5; color: rgba(255,255,255,.82); text-transform: none; font-weight: 500; }\n.mn-sobre .mn-pe { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }\n.mn-sobre .mn-stack { --c: #7c5cff; margin: 0; }\n.mn-link { flex-shrink: 0; padding: .55rem 1rem; border-radius: 999px; font-size: .72rem; font-weight: 800; letter-spacing: .1em;\n  color: #fff; text-decoration: none; background: linear-gradient(120deg, #ff5c5c, #7c5cff); box-shadow: 0 .5rem 1.2rem rgba(124,92,255,.35); transition: transform .3s; }\n.mn-link:hover { transform: translateY(-2px); }\n\n/* modal do ? : altura do conteúdo, fundo no tom do portfólio */\n.mn-raiz .pf-modal { background: rgba(8,8,11,.72); }\n.mn-raiz .pf-modal .cx { width: min(94%, 60rem); height: auto; max-height: 88%; overflow-y: auto; background: rgba(20,17,30,.98); border-color: rgba(201,184,255,.22); }\n.mn-raiz .pf-modal .corpo { flex: none; }\n\n/* selo e botão \"como foi feito\" no gradiente do portfólio */\n.mn-logo .pf-selo { color: #fff; background: linear-gradient(135deg, #ff5c5c, #7c5cff); box-shadow: 0 .4rem 1.2rem rgba(124,92,255,.4); }\n/* botões redondos lado a lado: o texto aparece ao passar o mouse */\n.mn-botoes { display: flex; align-items: center; gap: 10px; }\n.mn-ajuda, .mn-recolher { flex: none; display: inline-flex; align-items: center; padding: 5px; border-radius: 999px; cursor: pointer;\n  font: 800 10.5px Inter, sans-serif; letter-spacing: .1em; color: #fff;\n  background: rgba(124,92,255,.14); border: 1px solid rgba(201,184,255,.45); box-shadow: 0 0 18px rgba(124,92,255,.2);\n  transition: transform .35s cubic-bezier(.2,.8,.2,1), background .3s, border-color .3s; }\n.mn-ajuda > span, .mn-recolher > span { display: block; max-width: 0; overflow: hidden; white-space: nowrap; opacity: 0;\n  transition: max-width .4s cubic-bezier(.2,.8,.2,1), opacity .25s; }\n.mn-ajuda em, .mn-recolher em { display: block; font-style: normal; padding: 0 12px 0 10px; }\n.mn-ajuda:hover > span, .mn-recolher:hover > span, .mn-ajuda:focus-visible > span, .mn-recolher:focus-visible > span { max-width: 170px; opacity: 1; }\n.mn-ajuda i, .mn-recolher i { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font: 900 14px Inter, sans-serif; font-style: normal;\n  background: linear-gradient(135deg, #ff5c5c, #7c5cff); transition: transform .35s cubic-bezier(.2,.8,.2,1); }\n.mn-recolher i { font-size: 17px; line-height: 1; padding-bottom: 2px; background: linear-gradient(135deg, #22d3ee, #7c5cff); }\n.mn-recolher[aria-pressed=\"true\"] { border-color: rgba(34,211,238,.6); }\n.mn-ajuda:hover, .mn-recolher:hover { transform: translateY(-2px); background: rgba(124,92,255,.28); border-color: rgba(201,184,255,.8); }\n.mn-ajuda:hover i { transform: rotate(-12deg); }\n.mn-recolher:hover i { transform: translateX(-3px); }\n.mn-recolher[aria-pressed=\"true\"]:hover i { transform: translateX(3px); }\n\n/* ---------- entrada (só na 1ª carga) ---------- */\n.pf.anim .mn-lado { animation: pfSobe .8s cubic-bezier(.2,.8,.2,1) backwards; }\n.pf.anim .mn-g-cab { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--g) * 120ms + .2s); }\n.pf.anim .mn-g-cab i { animation: pfBarra 1.1s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--g) * 120ms + .4s); }\n.pf.anim .mn-tit .ln { animation: pfBarra 1.2s cubic-bezier(.2,.8,.2,1) backwards .3s; }\n.pf.anim .mn-card { animation: mnEntra .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .35s); }\n@keyframes mnEntra { from { opacity: 0; transform: perspective(900px) translateX(40px); } }\n@media (prefers-reduced-motion: reduce) { .mn-feixes .luz, .mn-parts i, .mn-blob, .mn-tit h1, .pf.anim * { animation: none !important; } }\n\n/* ---------- modo recolhido: logo + relógio + pastas 2×2 no centro; lateral só com os problemas ---------- */\n.mn-hub { display: none; }\n@media (min-width: 761px) {\n  .mn-app.recolhido { grid-template-columns: 300px minmax(0, 1fr); }\n\n  /* lateral: só problemas */\n  .recolhido .mn-lado { gap: 18px; padding: 26px 20px 20px; }\n  .recolhido .mn-cab, .recolhido .mn-agora, .recolhido .mn-lado-pe .assin { display: none; }\n  .recolhido .mn-cont { gap: 8px; }\n  .recolhido .mn-cont div { flex-direction: column; align-items: flex-start; gap: 5px; padding: 10px 12px; }\n  .recolhido .mn-cont b { font-size: 26px; }\n  .recolhido .mn-cont span { font-size: 8px; letter-spacing: .06em; }\n  .recolhido .mn-alertas ul { grid-template-columns: 1fr; }\n  .recolhido .mn-feed li { align-items: flex-start; }\n  .recolhido .mn-feed li span { white-space: normal; }\n  .recolhido .mn-lado-pe { flex-direction: column; align-items: center; gap: 12px; }\n  .recolhido .mn-botoes { justify-content: center; }\n\n  /* centro: logo e relógio acima dos cards */\n  .recolhido .mn-grupos { display: grid; grid-template-columns: repeat(2, 390px); justify-content: center; align-content: center; column-gap: 30px; row-gap: 26px; }\n  .recolhido .mn-hub { grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; gap: 14px; margin-bottom: 6px; }\n  .mn-hub .mn-logo { gap: 14px; }\n  .mn-hub .mn-logo .pf-selo { width: 54px; height: 54px; border-radius: 16px; font-size: 20px; }\n  .mn-hub .mn-logo b { font-size: 15px; letter-spacing: .16em; }\n  .mn-hub .mn-logo span { font-size: 9.5px; letter-spacing: .14em; }\n  .mn-hub .mn-rel { align-items: center; padding: 0; background: none; border: 0; gap: 8px; }\n  .mn-hub .mn-rel .h { font-size: 72px; text-shadow: 0 0 30px rgba(124,92,255,.35); }\n  .mn-hub .mn-rel .d { font-size: 12px; letter-spacing: .24em; }\n\n  /* cards pequenos */\n  .recolhido .mn-grupo { gap: 12px; }\n  .recolhido .mn-g-cab .n { font-size: 22px; }\n  .recolhido .mn-g-cab b { font-size: 12px; }\n  .recolhido .mn-g-cab div span { font-size: 9px; }\n  .recolhido .mn-cards { gap: 14px; }\n  /* card centralizado: ícone, nome, pasta e info no meio; status no canto e seta embaixo */\n  .recolhido .mn-card { flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 12px;\n    min-height: 0; padding: 22px 22px 18px; border-radius: 1.2rem; box-shadow: inset 0 3px 0 var(--c), 0 10px 26px rgba(0,0,0,.3); }\n  .recolhido .mn-card:hover, .recolhido .mn-card:focus-visible { transform: perspective(900px) rotateX(calc(var(--rx) * .6)) rotateY(calc(var(--ry) * .6)) translateY(-5px);\n    box-shadow: inset 0 3px 0 var(--c), 0 16px 34px rgba(0,0,0,.45), 0 0 24px color-mix(in srgb, var(--c) 30%, transparent); }\n  .recolhido .mn-ic { width: 48px; height: 48px; }\n  .recolhido .mn-st { position: absolute; top: 14px; right: 14px; width: auto; height: auto; display: flex; align-items: center; gap: 6px; padding: 4px 9px; border-radius: 999px;\n    background: color-mix(in srgb, var(--st) 12%, transparent); border: 1px solid color-mix(in srgb, var(--st) 45%, transparent); }\n  .recolhido .mn-st i { width: 6px; height: 6px; }\n  .recolhido .mn-st b { display: inline; font-size: 8.5px; font-weight: 800; letter-spacing: .1em; color: var(--st); }\n  .recolhido .mn-c-nome { flex: none; width: 100%; align-items: center; gap: 5px; }\n  .recolhido .mn-c-tit { max-width: 100%; font-size: 17px; }\n  .recolhido .mn-c-pasta { display: block; max-width: 100%; font-size: 9px; font-weight: 800; letter-spacing: .12em; color: var(--c); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .recolhido .mn-c-info { max-width: 100%; font-size: 10.5px; }\n  .recolhido .mn-seta { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font-size: 15px;\n    border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); background: color-mix(in srgb, var(--c) 10%, transparent); }\n  .recolhido .mn-card:hover .mn-seta, .recolhido .mn-card:focus-visible .mn-seta { transform: translateX(4px); background: color-mix(in srgb, var(--c) 25%, transparent); }\n\n  /* troca de modo: entra suave */\n  .mn-app.troca .mn-card { animation: mnEntra .6s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 70ms); }\n  .mn-app.troca .mn-lado > *, .mn-app.troca .mn-g-cab, .mn-app.troca .mn-hub { animation: pfSobe .5s cubic-bezier(.2,.8,.2,1) backwards; }\n}\n\n/* ---------- celular (até 760px): botões no topo, resumo embaixo, rola a tela ---------- */\n@media (max-width: 760px) {\n  .pf.mn-raiz { overflow-y: auto; overflow-x: hidden; }\n  .mn { position: relative; inset: auto; min-height: 100%; overflow: visible; }\n  .mn-fundo { position: fixed; }\n  .mn-marca { display: none; }\n  .mn-app { display: flex; flex-direction: column; padding: 14px 14px 76px; gap: 18px; }\n  .mn-lado { display: contents; }\n  .mn-cab, .mn-geral, .mn-agora, .mn-alertas, .mn-lado-pe { padding: 16px; border-radius: 1.2rem; background: linear-gradient(170deg, rgba(28,22,44,.72), rgba(12,11,18,.78));\n    border: 1px solid rgba(255,255,255,.12); }\n  .mn-cab { order: 0; flex-direction: column; align-items: stretch; gap: 16px; }\n  .mn-grupos { order: 1; gap: 20px; }\n  .mn-geral { order: 2; }\n  .mn-feed { order: 3; display: flex; flex-direction: column; gap: 18px; }\n  .recolhido .mn-agora { display: none; }\n  .mn-ajuda > span, .mn-recolher > span { max-width: 170px; opacity: 1; }\n  .mn-botoes { flex-wrap: wrap; }   /* no celular não tem hover: texto sempre visível */\n  .mn-lado-pe { order: 4; margin-top: 0; flex-direction: column; align-items: flex-start; gap: 10px; font-size: 9.5px; }\n  .mn-marca-tit { gap: 14px; }\n  .mn-marca-tit .mn-logo .pf-selo { width: 54px; height: 54px; border-radius: 16px; font-size: 20px; }\n  .mn-logo .pf-selo { width: 40px; height: 40px; border-radius: 12px; font-size: 16px; }\n  .mn-logo b { font-size: 15px; }\n  .mn-logo span { font-size: 8.5px; }\n  .mn-tit .k { font-size: 10px; letter-spacing: .4em; }\n  .mn-tit h1 { font-size: 24px; }\n  .mn-tit .s { font-size: 9.5px; letter-spacing: .16em; }\n  .mn-rel { flex-direction: row; align-items: baseline; justify-content: space-between; padding: 10px 14px; }\n  .mn-rel .h { font-size: 24px; }\n  .mn-rel .d { font-size: 8.5px; letter-spacing: .08em; }\n  .mn-cont { gap: 8px; }\n  .mn-cont div { flex-direction: column; align-items: flex-start; gap: 4px; padding: 10px 12px; }\n  .mn-cont b { font-size: 24px; }\n  .mn-cont span { font-size: 9px; }\n  .mn-feed li { padding: 10px 12px; }\n  .mn-feed li span { white-space: normal; }\n  .mn-agora li { flex-wrap: wrap; max-height: none; padding: 12px; gap: 10px 12px; }\n  .mn-agora li div { flex-basis: calc(100% - 110px); }\n  .mn-ag-n { order: 3; width: 100%; gap: 6px; }\n  .mn-ag-n span { flex: 1; width: auto; min-width: 0; padding: 6px 8px; }\n  .mn-ag-n span:first-child { flex: 1.3; }\n  .mn-feed .mn-ag-n b { font-size: 13.5px; }\n  .mn-feed li b { white-space: normal; }\n  .mn-ag-n small { font-size: 7.5px; letter-spacing: .03em; white-space: normal; line-height: 1.3; }\n  .mn-alertas ul { grid-template-columns: 1fr; }\n  .mn-card { min-height: 0; padding: 14px 16px 14px 14px; gap: 12px; transform: none !important; }\n  .mn-ic { width: 40px; height: 40px; }\n  .mn-c-tit { font-size: 14px; white-space: normal; }\n  .mn-c-info { font-size: 9.5px; white-space: normal; line-height: 1.4; }\n  .mn-seta { opacity: 1; }\n  .mn-topo { grid-template-columns: 1fr; gap: 0; padding: .8rem; }\n  .pf .mn-fio { display: none; }\n  .mn-topo > .mn-no, .mn-par { position: relative; margin-bottom: 1.4rem; }\n  .mn-topo > :last-child { margin-bottom: 0; }\n  .mn-topo > .mn-no:not(:last-child)::after, .mn-par::after { content: '↓'; position: absolute; left: 50%; bottom: -1.3rem; transform: translateX(-50%); color: #c9b8ff; font-size: .9rem; }\n  .mn-par { flex-direction: row; }\n  .mn-par .mn-no { flex: 1; }\n  .mn-dest { grid-template-columns: 1fr; }\n}\n",
  render: function (htmlNode, data) {
/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();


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

  }
};

window.PF_DASHS["pf-servidores"] = {
  titulo: "SERVIDORES",
  css: "/* =========================================================\n   KIT VISUAL â€” dashboards do portfÃ³lio (HTML Graphics)\n   PadrÃ£o: cards rgba(0,0,0,.2) + borda .12, Inter negrito,\n   MAIÃšSCULAS, hovers suaves, scrollbar branca, nada de\n   medida fixa em px nos blocos (rem / % / grid).\n   ========================================================= */\n:host { background: transparent; }\n\n.pf {\n  --azul: #38a5f0; --verde: #22c55e; --roxo: #9b5cff; --amarelo: #facc15;\n  --laranja: #fb923c; --verm: #ef4444; --cinza: #94a3b8;\n  --mut: rgba(255,255,255,.62); --card: rgba(0,0,0,.2); --bd: rgba(255,255,255,.12);\n  --ease: .4s cubic-bezier(.2,.8,.2,1);\n  position: relative; width: 100%; height: 100%; box-sizing: border-box;\n  padding: .9rem; display: flex; flex-direction: column; gap: .8rem;\n  font-family: Inter, Helvetica, Arial, sans-serif; font-weight: 600; color: #fff;\n  text-transform: uppercase; letter-spacing: .01em; overflow: hidden;\n  background:\n    radial-gradient(120% 90% at 0% 0%, rgba(11,58,95,.55), transparent 60%),\n    radial-gradient(100% 80% at 100% 100%, rgba(5,22,36,.55), transparent 60%);\n  border-radius: 1.2rem;\n}\n.pf * { box-sizing: border-box; }\n.pf, .pf * { scrollbar-width: auto !important; scrollbar-color: auto !important; }\n.pf ::-webkit-scrollbar { width: .45rem; height: .45rem; }\n.pf ::-webkit-scrollbar-thumb { background: #fff; border-radius: 1rem; }\n.pf ::-webkit-scrollbar-track { background: transparent; }\n.pf small { font-size: .62em; font-weight: 700; color: var(--mut); text-transform: none; }\n.pf svg { display: block; }\n\n/* ---------- barra de controles ---------- */\n.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: .8rem; flex-wrap: wrap; }\n.pf-chips { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rot { font-size: .7rem; color: var(--mut); padding-right: .6rem; margin-right: .2rem; border-right: 1px solid var(--bd); }\n.pf-chip {\n  font: inherit; font-size: .72rem; color: #fff; cursor: pointer;\n  padding: .42rem .9rem; border-radius: 999px; border: 1px solid var(--bd);\n  background: rgba(255,255,255,.06); transition: all var(--ease);\n}\n.pf-chip:hover { border-color: var(--azul); transform: translateY(-2px); box-shadow: 0 .4rem 1rem rgba(56,165,240,.2); }\n.pf-chip.on { background: var(--azul); border-color: var(--azul); color: #04121f; }\n.pf-chip[hidden] { display: none !important; }\n\n/* ---------- KPIs horizontais ---------- */\n.pf-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(14.5rem, 1fr)); gap: .7rem; }\n.pf-kpi { min-width: 0;\n  display: flex; align-items: center; gap: .65rem; padding: .7rem .8rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-kpi:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .6rem 1.4rem rgba(0,0,0,.35); }\n.pf-ico {\n  flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; display: grid; place-items: center;\n  color: var(--c, var(--azul)); background: color-mix(in srgb, var(--c, var(--azul)) 16%, transparent);\n  border: 1px solid color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); transition: all var(--ease);\n}\n.pf-ico svg { width: 1.15rem; height: 1.15rem; }\n.pf-kpi:hover .pf-ico { background: var(--c, var(--azul)); color: #04121f; }\n.pf-num { font-size: clamp(1.05rem, 1.25vw, 1.65rem); font-weight: 800; line-height: 1; white-space: nowrap; }\n.pf-div { align-self: stretch; width: 1px; background: var(--bd); }\n.pf-lab { display: flex; flex-direction: column; gap: .2rem; min-width: 5.6rem; flex: 1; }\n.pf-lab b { font-size: clamp(.66rem, .28vw + .42rem, .74rem); font-weight: 800; }\n.pf-lab span { font-size: .64rem; color: var(--mut); line-height: 1.3; }\n.pf-delta { font-size: .64rem; font-weight: 800; }\n.pf-delta.up { color: var(--verde); } .pf-delta.dn { color: var(--laranja); }\n\n/* ---------- grade principal e blocos ---------- */\n.pf-grid { flex: 1; min-height: 0; display: grid; gap: .8rem; }\n.pf-bloco {\n  position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  padding: .8rem .95rem; transition: border-color var(--ease), box-shadow var(--ease);\n  overflow: hidden;\n}\n.pf-bloco::before {\n  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 2px;\n  background: linear-gradient(90deg, transparent, var(--azul), transparent);\n  transform: scaleX(0); transition: transform var(--ease);\n}\n.pf-bloco:hover { border-color: rgba(56,165,240,.45); box-shadow: 0 .8rem 1.8rem rgba(0,0,0,.3); }\n.pf-bloco:hover::before { transform: scaleX(1); }\n.pf-cab { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; min-height: 2rem; }\n.pf-cab .pf-ico { width: 2rem; height: 2rem; }\n.pf-cab .pf-ico svg { width: .95rem; height: .95rem; }\n.pf-bloco:hover .pf-cab .pf-ico { background: var(--azul); color: #04121f; }\n.pf-tit { font-size: .8rem; font-weight: 800; }\n.pf-sub { font-size: .62rem; color: var(--mut); font-weight: 600; }\n.pf-cab .pf-dir { margin-left: auto; display: flex; gap: .4rem; align-items: center; }\n.pf-corpo { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n\n/* botÃ£o (i) e paginaÃ§Ã£o */\n.pf-btn {\n  font: inherit; cursor: pointer; width: 1.75rem; height: 1.75rem; border-radius: 50%;\n  display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.06);\n  border: 1px solid var(--bd); transition: all var(--ease); padding: 0;\n}\n.pf-btn svg { width: .85rem; height: .85rem; }\n.pf-btn:hover { background: var(--azul); border-color: var(--azul); color: #04121f; transform: translateY(-2px); }\n.pf-btn[disabled] { opacity: .35; pointer-events: none; }\n.pf-dots { display: flex; gap: .3rem; align-items: center; }\n.pf-dot { width: .45rem; height: .45rem; border-radius: 999px; background: rgba(255,255,255,.3); transition: all var(--ease); }\n.pf-dot.on { width: 1.2rem; background: var(--azul); }\n\n/* ---------- legenda (pÃ­lulas) ---------- */\n.pf-leg { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: center; margin-top: .55rem; }\n.pf-pil {\n  display: inline-flex; align-items: center; gap: .4rem; font: inherit; font-size: .64rem; color: #fff;\n  padding: .28rem .7rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd);\n  cursor: pointer; transition: all var(--ease);\n}\n.pf-pil i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }\n.pf-pil:hover { border-color: var(--c); }\n.pf-pil.off { opacity: .4; }\n.pf-chart { flex: 1; min-height: 0; position: relative; }\n.pf-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.pf-ax { font-size: 10px; font-weight: 700; fill: rgba(255,255,255,.6); font-family: Inter, sans-serif; }\n.pf-grade { stroke: rgba(255,255,255,.08); stroke-dasharray: 3 4; }\n.pf-base { stroke: rgba(255,255,255,.35); }\n.pf-mira { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 3; }\n\n/* ---------- tooltip ---------- */\n.pf-tip {\n  position: absolute; z-index: 80; pointer-events: none; opacity: 0; transform: translateY(4px);\n  transition: opacity .15s ease, transform .15s ease; min-width: 9rem; max-width: 18rem;\n  padding: .55rem .7rem; border-radius: .8rem; font-size: .66rem; line-height: 1.5;\n  background: rgba(8,24,38,.97); border: 1px solid rgba(56,165,240,.45); box-shadow: 0 .8rem 1.6rem rgba(0,0,0,.45);\n}\n.pf-tip.on { opacity: 1; transform: none; }\n.pf-tip .h { font-weight: 800; margin-bottom: .25rem; color: var(--azul); }\n.pf-tip .l { display: flex; align-items: center; gap: .45rem; }\n.pf-tip .l i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); flex: none; }\n.pf-tip .l b { margin-left: auto; padding-left: .8rem; }\n\n/* ---------- listas / barras ---------- */\n.pf-lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: .35rem; overflow: clip; }\n.pf-lin {\n  flex: 1 1 auto; min-height: 2.3rem; max-height: 3.6rem; display: flex; align-items: center; gap: .7rem;\n  padding: .3rem .75rem; border-radius: .75rem; background: rgba(255,255,255,.035);\n  border: 1px solid rgba(255,255,255,.06); transition: all var(--ease); font-size: .7rem;\n}\n.pf-lin:hover { border-color: var(--c, var(--azul)); transform: translateX(3px); background: rgba(56,165,240,.07); }\n.pf-lin .nm { flex: 0 0 34%; min-width: 0; line-height: 1.25; }\n.pf-lin .nm span { display: block; font-size: .6rem; color: var(--mut); }\n.pf-trilho { flex: 1; height: .5rem; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }\n.pf-trilho i { display: block; height: 100%; border-radius: 999px; background: var(--c, var(--azul)); transform-origin: left; }\n.pf-lin .vl { flex: 0 0 auto; min-width: 4.5rem; text-align: right; font-weight: 800; }\n\n/* status */\n.pf-st { display: inline-flex; align-items: center; gap: .35rem; font-size: .6rem; font-weight: 800; padding: .2rem .55rem; border-radius: 999px; border: 1px solid var(--c); color: var(--c); white-space: nowrap; }\n.pf-st::before { content: \"\"; width: .45rem; height: .45rem; border-radius: 50%; background: var(--c); }\n.pf-st.vivo::before { animation: pfPulso 1.6s ease-in-out infinite; }\n.pf-st.crit { animation: pfBorda 1.6s ease-in-out infinite; }\n@keyframes pfPulso { 0%,100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 70%, transparent); } 50% { box-shadow: 0 0 0 .35rem transparent; } }\n@keyframes pfBorda { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.0); } 50% { box-shadow: 0 0 0 .2rem rgba(239,68,68,.35); } }\n\n/* ---------- cartÃµes de item (hosts, destinos) ---------- */\n.pf-cards { flex: 1; min-height: 0; display: grid; gap: .6rem; }\n.pf-card {\n  min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: .45rem; padding: .65rem .75rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem; cursor: pointer;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-card:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .7rem 1.5rem rgba(0,0,0,.35); }\n.pf-card .topo { display: flex; align-items: flex-start; justify-content: space-between; gap: .5rem; }\n.pf-card .nome { font-size: .78rem; font-weight: 800; line-height: 1.2; }\n.pf-card .nome span { display: block; font-size: .58rem; color: var(--mut); margin-top: .15rem; }\n.pf-met { display: grid; grid-template-columns: 3.2rem 1fr 2.8rem; align-items: center; gap: .45rem; font-size: .6rem; }\n.pf-met b { text-align: right; font-size: .66rem; }\n.pf-spark { flex: 1; min-height: 1.6rem; position: relative; }\n.pf-spark svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n\n/* ---------- tabela ---------- */\n.pf-tab { width: 100%; height: 100%; border-collapse: separate; border-spacing: 0 .3rem; table-layout: fixed; font-size: .68rem; }\n.pf-tab th { font-size: .6rem; color: var(--mut); font-weight: 800; text-align: center; padding: 0 .4rem .2rem; }\n.pf-tab td { text-align: center; padding: .35rem .4rem; background: rgba(255,255,255,.035); transition: background var(--ease); }\n.pf-tab td:first-child { border-radius: .7rem 0 0 .7rem; text-align: left; padding-left: .8rem; }\n.pf-tab td:last-child { border-radius: 0 .7rem .7rem 0; }\n.pf-tab tr:hover td { background: rgba(56,165,240,.1); }\n.pf-tab td span:not(.pf-st) { display: block; font-size: .58rem; color: var(--mut); }\n\n/* ---------- rosca ---------- */\n.pf-rosca { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1rem; }\n.pf-rosca .g { flex: 0 0 auto; height: 100%; aspect-ratio: 1; max-height: 13rem; position: relative; }\n.pf-rosca .g svg { width: 100%; height: 100%; }\n.pf-rosca .g .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }\n.pf-rosca .g .c b { font-size: 1.25rem; font-weight: 800; }\n.pf-rosca .g .c span { font-size: .58rem; color: var(--mut); }\n.pf-rosca .lst { flex: 1; min-width: 0; align-self: stretch; }\n.pf-arco { transition: opacity var(--ease), stroke-width var(--ease); cursor: pointer; }\n.pf-arco:hover { stroke-width: 15; }\n\n/* ---------- modal ---------- */\n.pf-modal { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(2,8,14,.72); backdrop-filter: blur(3px); animation: pfFade .25s ease; }\n.pf-modal .cx { width: min(92%, 62rem); height: min(88%, 36rem); display: flex; flex-direction: column; padding: 1rem 1.1rem; border-radius: 1.2rem; background: rgba(8,24,38,.98); border: 1px solid var(--bd); box-shadow: 0 1.5rem 3rem rgba(0,0,0,.6); }\n.pf-modal .cx > .pf-cab .x:hover { background: var(--verm); border-color: var(--verm); color: #fff; }\n.pf-modal .corpo { flex: 1; min-height: 0; display: grid; gap: .7rem; }\n/* modal de ajuda: do tamanho do conteúdo */\n.pf-modal.pf-modal-aj .cx { width: min(92%, 31rem); height: auto; max-height: 88%; overflow-y: auto; }\n.pf-modal.pf-modal-aj .corpo { flex: none; }\n.pf-aj { display: flex; flex-direction: column; gap: .85rem; }\n.pf-aj-sub { align-self: flex-start; font-size: .56rem; font-weight: 800; letter-spacing: .12em; color: var(--azul); padding: .25rem .6rem; border-radius: 999px;\n  background: rgba(56,165,240,.1); border: 1px solid rgba(56,165,240,.35); }\n.pf-modal .pf-aj-o { font-size: .74rem; }\n.pf-aj-sec { display: flex; flex-direction: column; gap: .45rem; }\n.pf-aj-rot { font-size: .56rem; font-weight: 800; letter-spacing: .16em; color: var(--mut); }\n.pf-aj-ler, .pf-aj-usar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }\n.pf-aj-ler li { --c: var(--azul); display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: .5rem; padding: .45rem .65rem; border-radius: .65rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--c); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s; }\n.pf-aj-ler li:hover { transform: translateX(3px); background: color-mix(in srgb, var(--c) 8%, transparent); }\n.pf-aj-ler i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 .45rem var(--c); }\n.pf-aj-ler b { font-size: .6rem; letter-spacing: .1em; color: var(--c); white-space: nowrap; }\n.pf-aj-ler span, .pf-aj-usar li { font-size: .66rem; line-height: 1.5; text-transform: none; font-weight: 500; color: rgba(255,255,255,.82); }\n.pf-aj-usar li { position: relative; padding-left: 1rem; }\n.pf-aj-usar li::before { content: '→'; position: absolute; left: 0; color: var(--azul); font-weight: 800; }\n.pf-aj-pe { padding-top: .6rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .52rem; letter-spacing: .14em; color: var(--mut); }\n.pf-modal p { margin: 0; font-size: .72rem; line-height: 1.6; text-transform: none; color: rgba(255,255,255,.85); font-weight: 500; }\n@keyframes pfFade { from { opacity: 0; } to { opacity: 1; } }\n\n/* ---------- rodapÃ© ---------- */\n.pf-rod { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rod .p { font-size: .6rem; padding: .3rem .75rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd); color: var(--mut); }\n.pf-rod .p.vivo { border-color: var(--azul); color: #fff; }\n.pf-rod .p:last-child { margin-left: auto; }\n\n/* ---------- entrada (sÃ³ na 1Âª carga) ---------- */\n.pf.anim .pf-kpi, .pf.anim .pf-bloco { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-kpi:nth-child(2) { animation-delay: .05s; } .pf.anim .pf-kpi:nth-child(3) { animation-delay: .1s; }\n.pf.anim .pf-kpi:nth-child(4) { animation-delay: .15s; } .pf.anim .pf-kpi:nth-child(5) { animation-delay: .2s; }\n.pf.anim .pf-kpi:nth-child(6) { animation-delay: .25s; }\n.pf.anim .pf-bloco:nth-child(2) { animation-delay: .12s; } .pf.anim .pf-bloco:nth-child(3) { animation-delay: .2s; }\n.pf.anim .pf-bloco:nth-child(4) { animation-delay: .28s; }\n.pf.anim .pf-trilho i { animation: pfBarra 1s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-linha:not([stroke-dasharray]) { stroke-dasharray: 1000; animation: pfDesenha 1.4s ease both; }\n@keyframes pfSobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@keyframes pfBarra { from { transform: scaleX(0); } }\n@keyframes pfDesenha { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }\n@media (prefers-reduced-motion: reduce) { .pf *, .pf { animation: none !important; transition: none !important; } }\n\n/* ---------- cabeÃ§alho: LOGO | TÃTULO | RELÃ“GIO + filete ---------- */\n.pf-hdr { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: .1rem .2rem .75rem; }\n.pf-hdr::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--azul) 20%, var(--azul) 80%, transparent); }\n.pf-marca { display: flex; align-items: center; gap: .65rem; }\n.pf-selo { width: 2.6rem; height: 2.6rem; border-radius: .8rem; display: grid; place-items: center; font-weight: 900; font-size: 1rem; color: #04121f; background: linear-gradient(135deg, #7cc8ff, var(--azul)); box-shadow: 0 .4rem 1.2rem rgba(56,165,240,.35); }\n.pf-marca > div b { display: block; font-size: .9rem; font-weight: 900; letter-spacing: .06em; }\n.pf-marca > div span { display: block; font-size: .58rem; color: var(--mut); letter-spacing: .12em; }\n.pf-hdr h1 { margin: 0; text-align: center; font-size: 1.45rem; font-weight: 900; letter-spacing: .04em; line-height: 1.1; }\n.pf-hdr h1 + p { margin: .25rem 0 0; text-align: center; font-size: .66rem; color: var(--mut); letter-spacing: .1em; }\n.pf-rel { justify-self: end; display: grid; grid-template-columns: auto auto; column-gap: .55rem; align-items: center; text-align: right; }\n.pf-rel .h { font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; letter-spacing: .05em; }\n.pf-rel .d { grid-column: 1 / -1; font-size: .6rem; color: var(--mut); letter-spacing: .12em; margin-top: .15rem; }\n.pf-vivo { width: .55rem; height: .55rem; border-radius: 50%; background: var(--verde); animation: pfVivo 2s infinite; }\n@keyframes pfVivo { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 70% { box-shadow: 0 0 0 .45rem rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }\n.pf-voltar { font: inherit; font-size: .62rem; color: #fff; text-decoration: none; margin-left: .6rem; padding: .3rem .7rem; border-radius: 999px; border: 1px solid var(--bd); background: rgba(255,255,255,.05); transition: all var(--ease); }\n.pf-voltar:hover { border-color: var(--azul); background: rgba(56,165,240,.15); }\n\n/* ---------- 2.5D ---------- */\n.pf-piso { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.1); stroke-width: 1; }\n.pf-col { transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-col.on { transform: translateY(-4px); filter: brightness(1.22) drop-shadow(0 0 6px rgba(56,165,240,.45)); }\n.pf-cx { transform-box: fill-box; transform-origin: 50% 100%; }\n.pf.anim .pf-cx { animation: pfCresce .9s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 35ms + .25s); }\n@keyframes pfCresce { from { transform: scaleY(0); } }\n\n.pf-rosca.d3 .g { aspect-ratio: 120 / 84; max-height: 16rem; }\n.pf-rosca.d3 .g .c { inset: auto 0 auto 0; top: 40.5%; transform: translateY(-50%); }\n.pf-rosca.d3 .g .c b { font-size: .82rem; }\n.pf-rosca.d3 .g .c span { font-size: .46rem; }\n.pf-fat { cursor: pointer; transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-fat:hover { transform: translate(var(--ox), var(--oy)); filter: brightness(1.2); }\n.pf.anim .pf-fat { animation: pfCai .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .3s); }\n@keyframes pfCai { from { opacity: 0; transform: translateY(-14px); } }\n\n/* barras horizontais como tubo: trilho afundado + luz em cima/sombra embaixo */\n.pf-trilho { box-shadow: inset 0 2px 3px rgba(0,0,0,.55), inset 0 -1px 0 rgba(255,255,255,.06); height: .6rem; }\n.pf-trilho i { background: linear-gradient(180deg, color-mix(in srgb, var(--c, var(--azul)) 55%, #fff) 0%, var(--c, var(--azul)) 42%, color-mix(in srgb, var(--c, var(--azul)) 55%, #000) 100%);\n  box-shadow: 0 0 8px color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); }\n@media (prefers-reduced-motion: reduce) { .pf.anim .pf-cx, .pf.anim .pf-fat { animation: none; } }\n\n/* =========================================================\n   CELULAR (até 760px): mesmo painel, layout empilhado.\n   O .pf vira a área de rolagem — funciona igual no Grafana\n   (painel com overflow hidden) e na demo do portfólio.\n   ========================================================= */\n@media (max-width: 760px) {\n  .pf { padding: .7rem .7rem 4.2rem; gap: .7rem; overflow-x: hidden; overflow-y: auto; border-radius: 0; -webkit-overflow-scrolling: touch; }\n  .pf > * { flex-shrink: 0; min-width: 0; max-width: 100%; }\n  .pf ::-webkit-scrollbar { width: .25rem; height: .25rem; }\n\n  /* cabeçalho: marca + relógio em cima, título embaixo */\n  .pf-hdr { grid-template-columns: 1fr auto; row-gap: .55rem; padding-bottom: .65rem; }\n  .pf-hdr > div:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }\n  .pf-hdr h1 { font-size: 1.05rem; }\n  .pf-hdr h1 + p { font-size: .56rem; letter-spacing: .06em; }\n  .pf-selo { width: 2.1rem; height: 2.1rem; font-size: .85rem; border-radius: .65rem; }\n  .pf-marca { gap: .5rem; }\n  .pf-marca > div b { font-size: .74rem; }\n  .pf-rel .h { font-size: 1.05rem; }\n  .pf-rel .d { display: none; }\n  .pf-voltar { margin-left: .3rem; padding: .35rem .7rem; }\n\n  /* filtros: uma linha que rola para o lado */\n  .pf-bar { flex-direction: column; align-items: stretch; gap: .45rem; }\n  .pf-chips { flex-wrap: nowrap; overflow-x: auto; min-width: 0; max-width: 100%; padding-bottom: .2rem; scrollbar-width: none !important; }\n  .pf-chips::-webkit-scrollbar { display: none; }\n  .pf-chip, .pf-rot { flex: none; }\n\n  /* KPIs em 2 colunas */\n  .pf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n  .pf-kpi { flex-wrap: wrap; gap: .35rem .5rem; padding: .6rem .65rem; }\n  .pf-kpi .pf-ico { width: 2rem; height: 2rem; }\n  .pf-kpi .pf-ico svg { width: .95rem; height: .95rem; }\n  .pf-num { font-size: 1.15rem; }\n  .pf-kpi .pf-div { display: none; }\n  .pf-lab { flex: 1 1 100%; min-width: 0; }\n  .pf-lab b { font-size: .64rem; }\n  .pf-lab span { font-size: .58rem; }\n  .pf-kpis .pf-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }\n\n  /* blocos um embaixo do outro, com altura própria */\n  .pf-grid { display: flex; flex-direction: column; flex: none; gap: .7rem; }\n  .pf-bloco { height: 19rem; flex: none; padding: .7rem .75rem; }\n  .pf-cab { flex-wrap: wrap; row-gap: .35rem; }\n  .pf-sub { font-size: .56rem; }\n  .pf-lin { font-size: .64rem; padding: .3rem .6rem; gap: .5rem; }\n  .pf-lin .nm { flex-basis: 38%; }\n  .pf-lin .vl { min-width: 3.6rem; }\n\n  /* cartões (hosts): 2 por linha, altura natural */\n  .pf-bloco:has(.pf-leg) { height: 21.5rem; }\n  .pf-bloco:has(.pf-cards) { height: auto; }\n  .pf-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto; }\n  .pf-card .pf-spark { flex: none; height: 1.8rem; }\n  .pf-cards > div[style*=\"hidden\"] { display: none; }\n  .pf-card { padding: .55rem .6rem; }\n  .pf-card .topo { flex-direction: column; gap: .3rem; }\n  .pf-met { grid-template-columns: 2.6rem 1fr 2.2rem; gap: .3rem; font-size: .54rem; }\n\n  /* tabelas: rolam para o lado dentro do bloco */\n  .pf-bloco:has(.pf-tab) .pf-corpo { overflow-x: auto; }\n  .pf-bloco:has(.pf-tab) { height: auto; }\n  .pf-tab { min-width: 34rem; height: auto; }\n\n  /* rosca/pizza: gráfico em cima, lista embaixo */\n  .pf-bloco:has(.pf-rosca) { height: auto; }\n  .pf-rosca { flex-direction: column; gap: .6rem; }\n  .pf-rosca .g { height: 10.5rem; max-height: none; }\n  .pf-rosca.d3 .g { height: auto; width: min(100%, 17rem); }\n  .pf-rosca .lst { align-self: stretch; }\n\n  /* modal ocupa a tela */\n  .pf-modal { position: fixed; }\n  .pf-modal .cx { width: 94%; height: auto; max-height: 86%; overflow-y: auto; }\n  .pf-modal .info { grid-template-columns: repeat(2, 1fr) !important; }\n  .pf-modal .graf { min-height: 14rem !important; }\n\n  .pf-rod { gap: .35rem; }\n  .pf-rod .p:last-child { margin-left: 0; }\n}\n\n/* legenda da pizza: nome e % em cima, barra embaixo (o nome não corta em colunas estreitas) */\n.pf-rosca .lst .pf-lin { flex-wrap: wrap; row-gap: .4rem; }\n.pf-rosca .lst .pf-lin .nm { flex: 1 1 auto; min-width: 0; }\n.pf-rosca .lst .pf-lin .nm .pf-st { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n.pf-rosca .lst .pf-lin .vl { min-width: 0; }\n.pf-rosca .lst .pf-lin .pf-trilho { flex: 1 0 100%; order: 3; }\n\n/* tabelas: colunas pelo conteúdo; status e nomes não quebram nem invadem a coluna vizinha */\n.pf-tab { table-layout: auto; }\n.pf-tab th, .pf-tab td { white-space: nowrap; }\n.pf-tab th.pf-solto, .pf-tab td.pf-solto { white-space: normal; width: 100%; }\n/* no celular a tabela pode rolar; no desktop a página já é calculada para caber (regra abaixo) */\n.pf-corpo:has(> .pf-tab) { overflow-y: auto; overflow-x: hidden; }\n@media (min-width: 761px) { .pf-corpo:has(> .pf-tab) { overflow-y: hidden; } }   /* tabelas paginadas: a página já cabe no bloco, sem rolagem */\n",
  render: function (htmlNode, data) {
/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();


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

  }
};

window.PF_DASHS["pf-rede"] = {
  titulo: "ROTEADORES E LINKS",
  css: "/* =========================================================\n   KIT VISUAL â€” dashboards do portfÃ³lio (HTML Graphics)\n   PadrÃ£o: cards rgba(0,0,0,.2) + borda .12, Inter negrito,\n   MAIÃšSCULAS, hovers suaves, scrollbar branca, nada de\n   medida fixa em px nos blocos (rem / % / grid).\n   ========================================================= */\n:host { background: transparent; }\n\n.pf {\n  --azul: #38a5f0; --verde: #22c55e; --roxo: #9b5cff; --amarelo: #facc15;\n  --laranja: #fb923c; --verm: #ef4444; --cinza: #94a3b8;\n  --mut: rgba(255,255,255,.62); --card: rgba(0,0,0,.2); --bd: rgba(255,255,255,.12);\n  --ease: .4s cubic-bezier(.2,.8,.2,1);\n  position: relative; width: 100%; height: 100%; box-sizing: border-box;\n  padding: .9rem; display: flex; flex-direction: column; gap: .8rem;\n  font-family: Inter, Helvetica, Arial, sans-serif; font-weight: 600; color: #fff;\n  text-transform: uppercase; letter-spacing: .01em; overflow: hidden;\n  background:\n    radial-gradient(120% 90% at 0% 0%, rgba(11,58,95,.55), transparent 60%),\n    radial-gradient(100% 80% at 100% 100%, rgba(5,22,36,.55), transparent 60%);\n  border-radius: 1.2rem;\n}\n.pf * { box-sizing: border-box; }\n.pf, .pf * { scrollbar-width: auto !important; scrollbar-color: auto !important; }\n.pf ::-webkit-scrollbar { width: .45rem; height: .45rem; }\n.pf ::-webkit-scrollbar-thumb { background: #fff; border-radius: 1rem; }\n.pf ::-webkit-scrollbar-track { background: transparent; }\n.pf small { font-size: .62em; font-weight: 700; color: var(--mut); text-transform: none; }\n.pf svg { display: block; }\n\n/* ---------- barra de controles ---------- */\n.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: .8rem; flex-wrap: wrap; }\n.pf-chips { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rot { font-size: .7rem; color: var(--mut); padding-right: .6rem; margin-right: .2rem; border-right: 1px solid var(--bd); }\n.pf-chip {\n  font: inherit; font-size: .72rem; color: #fff; cursor: pointer;\n  padding: .42rem .9rem; border-radius: 999px; border: 1px solid var(--bd);\n  background: rgba(255,255,255,.06); transition: all var(--ease);\n}\n.pf-chip:hover { border-color: var(--azul); transform: translateY(-2px); box-shadow: 0 .4rem 1rem rgba(56,165,240,.2); }\n.pf-chip.on { background: var(--azul); border-color: var(--azul); color: #04121f; }\n.pf-chip[hidden] { display: none !important; }\n\n/* ---------- KPIs horizontais ---------- */\n.pf-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(14.5rem, 1fr)); gap: .7rem; }\n.pf-kpi { min-width: 0;\n  display: flex; align-items: center; gap: .65rem; padding: .7rem .8rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-kpi:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .6rem 1.4rem rgba(0,0,0,.35); }\n.pf-ico {\n  flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; display: grid; place-items: center;\n  color: var(--c, var(--azul)); background: color-mix(in srgb, var(--c, var(--azul)) 16%, transparent);\n  border: 1px solid color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); transition: all var(--ease);\n}\n.pf-ico svg { width: 1.15rem; height: 1.15rem; }\n.pf-kpi:hover .pf-ico { background: var(--c, var(--azul)); color: #04121f; }\n.pf-num { font-size: clamp(1.05rem, 1.25vw, 1.65rem); font-weight: 800; line-height: 1; white-space: nowrap; }\n.pf-div { align-self: stretch; width: 1px; background: var(--bd); }\n.pf-lab { display: flex; flex-direction: column; gap: .2rem; min-width: 5.6rem; flex: 1; }\n.pf-lab b { font-size: clamp(.66rem, .28vw + .42rem, .74rem); font-weight: 800; }\n.pf-lab span { font-size: .64rem; color: var(--mut); line-height: 1.3; }\n.pf-delta { font-size: .64rem; font-weight: 800; }\n.pf-delta.up { color: var(--verde); } .pf-delta.dn { color: var(--laranja); }\n\n/* ---------- grade principal e blocos ---------- */\n.pf-grid { flex: 1; min-height: 0; display: grid; gap: .8rem; }\n.pf-bloco {\n  position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  padding: .8rem .95rem; transition: border-color var(--ease), box-shadow var(--ease);\n  overflow: hidden;\n}\n.pf-bloco::before {\n  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 2px;\n  background: linear-gradient(90deg, transparent, var(--azul), transparent);\n  transform: scaleX(0); transition: transform var(--ease);\n}\n.pf-bloco:hover { border-color: rgba(56,165,240,.45); box-shadow: 0 .8rem 1.8rem rgba(0,0,0,.3); }\n.pf-bloco:hover::before { transform: scaleX(1); }\n.pf-cab { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; min-height: 2rem; }\n.pf-cab .pf-ico { width: 2rem; height: 2rem; }\n.pf-cab .pf-ico svg { width: .95rem; height: .95rem; }\n.pf-bloco:hover .pf-cab .pf-ico { background: var(--azul); color: #04121f; }\n.pf-tit { font-size: .8rem; font-weight: 800; }\n.pf-sub { font-size: .62rem; color: var(--mut); font-weight: 600; }\n.pf-cab .pf-dir { margin-left: auto; display: flex; gap: .4rem; align-items: center; }\n.pf-corpo { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n\n/* botÃ£o (i) e paginaÃ§Ã£o */\n.pf-btn {\n  font: inherit; cursor: pointer; width: 1.75rem; height: 1.75rem; border-radius: 50%;\n  display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.06);\n  border: 1px solid var(--bd); transition: all var(--ease); padding: 0;\n}\n.pf-btn svg { width: .85rem; height: .85rem; }\n.pf-btn:hover { background: var(--azul); border-color: var(--azul); color: #04121f; transform: translateY(-2px); }\n.pf-btn[disabled] { opacity: .35; pointer-events: none; }\n.pf-dots { display: flex; gap: .3rem; align-items: center; }\n.pf-dot { width: .45rem; height: .45rem; border-radius: 999px; background: rgba(255,255,255,.3); transition: all var(--ease); }\n.pf-dot.on { width: 1.2rem; background: var(--azul); }\n\n/* ---------- legenda (pÃ­lulas) ---------- */\n.pf-leg { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: center; margin-top: .55rem; }\n.pf-pil {\n  display: inline-flex; align-items: center; gap: .4rem; font: inherit; font-size: .64rem; color: #fff;\n  padding: .28rem .7rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd);\n  cursor: pointer; transition: all var(--ease);\n}\n.pf-pil i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }\n.pf-pil:hover { border-color: var(--c); }\n.pf-pil.off { opacity: .4; }\n.pf-chart { flex: 1; min-height: 0; position: relative; }\n.pf-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.pf-ax { font-size: 10px; font-weight: 700; fill: rgba(255,255,255,.6); font-family: Inter, sans-serif; }\n.pf-grade { stroke: rgba(255,255,255,.08); stroke-dasharray: 3 4; }\n.pf-base { stroke: rgba(255,255,255,.35); }\n.pf-mira { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 3; }\n\n/* ---------- tooltip ---------- */\n.pf-tip {\n  position: absolute; z-index: 80; pointer-events: none; opacity: 0; transform: translateY(4px);\n  transition: opacity .15s ease, transform .15s ease; min-width: 9rem; max-width: 18rem;\n  padding: .55rem .7rem; border-radius: .8rem; font-size: .66rem; line-height: 1.5;\n  background: rgba(8,24,38,.97); border: 1px solid rgba(56,165,240,.45); box-shadow: 0 .8rem 1.6rem rgba(0,0,0,.45);\n}\n.pf-tip.on { opacity: 1; transform: none; }\n.pf-tip .h { font-weight: 800; margin-bottom: .25rem; color: var(--azul); }\n.pf-tip .l { display: flex; align-items: center; gap: .45rem; }\n.pf-tip .l i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); flex: none; }\n.pf-tip .l b { margin-left: auto; padding-left: .8rem; }\n\n/* ---------- listas / barras ---------- */\n.pf-lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: .35rem; overflow: clip; }\n.pf-lin {\n  flex: 1 1 auto; min-height: 2.3rem; max-height: 3.6rem; display: flex; align-items: center; gap: .7rem;\n  padding: .3rem .75rem; border-radius: .75rem; background: rgba(255,255,255,.035);\n  border: 1px solid rgba(255,255,255,.06); transition: all var(--ease); font-size: .7rem;\n}\n.pf-lin:hover { border-color: var(--c, var(--azul)); transform: translateX(3px); background: rgba(56,165,240,.07); }\n.pf-lin .nm { flex: 0 0 34%; min-width: 0; line-height: 1.25; }\n.pf-lin .nm span { display: block; font-size: .6rem; color: var(--mut); }\n.pf-trilho { flex: 1; height: .5rem; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }\n.pf-trilho i { display: block; height: 100%; border-radius: 999px; background: var(--c, var(--azul)); transform-origin: left; }\n.pf-lin .vl { flex: 0 0 auto; min-width: 4.5rem; text-align: right; font-weight: 800; }\n\n/* status */\n.pf-st { display: inline-flex; align-items: center; gap: .35rem; font-size: .6rem; font-weight: 800; padding: .2rem .55rem; border-radius: 999px; border: 1px solid var(--c); color: var(--c); white-space: nowrap; }\n.pf-st::before { content: \"\"; width: .45rem; height: .45rem; border-radius: 50%; background: var(--c); }\n.pf-st.vivo::before { animation: pfPulso 1.6s ease-in-out infinite; }\n.pf-st.crit { animation: pfBorda 1.6s ease-in-out infinite; }\n@keyframes pfPulso { 0%,100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 70%, transparent); } 50% { box-shadow: 0 0 0 .35rem transparent; } }\n@keyframes pfBorda { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.0); } 50% { box-shadow: 0 0 0 .2rem rgba(239,68,68,.35); } }\n\n/* ---------- cartÃµes de item (hosts, destinos) ---------- */\n.pf-cards { flex: 1; min-height: 0; display: grid; gap: .6rem; }\n.pf-card {\n  min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: .45rem; padding: .65rem .75rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem; cursor: pointer;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-card:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .7rem 1.5rem rgba(0,0,0,.35); }\n.pf-card .topo { display: flex; align-items: flex-start; justify-content: space-between; gap: .5rem; }\n.pf-card .nome { font-size: .78rem; font-weight: 800; line-height: 1.2; }\n.pf-card .nome span { display: block; font-size: .58rem; color: var(--mut); margin-top: .15rem; }\n.pf-met { display: grid; grid-template-columns: 3.2rem 1fr 2.8rem; align-items: center; gap: .45rem; font-size: .6rem; }\n.pf-met b { text-align: right; font-size: .66rem; }\n.pf-spark { flex: 1; min-height: 1.6rem; position: relative; }\n.pf-spark svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n\n/* ---------- tabela ---------- */\n.pf-tab { width: 100%; height: 100%; border-collapse: separate; border-spacing: 0 .3rem; table-layout: fixed; font-size: .68rem; }\n.pf-tab th { font-size: .6rem; color: var(--mut); font-weight: 800; text-align: center; padding: 0 .4rem .2rem; }\n.pf-tab td { text-align: center; padding: .35rem .4rem; background: rgba(255,255,255,.035); transition: background var(--ease); }\n.pf-tab td:first-child { border-radius: .7rem 0 0 .7rem; text-align: left; padding-left: .8rem; }\n.pf-tab td:last-child { border-radius: 0 .7rem .7rem 0; }\n.pf-tab tr:hover td { background: rgba(56,165,240,.1); }\n.pf-tab td span:not(.pf-st) { display: block; font-size: .58rem; color: var(--mut); }\n\n/* ---------- rosca ---------- */\n.pf-rosca { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1rem; }\n.pf-rosca .g { flex: 0 0 auto; height: 100%; aspect-ratio: 1; max-height: 13rem; position: relative; }\n.pf-rosca .g svg { width: 100%; height: 100%; }\n.pf-rosca .g .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }\n.pf-rosca .g .c b { font-size: 1.25rem; font-weight: 800; }\n.pf-rosca .g .c span { font-size: .58rem; color: var(--mut); }\n.pf-rosca .lst { flex: 1; min-width: 0; align-self: stretch; }\n.pf-arco { transition: opacity var(--ease), stroke-width var(--ease); cursor: pointer; }\n.pf-arco:hover { stroke-width: 15; }\n\n/* ---------- modal ---------- */\n.pf-modal { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(2,8,14,.72); backdrop-filter: blur(3px); animation: pfFade .25s ease; }\n.pf-modal .cx { width: min(92%, 62rem); height: min(88%, 36rem); display: flex; flex-direction: column; padding: 1rem 1.1rem; border-radius: 1.2rem; background: rgba(8,24,38,.98); border: 1px solid var(--bd); box-shadow: 0 1.5rem 3rem rgba(0,0,0,.6); }\n.pf-modal .cx > .pf-cab .x:hover { background: var(--verm); border-color: var(--verm); color: #fff; }\n.pf-modal .corpo { flex: 1; min-height: 0; display: grid; gap: .7rem; }\n/* modal de ajuda: do tamanho do conteúdo */\n.pf-modal.pf-modal-aj .cx { width: min(92%, 31rem); height: auto; max-height: 88%; overflow-y: auto; }\n.pf-modal.pf-modal-aj .corpo { flex: none; }\n.pf-aj { display: flex; flex-direction: column; gap: .85rem; }\n.pf-aj-sub { align-self: flex-start; font-size: .56rem; font-weight: 800; letter-spacing: .12em; color: var(--azul); padding: .25rem .6rem; border-radius: 999px;\n  background: rgba(56,165,240,.1); border: 1px solid rgba(56,165,240,.35); }\n.pf-modal .pf-aj-o { font-size: .74rem; }\n.pf-aj-sec { display: flex; flex-direction: column; gap: .45rem; }\n.pf-aj-rot { font-size: .56rem; font-weight: 800; letter-spacing: .16em; color: var(--mut); }\n.pf-aj-ler, .pf-aj-usar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }\n.pf-aj-ler li { --c: var(--azul); display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: .5rem; padding: .45rem .65rem; border-radius: .65rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--c); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s; }\n.pf-aj-ler li:hover { transform: translateX(3px); background: color-mix(in srgb, var(--c) 8%, transparent); }\n.pf-aj-ler i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 .45rem var(--c); }\n.pf-aj-ler b { font-size: .6rem; letter-spacing: .1em; color: var(--c); white-space: nowrap; }\n.pf-aj-ler span, .pf-aj-usar li { font-size: .66rem; line-height: 1.5; text-transform: none; font-weight: 500; color: rgba(255,255,255,.82); }\n.pf-aj-usar li { position: relative; padding-left: 1rem; }\n.pf-aj-usar li::before { content: '→'; position: absolute; left: 0; color: var(--azul); font-weight: 800; }\n.pf-aj-pe { padding-top: .6rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .52rem; letter-spacing: .14em; color: var(--mut); }\n.pf-modal p { margin: 0; font-size: .72rem; line-height: 1.6; text-transform: none; color: rgba(255,255,255,.85); font-weight: 500; }\n@keyframes pfFade { from { opacity: 0; } to { opacity: 1; } }\n\n/* ---------- rodapÃ© ---------- */\n.pf-rod { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rod .p { font-size: .6rem; padding: .3rem .75rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd); color: var(--mut); }\n.pf-rod .p.vivo { border-color: var(--azul); color: #fff; }\n.pf-rod .p:last-child { margin-left: auto; }\n\n/* ---------- entrada (sÃ³ na 1Âª carga) ---------- */\n.pf.anim .pf-kpi, .pf.anim .pf-bloco { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-kpi:nth-child(2) { animation-delay: .05s; } .pf.anim .pf-kpi:nth-child(3) { animation-delay: .1s; }\n.pf.anim .pf-kpi:nth-child(4) { animation-delay: .15s; } .pf.anim .pf-kpi:nth-child(5) { animation-delay: .2s; }\n.pf.anim .pf-kpi:nth-child(6) { animation-delay: .25s; }\n.pf.anim .pf-bloco:nth-child(2) { animation-delay: .12s; } .pf.anim .pf-bloco:nth-child(3) { animation-delay: .2s; }\n.pf.anim .pf-bloco:nth-child(4) { animation-delay: .28s; }\n.pf.anim .pf-trilho i { animation: pfBarra 1s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-linha:not([stroke-dasharray]) { stroke-dasharray: 1000; animation: pfDesenha 1.4s ease both; }\n@keyframes pfSobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@keyframes pfBarra { from { transform: scaleX(0); } }\n@keyframes pfDesenha { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }\n@media (prefers-reduced-motion: reduce) { .pf *, .pf { animation: none !important; transition: none !important; } }\n\n/* ---------- cabeÃ§alho: LOGO | TÃTULO | RELÃ“GIO + filete ---------- */\n.pf-hdr { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: .1rem .2rem .75rem; }\n.pf-hdr::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--azul) 20%, var(--azul) 80%, transparent); }\n.pf-marca { display: flex; align-items: center; gap: .65rem; }\n.pf-selo { width: 2.6rem; height: 2.6rem; border-radius: .8rem; display: grid; place-items: center; font-weight: 900; font-size: 1rem; color: #04121f; background: linear-gradient(135deg, #7cc8ff, var(--azul)); box-shadow: 0 .4rem 1.2rem rgba(56,165,240,.35); }\n.pf-marca > div b { display: block; font-size: .9rem; font-weight: 900; letter-spacing: .06em; }\n.pf-marca > div span { display: block; font-size: .58rem; color: var(--mut); letter-spacing: .12em; }\n.pf-hdr h1 { margin: 0; text-align: center; font-size: 1.45rem; font-weight: 900; letter-spacing: .04em; line-height: 1.1; }\n.pf-hdr h1 + p { margin: .25rem 0 0; text-align: center; font-size: .66rem; color: var(--mut); letter-spacing: .1em; }\n.pf-rel { justify-self: end; display: grid; grid-template-columns: auto auto; column-gap: .55rem; align-items: center; text-align: right; }\n.pf-rel .h { font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; letter-spacing: .05em; }\n.pf-rel .d { grid-column: 1 / -1; font-size: .6rem; color: var(--mut); letter-spacing: .12em; margin-top: .15rem; }\n.pf-vivo { width: .55rem; height: .55rem; border-radius: 50%; background: var(--verde); animation: pfVivo 2s infinite; }\n@keyframes pfVivo { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 70% { box-shadow: 0 0 0 .45rem rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }\n.pf-voltar { font: inherit; font-size: .62rem; color: #fff; text-decoration: none; margin-left: .6rem; padding: .3rem .7rem; border-radius: 999px; border: 1px solid var(--bd); background: rgba(255,255,255,.05); transition: all var(--ease); }\n.pf-voltar:hover { border-color: var(--azul); background: rgba(56,165,240,.15); }\n\n/* ---------- 2.5D ---------- */\n.pf-piso { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.1); stroke-width: 1; }\n.pf-col { transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-col.on { transform: translateY(-4px); filter: brightness(1.22) drop-shadow(0 0 6px rgba(56,165,240,.45)); }\n.pf-cx { transform-box: fill-box; transform-origin: 50% 100%; }\n.pf.anim .pf-cx { animation: pfCresce .9s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 35ms + .25s); }\n@keyframes pfCresce { from { transform: scaleY(0); } }\n\n.pf-rosca.d3 .g { aspect-ratio: 120 / 84; max-height: 16rem; }\n.pf-rosca.d3 .g .c { inset: auto 0 auto 0; top: 40.5%; transform: translateY(-50%); }\n.pf-rosca.d3 .g .c b { font-size: .82rem; }\n.pf-rosca.d3 .g .c span { font-size: .46rem; }\n.pf-fat { cursor: pointer; transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-fat:hover { transform: translate(var(--ox), var(--oy)); filter: brightness(1.2); }\n.pf.anim .pf-fat { animation: pfCai .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .3s); }\n@keyframes pfCai { from { opacity: 0; transform: translateY(-14px); } }\n\n/* barras horizontais como tubo: trilho afundado + luz em cima/sombra embaixo */\n.pf-trilho { box-shadow: inset 0 2px 3px rgba(0,0,0,.55), inset 0 -1px 0 rgba(255,255,255,.06); height: .6rem; }\n.pf-trilho i { background: linear-gradient(180deg, color-mix(in srgb, var(--c, var(--azul)) 55%, #fff) 0%, var(--c, var(--azul)) 42%, color-mix(in srgb, var(--c, var(--azul)) 55%, #000) 100%);\n  box-shadow: 0 0 8px color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); }\n@media (prefers-reduced-motion: reduce) { .pf.anim .pf-cx, .pf.anim .pf-fat { animation: none; } }\n\n/* =========================================================\n   CELULAR (até 760px): mesmo painel, layout empilhado.\n   O .pf vira a área de rolagem — funciona igual no Grafana\n   (painel com overflow hidden) e na demo do portfólio.\n   ========================================================= */\n@media (max-width: 760px) {\n  .pf { padding: .7rem .7rem 4.2rem; gap: .7rem; overflow-x: hidden; overflow-y: auto; border-radius: 0; -webkit-overflow-scrolling: touch; }\n  .pf > * { flex-shrink: 0; min-width: 0; max-width: 100%; }\n  .pf ::-webkit-scrollbar { width: .25rem; height: .25rem; }\n\n  /* cabeçalho: marca + relógio em cima, título embaixo */\n  .pf-hdr { grid-template-columns: 1fr auto; row-gap: .55rem; padding-bottom: .65rem; }\n  .pf-hdr > div:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }\n  .pf-hdr h1 { font-size: 1.05rem; }\n  .pf-hdr h1 + p { font-size: .56rem; letter-spacing: .06em; }\n  .pf-selo { width: 2.1rem; height: 2.1rem; font-size: .85rem; border-radius: .65rem; }\n  .pf-marca { gap: .5rem; }\n  .pf-marca > div b { font-size: .74rem; }\n  .pf-rel .h { font-size: 1.05rem; }\n  .pf-rel .d { display: none; }\n  .pf-voltar { margin-left: .3rem; padding: .35rem .7rem; }\n\n  /* filtros: uma linha que rola para o lado */\n  .pf-bar { flex-direction: column; align-items: stretch; gap: .45rem; }\n  .pf-chips { flex-wrap: nowrap; overflow-x: auto; min-width: 0; max-width: 100%; padding-bottom: .2rem; scrollbar-width: none !important; }\n  .pf-chips::-webkit-scrollbar { display: none; }\n  .pf-chip, .pf-rot { flex: none; }\n\n  /* KPIs em 2 colunas */\n  .pf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n  .pf-kpi { flex-wrap: wrap; gap: .35rem .5rem; padding: .6rem .65rem; }\n  .pf-kpi .pf-ico { width: 2rem; height: 2rem; }\n  .pf-kpi .pf-ico svg { width: .95rem; height: .95rem; }\n  .pf-num { font-size: 1.15rem; }\n  .pf-kpi .pf-div { display: none; }\n  .pf-lab { flex: 1 1 100%; min-width: 0; }\n  .pf-lab b { font-size: .64rem; }\n  .pf-lab span { font-size: .58rem; }\n  .pf-kpis .pf-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }\n\n  /* blocos um embaixo do outro, com altura própria */\n  .pf-grid { display: flex; flex-direction: column; flex: none; gap: .7rem; }\n  .pf-bloco { height: 19rem; flex: none; padding: .7rem .75rem; }\n  .pf-cab { flex-wrap: wrap; row-gap: .35rem; }\n  .pf-sub { font-size: .56rem; }\n  .pf-lin { font-size: .64rem; padding: .3rem .6rem; gap: .5rem; }\n  .pf-lin .nm { flex-basis: 38%; }\n  .pf-lin .vl { min-width: 3.6rem; }\n\n  /* cartões (hosts): 2 por linha, altura natural */\n  .pf-bloco:has(.pf-leg) { height: 21.5rem; }\n  .pf-bloco:has(.pf-cards) { height: auto; }\n  .pf-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto; }\n  .pf-card .pf-spark { flex: none; height: 1.8rem; }\n  .pf-cards > div[style*=\"hidden\"] { display: none; }\n  .pf-card { padding: .55rem .6rem; }\n  .pf-card .topo { flex-direction: column; gap: .3rem; }\n  .pf-met { grid-template-columns: 2.6rem 1fr 2.2rem; gap: .3rem; font-size: .54rem; }\n\n  /* tabelas: rolam para o lado dentro do bloco */\n  .pf-bloco:has(.pf-tab) .pf-corpo { overflow-x: auto; }\n  .pf-bloco:has(.pf-tab) { height: auto; }\n  .pf-tab { min-width: 34rem; height: auto; }\n\n  /* rosca/pizza: gráfico em cima, lista embaixo */\n  .pf-bloco:has(.pf-rosca) { height: auto; }\n  .pf-rosca { flex-direction: column; gap: .6rem; }\n  .pf-rosca .g { height: 10.5rem; max-height: none; }\n  .pf-rosca.d3 .g { height: auto; width: min(100%, 17rem); }\n  .pf-rosca .lst { align-self: stretch; }\n\n  /* modal ocupa a tela */\n  .pf-modal { position: fixed; }\n  .pf-modal .cx { width: 94%; height: auto; max-height: 86%; overflow-y: auto; }\n  .pf-modal .info { grid-template-columns: repeat(2, 1fr) !important; }\n  .pf-modal .graf { min-height: 14rem !important; }\n\n  .pf-rod { gap: .35rem; }\n  .pf-rod .p:last-child { margin-left: 0; }\n}\n\n/* legenda da pizza: nome e % em cima, barra embaixo (o nome não corta em colunas estreitas) */\n.pf-rosca .lst .pf-lin { flex-wrap: wrap; row-gap: .4rem; }\n.pf-rosca .lst .pf-lin .nm { flex: 1 1 auto; min-width: 0; }\n.pf-rosca .lst .pf-lin .nm .pf-st { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n.pf-rosca .lst .pf-lin .vl { min-width: 0; }\n.pf-rosca .lst .pf-lin .pf-trilho { flex: 1 0 100%; order: 3; }\n\n/* tabelas: colunas pelo conteúdo; status e nomes não quebram nem invadem a coluna vizinha */\n.pf-tab { table-layout: auto; }\n.pf-tab th, .pf-tab td { white-space: nowrap; }\n.pf-tab th.pf-solto, .pf-tab td.pf-solto { white-space: normal; width: 100%; }\n/* no celular a tabela pode rolar; no desktop a página já é calculada para caber (regra abaixo) */\n.pf-corpo:has(> .pf-tab) { overflow-y: auto; overflow-x: hidden; }\n@media (min-width: 761px) { .pf-corpo:has(> .pf-tab) { overflow-y: hidden; } }   /* tabelas paginadas: a página já cabe no bloco, sem rolagem */\n",
  render: function (htmlNode, data) {
/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();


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

  }
};

window.PF_DASHS["pf-vendas"] = {
  titulo: "VENDAS E-COMMERCE",
  css: "/* =========================================================\n   KIT VISUAL â€” dashboards do portfÃ³lio (HTML Graphics)\n   PadrÃ£o: cards rgba(0,0,0,.2) + borda .12, Inter negrito,\n   MAIÃšSCULAS, hovers suaves, scrollbar branca, nada de\n   medida fixa em px nos blocos (rem / % / grid).\n   ========================================================= */\n:host { background: transparent; }\n\n.pf {\n  --azul: #38a5f0; --verde: #22c55e; --roxo: #9b5cff; --amarelo: #facc15;\n  --laranja: #fb923c; --verm: #ef4444; --cinza: #94a3b8;\n  --mut: rgba(255,255,255,.62); --card: rgba(0,0,0,.2); --bd: rgba(255,255,255,.12);\n  --ease: .4s cubic-bezier(.2,.8,.2,1);\n  position: relative; width: 100%; height: 100%; box-sizing: border-box;\n  padding: .9rem; display: flex; flex-direction: column; gap: .8rem;\n  font-family: Inter, Helvetica, Arial, sans-serif; font-weight: 600; color: #fff;\n  text-transform: uppercase; letter-spacing: .01em; overflow: hidden;\n  background:\n    radial-gradient(120% 90% at 0% 0%, rgba(11,58,95,.55), transparent 60%),\n    radial-gradient(100% 80% at 100% 100%, rgba(5,22,36,.55), transparent 60%);\n  border-radius: 1.2rem;\n}\n.pf * { box-sizing: border-box; }\n.pf, .pf * { scrollbar-width: auto !important; scrollbar-color: auto !important; }\n.pf ::-webkit-scrollbar { width: .45rem; height: .45rem; }\n.pf ::-webkit-scrollbar-thumb { background: #fff; border-radius: 1rem; }\n.pf ::-webkit-scrollbar-track { background: transparent; }\n.pf small { font-size: .62em; font-weight: 700; color: var(--mut); text-transform: none; }\n.pf svg { display: block; }\n\n/* ---------- barra de controles ---------- */\n.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: .8rem; flex-wrap: wrap; }\n.pf-chips { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rot { font-size: .7rem; color: var(--mut); padding-right: .6rem; margin-right: .2rem; border-right: 1px solid var(--bd); }\n.pf-chip {\n  font: inherit; font-size: .72rem; color: #fff; cursor: pointer;\n  padding: .42rem .9rem; border-radius: 999px; border: 1px solid var(--bd);\n  background: rgba(255,255,255,.06); transition: all var(--ease);\n}\n.pf-chip:hover { border-color: var(--azul); transform: translateY(-2px); box-shadow: 0 .4rem 1rem rgba(56,165,240,.2); }\n.pf-chip.on { background: var(--azul); border-color: var(--azul); color: #04121f; }\n.pf-chip[hidden] { display: none !important; }\n\n/* ---------- KPIs horizontais ---------- */\n.pf-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(14.5rem, 1fr)); gap: .7rem; }\n.pf-kpi { min-width: 0;\n  display: flex; align-items: center; gap: .65rem; padding: .7rem .8rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-kpi:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .6rem 1.4rem rgba(0,0,0,.35); }\n.pf-ico {\n  flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; display: grid; place-items: center;\n  color: var(--c, var(--azul)); background: color-mix(in srgb, var(--c, var(--azul)) 16%, transparent);\n  border: 1px solid color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); transition: all var(--ease);\n}\n.pf-ico svg { width: 1.15rem; height: 1.15rem; }\n.pf-kpi:hover .pf-ico { background: var(--c, var(--azul)); color: #04121f; }\n.pf-num { font-size: clamp(1.05rem, 1.25vw, 1.65rem); font-weight: 800; line-height: 1; white-space: nowrap; }\n.pf-div { align-self: stretch; width: 1px; background: var(--bd); }\n.pf-lab { display: flex; flex-direction: column; gap: .2rem; min-width: 5.6rem; flex: 1; }\n.pf-lab b { font-size: clamp(.66rem, .28vw + .42rem, .74rem); font-weight: 800; }\n.pf-lab span { font-size: .64rem; color: var(--mut); line-height: 1.3; }\n.pf-delta { font-size: .64rem; font-weight: 800; }\n.pf-delta.up { color: var(--verde); } .pf-delta.dn { color: var(--laranja); }\n\n/* ---------- grade principal e blocos ---------- */\n.pf-grid { flex: 1; min-height: 0; display: grid; gap: .8rem; }\n.pf-bloco {\n  position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  padding: .8rem .95rem; transition: border-color var(--ease), box-shadow var(--ease);\n  overflow: hidden;\n}\n.pf-bloco::before {\n  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 2px;\n  background: linear-gradient(90deg, transparent, var(--azul), transparent);\n  transform: scaleX(0); transition: transform var(--ease);\n}\n.pf-bloco:hover { border-color: rgba(56,165,240,.45); box-shadow: 0 .8rem 1.8rem rgba(0,0,0,.3); }\n.pf-bloco:hover::before { transform: scaleX(1); }\n.pf-cab { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; min-height: 2rem; }\n.pf-cab .pf-ico { width: 2rem; height: 2rem; }\n.pf-cab .pf-ico svg { width: .95rem; height: .95rem; }\n.pf-bloco:hover .pf-cab .pf-ico { background: var(--azul); color: #04121f; }\n.pf-tit { font-size: .8rem; font-weight: 800; }\n.pf-sub { font-size: .62rem; color: var(--mut); font-weight: 600; }\n.pf-cab .pf-dir { margin-left: auto; display: flex; gap: .4rem; align-items: center; }\n.pf-corpo { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n\n/* botÃ£o (i) e paginaÃ§Ã£o */\n.pf-btn {\n  font: inherit; cursor: pointer; width: 1.75rem; height: 1.75rem; border-radius: 50%;\n  display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.06);\n  border: 1px solid var(--bd); transition: all var(--ease); padding: 0;\n}\n.pf-btn svg { width: .85rem; height: .85rem; }\n.pf-btn:hover { background: var(--azul); border-color: var(--azul); color: #04121f; transform: translateY(-2px); }\n.pf-btn[disabled] { opacity: .35; pointer-events: none; }\n.pf-dots { display: flex; gap: .3rem; align-items: center; }\n.pf-dot { width: .45rem; height: .45rem; border-radius: 999px; background: rgba(255,255,255,.3); transition: all var(--ease); }\n.pf-dot.on { width: 1.2rem; background: var(--azul); }\n\n/* ---------- legenda (pÃ­lulas) ---------- */\n.pf-leg { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: center; margin-top: .55rem; }\n.pf-pil {\n  display: inline-flex; align-items: center; gap: .4rem; font: inherit; font-size: .64rem; color: #fff;\n  padding: .28rem .7rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd);\n  cursor: pointer; transition: all var(--ease);\n}\n.pf-pil i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }\n.pf-pil:hover { border-color: var(--c); }\n.pf-pil.off { opacity: .4; }\n.pf-chart { flex: 1; min-height: 0; position: relative; }\n.pf-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.pf-ax { font-size: 10px; font-weight: 700; fill: rgba(255,255,255,.6); font-family: Inter, sans-serif; }\n.pf-grade { stroke: rgba(255,255,255,.08); stroke-dasharray: 3 4; }\n.pf-base { stroke: rgba(255,255,255,.35); }\n.pf-mira { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 3; }\n\n/* ---------- tooltip ---------- */\n.pf-tip {\n  position: absolute; z-index: 80; pointer-events: none; opacity: 0; transform: translateY(4px);\n  transition: opacity .15s ease, transform .15s ease; min-width: 9rem; max-width: 18rem;\n  padding: .55rem .7rem; border-radius: .8rem; font-size: .66rem; line-height: 1.5;\n  background: rgba(8,24,38,.97); border: 1px solid rgba(56,165,240,.45); box-shadow: 0 .8rem 1.6rem rgba(0,0,0,.45);\n}\n.pf-tip.on { opacity: 1; transform: none; }\n.pf-tip .h { font-weight: 800; margin-bottom: .25rem; color: var(--azul); }\n.pf-tip .l { display: flex; align-items: center; gap: .45rem; }\n.pf-tip .l i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); flex: none; }\n.pf-tip .l b { margin-left: auto; padding-left: .8rem; }\n\n/* ---------- listas / barras ---------- */\n.pf-lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: .35rem; overflow: clip; }\n.pf-lin {\n  flex: 1 1 auto; min-height: 2.3rem; max-height: 3.6rem; display: flex; align-items: center; gap: .7rem;\n  padding: .3rem .75rem; border-radius: .75rem; background: rgba(255,255,255,.035);\n  border: 1px solid rgba(255,255,255,.06); transition: all var(--ease); font-size: .7rem;\n}\n.pf-lin:hover { border-color: var(--c, var(--azul)); transform: translateX(3px); background: rgba(56,165,240,.07); }\n.pf-lin .nm { flex: 0 0 34%; min-width: 0; line-height: 1.25; }\n.pf-lin .nm span { display: block; font-size: .6rem; color: var(--mut); }\n.pf-trilho { flex: 1; height: .5rem; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }\n.pf-trilho i { display: block; height: 100%; border-radius: 999px; background: var(--c, var(--azul)); transform-origin: left; }\n.pf-lin .vl { flex: 0 0 auto; min-width: 4.5rem; text-align: right; font-weight: 800; }\n\n/* status */\n.pf-st { display: inline-flex; align-items: center; gap: .35rem; font-size: .6rem; font-weight: 800; padding: .2rem .55rem; border-radius: 999px; border: 1px solid var(--c); color: var(--c); white-space: nowrap; }\n.pf-st::before { content: \"\"; width: .45rem; height: .45rem; border-radius: 50%; background: var(--c); }\n.pf-st.vivo::before { animation: pfPulso 1.6s ease-in-out infinite; }\n.pf-st.crit { animation: pfBorda 1.6s ease-in-out infinite; }\n@keyframes pfPulso { 0%,100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 70%, transparent); } 50% { box-shadow: 0 0 0 .35rem transparent; } }\n@keyframes pfBorda { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.0); } 50% { box-shadow: 0 0 0 .2rem rgba(239,68,68,.35); } }\n\n/* ---------- cartÃµes de item (hosts, destinos) ---------- */\n.pf-cards { flex: 1; min-height: 0; display: grid; gap: .6rem; }\n.pf-card {\n  min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: .45rem; padding: .65rem .75rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem; cursor: pointer;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-card:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .7rem 1.5rem rgba(0,0,0,.35); }\n.pf-card .topo { display: flex; align-items: flex-start; justify-content: space-between; gap: .5rem; }\n.pf-card .nome { font-size: .78rem; font-weight: 800; line-height: 1.2; }\n.pf-card .nome span { display: block; font-size: .58rem; color: var(--mut); margin-top: .15rem; }\n.pf-met { display: grid; grid-template-columns: 3.2rem 1fr 2.8rem; align-items: center; gap: .45rem; font-size: .6rem; }\n.pf-met b { text-align: right; font-size: .66rem; }\n.pf-spark { flex: 1; min-height: 1.6rem; position: relative; }\n.pf-spark svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n\n/* ---------- tabela ---------- */\n.pf-tab { width: 100%; height: 100%; border-collapse: separate; border-spacing: 0 .3rem; table-layout: fixed; font-size: .68rem; }\n.pf-tab th { font-size: .6rem; color: var(--mut); font-weight: 800; text-align: center; padding: 0 .4rem .2rem; }\n.pf-tab td { text-align: center; padding: .35rem .4rem; background: rgba(255,255,255,.035); transition: background var(--ease); }\n.pf-tab td:first-child { border-radius: .7rem 0 0 .7rem; text-align: left; padding-left: .8rem; }\n.pf-tab td:last-child { border-radius: 0 .7rem .7rem 0; }\n.pf-tab tr:hover td { background: rgba(56,165,240,.1); }\n.pf-tab td span:not(.pf-st) { display: block; font-size: .58rem; color: var(--mut); }\n\n/* ---------- rosca ---------- */\n.pf-rosca { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1rem; }\n.pf-rosca .g { flex: 0 0 auto; height: 100%; aspect-ratio: 1; max-height: 13rem; position: relative; }\n.pf-rosca .g svg { width: 100%; height: 100%; }\n.pf-rosca .g .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }\n.pf-rosca .g .c b { font-size: 1.25rem; font-weight: 800; }\n.pf-rosca .g .c span { font-size: .58rem; color: var(--mut); }\n.pf-rosca .lst { flex: 1; min-width: 0; align-self: stretch; }\n.pf-arco { transition: opacity var(--ease), stroke-width var(--ease); cursor: pointer; }\n.pf-arco:hover { stroke-width: 15; }\n\n/* ---------- modal ---------- */\n.pf-modal { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(2,8,14,.72); backdrop-filter: blur(3px); animation: pfFade .25s ease; }\n.pf-modal .cx { width: min(92%, 62rem); height: min(88%, 36rem); display: flex; flex-direction: column; padding: 1rem 1.1rem; border-radius: 1.2rem; background: rgba(8,24,38,.98); border: 1px solid var(--bd); box-shadow: 0 1.5rem 3rem rgba(0,0,0,.6); }\n.pf-modal .cx > .pf-cab .x:hover { background: var(--verm); border-color: var(--verm); color: #fff; }\n.pf-modal .corpo { flex: 1; min-height: 0; display: grid; gap: .7rem; }\n/* modal de ajuda: do tamanho do conteúdo */\n.pf-modal.pf-modal-aj .cx { width: min(92%, 31rem); height: auto; max-height: 88%; overflow-y: auto; }\n.pf-modal.pf-modal-aj .corpo { flex: none; }\n.pf-aj { display: flex; flex-direction: column; gap: .85rem; }\n.pf-aj-sub { align-self: flex-start; font-size: .56rem; font-weight: 800; letter-spacing: .12em; color: var(--azul); padding: .25rem .6rem; border-radius: 999px;\n  background: rgba(56,165,240,.1); border: 1px solid rgba(56,165,240,.35); }\n.pf-modal .pf-aj-o { font-size: .74rem; }\n.pf-aj-sec { display: flex; flex-direction: column; gap: .45rem; }\n.pf-aj-rot { font-size: .56rem; font-weight: 800; letter-spacing: .16em; color: var(--mut); }\n.pf-aj-ler, .pf-aj-usar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }\n.pf-aj-ler li { --c: var(--azul); display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: .5rem; padding: .45rem .65rem; border-radius: .65rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--c); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s; }\n.pf-aj-ler li:hover { transform: translateX(3px); background: color-mix(in srgb, var(--c) 8%, transparent); }\n.pf-aj-ler i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 .45rem var(--c); }\n.pf-aj-ler b { font-size: .6rem; letter-spacing: .1em; color: var(--c); white-space: nowrap; }\n.pf-aj-ler span, .pf-aj-usar li { font-size: .66rem; line-height: 1.5; text-transform: none; font-weight: 500; color: rgba(255,255,255,.82); }\n.pf-aj-usar li { position: relative; padding-left: 1rem; }\n.pf-aj-usar li::before { content: '→'; position: absolute; left: 0; color: var(--azul); font-weight: 800; }\n.pf-aj-pe { padding-top: .6rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .52rem; letter-spacing: .14em; color: var(--mut); }\n.pf-modal p { margin: 0; font-size: .72rem; line-height: 1.6; text-transform: none; color: rgba(255,255,255,.85); font-weight: 500; }\n@keyframes pfFade { from { opacity: 0; } to { opacity: 1; } }\n\n/* ---------- rodapÃ© ---------- */\n.pf-rod { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rod .p { font-size: .6rem; padding: .3rem .75rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd); color: var(--mut); }\n.pf-rod .p.vivo { border-color: var(--azul); color: #fff; }\n.pf-rod .p:last-child { margin-left: auto; }\n\n/* ---------- entrada (sÃ³ na 1Âª carga) ---------- */\n.pf.anim .pf-kpi, .pf.anim .pf-bloco { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-kpi:nth-child(2) { animation-delay: .05s; } .pf.anim .pf-kpi:nth-child(3) { animation-delay: .1s; }\n.pf.anim .pf-kpi:nth-child(4) { animation-delay: .15s; } .pf.anim .pf-kpi:nth-child(5) { animation-delay: .2s; }\n.pf.anim .pf-kpi:nth-child(6) { animation-delay: .25s; }\n.pf.anim .pf-bloco:nth-child(2) { animation-delay: .12s; } .pf.anim .pf-bloco:nth-child(3) { animation-delay: .2s; }\n.pf.anim .pf-bloco:nth-child(4) { animation-delay: .28s; }\n.pf.anim .pf-trilho i { animation: pfBarra 1s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-linha:not([stroke-dasharray]) { stroke-dasharray: 1000; animation: pfDesenha 1.4s ease both; }\n@keyframes pfSobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@keyframes pfBarra { from { transform: scaleX(0); } }\n@keyframes pfDesenha { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }\n@media (prefers-reduced-motion: reduce) { .pf *, .pf { animation: none !important; transition: none !important; } }\n\n/* ---------- cabeÃ§alho: LOGO | TÃTULO | RELÃ“GIO + filete ---------- */\n.pf-hdr { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: .1rem .2rem .75rem; }\n.pf-hdr::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--azul) 20%, var(--azul) 80%, transparent); }\n.pf-marca { display: flex; align-items: center; gap: .65rem; }\n.pf-selo { width: 2.6rem; height: 2.6rem; border-radius: .8rem; display: grid; place-items: center; font-weight: 900; font-size: 1rem; color: #04121f; background: linear-gradient(135deg, #7cc8ff, var(--azul)); box-shadow: 0 .4rem 1.2rem rgba(56,165,240,.35); }\n.pf-marca > div b { display: block; font-size: .9rem; font-weight: 900; letter-spacing: .06em; }\n.pf-marca > div span { display: block; font-size: .58rem; color: var(--mut); letter-spacing: .12em; }\n.pf-hdr h1 { margin: 0; text-align: center; font-size: 1.45rem; font-weight: 900; letter-spacing: .04em; line-height: 1.1; }\n.pf-hdr h1 + p { margin: .25rem 0 0; text-align: center; font-size: .66rem; color: var(--mut); letter-spacing: .1em; }\n.pf-rel { justify-self: end; display: grid; grid-template-columns: auto auto; column-gap: .55rem; align-items: center; text-align: right; }\n.pf-rel .h { font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; letter-spacing: .05em; }\n.pf-rel .d { grid-column: 1 / -1; font-size: .6rem; color: var(--mut); letter-spacing: .12em; margin-top: .15rem; }\n.pf-vivo { width: .55rem; height: .55rem; border-radius: 50%; background: var(--verde); animation: pfVivo 2s infinite; }\n@keyframes pfVivo { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 70% { box-shadow: 0 0 0 .45rem rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }\n.pf-voltar { font: inherit; font-size: .62rem; color: #fff; text-decoration: none; margin-left: .6rem; padding: .3rem .7rem; border-radius: 999px; border: 1px solid var(--bd); background: rgba(255,255,255,.05); transition: all var(--ease); }\n.pf-voltar:hover { border-color: var(--azul); background: rgba(56,165,240,.15); }\n\n/* ---------- 2.5D ---------- */\n.pf-piso { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.1); stroke-width: 1; }\n.pf-col { transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-col.on { transform: translateY(-4px); filter: brightness(1.22) drop-shadow(0 0 6px rgba(56,165,240,.45)); }\n.pf-cx { transform-box: fill-box; transform-origin: 50% 100%; }\n.pf.anim .pf-cx { animation: pfCresce .9s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 35ms + .25s); }\n@keyframes pfCresce { from { transform: scaleY(0); } }\n\n.pf-rosca.d3 .g { aspect-ratio: 120 / 84; max-height: 16rem; }\n.pf-rosca.d3 .g .c { inset: auto 0 auto 0; top: 40.5%; transform: translateY(-50%); }\n.pf-rosca.d3 .g .c b { font-size: .82rem; }\n.pf-rosca.d3 .g .c span { font-size: .46rem; }\n.pf-fat { cursor: pointer; transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-fat:hover { transform: translate(var(--ox), var(--oy)); filter: brightness(1.2); }\n.pf.anim .pf-fat { animation: pfCai .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .3s); }\n@keyframes pfCai { from { opacity: 0; transform: translateY(-14px); } }\n\n/* barras horizontais como tubo: trilho afundado + luz em cima/sombra embaixo */\n.pf-trilho { box-shadow: inset 0 2px 3px rgba(0,0,0,.55), inset 0 -1px 0 rgba(255,255,255,.06); height: .6rem; }\n.pf-trilho i { background: linear-gradient(180deg, color-mix(in srgb, var(--c, var(--azul)) 55%, #fff) 0%, var(--c, var(--azul)) 42%, color-mix(in srgb, var(--c, var(--azul)) 55%, #000) 100%);\n  box-shadow: 0 0 8px color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); }\n@media (prefers-reduced-motion: reduce) { .pf.anim .pf-cx, .pf.anim .pf-fat { animation: none; } }\n\n/* =========================================================\n   CELULAR (até 760px): mesmo painel, layout empilhado.\n   O .pf vira a área de rolagem — funciona igual no Grafana\n   (painel com overflow hidden) e na demo do portfólio.\n   ========================================================= */\n@media (max-width: 760px) {\n  .pf { padding: .7rem .7rem 4.2rem; gap: .7rem; overflow-x: hidden; overflow-y: auto; border-radius: 0; -webkit-overflow-scrolling: touch; }\n  .pf > * { flex-shrink: 0; min-width: 0; max-width: 100%; }\n  .pf ::-webkit-scrollbar { width: .25rem; height: .25rem; }\n\n  /* cabeçalho: marca + relógio em cima, título embaixo */\n  .pf-hdr { grid-template-columns: 1fr auto; row-gap: .55rem; padding-bottom: .65rem; }\n  .pf-hdr > div:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }\n  .pf-hdr h1 { font-size: 1.05rem; }\n  .pf-hdr h1 + p { font-size: .56rem; letter-spacing: .06em; }\n  .pf-selo { width: 2.1rem; height: 2.1rem; font-size: .85rem; border-radius: .65rem; }\n  .pf-marca { gap: .5rem; }\n  .pf-marca > div b { font-size: .74rem; }\n  .pf-rel .h { font-size: 1.05rem; }\n  .pf-rel .d { display: none; }\n  .pf-voltar { margin-left: .3rem; padding: .35rem .7rem; }\n\n  /* filtros: uma linha que rola para o lado */\n  .pf-bar { flex-direction: column; align-items: stretch; gap: .45rem; }\n  .pf-chips { flex-wrap: nowrap; overflow-x: auto; min-width: 0; max-width: 100%; padding-bottom: .2rem; scrollbar-width: none !important; }\n  .pf-chips::-webkit-scrollbar { display: none; }\n  .pf-chip, .pf-rot { flex: none; }\n\n  /* KPIs em 2 colunas */\n  .pf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n  .pf-kpi { flex-wrap: wrap; gap: .35rem .5rem; padding: .6rem .65rem; }\n  .pf-kpi .pf-ico { width: 2rem; height: 2rem; }\n  .pf-kpi .pf-ico svg { width: .95rem; height: .95rem; }\n  .pf-num { font-size: 1.15rem; }\n  .pf-kpi .pf-div { display: none; }\n  .pf-lab { flex: 1 1 100%; min-width: 0; }\n  .pf-lab b { font-size: .64rem; }\n  .pf-lab span { font-size: .58rem; }\n  .pf-kpis .pf-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }\n\n  /* blocos um embaixo do outro, com altura própria */\n  .pf-grid { display: flex; flex-direction: column; flex: none; gap: .7rem; }\n  .pf-bloco { height: 19rem; flex: none; padding: .7rem .75rem; }\n  .pf-cab { flex-wrap: wrap; row-gap: .35rem; }\n  .pf-sub { font-size: .56rem; }\n  .pf-lin { font-size: .64rem; padding: .3rem .6rem; gap: .5rem; }\n  .pf-lin .nm { flex-basis: 38%; }\n  .pf-lin .vl { min-width: 3.6rem; }\n\n  /* cartões (hosts): 2 por linha, altura natural */\n  .pf-bloco:has(.pf-leg) { height: 21.5rem; }\n  .pf-bloco:has(.pf-cards) { height: auto; }\n  .pf-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto; }\n  .pf-card .pf-spark { flex: none; height: 1.8rem; }\n  .pf-cards > div[style*=\"hidden\"] { display: none; }\n  .pf-card { padding: .55rem .6rem; }\n  .pf-card .topo { flex-direction: column; gap: .3rem; }\n  .pf-met { grid-template-columns: 2.6rem 1fr 2.2rem; gap: .3rem; font-size: .54rem; }\n\n  /* tabelas: rolam para o lado dentro do bloco */\n  .pf-bloco:has(.pf-tab) .pf-corpo { overflow-x: auto; }\n  .pf-bloco:has(.pf-tab) { height: auto; }\n  .pf-tab { min-width: 34rem; height: auto; }\n\n  /* rosca/pizza: gráfico em cima, lista embaixo */\n  .pf-bloco:has(.pf-rosca) { height: auto; }\n  .pf-rosca { flex-direction: column; gap: .6rem; }\n  .pf-rosca .g { height: 10.5rem; max-height: none; }\n  .pf-rosca.d3 .g { height: auto; width: min(100%, 17rem); }\n  .pf-rosca .lst { align-self: stretch; }\n\n  /* modal ocupa a tela */\n  .pf-modal { position: fixed; }\n  .pf-modal .cx { width: 94%; height: auto; max-height: 86%; overflow-y: auto; }\n  .pf-modal .info { grid-template-columns: repeat(2, 1fr) !important; }\n  .pf-modal .graf { min-height: 14rem !important; }\n\n  .pf-rod { gap: .35rem; }\n  .pf-rod .p:last-child { margin-left: 0; }\n}\n\n/* legenda da pizza: nome e % em cima, barra embaixo (o nome não corta em colunas estreitas) */\n.pf-rosca .lst .pf-lin { flex-wrap: wrap; row-gap: .4rem; }\n.pf-rosca .lst .pf-lin .nm { flex: 1 1 auto; min-width: 0; }\n.pf-rosca .lst .pf-lin .nm .pf-st { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n.pf-rosca .lst .pf-lin .vl { min-width: 0; }\n.pf-rosca .lst .pf-lin .pf-trilho { flex: 1 0 100%; order: 3; }\n\n/* tabelas: colunas pelo conteúdo; status e nomes não quebram nem invadem a coluna vizinha */\n.pf-tab { table-layout: auto; }\n.pf-tab th, .pf-tab td { white-space: nowrap; }\n.pf-tab th.pf-solto, .pf-tab td.pf-solto { white-space: normal; width: 100%; }\n/* no celular a tabela pode rolar; no desktop a página já é calculada para caber (regra abaixo) */\n.pf-corpo:has(> .pf-tab) { overflow-y: auto; overflow-x: hidden; }\n@media (min-width: 761px) { .pf-corpo:has(> .pf-tab) { overflow-y: hidden; } }   /* tabelas paginadas: a página já cabe no bloco, sem rolagem */\n",
  render: function (htmlNode, data) {
/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();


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


/* MONITORAMENTO DE VENDAS — loja online fictícia (dados simulados) */
(function () {
  var _d = DADOS.vendas, CANAIS = _d.CANAIS, CATS = _d.CATS, PROD = _d.PROD, UFS = _d.UFS, NOMES = _d.NOMES, ritmo = _d.ritmo, hojeAte = _d.hojeAte;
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
      { id: 'fat', ico: 'barras', tit: 'FATURAMENTO POR HORA', sub: 'HOJE × PERÍODO DE COMPARAÇÃO', ajuda: { txt: 'Receita de cada hora do dia comparada com o mesmo horário do período escolhido no topo. Horas que ainda não chegaram ficam vazias.',
        ler: [['#38a5f0', 'HOJE', 'Barra azul: receita de hoje naquela hora.'], ['#9b5cff', 'COMPARAÇÃO', 'Barra roxa: ontem ou a semana passada no mesmo horário.']],
        usar: ['Troque COMPARAR COM no topo entre ontem e a semana passada.', 'Troque o CANAL no topo para ver só um canal de venda.', 'Passe o mouse em uma hora para ver os dois valores lado a lado.'] } },
      { id: 'cat', ico: 'pizza', tit: 'VENDAS POR CATEGORIA', sub: 'PARTICIPAÇÃO NA RECEITA DE HOJE', ajuda: { txt: 'Divisão da receita de hoje entre as categorias da loja. Mostra de onde vem o dinheiro do dia e qual categoria puxa as vendas.',
        ler: [['#38a5f0', 'FATIA', 'Cada fatia é uma categoria; quanto maior, mais ela pesa na receita.'], ['#9b5cff', 'LEGENDA', 'Ao lado, cada categoria com a sua porcentagem.']],
        usar: ['Passe o mouse em uma fatia para ver o valor em reais e a participação.', 'Troque o CANAL no topo para ver a divisão de um canal só.'] } },
      { id: 'top', ico: 'pacote', tit: 'PRODUTOS MAIS VENDIDOS', sub: 'UNIDADES HOJE', ajuda: { txt: 'Ranking dos produtos por unidades vendidas hoje, no canal filtrado no topo.',
        ler: [['#38a5f0', 'BARRA', 'O tamanho é proporcional ao mais vendido do dia.']],
        usar: ['Passe o mouse em uma barra para ver o número exato.', 'Quando houver mais, use as setas para ver os próximos produtos.', 'Troque o CANAL no topo para filtrar.'] } },
      { id: 'ped', ico: 'lista', tit: 'ÚLTIMOS PEDIDOS', sub: 'TEMPO REAL', ajuda: { txt: 'Pedidos mais recentes, com cliente, itens, valor, hora e status do pagamento.',
        ler: [['#22c55e', 'PAGO', 'Pagamento aprovado.'], ['#facc15', 'AGUARDANDO', 'Boleto ou Pix ainda pendente.'], ['#ef4444', 'RECUSADO', 'Pagamento negado. Único caso em vermelho.']],
        usar: ['Passe o mouse nas linhas para destacar o pedido.', 'Role a tabela para ver mais pedidos.'] } }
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

  }
};

window.PF_DASHS["pf-tokens"] = {
  titulo: "CONSUMO DE TOKENS (IA)",
  css: "/* =========================================================\n   KIT VISUAL â€” dashboards do portfÃ³lio (HTML Graphics)\n   PadrÃ£o: cards rgba(0,0,0,.2) + borda .12, Inter negrito,\n   MAIÃšSCULAS, hovers suaves, scrollbar branca, nada de\n   medida fixa em px nos blocos (rem / % / grid).\n   ========================================================= */\n:host { background: transparent; }\n\n.pf {\n  --azul: #38a5f0; --verde: #22c55e; --roxo: #9b5cff; --amarelo: #facc15;\n  --laranja: #fb923c; --verm: #ef4444; --cinza: #94a3b8;\n  --mut: rgba(255,255,255,.62); --card: rgba(0,0,0,.2); --bd: rgba(255,255,255,.12);\n  --ease: .4s cubic-bezier(.2,.8,.2,1);\n  position: relative; width: 100%; height: 100%; box-sizing: border-box;\n  padding: .9rem; display: flex; flex-direction: column; gap: .8rem;\n  font-family: Inter, Helvetica, Arial, sans-serif; font-weight: 600; color: #fff;\n  text-transform: uppercase; letter-spacing: .01em; overflow: hidden;\n  background:\n    radial-gradient(120% 90% at 0% 0%, rgba(11,58,95,.55), transparent 60%),\n    radial-gradient(100% 80% at 100% 100%, rgba(5,22,36,.55), transparent 60%);\n  border-radius: 1.2rem;\n}\n.pf * { box-sizing: border-box; }\n.pf, .pf * { scrollbar-width: auto !important; scrollbar-color: auto !important; }\n.pf ::-webkit-scrollbar { width: .45rem; height: .45rem; }\n.pf ::-webkit-scrollbar-thumb { background: #fff; border-radius: 1rem; }\n.pf ::-webkit-scrollbar-track { background: transparent; }\n.pf small { font-size: .62em; font-weight: 700; color: var(--mut); text-transform: none; }\n.pf svg { display: block; }\n\n/* ---------- barra de controles ---------- */\n.pf-bar { display: flex; align-items: center; justify-content: space-between; gap: .8rem; flex-wrap: wrap; }\n.pf-chips { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rot { font-size: .7rem; color: var(--mut); padding-right: .6rem; margin-right: .2rem; border-right: 1px solid var(--bd); }\n.pf-chip {\n  font: inherit; font-size: .72rem; color: #fff; cursor: pointer;\n  padding: .42rem .9rem; border-radius: 999px; border: 1px solid var(--bd);\n  background: rgba(255,255,255,.06); transition: all var(--ease);\n}\n.pf-chip:hover { border-color: var(--azul); transform: translateY(-2px); box-shadow: 0 .4rem 1rem rgba(56,165,240,.2); }\n.pf-chip.on { background: var(--azul); border-color: var(--azul); color: #04121f; }\n.pf-chip[hidden] { display: none !important; }\n\n/* ---------- KPIs horizontais ---------- */\n.pf-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(14.5rem, 1fr)); gap: .7rem; }\n.pf-kpi { min-width: 0;\n  display: flex; align-items: center; gap: .65rem; padding: .7rem .8rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-kpi:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .6rem 1.4rem rgba(0,0,0,.35); }\n.pf-ico {\n  flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; display: grid; place-items: center;\n  color: var(--c, var(--azul)); background: color-mix(in srgb, var(--c, var(--azul)) 16%, transparent);\n  border: 1px solid color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); transition: all var(--ease);\n}\n.pf-ico svg { width: 1.15rem; height: 1.15rem; }\n.pf-kpi:hover .pf-ico { background: var(--c, var(--azul)); color: #04121f; }\n.pf-num { font-size: clamp(1.05rem, 1.25vw, 1.65rem); font-weight: 800; line-height: 1; white-space: nowrap; }\n.pf-div { align-self: stretch; width: 1px; background: var(--bd); }\n.pf-lab { display: flex; flex-direction: column; gap: .2rem; min-width: 5.6rem; flex: 1; }\n.pf-lab b { font-size: clamp(.66rem, .28vw + .42rem, .74rem); font-weight: 800; }\n.pf-lab span { font-size: .64rem; color: var(--mut); line-height: 1.3; }\n.pf-delta { font-size: .64rem; font-weight: 800; }\n.pf-delta.up { color: var(--verde); } .pf-delta.dn { color: var(--laranja); }\n\n/* ---------- grade principal e blocos ---------- */\n.pf-grid { flex: 1; min-height: 0; display: grid; gap: .8rem; }\n.pf-bloco {\n  position: relative; min-height: 0; min-width: 0; display: flex; flex-direction: column;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem;\n  padding: .8rem .95rem; transition: border-color var(--ease), box-shadow var(--ease);\n  overflow: hidden;\n}\n.pf-bloco::before {\n  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 2px;\n  background: linear-gradient(90deg, transparent, var(--azul), transparent);\n  transform: scaleX(0); transition: transform var(--ease);\n}\n.pf-bloco:hover { border-color: rgba(56,165,240,.45); box-shadow: 0 .8rem 1.8rem rgba(0,0,0,.3); }\n.pf-bloco:hover::before { transform: scaleX(1); }\n.pf-cab { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; min-height: 2rem; }\n.pf-cab .pf-ico { width: 2rem; height: 2rem; }\n.pf-cab .pf-ico svg { width: .95rem; height: .95rem; }\n.pf-bloco:hover .pf-cab .pf-ico { background: var(--azul); color: #04121f; }\n.pf-tit { font-size: .8rem; font-weight: 800; }\n.pf-sub { font-size: .62rem; color: var(--mut); font-weight: 600; }\n.pf-cab .pf-dir { margin-left: auto; display: flex; gap: .4rem; align-items: center; }\n.pf-corpo { flex: 1; min-height: 0; position: relative; display: flex; flex-direction: column; }\n\n/* botÃ£o (i) e paginaÃ§Ã£o */\n.pf-btn {\n  font: inherit; cursor: pointer; width: 1.75rem; height: 1.75rem; border-radius: 50%;\n  display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.06);\n  border: 1px solid var(--bd); transition: all var(--ease); padding: 0;\n}\n.pf-btn svg { width: .85rem; height: .85rem; }\n.pf-btn:hover { background: var(--azul); border-color: var(--azul); color: #04121f; transform: translateY(-2px); }\n.pf-btn[disabled] { opacity: .35; pointer-events: none; }\n.pf-dots { display: flex; gap: .3rem; align-items: center; }\n.pf-dot { width: .45rem; height: .45rem; border-radius: 999px; background: rgba(255,255,255,.3); transition: all var(--ease); }\n.pf-dot.on { width: 1.2rem; background: var(--azul); }\n\n/* ---------- legenda (pÃ­lulas) ---------- */\n.pf-leg { display: flex; flex-wrap: wrap; gap: .4rem; justify-content: center; margin-top: .55rem; }\n.pf-pil {\n  display: inline-flex; align-items: center; gap: .4rem; font: inherit; font-size: .64rem; color: #fff;\n  padding: .28rem .7rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd);\n  cursor: pointer; transition: all var(--ease);\n}\n.pf-pil i { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }\n.pf-pil:hover { border-color: var(--c); }\n.pf-pil.off { opacity: .4; }\n.pf-chart { flex: 1; min-height: 0; position: relative; }\n.pf-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }\n.pf-ax { font-size: 10px; font-weight: 700; fill: rgba(255,255,255,.6); font-family: Inter, sans-serif; }\n.pf-grade { stroke: rgba(255,255,255,.08); stroke-dasharray: 3 4; }\n.pf-base { stroke: rgba(255,255,255,.35); }\n.pf-mira { stroke: rgba(255,255,255,.45); stroke-dasharray: 3 3; }\n\n/* ---------- tooltip ---------- */\n.pf-tip {\n  position: absolute; z-index: 80; pointer-events: none; opacity: 0; transform: translateY(4px);\n  transition: opacity .15s ease, transform .15s ease; min-width: 9rem; max-width: 18rem;\n  padding: .55rem .7rem; border-radius: .8rem; font-size: .66rem; line-height: 1.5;\n  background: rgba(8,24,38,.97); border: 1px solid rgba(56,165,240,.45); box-shadow: 0 .8rem 1.6rem rgba(0,0,0,.45);\n}\n.pf-tip.on { opacity: 1; transform: none; }\n.pf-tip .h { font-weight: 800; margin-bottom: .25rem; color: var(--azul); }\n.pf-tip .l { display: flex; align-items: center; gap: .45rem; }\n.pf-tip .l i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); flex: none; }\n.pf-tip .l b { margin-left: auto; padding-left: .8rem; }\n\n/* ---------- listas / barras ---------- */\n.pf-lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: .35rem; overflow: clip; }\n.pf-lin {\n  flex: 1 1 auto; min-height: 2.3rem; max-height: 3.6rem; display: flex; align-items: center; gap: .7rem;\n  padding: .3rem .75rem; border-radius: .75rem; background: rgba(255,255,255,.035);\n  border: 1px solid rgba(255,255,255,.06); transition: all var(--ease); font-size: .7rem;\n}\n.pf-lin:hover { border-color: var(--c, var(--azul)); transform: translateX(3px); background: rgba(56,165,240,.07); }\n.pf-lin .nm { flex: 0 0 34%; min-width: 0; line-height: 1.25; }\n.pf-lin .nm span { display: block; font-size: .6rem; color: var(--mut); }\n.pf-trilho { flex: 1; height: .5rem; border-radius: 999px; background: rgba(255,255,255,.08); overflow: hidden; }\n.pf-trilho i { display: block; height: 100%; border-radius: 999px; background: var(--c, var(--azul)); transform-origin: left; }\n.pf-lin .vl { flex: 0 0 auto; min-width: 4.5rem; text-align: right; font-weight: 800; }\n\n/* status */\n.pf-st { display: inline-flex; align-items: center; gap: .35rem; font-size: .6rem; font-weight: 800; padding: .2rem .55rem; border-radius: 999px; border: 1px solid var(--c); color: var(--c); white-space: nowrap; }\n.pf-st::before { content: \"\"; width: .45rem; height: .45rem; border-radius: 50%; background: var(--c); }\n.pf-st.vivo::before { animation: pfPulso 1.6s ease-in-out infinite; }\n.pf-st.crit { animation: pfBorda 1.6s ease-in-out infinite; }\n@keyframes pfPulso { 0%,100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 70%, transparent); } 50% { box-shadow: 0 0 0 .35rem transparent; } }\n@keyframes pfBorda { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.0); } 50% { box-shadow: 0 0 0 .2rem rgba(239,68,68,.35); } }\n\n/* ---------- cartÃµes de item (hosts, destinos) ---------- */\n.pf-cards { flex: 1; min-height: 0; display: grid; gap: .6rem; }\n.pf-card {\n  min-height: 0; min-width: 0; display: flex; flex-direction: column; gap: .45rem; padding: .65rem .75rem;\n  background: var(--card); border: 1px solid var(--bd); border-radius: 1rem; cursor: pointer;\n  transition: all var(--ease); position: relative; overflow: hidden;\n}\n.pf-card:hover { transform: translateY(-3px); border-color: var(--c, var(--azul)); box-shadow: 0 .7rem 1.5rem rgba(0,0,0,.35); }\n.pf-card .topo { display: flex; align-items: flex-start; justify-content: space-between; gap: .5rem; }\n.pf-card .nome { font-size: .78rem; font-weight: 800; line-height: 1.2; }\n.pf-card .nome span { display: block; font-size: .58rem; color: var(--mut); margin-top: .15rem; }\n.pf-met { display: grid; grid-template-columns: 3.2rem 1fr 2.8rem; align-items: center; gap: .45rem; font-size: .6rem; }\n.pf-met b { text-align: right; font-size: .66rem; }\n.pf-spark { flex: 1; min-height: 1.6rem; position: relative; }\n.pf-spark svg { position: absolute; inset: 0; width: 100%; height: 100%; }\n\n/* ---------- tabela ---------- */\n.pf-tab { width: 100%; height: 100%; border-collapse: separate; border-spacing: 0 .3rem; table-layout: fixed; font-size: .68rem; }\n.pf-tab th { font-size: .6rem; color: var(--mut); font-weight: 800; text-align: center; padding: 0 .4rem .2rem; }\n.pf-tab td { text-align: center; padding: .35rem .4rem; background: rgba(255,255,255,.035); transition: background var(--ease); }\n.pf-tab td:first-child { border-radius: .7rem 0 0 .7rem; text-align: left; padding-left: .8rem; }\n.pf-tab td:last-child { border-radius: 0 .7rem .7rem 0; }\n.pf-tab tr:hover td { background: rgba(56,165,240,.1); }\n.pf-tab td span:not(.pf-st) { display: block; font-size: .58rem; color: var(--mut); }\n\n/* ---------- rosca ---------- */\n.pf-rosca { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1rem; }\n.pf-rosca .g { flex: 0 0 auto; height: 100%; aspect-ratio: 1; max-height: 13rem; position: relative; }\n.pf-rosca .g svg { width: 100%; height: 100%; }\n.pf-rosca .g .c { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }\n.pf-rosca .g .c b { font-size: 1.25rem; font-weight: 800; }\n.pf-rosca .g .c span { font-size: .58rem; color: var(--mut); }\n.pf-rosca .lst { flex: 1; min-width: 0; align-self: stretch; }\n.pf-arco { transition: opacity var(--ease), stroke-width var(--ease); cursor: pointer; }\n.pf-arco:hover { stroke-width: 15; }\n\n/* ---------- modal ---------- */\n.pf-modal { position: absolute; inset: 0; z-index: 60; display: grid; place-items: center; background: rgba(2,8,14,.72); backdrop-filter: blur(3px); animation: pfFade .25s ease; }\n.pf-modal .cx { width: min(92%, 62rem); height: min(88%, 36rem); display: flex; flex-direction: column; padding: 1rem 1.1rem; border-radius: 1.2rem; background: rgba(8,24,38,.98); border: 1px solid var(--bd); box-shadow: 0 1.5rem 3rem rgba(0,0,0,.6); }\n.pf-modal .cx > .pf-cab .x:hover { background: var(--verm); border-color: var(--verm); color: #fff; }\n.pf-modal .corpo { flex: 1; min-height: 0; display: grid; gap: .7rem; }\n/* modal de ajuda: do tamanho do conteúdo */\n.pf-modal.pf-modal-aj .cx { width: min(92%, 31rem); height: auto; max-height: 88%; overflow-y: auto; }\n.pf-modal.pf-modal-aj .corpo { flex: none; }\n.pf-aj { display: flex; flex-direction: column; gap: .85rem; }\n.pf-aj-sub { align-self: flex-start; font-size: .56rem; font-weight: 800; letter-spacing: .12em; color: var(--azul); padding: .25rem .6rem; border-radius: 999px;\n  background: rgba(56,165,240,.1); border: 1px solid rgba(56,165,240,.35); }\n.pf-modal .pf-aj-o { font-size: .74rem; }\n.pf-aj-sec { display: flex; flex-direction: column; gap: .45rem; }\n.pf-aj-rot { font-size: .56rem; font-weight: 800; letter-spacing: .16em; color: var(--mut); }\n.pf-aj-ler, .pf-aj-usar { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }\n.pf-aj-ler li { --c: var(--azul); display: grid; grid-template-columns: auto auto 1fr; align-items: center; gap: .5rem; padding: .45rem .65rem; border-radius: .65rem;\n  background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.07); border-left: 3px solid var(--c); transition: transform .3s cubic-bezier(.2,.8,.2,1), background .3s; }\n.pf-aj-ler li:hover { transform: translateX(3px); background: color-mix(in srgb, var(--c) 8%, transparent); }\n.pf-aj-ler i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 .45rem var(--c); }\n.pf-aj-ler b { font-size: .6rem; letter-spacing: .1em; color: var(--c); white-space: nowrap; }\n.pf-aj-ler span, .pf-aj-usar li { font-size: .66rem; line-height: 1.5; text-transform: none; font-weight: 500; color: rgba(255,255,255,.82); }\n.pf-aj-usar li { position: relative; padding-left: 1rem; }\n.pf-aj-usar li::before { content: '→'; position: absolute; left: 0; color: var(--azul); font-weight: 800; }\n.pf-aj-pe { padding-top: .6rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .52rem; letter-spacing: .14em; color: var(--mut); }\n.pf-modal p { margin: 0; font-size: .72rem; line-height: 1.6; text-transform: none; color: rgba(255,255,255,.85); font-weight: 500; }\n@keyframes pfFade { from { opacity: 0; } to { opacity: 1; } }\n\n/* ---------- rodapÃ© ---------- */\n.pf-rod { display: flex; gap: .45rem; flex-wrap: wrap; align-items: center; }\n.pf-rod .p { font-size: .6rem; padding: .3rem .75rem; border-radius: 999px; background: var(--card); border: 1px solid var(--bd); color: var(--mut); }\n.pf-rod .p.vivo { border-color: var(--azul); color: #fff; }\n.pf-rod .p:last-child { margin-left: auto; }\n\n/* ---------- entrada (sÃ³ na 1Âª carga) ---------- */\n.pf.anim .pf-kpi, .pf.anim .pf-bloco { animation: pfSobe .7s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-kpi:nth-child(2) { animation-delay: .05s; } .pf.anim .pf-kpi:nth-child(3) { animation-delay: .1s; }\n.pf.anim .pf-kpi:nth-child(4) { animation-delay: .15s; } .pf.anim .pf-kpi:nth-child(5) { animation-delay: .2s; }\n.pf.anim .pf-kpi:nth-child(6) { animation-delay: .25s; }\n.pf.anim .pf-bloco:nth-child(2) { animation-delay: .12s; } .pf.anim .pf-bloco:nth-child(3) { animation-delay: .2s; }\n.pf.anim .pf-bloco:nth-child(4) { animation-delay: .28s; }\n.pf.anim .pf-trilho i { animation: pfBarra 1s cubic-bezier(.2,.8,.2,1) both; }\n.pf.anim .pf-linha:not([stroke-dasharray]) { stroke-dasharray: 1000; animation: pfDesenha 1.4s ease both; }\n@keyframes pfSobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }\n@keyframes pfBarra { from { transform: scaleX(0); } }\n@keyframes pfDesenha { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }\n@media (prefers-reduced-motion: reduce) { .pf *, .pf { animation: none !important; transition: none !important; } }\n\n/* ---------- cabeÃ§alho: LOGO | TÃTULO | RELÃ“GIO + filete ---------- */\n.pf-hdr { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: .1rem .2rem .75rem; }\n.pf-hdr::after { content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--azul) 20%, var(--azul) 80%, transparent); }\n.pf-marca { display: flex; align-items: center; gap: .65rem; }\n.pf-selo { width: 2.6rem; height: 2.6rem; border-radius: .8rem; display: grid; place-items: center; font-weight: 900; font-size: 1rem; color: #04121f; background: linear-gradient(135deg, #7cc8ff, var(--azul)); box-shadow: 0 .4rem 1.2rem rgba(56,165,240,.35); }\n.pf-marca > div b { display: block; font-size: .9rem; font-weight: 900; letter-spacing: .06em; }\n.pf-marca > div span { display: block; font-size: .58rem; color: var(--mut); letter-spacing: .12em; }\n.pf-hdr h1 { margin: 0; text-align: center; font-size: 1.45rem; font-weight: 900; letter-spacing: .04em; line-height: 1.1; }\n.pf-hdr h1 + p { margin: .25rem 0 0; text-align: center; font-size: .66rem; color: var(--mut); letter-spacing: .1em; }\n.pf-rel { justify-self: end; display: grid; grid-template-columns: auto auto; column-gap: .55rem; align-items: center; text-align: right; }\n.pf-rel .h { font-size: 1.45rem; font-weight: 900; font-variant-numeric: tabular-nums; letter-spacing: .05em; }\n.pf-rel .d { grid-column: 1 / -1; font-size: .6rem; color: var(--mut); letter-spacing: .12em; margin-top: .15rem; }\n.pf-vivo { width: .55rem; height: .55rem; border-radius: 50%; background: var(--verde); animation: pfVivo 2s infinite; }\n@keyframes pfVivo { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.6); } 70% { box-shadow: 0 0 0 .45rem rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }\n.pf-voltar { font: inherit; font-size: .62rem; color: #fff; text-decoration: none; margin-left: .6rem; padding: .3rem .7rem; border-radius: 999px; border: 1px solid var(--bd); background: rgba(255,255,255,.05); transition: all var(--ease); }\n.pf-voltar:hover { border-color: var(--azul); background: rgba(56,165,240,.15); }\n\n/* ---------- 2.5D ---------- */\n.pf-piso { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.1); stroke-width: 1; }\n.pf-col { transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-col.on { transform: translateY(-4px); filter: brightness(1.22) drop-shadow(0 0 6px rgba(56,165,240,.45)); }\n.pf-cx { transform-box: fill-box; transform-origin: 50% 100%; }\n.pf.anim .pf-cx { animation: pfCresce .9s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 35ms + .25s); }\n@keyframes pfCresce { from { transform: scaleY(0); } }\n\n.pf-rosca.d3 .g { aspect-ratio: 120 / 84; max-height: 16rem; }\n.pf-rosca.d3 .g .c { inset: auto 0 auto 0; top: 40.5%; transform: translateY(-50%); }\n.pf-rosca.d3 .g .c b { font-size: .82rem; }\n.pf-rosca.d3 .g .c span { font-size: .46rem; }\n.pf-fat { cursor: pointer; transition: transform .35s cubic-bezier(.2,.8,.2,1), filter .35s; }\n.pf-fat:hover { transform: translate(var(--ox), var(--oy)); filter: brightness(1.2); }\n.pf.anim .pf-fat { animation: pfCai .8s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i) * 90ms + .3s); }\n@keyframes pfCai { from { opacity: 0; transform: translateY(-14px); } }\n\n/* barras horizontais como tubo: trilho afundado + luz em cima/sombra embaixo */\n.pf-trilho { box-shadow: inset 0 2px 3px rgba(0,0,0,.55), inset 0 -1px 0 rgba(255,255,255,.06); height: .6rem; }\n.pf-trilho i { background: linear-gradient(180deg, color-mix(in srgb, var(--c, var(--azul)) 55%, #fff) 0%, var(--c, var(--azul)) 42%, color-mix(in srgb, var(--c, var(--azul)) 55%, #000) 100%);\n  box-shadow: 0 0 8px color-mix(in srgb, var(--c, var(--azul)) 45%, transparent); }\n@media (prefers-reduced-motion: reduce) { .pf.anim .pf-cx, .pf.anim .pf-fat { animation: none; } }\n\n/* =========================================================\n   CELULAR (até 760px): mesmo painel, layout empilhado.\n   O .pf vira a área de rolagem — funciona igual no Grafana\n   (painel com overflow hidden) e na demo do portfólio.\n   ========================================================= */\n@media (max-width: 760px) {\n  .pf { padding: .7rem .7rem 4.2rem; gap: .7rem; overflow-x: hidden; overflow-y: auto; border-radius: 0; -webkit-overflow-scrolling: touch; }\n  .pf > * { flex-shrink: 0; min-width: 0; max-width: 100%; }\n  .pf ::-webkit-scrollbar { width: .25rem; height: .25rem; }\n\n  /* cabeçalho: marca + relógio em cima, título embaixo */\n  .pf-hdr { grid-template-columns: 1fr auto; row-gap: .55rem; padding-bottom: .65rem; }\n  .pf-hdr > div:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }\n  .pf-hdr h1 { font-size: 1.05rem; }\n  .pf-hdr h1 + p { font-size: .56rem; letter-spacing: .06em; }\n  .pf-selo { width: 2.1rem; height: 2.1rem; font-size: .85rem; border-radius: .65rem; }\n  .pf-marca { gap: .5rem; }\n  .pf-marca > div b { font-size: .74rem; }\n  .pf-rel .h { font-size: 1.05rem; }\n  .pf-rel .d { display: none; }\n  .pf-voltar { margin-left: .3rem; padding: .35rem .7rem; }\n\n  /* filtros: uma linha que rola para o lado */\n  .pf-bar { flex-direction: column; align-items: stretch; gap: .45rem; }\n  .pf-chips { flex-wrap: nowrap; overflow-x: auto; min-width: 0; max-width: 100%; padding-bottom: .2rem; scrollbar-width: none !important; }\n  .pf-chips::-webkit-scrollbar { display: none; }\n  .pf-chip, .pf-rot { flex: none; }\n\n  /* KPIs em 2 colunas */\n  .pf-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }\n  .pf-kpi { flex-wrap: wrap; gap: .35rem .5rem; padding: .6rem .65rem; }\n  .pf-kpi .pf-ico { width: 2rem; height: 2rem; }\n  .pf-kpi .pf-ico svg { width: .95rem; height: .95rem; }\n  .pf-num { font-size: 1.15rem; }\n  .pf-kpi .pf-div { display: none; }\n  .pf-lab { flex: 1 1 100%; min-width: 0; }\n  .pf-lab b { font-size: .64rem; }\n  .pf-lab span { font-size: .58rem; }\n  .pf-kpis .pf-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }\n\n  /* blocos um embaixo do outro, com altura própria */\n  .pf-grid { display: flex; flex-direction: column; flex: none; gap: .7rem; }\n  .pf-bloco { height: 19rem; flex: none; padding: .7rem .75rem; }\n  .pf-cab { flex-wrap: wrap; row-gap: .35rem; }\n  .pf-sub { font-size: .56rem; }\n  .pf-lin { font-size: .64rem; padding: .3rem .6rem; gap: .5rem; }\n  .pf-lin .nm { flex-basis: 38%; }\n  .pf-lin .vl { min-width: 3.6rem; }\n\n  /* cartões (hosts): 2 por linha, altura natural */\n  .pf-bloco:has(.pf-leg) { height: 21.5rem; }\n  .pf-bloco:has(.pf-cards) { height: auto; }\n  .pf-cards { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-template-rows: none !important; grid-auto-rows: auto; }\n  .pf-card .pf-spark { flex: none; height: 1.8rem; }\n  .pf-cards > div[style*=\"hidden\"] { display: none; }\n  .pf-card { padding: .55rem .6rem; }\n  .pf-card .topo { flex-direction: column; gap: .3rem; }\n  .pf-met { grid-template-columns: 2.6rem 1fr 2.2rem; gap: .3rem; font-size: .54rem; }\n\n  /* tabelas: rolam para o lado dentro do bloco */\n  .pf-bloco:has(.pf-tab) .pf-corpo { overflow-x: auto; }\n  .pf-bloco:has(.pf-tab) { height: auto; }\n  .pf-tab { min-width: 34rem; height: auto; }\n\n  /* rosca/pizza: gráfico em cima, lista embaixo */\n  .pf-bloco:has(.pf-rosca) { height: auto; }\n  .pf-rosca { flex-direction: column; gap: .6rem; }\n  .pf-rosca .g { height: 10.5rem; max-height: none; }\n  .pf-rosca.d3 .g { height: auto; width: min(100%, 17rem); }\n  .pf-rosca .lst { align-self: stretch; }\n\n  /* modal ocupa a tela */\n  .pf-modal { position: fixed; }\n  .pf-modal .cx { width: 94%; height: auto; max-height: 86%; overflow-y: auto; }\n  .pf-modal .info { grid-template-columns: repeat(2, 1fr) !important; }\n  .pf-modal .graf { min-height: 14rem !important; }\n\n  .pf-rod { gap: .35rem; }\n  .pf-rod .p:last-child { margin-left: 0; }\n}\n\n/* legenda da pizza: nome e % em cima, barra embaixo (o nome não corta em colunas estreitas) */\n.pf-rosca .lst .pf-lin { flex-wrap: wrap; row-gap: .4rem; }\n.pf-rosca .lst .pf-lin .nm { flex: 1 1 auto; min-width: 0; }\n.pf-rosca .lst .pf-lin .nm .pf-st { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n.pf-rosca .lst .pf-lin .vl { min-width: 0; }\n.pf-rosca .lst .pf-lin .pf-trilho { flex: 1 0 100%; order: 3; }\n\n/* tabelas: colunas pelo conteúdo; status e nomes não quebram nem invadem a coluna vizinha */\n.pf-tab { table-layout: auto; }\n.pf-tab th, .pf-tab td { white-space: nowrap; }\n.pf-tab th.pf-solto, .pf-tab td.pf-solto { white-space: normal; width: 100%; }\n/* no celular a tabela pode rolar; no desktop a página já é calculada para caber (regra abaixo) */\n.pf-corpo:has(> .pf-tab) { overflow-y: auto; overflow-x: hidden; }\n@media (min-width: 761px) { .pf-corpo:has(> .pf-tab) { overflow-y: hidden; } }   /* tabelas paginadas: a página já cabe no bloco, sem rolagem */\n",
  render: function (htmlNode, data) {
/* =========================================================
   KIT JS — motor compartilhado das dashboards do portfólio.
   O build cola este arquivo + o arquivo da dashboard no onRender
   do HTML Graphics. Dados 100% simulados e determinísticos:
   o mesmo minuto sempre gera o mesmo valor, então o gráfico
   "anda" a cada refresh sem pular.
   ========================================================= */
var K = (function () {
  var R = htmlNode; R.__data = data;
  var BR = 'pt-BR';

  /* ---------- utilidades ---------- */
  function $(s, el) { return (el || R).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || R).querySelectorAll(s)); }
  function set(el, h) { if (el && el.__h !== h) { el.innerHTML = h; el.__h = h; } }
  function txt(el, t) { if (el && el.textContent !== String(t)) el.textContent = t; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function n(v, d) { return Number(v).toLocaleString(BR, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function brl(v, d) { return 'R$ ' + n(v, d === undefined ? 2 : d); }
  function curto(v, d) {
    var a = Math.abs(v);
    if (a >= 1e9) return n(v / 1e9, d === undefined ? 1 : d) + ' B';
    if (a >= 1e6) return n(v / 1e6, d === undefined ? 1 : d) + ' M';
    if (a >= 1e3) return n(v / 1e3, d === undefined ? 1 : d) + ' K';
    return n(v, 0);
  }
  function bits(v) { /* entrada em Mbps */
    if (v >= 1000) return n(v / 1000, 2) + ' GBPS';
    return n(v, v < 10 ? 1 : 0) + ' MBPS';
  }
  function hhmm(ms) { var d = new Date(ms); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gerador determinístico ---------- */
  function hash(x) { x = Math.sin(x * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); }
  var TZ = new Date().getTimezoneOffset();
  function minLocal(ms) { return ms / 60000 - TZ; }                 /* minutos no fuso local */
  function onda(seed, m) {                                          /* 0..1 suave */
    var v = 0, a = 0;
    for (var i = 1; i <= 4; i++) { v += Math.sin(m / (95 / (i * i)) + hash(seed * 7.1 + i) * 6.283) / Math.sqrt(i); a += 1 / Math.sqrt(i); }
    return .5 + .5 * v / a;
  }
  function ruido(seed, m) { return hash(seed * 131.7 + Math.floor(m)); }
  function diurno(m, pico) {                                         /* perfil de horário comercial */
    var h = ((m / 60) % 24 + 24) % 24, p = pico || 14;
    var x = Math.cos((h - p) / 24 * 2 * Math.PI);
    return .12 + .88 * Math.pow((x + 1) / 2, 2.2);
  }
  function v(seed, ms, min, max, j) {                                /* valor num instante */
    var m = minLocal(ms); j = j === undefined ? .18 : j;
    return min + (max - min) * (onda(seed, m) * (1 - j) + ruido(seed, m) * j);
  }
  function seed(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h + 1; }

  /* "agora" = fim do intervalo do Grafana (permite olhar o passado com from/to absolutos) */
  function agora() {
    var t = Date.now();
    try { var dt = R.__data; if (dt && dt.timeRange) t = Math.min(t, +dt.timeRange.to); } catch (e) {}
    return t;
  }
  /* janela de tempo do Grafana (6h padrão) em N pontos */
  function janela(pts) {
    var to = Date.now(), from = to - 6 * 3600e3;
    try { var dt = R.__data; if (dt && dt.timeRange) { to = +dt.timeRange.to; from = +dt.timeRange.from; } } catch (e) {}
    to = Math.min(to, Date.now());
    var passo = (to - from) / ((pts || 72) - 1), out = [];
    passo = Math.max(60000, Math.round(passo / 60000) * 60000);
    var fim = Math.floor(to / 60000) * 60000;
    for (var i = (pts || 72) - 1; i >= 0; i--) out.push(fim - i * passo);
    return out;
  }

  /* ---------- ícones (traço) ---------- */
  var IC = {
    atividade: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    servidor: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    disco: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
    alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    camadas: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    baixo: '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>',
    cima: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    dinheiro: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
    carrinho: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    usuarios: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    tendencia: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    hash: '<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
    raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    lista: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    esq: '<polyline points="15 18 9 12 15 6"/>',
    dir: '<polyline points="9 18 15 12 9 6"/>',
    fechar: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globo: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    roteador: '<rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M8.5 10.5a5 5 0 0 1 7 0M5.5 7.5a9 9 0 0 1 13 0"/>',
    pizza: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    pacote: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    barras: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    grade: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pino: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    escudo: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
  };
  function ico(nome) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (IC[nome] || IC.atividade) + '</svg>'; }

  /* ---------- tooltip ---------- */
  function tip() {
    var t = $('.pf-tip');
    if (!t) { t = document.createElement('div'); t.className = 'pf-tip'; $('.pf').appendChild(t); }
    return t;
  }
  function mostraTip(html, x, y) {
    var t = tip(), raiz = $('.pf').getBoundingClientRect();
    set(t, html); t.classList.add('on');
    var w = t.offsetWidth, h = t.offsetHeight, px = x - raiz.left + 14, py = y - raiz.top + 14;
    if (px + w > raiz.width - 8) px = x - raiz.left - w - 14;
    if (py + h > raiz.height - 8) py = y - raiz.top - h - 14;
    t.style.left = Math.max(6, px) + 'px'; t.style.top = Math.max(6, py) + 'px';
  }
  function escondeTip() { var t = $('.pf-tip'); if (t) t.classList.remove('on'); }
  function linhaTip(cor, nome, valor) { return '<div class="l" style="--c:' + cor + '"><i></i>' + esc(nome) + '<b>' + valor + '</b></div>'; }
  /* tooltip por atributo data-tip em qualquer elemento */
  function ligaTips(el) {
    if (el.__tips) return; el.__tips = 1;
    el.addEventListener('mousemove', function (e) {
      var a = e.target.closest && e.target.closest('[data-tip]');
      if (a && el.contains(a)) mostraTip(a.getAttribute('data-tip'), e.clientX, e.clientY);
      /* a área de captura dos gráficos (.cap) cuida do próprio tooltip: não apagar o que ela acabou de mostrar */
      else if (!(e.target.closest && e.target.closest('.cap'))) escondeTip();
    });
    el.addEventListener('mouseleave', escondeTip);
  }

  /* ---------- modal ---------- */
  function modal(tit, html, icone) {
    var m = document.createElement('div'); m.className = 'pf-modal';
    m.innerHTML = '<div class="cx"><div class="pf-cab"><span class="pf-ico">' + ico(icone || 'ajuda') + '</span><div><div class="pf-tit">' + esc(tit) + '</div></div>' +
      '<div class="pf-dir"><button class="pf-btn x" title="Fechar">' + ico('fechar') + '</button></div></div><div class="corpo">' + html + '</div></div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.x')) m.remove(); });
    $('.pf').appendChild(m);
    return m;
  }

  /* ajuda do "?" de cada bloco: { txt, ler: [[cor, rótulo, texto]], usar: [texto] } (texto simples também vale) */
  function ajudaHtml(b) {
    var a = typeof b.ajuda === 'string' ? { txt: b.ajuda } : b.ajuda, h = '<div class="pf-aj">';
    if (b.sub) h += '<span class="pf-aj-sub">' + esc(b.sub) + '</span>';
    h += '<p class="pf-aj-o">' + esc(a.txt) + '</p>';
    if (a.ler) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">COMO LER</span><ul class="pf-aj-ler">' + a.ler.map(function (l) {
      return '<li style="--c:' + l[0] + '"><i></i><b>' + esc(l[1]) + '</b><span>' + esc(l[2]) + '</span></li>';
    }).join('') + '</ul></div>';
    if (a.usar) h += '<div class="pf-aj-sec"><span class="pf-aj-rot">O QUE DÁ PRA FAZER</span><ul class="pf-aj-usar">' + a.usar.map(function (u) {
      return '<li>' + esc(u) + '</li>';
    }).join('') + '</ul></div>';
    return h + '<span class="pf-aj-pe">DADOS SIMULADOS · ATUALIZA A CADA 1 MIN</span></div>';
  }

  /* ---------- montagem ---------- */
  function cabecalho(c) {
    return '<header class="pf-hdr"><div class="pf-marca"><span class="pf-selo">JP</span><div><b>DATA LAB</b><span>DADOS SIMULADOS</span></div>' +
      (c.voltar ? '<a class="pf-voltar" href="' + link('pf-menu') + '" target="_top">‹ MENU</a>' : '') + '</div>' +
      '<div><h1>' + esc(c.titulo) + '</h1><p>' + esc(c.sub) + '</p></div>' +
      '<div class="pf-rel"><span class="pf-vivo"></span><span class="h">--:--:--</span><span class="d"></span></div></header>';
  }
  function relogio() {
    function tick() {
      var a = agora(), d = new Date(Date.now() - a > 120000 ? a : Date.now()), h = $('.pf-rel .h'), dd = $('.pf-rel .d');
      if (!h) return;
      txt(h, d.toLocaleTimeString(BR));
      txt(dd, d.toLocaleDateString(BR, { weekday: 'long', day: '2-digit', month: 'long' }).toUpperCase());
    }
    if (R.__rel) clearInterval(R.__rel);
    R.__rel = setInterval(tick, 1000); tick();
  }
  function kpiHtml(k) {
    return '<div class="pf-kpi" data-k="' + k.id + '" style="--c:' + k.cor + '"><span class="pf-ico">' + ico(k.ico) + '</span>' +
      '<div class="pf-num"><span class="val">–</span> <small class="uni">' + esc(k.uni || '') + '</small></div><span class="pf-div"></span>' +
      '<div class="pf-lab"><b>' + esc(k.lab) + '</b><span class="desc">' + esc(k.desc || '') + '</span></div></div>';
  }
  function blocoHtml(b) {
    return '<section class="pf-bloco" data-b="' + b.id + '" style="grid-area:' + b.id + '">' +
      '<div class="pf-cab"><span class="pf-ico">' + ico(b.ico) + '</span><div><div class="pf-tit">' + esc(b.tit) + '</div><div class="pf-sub">' + esc(b.sub || '') + '</div></div>' +
      '<div class="pf-dir"><span class="pag"></span>' + (b.ajuda ? '<button class="pf-btn aj" title="Sobre este bloco">' + ico('ajuda') + '</button>' : '') + '</div></div>' +
      '<div class="pf-corpo"></div></section>';
  }
  function montar(D) {
    var raiz = $('#pf');
    if (!raiz) return;
    if (raiz.__montado !== D.id) {
      raiz.className = 'pf anim';
      raiz.innerHTML = cabecalho(D) + (D.barra ? '<div class="pf-bar">' + D.barra + '</div>' : '') +
        (D.kpis ? '<div class="pf-kpis">' + D.kpis.map(kpiHtml).join('') + '</div>' : '') +
        '<div class="pf-grid">' +
        D.blocos.map(blocoHtml).join('') + '</div>' +
        (D.rodape ? '<div class="pf-rod">' + D.rodape + '</div>' : '');
      raiz.__montado = D.id;
      var gr = $('.pf-grid', raiz);
      gr.style.gridTemplateAreas = D.areas; gr.style.gridTemplateColumns = D.colunas; gr.style.gridTemplateRows = D.linhas;
      D.blocos.forEach(function (b) {
        var aj = $('[data-b="' + b.id + '"] .aj');
        if (aj) aj.addEventListener('click', function () { modal(b.tit, ajudaHtml(b), b.ico).classList.add('pf-modal-aj'); });
      });
      ligaTips(raiz);
      var bar = $('.pf-bar', raiz);
      if (bar) bar.addEventListener('click', function (e) {
        var c = e.target.closest('.pf-chip[data-g]'); if (!c) return;
        var g = c.getAttribute('data-g');
        $$('.pf-chip[data-g="' + g + '"]', bar).forEach(function (x) { x.classList.toggle('on', x === c); });
        raiz.__f = raiz.__f || {}; raiz.__f[g] = c.getAttribute('data-v');
        $$('.pf-bloco', raiz).forEach(function (b) { b.__pg = 0; });
        if (D.render) D.render();
      });
      setTimeout(function () { raiz.classList.remove('anim'); }, 1800);
      if (D.aoMontar) D.aoMontar();
    }
    relogio();
  }
  function link(uid) {
    if (window.PF_DEMO) return window.PF_DEMO.link(uid);   /* versão ao vivo fora do Grafana (demo do portfólio) */
    var k = /kiosk/.test(window.location.search) ? '?kiosk&_dash.hideTimePicker' : ''; return '/d/' + uid + k; }
  function f(g, def) { var r = $('#pf'); return (r && r.__f && r.__f[g]) || def; }
  function chips(g, rot, itens) {
    return '<div class="pf-chips"><span class="pf-rot">' + rot + '</span>' + itens.map(function (it, i) {
      return '<button class="pf-chip' + (i ? '' : ' on') + '" data-g="' + g + '" data-v="' + it[0] + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function kpi(id, valor, desc, delta) {
    var el = $('[data-k="' + id + '"]'); if (!el) return;
    txt($('.val', el), valor);
    if (desc !== undefined) set($('.desc', el), desc + (delta ? ' <span class="pf-delta ' + (delta[0] === '-' ? 'dn' : 'up') + '">' + delta + '</span>' : ''));
  }
  function corpo(id) { return $('[data-b="' + id + '"] .pf-corpo'); }
  function bloco(id) { return $('[data-b="' + id + '"]'); }

  /* ---------- paginação (setas + pontos, sem rolagem) ---------- */
  function paginar(id, total, porPag, desenha) {
    var b = bloco(id); if (!b) return;
    var pags = Math.max(1, Math.ceil(total / porPag));
    if (b.__pg === undefined) b.__pg = 0;
    b.__pg = clamp(b.__pg, 0, pags - 1);
    var alvo = $('.pag', b);
    if (pags > 1) {
      if (!alvo.__lig) {
        alvo.__lig = 1;
        alvo.addEventListener('click', function (e) {
          var bt = e.target.closest('button'); if (!bt) return;
          b.__pg += bt.classList.contains('ant') ? -1 : 1;
          b.__redesenha && b.__redesenha();
        });
      }
      var dots = ''; for (var i = 0; i < pags; i++) dots += '<span class="pf-dot' + (i === b.__pg ? ' on' : '') + '"></span>';
      set(alvo, '<span style="display:flex;gap:.4rem;align-items:center"><button class="pf-btn ant"' + (b.__pg === 0 ? ' disabled' : '') + '>' + ico('esq') + '</button>' +
        '<span class="pf-dots">' + dots + '</span><button class="pf-btn prox"' + (b.__pg === pags - 1 ? ' disabled' : '') + '>' + ico('dir') + '</button></span>');
    } else set(alvo, '');
    b.__redesenha = function () { paginar(id, total, porPag, desenha); };
    desenha(b.__pg * porPag, Math.min(total, (b.__pg + 1) * porPag));
  }

  /* ---------- gráfico de linhas/áreas ---------- */
  function escala(max) {
    if (max <= 0) return [1, .25];
    var p = Math.pow(10, Math.floor(Math.log10(max))), f = max / p, s = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
    var top = s * p; return [top, top / 4];
  }
  function legenda(el, series, redesenha) {
    var leg = $('.pf-leg', el);
    if (!leg) { leg = document.createElement('div'); leg.className = 'pf-leg'; el.appendChild(leg); }
    el.__off = el.__off || {};
    set(leg, series.map(function (s) {
      return '<button class="pf-pil' + (el.__off[s.nome] ? ' off' : '') + '" data-s="' + esc(s.nome) + '" style="--c:' + s.cor + '"><i></i>' + esc(s.nome) + (s.resumo ? ' · ' + s.resumo : '') + '</button>';
    }).join(''));
    if (!leg.__lig) {
      leg.__lig = 1;
      leg.addEventListener('click', function (e) {
        var p = e.target.closest('.pf-pil'); if (!p) return;
        var k = p.getAttribute('data-s'); el.__off[k] = !el.__off[k];
        el.__redesenha && el.__redesenha();
      });
    }
  }
  function linhas(el, cfg) {
    /* cfg: { x:[ms], series:[{nome,cor,y:[],area}], fmt(v), max, tipo:'linha'|'barra', rotX(ms) } */
    el.__redesenha = function () { linhas(el, cfg); };
    var box = $('.pf-chart', el);
    if (!box) { box = document.createElement('div'); box.className = 'pf-chart'; el.insertBefore(box, el.firstChild); }
    if (cfg.legenda !== false) legenda(el, cfg.series);
    var W = Math.max(120, box.clientWidth), H = Math.max(60, box.clientHeight);
    var vis = cfg.series.filter(function (s) { return !(el.__off || {})[s.nome]; });
    /* barras 2.5D: profundidade proporcional à largura da coluna */
    var e3 = cfg.tipo === 'barra' && cfg.d3 !== false;
    var dx = e3 ? clamp((W - 70) / cfg.x.length * .72 / (cfg.empilhado ? 1 : (vis.length || 1)) * .32, 3, 11) : 0, dy = dx * .62;
    var esq = cfg.margemEsq || 52, dirM = 10 + dx, topo = 8 + dy, base = 22;
    var max = cfg.max || 0;
    if (!cfg.max) vis.forEach(function (s) { s.y.forEach(function (y) { if (y > max) max = y; }); });
    if (cfg.empilhado) { max = 0; cfg.x.forEach(function (_, i) { var t = 0; vis.forEach(function (s) { t += s.y[i]; }); if (t > max) max = t; }); }
    var sc = cfg.max ? [cfg.max, cfg.max / 4] : escala(max * 1.08), top = sc[0], N = cfg.x.length;
    var pw = W - esq - dirM, ph = H - topo - base;
    function X(i) { return esq + (cfg.tipo === 'barra' ? (i + .5) * pw / N : i * pw / (N - 1)); }
    function Y(val) { return topo + ph - (val / top) * ph; }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var yy = topo + ph - k * ph / 4;
      g += '<line class="' + (k ? 'pf-grade' : 'pf-base') + '" x1="' + esq + '" x2="' + (W - dirM) + '" y1="' + yy + '" y2="' + yy + '"/>' +
        '<text class="pf-ax" x="' + (esq - 8) + '" y="' + (yy + 3.5) + '" text-anchor="end">' + (cfg.fmtEixo || cfg.fmt)(k * sc[1]) + '</text>';
    }
    var nRot = Math.max(2, Math.min(N, Math.floor(pw / 70))), passo = Math.max(1, Math.round((N - 1) / (nRot - 1)));
    for (var i = 0; i < N; i += passo) g += '<text class="pf-ax" x="' + X(i) + '" y="' + (H - 6) + '" text-anchor="middle">' + (cfg.rotX || hhmm)(cfg.x[i]) + '</text>';
    var defs = '';
    if (e3) {
      var nb3 = vis.length || 1, larg3 = Math.max(2, pw / N * .72), lb3 = larg3 / (cfg.empilhado ? 1 : nb3), yb = topo + ph;
      /* piso em perspectiva */
      g += '<polygon class="pf-piso" points="' + [esq, yb, esq + dx, yb - dy, W - dirM + dx, yb - dy, W - dirM, yb].map(function (v) { return v.toFixed(1); }).join(' ') + '"/>';
      cfg.x.forEach(function (_, i) {
        var acum = 0, col = '';
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          if (Y(y0) - Y(y1) < .4) return;
          col += caixa(X(i) - larg3 / 2 + (cfg.empilhado ? 0 : j * lb3), Y(y1), lb3 - 1.5, Y(y0) - Y(y1), dx, dy, s.cor);
        });
        g += '<g class="pf-col" data-i="' + i + '" style="--i:' + i + '"><g class="pf-cx">' + col + '</g></g>';
      });
    } else if (cfg.tipo === 'barra') {
      var nb = vis.length || 1, larg = Math.max(2, pw / N * .72), lb = larg / (cfg.empilhado ? 1 : nb);
      cfg.x.forEach(function (_, i) {
        var acum = 0;
        vis.forEach(function (s, j) {
          var y0 = cfg.empilhado ? acum : 0, y1 = y0 + s.y[i]; acum = y1;
          var x0 = X(i) - larg / 2 + (cfg.empilhado ? 0 : j * lb);
          g += '<rect class="pf-barra" x="' + x0.toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + (lb - 1).toFixed(1) + '" height="' + Math.max(0, Y(y0) - Y(y1)).toFixed(1) + '" rx="2" fill="' + s.cor + '" opacity=".88"/>';
        });
      });
    } else {
      vis.forEach(function (s, j) {
        var d = s.y.map(function (y, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); }).join(' ');
        if (s.area !== false) {
          var gid = 'g' + seed(s.nome + cfg.id) + j;
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s.cor + '" stop-opacity=".32"/><stop offset="1" stop-color="' + s.cor + '" stop-opacity="0"/></linearGradient>';
          g += '<path d="' + d + ' L' + X(N - 1).toFixed(1) + ' ' + (topo + ph) + ' L' + esq + ' ' + (topo + ph) + 'Z" fill="url(#' + gid + ')"/>';
        }
        g += '<path class="pf-linha" pathLength="1000" d="' + d + '" fill="none" stroke="' + s.cor + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"' + (s.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
      });
    }
    g += '<g class="mira" style="display:none"><line class="pf-mira" y1="' + topo + '" y2="' + (topo + ph) + '"/>' +
      vis.map(function (s) { return '<circle r="4" fill="' + s.cor + '" stroke="#081826" stroke-width="2"/>'; }).join('') + '</g>' +
      '<rect class="cap" x="' + esq + '" y="' + topo + '" width="' + pw + '" height="' + ph + '" fill="transparent"/>';
    set(box, '<svg viewBox="0 0 ' + W + ' ' + H + '"><defs>' + defs + '</defs>' + g + '</svg>');
    var svg = $('svg', box), cap = $('.cap', svg), mira = $('.mira', svg);
    cap.addEventListener('mousemove', function (e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = cfg.tipo === 'barra' ? Math.floor((px - esq) / (pw / N)) : Math.round((px - esq) / (pw / (N - 1)));
      i = clamp(i, 0, N - 1);
      if (e3) $$('.pf-col', svg).forEach(function (c) { c.classList.toggle('on', +c.getAttribute('data-i') === i); });
      mira.style.display = e3 ? 'none' : ''; var ln = $('line', mira); ln.setAttribute('x1', X(i)); ln.setAttribute('x2', X(i));
      var acum = 0;
      $$('circle', mira).forEach(function (c, j) {
        var val = vis[j].y[i]; acum += val;
        c.setAttribute('cx', X(i)); c.setAttribute('cy', Y(cfg.empilhado ? acum : val));
        c.style.display = cfg.tipo === 'barra' ? 'none' : '';
      });
      var h = '<div class="h">' + (cfg.rotTip || cfg.rotX || hhmm)(cfg.x[i]) + '</div>' + vis.map(function (s) { return linhaTip(s.cor, s.nome, cfg.fmt(s.y[i])); }).join('');
      if (cfg.extraTip) h += cfg.extraTip(i);
      mostraTip(h, e.clientX, e.clientY);
    });
    cap.addEventListener('mouseleave', function () {
      mira.style.display = 'none'; escondeTip();
      $$('.pf-col.on', svg).forEach(function (c) { c.classList.remove('on'); });
    });
  }

  /* ---------- 2.5D: tons e caixa isométrica (cores sólidas: url(#gradiente) falha no Grafana) ---------- */
  function tom(hex, f) {
    var c = parseInt(hex.slice(1), 16), r = c >> 16, g = c >> 8 & 255, b = c & 255, a = f < 0 ? 0 : 255, k = Math.abs(f);
    r = Math.round(r + (a - r) * k); g = Math.round(g + (a - g) * k); b = Math.round(b + (a - b) * k);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function pts(a) { return a.map(function (v) { return v.toFixed(1); }).join(' '); }
  function caixa(x, y, w, h, dx, dy, cor) {
    return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + cor + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + Math.min(w, 2.2).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + tom(cor, .35) + '" opacity=".55"/>' +
      '<polygon points="' + pts([x + w, y, x + w + dx, y - dy, x + w + dx, y + h - dy, x + w, y + h]) + '" fill="' + tom(cor, -.42) + '"/>' +
      '<polygon points="' + pts([x, y, x + dx, y - dy, x + w + dx, y - dy, x + w, y]) + '" fill="' + tom(cor, .32) + '"/>';
  }

  /* ---------- rosca 2.5D: elipse com parede externa (frente) e interna (fundo do furo) ---------- */
  function rosca3d(itens, tot, fmt) {
    var cx = 60, cy = 34, RX = 54, RY = 27, rx = 25, ry = 12.5, P = 11, PI = Math.PI;
    function po(a, X, Yr, d) { return [cx + X * Math.cos(a), cy + Yr * Math.sin(a) + (d || 0)]; }
    function arco(a0, a1, X, Yr, d, inv) {
      var p0 = po(a0, X, Yr, d), p1 = po(a1, X, Yr, d), g = a1 - a0 > PI ? 1 : 0;
      return inv ? { m: p1, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 0 ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) } :
        { m: p0, a: 'A' + X + ' ' + Yr + ' 0 ' + g + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) };
    }
    function parede(a0, a1, X, Yr) {           /* faixa vertical entre o arco de cima e o de baixo */
      var c = arco(a0, a1, X, Yr, 0), b = arco(a0, a1, X, Yr, P, 1);
      return 'M' + c.m[0].toFixed(2) + ' ' + c.m[1].toFixed(2) + c.a + 'L' + b.m[0].toFixed(2) + ' ' + b.m[1].toFixed(2) + b.a + 'Z';
    }
    function corte(a0, a1, b0, b1) { var s = Math.max(a0, b0), e = Math.min(a1, b1); return e - s > .002 ? [s, e] : null; }
    var ac = -PI / 2, fat = itens.map(function (it, k) {
      var f = it.v / tot, a0 = ac, a1 = ac + f * 2 * PI - (itens.length > 1 ? .012 : 0); ac += f * 2 * PI;
      if (a1 - a0 >= 2 * PI - .001) a1 = a0 + 2 * PI - .001;
      var m = (a0 + a1) / 2, h = '';
      /* parede interna: metade de trás do furo (ângulos π..2π ≡ -π/2..0 e π..3π/2) */
      [[-PI / 2, 0], [PI, 3 * PI / 2]].forEach(function (r) { var c = corte(a0, a1, r[0], r[1]); if (c) h += '<path d="' + parede(c[0], c[1], rx, ry) + '" fill="' + tom(it.cor, -.62) + '"/>'; });
      /* parede externa: metade da frente (0..π) */
      var c2 = corte(a0, a1, 0, PI); if (c2) h += '<path d="' + parede(c2[0], c2[1], RX, RY) + '" fill="' + tom(it.cor, -.38) + '"/>';
      var o = arco(a0, a1, RX, RY, 0), i2 = arco(a0, a1, rx, ry, 0, 1);
      h += '<path d="M' + o.m[0].toFixed(2) + ' ' + o.m[1].toFixed(2) + o.a + 'L' + i2.m[0].toFixed(2) + ' ' + i2.m[1].toFixed(2) + i2.a + 'Z" fill="' + it.cor + '"/>';
      return { z: Math.sin(m), h: '<g class="pf-fat" style="--i:' + k + ';--ox:' + (Math.cos(m) * 5).toFixed(1) + 'px;--oy:' + (Math.sin(m) * 3).toFixed(1) + 'px" data-tip="' +
        esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '">' + h + '</g>' };
    });
    /* sombra no chão + fatias de trás para a frente */
    return '<ellipse cx="' + cx + '" cy="' + (cy + P + 4) + '" rx="' + (RX + 2) + '" ry="' + (RY * .8) + '" fill="#000" opacity=".28"/>' +
      fat.sort(function (a, b) { return a.z - b.z; }).map(function (x) { return x.h; }).join('');
  }

  /* ---------- rosca ---------- */
  function rosca(el, cfg) {
    /* cfg: { itens:[{nome,cor,v}], fmt(v), centro, centroSub } */
    var tot = cfg.itens.reduce(function (a, i) { return a + i.v; }, 0) || 1, ac = 0, C = 2 * Math.PI * 38;
    var arcos = cfg.itens.map(function (it) {
      var f = it.v / tot, s = '<circle class="pf-arco" cx="50" cy="50" r="38" fill="none" stroke="' + it.cor + '" stroke-width="12" ' +
        'stroke-dasharray="' + (f * C - 1.2).toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-ac * C).toFixed(2) + '" transform="rotate(-90 50 50)" ' +
        'data-tip="' + esc('<div class="h">' + it.nome + '</div>' + linhaTip(it.cor, 'Valor', cfg.fmt(it.v)) + linhaTip(it.cor, 'Participação', n(f * 100, 1) + '%')) + '"/>';
      ac += f; return s;
    }).join('');
    var lst = cfg.itens.map(function (it) {
      return '<div class="pf-lin" style="--c:' + it.cor + '"><div class="nm"><span class="pf-st" style="--c:' + it.cor + ';border:0;padding:0">' + esc(it.nome) + '</span></div>' +
        '<div class="pf-trilho"><i style="width:' + (it.v / tot * 100).toFixed(1) + '%"></i></div><div class="vl">' + n(it.v / tot * 100, 1) + '%</div></div>';
    }).join('');
    if (cfg.d3 !== false) arcos = rosca3d(cfg.itens, tot, cfg.fmt);
    set(el, '<div class="pf-rosca' + (cfg.d3 !== false ? ' d3' : '') + '"><div class="g">' + (cfg.d3 !== false ? '<svg viewBox="0 0 120 84">' + arcos :
      '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="12"/>' + arcos) + '</svg>' +
      '<div class="c"><b>' + cfg.centro + '</b><span>' + esc(cfg.centroSub || '') + '</span></div></div><div class="pf-lista lst">' + lst + '</div></div>');
  }

  /* ---------- barras horizontais paginadas ---------- */
  function ranking(id, itens, porPag, fmt) {
    var el = corpo(id), max = Math.max.apply(null, itens.map(function (i) { return i.v; }).concat([1]));
    paginar(id, itens.length, porPag, function (a, b) {
      var h = '';
      for (var i = a; i < b; i++) {
        var it = itens[i], cor = it.cor || '#38a5f0';
        h += '<div class="pf-lin" style="--c:' + cor + '" data-tip="' + esc('<div class="h">' + it.nome + '</div>' + (it.tip || linhaTip(cor, 'Valor', fmt(it.v)))) + '">' +
          '<div class="nm">' + esc(it.nome) + (it.det ? '<span>' + esc(it.det) + '</span>' : '') + '</div>' +
          '<div class="pf-trilho"><i style="width:' + (it.v / max * 100).toFixed(1) + '%"></i></div><div class="vl">' + fmt(it.v) + '</div></div>';
      }
      for (; i < a + porPag; i++) h += '<div class="pf-lin" style="visibility:hidden"></div>';
      set(el, '<div class="pf-lista">' + h + '</div>');
    });
  }

  /* ---------- tabela paginada ---------- */
  function tabela(id, cab, linhasTab, porPag) {
    var el = corpo(id);
    /* só a coluna de texto mais longo quebra linha; as outras (status, host, números) ficam inteiras */
    var media = cab.map(function (_, j) {
      return linhasTab.reduce(function (s, l) { return s + String(l[j]).replace(/<[^>]*>/g, '').length; }, 0) / (linhasTab.length || 1);
    });
    var solta = media.indexOf(Math.max.apply(null, media));
    function td(c, j) { return '<td' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</td>'; }
    var thead = '<thead><tr>' + cab.map(function (c, j) { return '<th' + (j === solta ? ' class="pf-solto"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
    var bl = bloco(id);
    bl.__tabArgs = [id, cab, linhasTab, porPag];
    /* com paginação não tem rolagem: a página mostra só as linhas que cabem no bloco (no celular o bloco cresce, fica o padrão) */
    function cabem() {
      if ((window.matchMedia && matchMedia('(max-width: 760px)').matches) || linhasTab.length < 2) return porPag;
      var H = el.clientHeight; if (!H) return porPag;
      var mk = function (k) { var h = '<table class="pf-tab" style="height:auto">' + thead; for (var i = 0; i < k; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>'; return h + '</tbody></table>'; };
      el.innerHTML = mk(1); var h1 = el.firstChild.offsetHeight;
      el.innerHTML = mk(2); var rh = el.firstChild.offsetHeight - h1;
      el.__h = null;   /* o set() abaixo precisa redesenhar depois da medição */
      if (rh <= 0) return porPag;
      return Math.max(1, Math.floor((H - (h1 - rh) - 2) / rh));
    }
    porPag = cabem();
    if (!bl.__roTab && window.ResizeObserver) {
      var ult = '', tm;
      bl.__roTab = new ResizeObserver(function () {
        var t = el.clientWidth + 'x' + el.clientHeight; if (t === ult) return; ult = t;
        clearTimeout(tm); tm = setTimeout(function () { tabela.apply(null, bl.__tabArgs); }, 120);
      });
      bl.__roTab.observe(el);
    }
    paginar(id, linhasTab.length, porPag, function (a, b) {
      var h = '<table class="pf-tab">' + thead;
      for (var i = a; i < b; i++) h += '<tr>' + linhasTab[i].map(td).join('') + '</tr>';
      for (; i < a + porPag; i++) h += '<tr style="visibility:hidden">' + cab.map(function () { return '<td>&nbsp;<span>&nbsp;</span></td>'; }).join('') + '</tr>';
      set(el, h + '</tbody></table>');
    });
  }

  function status(rot, cor, extra) { return '<span class="pf-st ' + (extra || '') + '" style="--c:' + cor + '">' + esc(rot) + '</span>'; }
  function spark(y, cor, max) {
    var mx = max || Math.max.apply(null, y) * 1.1 || 1, N = y.length;
    var d = y.map(function (v, i) { return (i ? 'L' : 'M') + (i * 100 / (N - 1)).toFixed(1) + ' ' + (30 - v / mx * 28).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="' + d + ' L100 30 L0 30Z" fill="' + cor + '" opacity=".15"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
  }
  function cor3(val, at, cr) { return val >= cr ? '#ef4444' : val >= at ? '#facc15' : '#22c55e'; }

  return { agora: agora, link: link, f: f, chips: chips, $: $, $$: $$, set: set, txt: txt, esc: esc, n: n, brl: brl, curto: curto, bits: bits, hhmm: hhmm, clamp: clamp,
    hash: hash, onda: onda, ruido: ruido, diurno: diurno, v: v, seed: seed, minLocal: minLocal, janela: janela,
    ico: ico, modal: modal, montar: montar, kpi: kpi, corpo: corpo, bloco: bloco, paginar: paginar, linhas: linhas,
    rosca: rosca, ranking: ranking, tabela: tabela, status: status, spark: spark, cor3: cor3, linhaTip: linhaTip,
    mostraTip: mostraTip, escondeTip: escondeTip, tom: tom, caixa: caixa, ligaTips: ligaTips };
})();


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

  }
};
