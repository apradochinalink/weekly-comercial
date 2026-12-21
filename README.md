# Weekly Comercial × Sourcing — espelho

Espelho da Weekly Comercial × Sourcing da China Link (artefato no Claude).

- `pagina/index.html`: código da página da Weekly
- `dados/tarefas.json`: tarefas ativas do Sourcing (cópia do Painel do Sourcing)
- `dados/atribuicoes_comercial.csv`: comercial identificado nas tasks sem comercial
- `dados/times_comercial.csv`: mapa dos times comerciais (supervisor, carteira)
- `dados/viabilidade.csv`: fila de viabilidade (fila-viabilidade)
- `ESPELHO.json`: data/hora e origem da última atualização

Atualizado pela tarefa agendada "Weekly Comercial — atualização após o espelho" (dias úteis, 07h31 e 13h31).

## Página publicada
`index.html` (raiz) é a Weekly em versão estática (somente leitura), gerada por `python3 web/build.py` a partir de `pagina/index.html` + `web/shim.js` + `web/d3.min.js`. Lê os arquivos de `dados/`. As atas são exibidas, mas só se registram no artefato original no Claude.
Link: https://apradochinalink.github.io/weekly-comercial/
