# Dashboards Grafana do portfólio

Quatro dashboards de monitoramento e um MENU, cada uma feita num único painel
**HTML Graphics** (`gapit-htmlgraphics-panel`) com HTML, CSS e JavaScript próprios.
Os gráficos são SVG desenhados à mão, sem biblioteca de gráficos. Todos os dados são simulados
e gerados no navegador de forma determinística: o mesmo minuto sempre gera o mesmo valor.

| Painel | Arquivo | O que mostra |
|---|---|---|
| MENU | `src/menu.js` | Home com atalho para cada painel |
| Servidores | `src/servidores.js` | CPU, memória, disco, alertas, cartões por host com modal de detalhe |
| Rede | `src/rede.js` | Tráfego de entrada e saída, latência por destino, equipamentos e interfaces |
| Vendas | `src/vendas.js` | Faturamento por hora com comparação, categorias, produtos e pedidos |
| Tokens de IA | `src/tokens.js` | Tokens, cache, custo estimado por modelo e projeto, últimas requisições |

`src/kit.css` e `src/kit.js` são o kit compartilhado: cabeçalho, KPIs, gráficos de linha e barra,
rosca, rankings, tabelas paginadas, tooltip e modal.

## Como gerar

```bash
node grafana/build.js
```

O comando gera `grafana/dashboards/<PASTA>/<uid>.json`, que pode ser importado em qualquer
Grafana 10 ou superior com o plugin HTML Graphics instalado e `disable_sanitize_html = true`.
A fonte de dados é TestData (uid `testdata`) e serve só para disparar o refresh.

Para ver um horário específico, use um intervalo absoluto: o "agora" do painel é o fim do
intervalo de tempo do Grafana.
