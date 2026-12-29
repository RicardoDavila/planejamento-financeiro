# E06.01 — diagnóstico 16-A do Fluxo de Caixa

Referência: Plano Executivo página 11; Anexo Técnico páginas 24–27, itens 16-A–H. Base V5.1.111. Item 16-A concluído; E06.01 permanece em andamento, com 16-B como próximo item. Esta entrega registra análise, sem modificar o aplicativo, os dados ou a versão.

## Mapa e contratos existentes

A tela principal está em Análise Financeira → 02 — Fluxo de caixa: entradas, saídas e momento. `automacao/analise_financeira.js` monta controles, indicadores, gráfico, tabela textual e acesso às pendências. `automacao/analise_financeira_core.js` fornece o modelo canônico em centavos, datas efetivas, agrupamentos, abertura informada e totais. `automacao/previsao_financeira.js` fornece a previsão compartilhada com o Dashboard. `automacao/relatorios_pessoais.js` gera os relatórios canônicos.

O bloco legado `pf-cashflow-report` nos três HTMLs mantém contratos próprios de vencimento, realização e hipóteses. Comparações devem usar critérios equivalentes; diferenças de escopo não autorizam substituir os cálculos oficiais. Preservar transferências, aportes, filtros, pagamentos inferidos e datas efetivas. Abertura informada não equivale a saldo bancário conciliado. Filtros de conteúdo podem impedir saldo comparável; não inventar abertura.

## Diagnóstico e plano mínimo

| Item | Situação encontrada e ação prevista |
| --- | --- |
| 16-B / E06.01 | Título e rótulos técnicos; três indicadores atuais. Datas De/Até estão dentro do formulário avançado oculto. Simplificar nomes e manter datas/agrupamento acessíveis, com opções técnicas recolhidas. Reutilizar formulário, IDs, persistência e eventos existentes; evitar campos duplicados e alteração global de filtros de outras telas. Reunir explicações na metodologia existente, mantendo alertas relevantes visíveis. |
| 16-C–D / E06.02 | Reorganizar em cinco indicadores e adaptar o gráfico ao período. Núcleo já separa despesas e investimentos. Ausência de registros produz grupos com zero aritmético: distinguir visualmente ausência de dados de ausência comprovada de movimento, sem alterar a matemática oficial. |
| 16-E–F / E06.03 | Já existem tabela textual recolhida e acessos a recebimentos atrasados/contas a pagar. Reutilizar tabela para saldos inicial/final por grupo, sem somar saldos; preservar cronologia e semanas de segunda a domingo. Complementar quantidade, valor e próximo vencimento pelas fontes existentes. |
| 16-G–H / E06.04 | Previsão 30/60/90 existe, mas inicia recolhida; cada horizonte destaca movimento líquido. Abrir por padrão e apresentar as quatro informações previstas no anexo, preservando cenários e fonte de saldo. Conferir acessibilidade, celular, temas e impressão após as alterações visuais. Não somar horizontes cumulativos nem tratar previsão como realizado. |

Não criar novo cadastro de saldo, banco de dados, tabela financeira ou cálculo paralelo. Manter paleta, fontes, ícones e layout original. Executar os itens na ordem do roteiro, sem antecipar nesta análise as mudanças de etapas posteriores.

## Validação desta análise

Quatro comandos Node passaram: `test_fluxo_caixa_relatorio.cjs`, `test_fluxo_caixa.cjs`, `test_relatorios_conciliacao.cjs` e `test_caixa_ajustes_finais.cjs`. O verificador de recursos aprovados passou.

Massa exclusivamente fictícia no modelo real: abertura R$ 10.000, entradas R$ 8.000, despesas R$ 5.500 e investimentos R$ 1.000 resultam em R$ 1.500 e fechamento R$ 11.500. Agrupamentos diário, semanal e mensal e valores do relatório concordam. Abertura ausente ou incompatível permanece nula; entradas da função permanecem intactas. Confirmado que a previsão inicia recolhida e que um período sem registros ainda gera um grupo aritmético.

Os hashes de todos os arquivos de execução registrados no fechamento E05.04 permanecem iguais. A suíte completa de 338 testes e a geração oficial pertencem ao fechamento anterior; não foram repetidas nesta análise sem alteração executável. Nenhum teste visual nativo, aparelho físico ou sincronização real foi realizado nesta rodada. Após editar a interface, realizar verificações de tela e de geração pertinentes.

## Entrega e retomada

Nenhuma atualização do aplicativo precisa ser enviada ao GitHub ou restaurada. Não houve publicação. Próximo: 16-B da E06.01, Executivo página 11 e Anexo páginas 24–25, com a simplificação dos rótulos e controles conforme este diagnóstico. A E06.01 só estará concluída após essa implementação e validação.
