# Mapa de integração — Etapas 01-A, 01-B e proposta 01-C

Estado atual: V5.1.79 implementa correção individual explícita na auditoria com janela única, diário durável, backup e recuperação antes do carregamento. Exclusão/desfazer e QA real permanecem pendentes.

## Registro histórico da 01-A

As seções até “Triagem 01-B” registram a primeira rodada; limitações e encaminhamentos daquela rodada são preservados como histórico.

## Escopo e base

Solicitação: começar pelo plano PDF fornecido. Executada somente 01-A: leitura do código e inventário documental. Nenhuma fonte oficial foi escolhida, nenhum defeito financeiro foi declarado e nenhuma correção foi aplicada.

Base recebida: `planejamento-financeiro-main08 12 2026 as 14 16.zip`, da Área de Trabalho do usuário. A cópia de trabalho está em `work/projeto/planejamento-financeiro-main`. Todas as referências abaixo são relativas a essa raiz e suas linhas referem-se à cópia recebida.

Plano: `C:/Users/Ricardo Davila/OneDrive/Área de Trabalho/Plano_Codex_Integracao_Primordial_13_Etapas.pdf`, especialmente a primeira página (01-A) e a seção Etapa 02 (nove grupos). Anexos A–H não localizados no ZIP; não são necessários para este inventário inicial e deverão ser fornecidos antes das etapas que dependem deles.

`AGENTS.md` lido. `automacao/recursos_aprovados.json` consultado como contrato existente. Não havia `docs/mapa_integracao.md` nem diário de progresso no ZIP. Para respeitar a exceção de 01-A (única documentação autorizada), o andamento desta rodada fica neste mapa; não foi criado um segundo diário.

### Identidade da versão

- `version.json:2`: V5.1.19; notas desse arquivo citam uma etapa 35 anterior.
- `automacao/versao_publicacao.json:2`: V5.1.58.
- `automacao/gerar.py:19`: `versao_publicacao()` lê o segundo arquivo para gerar a publicação.
- Confirmado: metadados diferentes coexistem no ZIP. Não verificado: versão efetivamente publicada, commit mais recente e equivalência com GitHub. O ZIP é a base fornecida desta rodada; não se afirma que seja o último estado remoto.
- As numerações históricas “Etapa39/41” em comentários não comprovam conclusão das etapas 01–13 do novo plano.

## Legenda

**Confirmado**: função/campo observado no código; não implica validação em execução. **Não localizado**: não encontrado nas fontes inspecionadas. **Não verificado**: requer rastreamento adicional, massa fictícia, execução ou decisão posterior. Não se infere ausência global de um recurso a partir de uma busca limitada.

## Fontes, campos e persistência

| Informação | Fonte e função observadas | Arquivo / linha | Consumidores e limites |
|---|---|---|---|
| Lançamentos | `transacoes`, `carregarTransacoes()`, `normalizarTransacoes()` | `index.html:3708`, `:3741`, `:3786` | Tabela, painéis, Dashboard, análise, gráficos e relatórios; base lida, não executada |
| Campos transacionais | `id`, `tipo`, `valor`, `categoria` (Rubrica), `subItem`, `descricao`, `vencimento`, `dataPg`, `status`, `tipoPessoa`; análise também lê conta, natureza e transferência | `automacao/dashboard_pessoal.js:8`, `:14`; `automacao/analise_financeira_core.js:11` e `:12` | Contas aceitam aliases `contaBancaria`, `conta`, `bankAccount`; disponibilidade desses campos nos registros reais não verificada |
| Banco local | `CHAVE_BANCO_MESTRE`, cópia mensal; `salvarLocalStorage()` | `index.html:3541`, `:3547`, `:4963` | Escrita normaliza e agenda sincronização; cópia mensal existe por compatibilidade, não se classifica automaticamente como cadastro duplicado |
| Rubricas e Sub-Itens | `getRubricasCadastradas()`, `getSubItensCadastrados()`, catálogo de referências | `index.html:3841`, `:3849`, `:3948` | Cadastros, seletores, filtros e sincronização; composição inclui referências, lançamentos e extras/ocultos |
| Planejamento pessoal | `defaultPlan()`, `validatePlan()`: settings, openings, budgets, snapshots, debts, goals, quickWins, trash | `automacao/analise_financeira_core.js:13` e `:19` | Orçamentos, saldos iniciais, patrimônio, dívidas, metas e sugestões; valores financeiros em centavos |
| Persistência do planejamento | `indexedStore()`, `read()`, `change()`, `upsert()`, `remove()`, `undo()` | `automacao/planejamento_pessoal_store.js:7` | IndexedDB `pf-planejamento-pessoal-v1`, store `plans`, por owner e revisão; transação local e verificação de edição concorrente no código |
| Reserva informada | `PFEmergencyReserve.read/save/receive`, reserve e months | `automacao/reserva_emergencia.js:3`, `:11`, `:13` | Chave local `pf_reserva_emergencia_v1_<owner>`; extensão do pacote de nuvem; Dashboard lê em `dashboard_pessoal.js:103` |
| Reserva em metas | `goals` com kind reserve, current, target, deadline; modelo soma current das metas do escopo | `automacao/analise_financeira_core.js`, `validatePlan()` e `model()` | Análise/Meu Planejamento Financeiro; não demonstrada equivalência semântica com reserva informada |
| Cenários | `scenario`, `quickSavings`, respostas do guia | `automacao/analise_financeira.js:115`, `:124`; `automacao/assistente_planejamento.js:68` | Estimativas em sessão, separadas das fichas e dos lançamentos; cenário adotado do Dashboard exige cálculo confirmado |
| Taxas | `PFOfficialRates`, `PFFixedIncome.annualRate/calculate` | `automacao/indices_oficiais.js:20`, `:22`; `automacao/renda_fixa.js:18`, `:28` | Cache/atualização e simulador; atualidade das taxas não consultada nesta rodada |

## Inventário dos nove grupos do futuro quadro

| Grupo do plano | Fonte → função → arquivo → consumidores encontrados | Situação nesta rodada |
|---|---|---|
| 02.1 Receitas | `transacoes` → `PFPersonalMath.model()` → `automacao/dashboard_pessoal.js:13` → Dashboard: plannedIncome, income, pending, overdue; `PFAnalysisMath.totals/model()` → análise; `PFPeriodReport.select/metrics()` → `automacao/resumo_periodo.js:11` → relatório por período | Confirmadas visões previstas/recebidas/pendentes. Partição uniforme vencidas/hoje/futuras e contagem por ID em todos os consumidores: não verificadas |
| 02.2 Despesas | `transacoes` → `model()` → `dashboard_pessoal.js:13` → totalExpense/expense; núcleo de análise → payables, pending, categories; painel → `indicators()` → `automacao/painel_lancamentos.js:10`; relatório por período → payable/paidExpense | Fontes existentes confirmadas; regra comum de saldo parcial e comparabilidade entre datas: não verificadas |
| 02.3 Investimentos | `tipo === Investimentos` → `totals()`/`model()` → `analise_financeira_core.js` e Dashboard → aportes; `resumo_periodo.js:11` separa previstos/realizados | Tipo transacional observado. Classificação completa por Rubrica e tratamento consolidado de transferências: a confirmar, sem reclassificar |
| 02.4 Custo financeiro | Campos categoria/subItem/descricao → `category()` → `dashboard_pessoal.js:12` → financial/financialTotal e Perspectiva Pessoal | Classificação textual inclui juros, encargos, tarifa bancária, custo financeiro e multa financeira. Desmembramento confiável em quatro componentes: não localizado nessa função. Esses itens já são subconjunto das despesas |
| 02.5 Reserva e progresso | Reserva informada → `PFEmergencyReserve.read()` → `reserva_emergencia.js` → Dashboard; metas/settings/essenciais → `PFAnalysisMath.model()` → análise e planejamento | Fontes distintas confirmadas. `reserve/months` não contém movimentos individuais; metas têm saldo current e alvo target. Histórico de adicionais realizados e valor mensal planejado específicos da reserva: não localizados nas estruturas inspecionadas |
| 02.6 Perspectiva pessoal | Lançamentos → `category()/source()/model()` → `dashboard_pessoal.js:10` e `:13` → essenciais, fontes de renda e custos; `investmentSections()` → `analise_financeira.js:124` → economias simuladas | Dashboard usa heurística textual; núcleo de análise lê essentialRubrics do planejamento. Economia em quickSavings/quickWins é estimativa; ainda não é indicador automático elegível do novo Card 01 |
| 02.7 Resumo financeiro | Lançamentos → `totals()` → núcleo: surplus, result, saving; Dashboard `model()` → result/saving; `PFPeriodReport.metrics()` → saldos previstos/realizados | Fórmulas e identidades precisam ser contratadas na 01-C: núcleo distingue receitas−despesas e receitas−despesas−investimentos; não se declara divergência numérica sem mesmo recorte e conceito. Contagem única por ID não validada |
| 02.8 Fluxo de caixa | Planejamento.openings + lançamentos → `model()/cashFlow()` → `analise_financeira_core.js` → análise; `cashSnapshot/cashData/cashReport()` → `relatorios_pessoais.js:175` → relatório; `PFCashForecast` → `previsao_financeira.js` → Dashboard/análise | Há abertura, movimento, acumulado, projeções e cenários separados. Dashboard acumula movimento a partir de zero. Equivalência com saldo de abertura e horizonte projetado exige contrato, não soma automática |
| 02.9 Atenção e próximo passo | Modelo → insights → núcleo; `analyze()/priorities()` → `automacao/dashboard_revisao.js:9`, `:44`; `expensePatterns()/cashForecast()` → núcleo → detectores/previsão | Regras locais observadas para pendências, orçamento, despesas e caixa. Prioridade, limiares comuns e reconciliação com os nove grupos não verificados |

Os nove grupos acima são o inventário solicitado pelo plano; não representam nove grupos novos já implementados. Os cards atuais do Dashboard estão definidos em `automacao/dashboard_pessoal.js:71` e têm outra organização.

## Outros módulos e cadeia de consumo

| Módulo | Entrada, funções e arquivos | Atualização / observação |
|---|---|---|
| Lançamentos e edição | `getFilteredTransactions()` (`index.html:5857`), `renderTable()` (`:6030`), `atualizarCampoInline()` (`:5896`), `salvarLancamento()` (`:6223`), `excluirLancamento()` (`:6273`) | Caminhos de escrita identificados apenas para inventário; não acionados |
| Painéis principal e móvel | `atualizarPainelGerencial()` (`index.html:5052`), `atualizarDashboardMobileV40()` (`:5143`), `automacao/desktop_aprovado.js`: `desktopModel/currentModel/renderPage` | Desktop também possui wrappers; inspeção estática do HTML nativo não prova o comportamento final de todos os wrappers |
| Dashboard Pessoal | `PFPersonalMath.model`, `PFPersonalReview.analyze`, `PFPersonalDashboard.reportContext/refresh` | `dashboard_pessoal.js:179` observa estado a cada 700 ms; classe, pessoa e formulários também geram renderização |
| Análise financeira | `PFAnalysisMath.model` → `summary/cashSection/categories/budgetSection/wealth/debts/goalsSection/insights` em `analise_financeira.js:42` em diante | Carrega fichas em `loadPlan()` (:29); salva via `save()` (:30); atualização periódica 800 ms (:168) |
| Gráficos e evoluções | `automacao/graficos_visao_geral.js:17` model; `graficos_evolucoes.js:7` model; `graficos_comparativos.js`, `graficos_percentuais.js`, `graficos_interativos.js`; `graficos.html` e cópias | Funções próprias localizadas; reconciliação fórmula a fórmula é trabalho posterior, não atestada |
| Relatórios/PDF/impressão | `reportContext/resolveContext/managerialData/dashboardSummaryData/cashData/analysisData` em `automacao/relatorios_pessoais.js:8`; `PFPeriodReport` em `resumo_periodo.js` | Consumidores recebem contexto e calculador da origem; saídas não foram geradas. Preservar modos Resumido/Completo |
| Auditoria/conferência | `automacao/conferencia_banco.js:7` compare; qualidade de `PFAnalysisMath.model`; revisão do Dashboard | Base completa versus filtrada e política de bloqueio não foram validadas em execução |
| Assistentes | `assistente_planejamento.js` (guia local de dez passos), `assistente_consultas.js`, `assistente_respostas.js`, `assistente_janela.js` | Guia usa respostas de sessão; funções de consulta e IA do cabeçalho são superfícies distintas. Nenhuma IA externa foi acionada |
| Calendário e calculadora | `index.html:7372` abrirCalendarioFinanceiro; `:7390` renderCalendarioV45; `:7420` detalhes; recursos existentes na interface | Apenas localização inicial; integração transversal e comportamento móvel reservados à etapa 13 |
| Notas | `notas_core.js`, `notas_ui.js`, `notas_privadas.js`, `notas_supabase.sql` | Domínio separado das finanças conforme AGENTS; conteúdo privado não lido nem incluído |
| Empacotamento | `automacao/aplicar_dashboard.py:44`, `:58` embute módulos; `gerar.py:53` generate | Alvos do app: index.html, distribuicao/app.html e teste-gemini/app.html; outros HTMLs são entradas, gráficos ou demonstrações. Não regenerados |

## Filtros e critérios temporais observados

1. Tabela nativa: tipo, Rubrica, Sub-Item, buscas e intervalo por vencimento; PFPersonScope e PFMonthSelection; atalho atrasados seleciona despesa sem dataPg anterior a hoje (`index.html:5857`).
2. Dashboard: filtro próprio com pessoa, tipo, Rubrica, Sub-Item, busca, intervalo/meses e overdue; model usa dataPg válida ou vencimento. Previstos usam vencimento. `paid()` considera presença de dataPg ou determinados status (`dashboard_pessoal.js:8`).
3. Análise: acrescenta conta, status, mínimo/máximo, basis realizado/previsto, excludeTransfers e autofiltros (`analise_financeira.js:22`; núcleo: accepts/matches/chosen). Realizado tem corte até hoje. O núcleo usa dataPg válida ou fallback em vencimento para status liquidado.
4. Relatório por período: realizado exige dataPg válida e até hoje, sem presumir vencimento; previsão usa vencimento; cancelados/excluídos são filtrados (`resumo_periodo.js:10–14`).
5. Datas: `obterDataLocalISO()` existe no HTML; funções puras do núcleo usam dias ISO e operações ao meio-dia UTC. Fuso efetivo em todos os módulos e atualização na virada do dia: não verificados.
6. Identidade: realizado, previsto, patrimônio (snapshots/goals) e simulação (futureValue, cenários, guia) estão presentes. Não unificar sem revisar escopo e semântica.
7. Dinheiro: Dashboard e núcleo trabalham em centavos; algumas funções da tabela retornam reais após acumular centavos. Arredondamento comum e tratamento de ausências ainda precisam de contrato.

## Persistência, sincronização e atualização

- HTML: banco mestre, cópia mensal, histórico, lixeira e backup; importação/restauração e edição existentes. Leitura de `carregarTransacoes()` mostra que abrir o app pode gravar armazenamento e migrar chave mensal; por isso o app não foi aberto nesta rodada.
- `coletarPacoteNuvem()` (`index.html:4674`) inclui transações e cadastros; `aplicarPacoteNuvem()` (:4692) recebe e normaliza; salvar/carregar/agendar estão em :4711, :4743 e :4789.
- Reserva adiciona campo reserva_emergencia ao pacote em `reserva_emergencia.js:26`. Planejamento tem store local próprio e exportação JSON em `analise_financeira.js:151`; não foi localizado nesse coletor um envio das fichas do IndexedDB.
- `sincronizacao_automatica.js` registra verificações em visibilitychange, online e focus; `recuperacao_nuvem.js` e `recuperacao_celular.js` existem. Bloqueios reais contra conflitos, falha parcial e repetição exigem testes isolados posteriores.
- Distribuição usa adaptação/isolamento de armazenamento pelo gerador. Não foram lidos armazenamento do navegador, sessões, bancos pessoais ou Supabase.

## Limitações e encaminhamento

- Confirmado: pontos de origem e consumo acima existem. Não verificados: igualdade numérica entre módulos, persistência após recarga, sincronização PC/celular, offline, concorrência real, pagamentos parciais, estornos, exclusões, transferência consolidada e contagem por ID em todos os totais.
- Não foi executada a triagem 01-B nem escolhido contrato 01-C. Diferenças de implementação são pistas de rastreamento, não diagnóstico de defeito nem autorização para correção.
- Não foi gerada publicação, nem executada suíte completa ou app, pois 01-A é somente inventário estático. Nenhum recurso novo do app foi criado.
- Próxima rodada proposta: 01-B, triagem somente leitura das diferenças de critérios já localizadas, com evidências e classificação; depende da aprovação solicitada pelo plano. Não é necessário enviar dados reais.

## Verificação desta entrega

Comparação binária de todos os arquivos extraídos com os respectivos membros do ZIP: nenhuma diferença antes da criação deste mapa. Após a documentação, a única adição permitida ao projeto é `docs/mapa_integracao.md`. Verificação final registra contagem e hashes abaixo. A cópia em outputs/docs serve para leitura nesta conversa e contém o mesmo texto.

- Arquivos originais verificados: 423.
- ZIP SHA-256: `bcac9125cba5567023048469ab540e66717fdd2d6343831f1f3343443daba308`.


## Triagem 01-B — resultados e evidências (registro histórico)

### Escopo autorizado e método

O usuário aprovou expressamente seguir para 01-B nesta conversa. Esta rodada compara somente os pontos preliminares do mapa, sem repetir uma auditoria completa, escolher a fonte oficial, corrigir fontes ou gerar HTMLs.

Executadas 18 verificações focadas das funções existentes, com registros inteiramente fictícios em VM do Node. O aplicativo, o navegador, IndexedDB e Supabase não foram abertos. Rede e gravações de armazenamento foram substituídas por funções que lançam erro. A leitura de reserva usou um objeto fictício de armazenamento somente leitura. O script escreve apenas o resultado de diagnóstico em work/. As funções não alteraram as massas, filtros ou planos testados (comparação antes/depois em cada um dos 17 casos transacionais/de planejamento).

Referência: 08/12/2026; intervalo padrão 01–31/12/2026, pessoa/conta Todas, sem busca ou filtro de conteúdo, realizado por pagamento, transferências inicialmente incluídas. Exceções estão explicitadas em cada linha. Os resultados monetários do arquivo JSON estão em centavos; a tabela abaixo usa reais. Nenhum valor A × B veio de dados pessoais.

Módulos carregados: meses_multiplos.js, analise_financeira_core.js, dashboard_revisao.js, dashboard_pessoal.js, graficos_visao_geral.js, resumo_periodo.js e reserva_emergencia.js. Código de UI não foi instalado: não havia document na VM. Limite de execução por módulo: 3 segundos.

Também foi conferido que os seis blocos financeiros correspondentes às fontes de Dashboard, análise, gráficos, revisão, reserva e relatório por período são idênticos às fontes nos três HTMLs do aplicativo recebido: index.html, distribuicao/app.html e teste-gemini/app.html (18 comparações estáticas). Isso liga a prova das funções aos blocos recebidos, sem atestar renderização ou execução no navegador.

**Resultado:** 18/18 verificações reproduziram os resultados previstos para a triagem; esse número inclui a reprodução de falhas e não significa que o aplicativo esteja livre de erros. Classificação: 5 comportamentos corretos no recorte, 5 defeitos reproduzidos nos modelos e 8 decisões de contrato. A presença dos casos defeituosos na base real não foi investigada.

### Integrações corretas no recorte

| ID | Critério e valor A × B | Fonte/cadeia comprovada | Impacto e limite |
|---|---|---|---|
| B01 | Receita recebida R$ 10.000,00 e despesa paga R$ 5.600,00 coincidem no Dashboard, análise, gráficos e relatório. Previsão da despesa R$ 8.500,00; a pagar R$ 2.900,00 no relatório. Massa: uma receita paga de 10.000, despesa paga de 5.600 e despesas pendentes de 350/200/2.350, vencendo em 01/08/20 de dezembro | dashboard_pessoal.js:13–26; analise_financeira_core.js:34–35; graficos_visao_geral.js:17–34; resumo_periodo.js:11–14, todos em automacao/ | Reutilização de lançamentos funciona nesse caso válido, sem investimentos, dados inválidos ou datas futuras de liquidação; não é atestado universal |
| B15 | Um orçamento salvo com limite R$ 0,00 permanece um orçamento: quantidade 1, limite 0, percentual null | planejamento.budgets → analise_financeira_core.js:50 → budgetSection em analise_financeira.js:53 | Zero explícito é preservado; não dividir por zero |
| B16 | Ausência de orçamento retorna quantidade 0, e ausência de reserva retorna null; não se transforma em orçamento ou reserva zero | defaultPlan/model em analise_financeira_core.js:13, :50 e :54 | Distinção entre ausência e zero observada para essas fichas |
| B17 | Recebíveis fictícios: R$ 500,00 vencidos ontem + R$ 400,00 hoje + R$ 2.100,00 amanhã = R$ 3.000,00, sem sobreposição e com três registros | Dashboard model → dashboard_revisao.js:11 → overdue/dueToday/future; relatório confirma total a receber | Preservar partição estrita <, =, > da data de referência; só receitas foram comparadas nesta prova |
| B18 | R$ 2.000,00 iniciais + R$ 500,00 × 12 meses, taxa zero: R$ 8.000,00. Revisão e núcleo também coincidem com inicial zero | dashboard_revisao.js:22 delega a PFAnalysisMath.futureValue, analise_financeira_core.js:42 | Integração correta da fórmula compartilhada; não foi simulado rendimento de mercado nem alterado planejamento |

Os caminhos da tabela são relativos a automacao/, salvo indicação explícita.

### Defeitos comprovados nas funções — sem correção aplicada

A classificação abaixo prova comportamento do modelo com a entrada indicada. Não afirma que uma pessoa possua esses registros, nem que um fluxo da interface necessariamente permita criá-los. Para cada defeito há uma proposta de reaproveitamento, ainda sujeita à definição de contrato na 01-C.

| ID / prioridade | Mesma entrada, valor A × valor B e critérios | Causa e evidência | Fonte/regra sugerida para discussão; impacto |
|---|---|---|---|
| B02 / alta | Receita R$ 100,00 com vencimento e dataPg 20/12, hoje 08/12: recebido no Dashboard e gráficos R$ 100,00 × análise e relatório R$ 0,00 | Dashboard filtra apenas o intervalo em dashboard_pessoal.js:15–17; gráficos em graficos_visao_geral.js:19–25 também não cortam active em hoje. Núcleo corta em analise_financeira_core.js:34, relatório em resumo_periodo.js:13. Gráficos calculam end em :30 para séries semanais, mas não para os totais | Reutilizar um corte comum de realização até a referência local, já existente no núcleo/relatório. Hoje o realizado pode incluir liquidações futuras; não mudar os previstos por esse motivo |
| B03 / alta | Receita R$ 100,00, vencimento 02/12, status Pendente, dataPg `invalida`: Dashboard recebido R$ 100,00 e pendente R$ 0,00 × núcleo/relatório recebido R$ 0,00 e relatório a receber R$ 100,00 | Boolean(dataPg) em dashboard_pessoal.js:8 considera qualquer texto como liquidação; day() em :10 recua para vencimento. Núcleo paid() em analise_financeira_core.js:9 exige data válida ou status reconhecido | Reutilizar validação de data e regra comum de status. Não converter texto inválido em recebimento; apresentar inconsistência para revisão. Status liquidado sem data válida é caso separado B04 |
| B07 / alta, condicionada à entrada | Receita de R$ 100,00 com dataPg 02/12 e cancelado:true: Dashboard, análise e gráficos incluem R$ 100,00 × relatório por período exclui e retorna R$ 0,00 | Os três seletores não filtram o sinalizador; resumo_periodo.js:10 e :12 filtram explicitamente cancelado/excluido/deleted. normalizarTransacoes em index.html:3708 copia o objeto e preserva propriedades extras, sem exclusão por sinalizador nessa função | Candidata: regra de ativos do relatório por período, compartilhada antes das somas. Validar política histórica e caminhos de importação antes de implementar. Entrada cancelada pode inflar totais; nenhum registro real foi examinado |
| B08 / alta, condicionada à entrada | Três receitas, valores null, string vazia e zero, pagas em 02/12: Dashboard/núcleo contabilizam 3 registros de soma R$ 0,00 × relatório contabiliza 1 e marca 2 inválidos | Conversão Number(null)/Number('') produz zero em accepts/cents. Além disso, index.html:3718 normaliza item.valor com Number(item.valor) || 0, apagando a distinção ainda na carga. resumo_periodo.js:12 rejeita ausentes antes da conversão | Candidata: validação explícita anterior à normalização, preservando zero válido e indicando ausência. Impacto em contagens e qualidade; depois de ausente virar zero, os consumidores não recuperam a informação original sem evidência externa. Não migrar ou “corrigir” zeros existentes por presunção |
| B09 / alta, condicionada à entrada | Duas receitas de R$ 100,00 com o mesmo id: Dashboard, núcleo e relatório somam R$ 200,00/2 linhas × somente 1 identidade distinta; núcleo sinaliza um id repetido, mas mantém os dois na soma | dashboard_pessoal.js:17 e analise_financeira_core.js:35 somam linhas; qualidade em :57/:59 apenas informa duplicidade; relatório em resumo_periodo.js:11 usa os mesmos totais. normalizarTransacoes não consolida IDs já presentes | Não escolher silenciosamente uma versão. Propor bloquear/qualificar o indicador ambíguo e tratar conflito por identidade na fonte, com regra de contagem distinta na 01-C. R$ 100,00 é o valor de uma das linhas, não um total oficial escolhido. Mesmo defeito contratual aparece de modo uniforme em vários módulos |

### Decisões necessárias — diferenças não corrigidas automaticamente

| ID | Valor A × B, critério e fonte | Por que é decisão e fonte sugerida para a 01-C |
|---|---|---|
| B04 | Receita R$ 100,00 com status Recebido, sem dataPg, vencimento 02/12: Dashboard/núcleo realizado R$ 100,00 × relatório R$ 0,00 e 1 data ausente | O fallback por vencimento é explicitamente documentado e protegido no comportamento anterior: dashboard_revisao.js:32 e test_dashboard_pessoal.cjs. O relatório por período explicitamente exige data efetiva em resumo_periodo.js:13 e :25. Decidir se haverá realizado confirmado separado do inferido; não retirar fallback aprovado em silêncio |
| B05 | Receita R$ 1.000,00 vencendo 05/12 e recebida 30/11: previsto do Dashboard/relatório em dezembro R$ 1.000,00 × current da análise com basis previsto R$ 0,00 | chosen() em analise_financeira_core.js:34 usa data de pagamento de liquidados mesmo na base prevista; Dashboard registered em :25 usa vencimento. A análise pode representar fluxo híbrido de liquidações e pendências. Definir nomes e contratos de previsão por vencimento versus fluxo por data efetiva; não substituir um significado pelo outro |
| B06 | Receitas 10.000, despesas 8.500, investimentos 1.000: poupança do Dashboard 5% × análise 15%. Resultado após aportes é R$ 500,00 em ambos; saldo realizado do relatório antes de aportes R$ 1.500,00 | dashboard_pessoal.js:26/:120 inclui aportes na taxa; núcleo :35 exclui na taxa e analise_financeira.js:42 já rotula “antes de aportes”. São identidades distintas. Propor nomes explícitos e consumo compartilhado somente quando a identidade coincidir; não afirmar que um cálculo é aritmeticamente errado |
| B10 | Transferência interna recebida R$ 100,00 e excludeTransfers:true: Dashboard R$ 100,00 × análise/relatório R$ 0,00 | Dashboard não oferece esse controle e sua metodologia declara que transferências candidatas não são removidas automaticamente (dashboard_revisao.js:32). Núcleo aceita sinalizador explícito em :12/:32. Não são controles equivalentes hoje; aprovar regra consolidada e tratamento por conta sem reclassificar lançamentos |
| B11 | Massa fictícia de custo financeiro: juros 40 + multa 20 + tarifa bancária 35 + encargos 15 = R$ 110,00; despesas totais R$ 110,00 × heurística de custo financeiro R$ 90,00 | category() em dashboard_pessoal.js:12 reconhece “multa financeira”, mas não subItem “Multa”. A massa declara a natureza financeira, mas isso não comprova uma classificação existente no cadastro real. Definir fonte canônica por Rubrica/Sub-Item e status não classificado; não ampliar regex para toda ocorrência de multa. Nunca somar o custo novamente às despesas |
| B12 | Novembro fechado, despesa paga R$ 400,00 em Rubrica Diversos, explicitamente essencial em settings: essencial no Dashboard R$ 0,00 × essencial mensal na análise R$ 400,00 | Dashboard usa palavras-chave; análise usa essentialRubrics em analise_financeira_core.js:49. Nesta massa há um mês e os valores são comparáveis; em geral total de período não equivale a média mensal. Propor classificação explícita do cadastro/planejamento e critérios comuns para meses completos; preservar não classificados |
| B13 | Reserva fictícia no armazenamento da conta R$ 3.500,00 × soma das metas kind reserve R$ 5.000,00; meta da ficha R$ 15.000,00 × targetReserve derivada null sem essenciais suficientes | reserva_emergencia.js:11 e núcleo :53–54 mantêm fontes independentes. O formulário de metas guarda current/target; a meta operacional de reserva é derivada de essentialMonthly × reserveMonths. O plano aponta Meu Planejamento Financeiro como destino da fonte única, mas a escolha de campos, escopo, reconciliação e eventual migração precisa de aprovação; não eleger maior/mais recente ou somar os saldos |
| B14 | Busca “marcador exclusivo” existe somente em observacao de uma receita R$ 100,00: Dashboard R$ 0,00 × análise/relatório R$ 100,00 | Dashboard :14 busca descrição/categoria/subItem/fonte; núcleo accepts :32 inclui observacao. O placeholder do Dashboard não promete buscar observação. Aprovar conjunto de campos para filtros equivalentes ou manter nomes de busca distintos; não ignorar a diferença de escopo |

### Metadados e fontes de atualização

A triagem estática confirma: CURRENT_VERSION do index.html é V5.1.19; distribuicao/app.html e teste-gemini/app.html declaram V5.1.16; automacao/versao_publicacao.json declara V5.1.58. O gerador lê essa configuração e pode sobrescrever metadados na saída (gerar.py:19, :119, :121, :136, :151). **Decisão necessária:** definir qual estado deve ser entregue e confirmar base/commit quando houver atualização ou publicação autorizada. Não inferir defeito financeiro nem publicação desatualizada apenas com esses metadados. Nenhuma geração foi executada.

A inspeção de reserva/store mostra persistências distintas; não foi demonstrado conflito de dados real nem testado tráfego de fichas na nuvem. Não criar segunda base para solucionar a integração.

### Não verificado nesta triagem

| Tema | Lacuna que permanece | Próxima verificação necessária |
|---|---|---|
| Estado real e remoto | Nenhum dado pessoal, storage, sessão ou GitHub consultado | Confirmar estado remoto somente se pertinente e autorizado em rodada posterior |
| Pagamento parcial | Relação original/parcela/saldo e ID de pagamentos não rastreada | Definir contrato e usar massa 100/40/60 sem supor campos novos |
| Escritas e conflitos | Inclusão/edição/baixa/exclusão/restauração, falha parcial, recarga, offline, dupla confirmação | Validar em cópia isolada antes das etapas de escrita; não presumir segurança pela leitura |
| Transferência e estorno | Classificação completa, cancelamento histórico, sinal e escopo por conta | Aprovar glossário na 01-C e conferir funções afetadas |
| Reserva e adicionais | Movimentos individuais, aporte mensal destinado à reserva/investimento e histórico | Confirmar campos existentes; não inventar movimentos a partir de saldo consolidado |
| Calendário e fuso | Virada de dia, fuso efetivo, datas em PC/celular | Contrato de dia local antes da uniformização |
| Interface e relatórios | Renderização, acessibilidade, temas, mobile, impressão/PDF | Não executados porque esta rodada é triagem de leitura; planejar verificações ao alterar consumidores |
| Custos e alertas | Catálogo canônico, não classificados e limiares aprovados | Apresentar decisões na 01-C; nenhum limiar arbitrário criado |

### Próxima rodada proposta: 01-C, sem correção de código

1. Preparar contratos por indicador: identidade, fonte/função, escopo, campos de busca, data, status, composição, contagem, ausências e atualização.
2. Apresentar opções explícitas para B04–B06, B10–B14 e política de IDs conflitantes; confirmar fonte e campos da reserva sem migrar dados.
3. Priorizar proposta de primeiro lote 01-D pequeno, preferencialmente um indicador e dois consumidores. B02 e B03 são candidatos; não estão autorizados para implementação nesta rodada.
4. Reservar validação de escrita/sincronização e questões pendentes para seus contratos; não adiantar etapas 02–13.

A 01-C não foi iniciada. O plano determina “Nunca inicie a subetapa seguinte sozinho”; a aprovação da 01-B não aprova correções nem migração.

### Verificação e arquivos desta rodada

- Reprodução focada: `node work/triagem_01b.cjs`; diagnóstico em `work/triagem_01b_resultados.json` (materiais intermediários, fora das fontes).
- Checkpoint do mapa anterior em `work/checkpoints/01b/mapa_integracao_antes_01b.md`.
- Documentos do projeto: atualizado docs/mapa_integracao.md e criado docs/PROGRESSO_CODEX.md; cópias idênticas disponíveis em outputs/docs/.
- Os 423 arquivos originais do ZIP devem permanecer idênticos; verificação binária final feita após a documentação.
- Suíte completa e geração oficial não executadas: não houve mudança de código e o plano adotado reserva esses procedimentos para o encerramento. Esta entrega não é um pacote de publicação e não solicita envio ao GitHub.


## Proposta 01-C — fontes oficiais e contratos para aprovação

### Estado e alcance

Preparar a 01-C foi autorizado pelo usuário. Esta é uma **proposta documental**: nenhuma escolha semântica está aprovada apenas por ter sido redigida. Decisões serão registradas por ID/lote. Fontes recomendadas não substituem valores divergentes nem autorizam migração. As 18 reproduções de 01-B são evidência histórica; não foram repetidas sem mudança de código.

Os 36 contratos abaixo cobrem os nove grupos e consumidores atuais. Cada contrato informa identidade, fonte, função, arquivo, consumidores, permissões, data, filtros, status, composição, contagem, ausências, atualização e teste esperado. “A harmonizar”/“não localizado” indica lacuna, não API já existente. Não se propõem novos cadastros, bancos, tabelas, APIs ou IA externa.

### Glossário proposto

| ID | Regra recomendada para aprovação | Compatibilidade e pendência |
|---|---|---|
| G01 | Dia de referência YYYY-MM-DD em America/Sao_Paulo, comum aos consumidores da consulta. Vencimento/pagamento são dias de calendário, sem mudar o dia por conversão UTC. Recalcular pendências na virada do dia | Fuso vem do ambiente do usuário; app ainda pode usar dispositivo. Fixar o fuso é mudança pendente, fora do primeiro lote |
| G02 | Vencida=saldo em aberto com vencimento<hoje; hoje=igual; futura=maior. Data desconhecida é lacuna, fora das três partições | Preservar partição correta B17 e aplicar por identidade às demais obrigações |
| G03 | Previsto por vencimento; confirmado por pagamento/recebimento válido até hoje. Fluxo híbrido de liquidações+pendências tem identidade própria | B05 não autoriza trocar silenciosamente a identidade da análise. D-01 propõe só cortar recebimentos com data efetiva futura |
| G04 | Separar realizado confirmado e inferido por status/vencimento. Até aprovação específica, preservar fallback legado | B04 foi documentado/testado no comportamento aprovado. Não retirar fallback ou lançar baixa automaticamente |
| G05 | Parcial 100 com pagamento 40 e saldo 60: um ID de obrigação; pago e saldo distintos; eventos não somam original+pagamento como nova despesa | Vínculos existentes não verificados. Onde falta suporte, cálculo não confirmado; não inventar campo ou histórico |
| G06 | ID distinto por dono/escopo. Ausência ou conflito de versões torna o agregado afetado não confirmado; listar conflito e eventual subtotal validado identificado | Não somar todas nem usar última linha como regra tácita. Não apagar versões ou expor dados de outra conta |
| G07 | Excluir ativos cancelados/excluídos explicitamente reconhecidos; estorno mantém sinal e vínculo comprovado | Base candidata resumo_periodo.js:10. Semântica histórica a validar; negativo não é automaticamente inválido; estorno não é contado duas vezes |
| G08 | Investimentos são aportes separados de consumo. Transferências próprias explicitamente identificadas fora do consolidado; por conta mantêm entradas/saídas para conciliação | Não reclassificar por regex de descrição; conta individual e consolidado são identidades diferentes |
| G09 | Centavos inteiros seguros, preservar sinais, agregar antes de formatar; percentuais com duas casas só na exibição. Proposta de conversão decimal: metade afastada de zero na fronteira reais→centavos | Atual Math.round(Number(valor)*100) pode diferir em negativos/decimais. Mudança pendente com teste ±1,005; sem reescrever históricos |
| G10 | Banco vazio validamente carregado pode retornar 0/quantidade 0. Fonte ausente, falha de carga ou conta não autorizada não são banco vazio | Zeros existentes não viram ausências por presunção. B08 requer validação antes da normalização |
| G11 | Preservar filtros iniciais e explicitar escopo. Excluir receita/despesa necessária torna indicador composto não aplicável, sem remover filtro em silêncio | Exceções do plano: auditoria completa identificada, reserva/meta acumuladas, renda fixa independente. Denominador distinto de gráfico deve ter nome/escopo próprios |
| G12 | F1: conteúdo+vencimento/intervalo/períodos/máscaras. F2: período efetivo explícito e restrição de vencimento preservada quando ativa. F3: posições/limites por dono/conta/pessoa e data/mês próprios. F4: cenário por adoção explícita. F5: alertas herdam origem | Não reinterpretar controle Vencimento como Pagamento. Se houver dois eixos, informá-los. Eventual controle adicional precisa aprovação de UI; D-01 não muda filtros |
| G13 | Busca comum proposta: descrição/Rubrica/Sub-Item. Observação e cliente/fonte como opções explícitas; mesmos campos ao comparar consumidores; normalizar caixa/acentos só na busca | B14 tem escopos diferentes hoje; harmonização depende de aprovação, sem modificar texto cadastrado |
| G14 | Classificação explícita confiável no cadastro; manter Não classificado. Fora de essentialRubrics não comprova não essencial. Juros/assinaturas são subconjuntos sem soma adicional | Catálogo suficiente para todas as naturezas não foi localizado; não substituir por regex mais ampla |
| G15 | Comparar períodos equivalentes; mês parcial identificado e comparado por dias equivalentes. Base anterior 0→Sem base. Médias com meses completos, quantidade e cobertura explícitas | Meses com/sem registros não provam completude. Máscaras não contíguas exigem comparação equivalente identificada |
| G16 | Preservar limiares legados observados (>10% aumento, >=80% limite, meta configurada) até aprovação. Ordem proposta: qualidade impeditiva; vencidas/risco de caixa datado; excesso confirmado; economia hipotética. Empate por vencimento, impacto e ID estável; até 3 orientações | 10%/80% são código existente, não nova recomendação. Não impor em módulo sem regra. Prioridade/desempate pendentes |
| G17 | Reserva/meta do Meu Planejamento Financeiro como destino canônico; selecionar ficha/escopo sem sobreposição. Legado conflitante separado até conciliação; meta monetária distinta de meta derivada em meses | Aprovar destino não aprova migração. Adicionais/mensais não localizados são Não informado; saldo não fabrica histórico |
| G18 | U1: recalcular após inclusão/edição/baixa/exclusão/restauração/importação/sincronização da mesma base/referência. U2: revisão/transação por dono antes de anunciar salvamento. U3: cenário editado preservado e recálculo explícito | Critérios a verificar, não prova de eventos já conectados. Não criar timers redundantes nem persistir valores derivados como nova fonte |

### Fontes oficiais recomendadas por domínio

| Informação | Fonte/função/arquivo candidatos | Leitura, edição e atualização | Situação |
|---|---|---|---|
| Receitas/despesas/aportes/obrigações | transacoes; normalizarTransacoes/carregarTransacoes; index.html:3708/3741 | Consumidores só leem; cadastro/edição/baixa existentes; salvarLocalStorage e sincronização autorizada | Validação de valores/IDs ainda exige correção aprovada |
| Classificação | catálogo de Rubricas/Sub-Itens em index.html e escolha explícita de essenciais no planejamento | Editar cadastro de origem autorizado, recomputar consumidores | Natureza financeira/não essencial não confirmada |
| Limites | budgets; PFPlanningStore; automacao/planejamento_pessoal_store.js | Uma ficha por conta/pessoa/Rubrica/mês; revisão/transação; consumidores só leem | Fonte existente, zero distinto de ausência |
| Abertura/patrimônio/dívidas | openings/snapshots/debts; PFAnalysisMath.model | Editar ficha pertinente por escopo/data | Não transformar posições em transações |
| Reserva/meta | goals da reserva selecionada; settings só para meta calculada separada | Ficha original; conciliação com preferência legada depende de aprovação própria | ConflitoB13 preservado |
| Aporte mensal para reserva e capital livre | **Receita Recebida, conforme definição do usuário**; cadeia atual de recebimentos em C20/C21 | Montantes informados manualmente por mês/escopo, a critério da disponibilidade financeira; sem cálculo ou novo cadastro de receita | Fonte e preenchimento manual mensal definidos pelo usuário; implementação pendente |
| Adicionais realizados e mensal para investir | movimento/campo pertinente ainda a confirmar | Não deduzir movimentos de saldo ou aplicar confirmação de capital livre a outro indicador | Não localizado/não definido |
| Economia/projeções | Card 01 futuro; PFAnalysisMath.futureValue compartilhada; Card 02 consumidor/fornecedor | Simulação em sessão; adotar explicitamente, sem gravação financeira | quickSavings/quickWins não são economia automática |
| Taxas | PFOfficialRates/PFFixedIncome | Data/unidade/fonte; atualização/ajuste existentes separados das finanças | Atualidade não consultada; ausência nunca 0 |

### Contratos por indicador — todos propostos

Os valores abaixo são critérios para implementação posterior, não resultados de testes novos do app. Bxx aponta para evidência da 01-B; os defeitos não foram corrigidos. Os perfis explicitam a regra herdada e os campos são reproduzidos integralmente em cada contrato.

#### C01 — Receitas previstas

- **Identidade/fonte:** Previsto por vencimento; transacoes Receita.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFPersonalMath.model registered — automacao/resumo_periodo.js:11–14; automacao/dashboard_pessoal.js:25; Dashboard, análise por vencimento, quadro 02.1, gráficos e relatórios.
- **Permissões/atualização:** consulta; editar apenas lançamento de origem pelo fluxo autorizado; U1: recomputar da mesma base após mutação/restauração/sincronização.
- **Data/filtros/status:** vencimento válido no intervalo/máscara; hoje só classifica atraso, sem cortar previsão futura; F1: conteúdo e intervalo de vencimento declarados; ativos, quitados ou pendentes, uma vez cada.
- **Composição/contagem/ausências:** valor por vencimento, mesmo se recebido em outro mês; IDs distintos; conflito invalida o agregado afetado como confirmado; valor/data ausente não vira zero; indicar cobertura e exclusões.
- **Teste esperado:** B05: vence 05/12 e recebe 30/11, 1.000 →previsto dezembro 1.000, confirmado dezembro 0.

#### C02 — Receitas recebidas confirmadas

- **Identidade/fonte:** Realizado confirmado; transacoes Receita com dataPg válida.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFAnalysisMath.valid/chosen/totals a harmonizar — automacao/resumo_periodo.js:13; automacao/analise_financeira_core.js:5, :34–35; Dashboard, análise, gráficos, quadro 02.1 e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** recebimentos válidos até hoje; um seletor comum, sem fórmula paralela; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** B02: dataPg 20/12 e hoje 08/12 →0; dataPg 08/12 →100. D-01 propõe adotar apenas o corte de data futura.

#### C03 — Recebimentos inferidos sem data

- **Identidade/fonte:** Realizado inferido, compatibilidade histórica; Receita declarada liquidada sem data válida.
- **Função/arquivo/consumidores:** PFPersonalReview.analyze; fallback do model/day — automacao/dashboard_revisao.js:13, :32; automacao/analise_financeira_core.js:10; conferência e vista histórica rotulada.
- **Permissões/atualização:** consulta, sem baixa automática; U1: data corrigida na origem transfere composição para confirmado.
- **Data/filtros/status:** fallback por vencimento somente com status liquidado e sem dataPg válida; F2 com data inferida explicitada; ativos declarados liquidados; texto de data inválida sozinho não prova pagamento.
- **Composição/contagem/ausências:** soma inferida separada de C02; IDs distintos sem repetir confirmado; mostrar lacuna de data; inferência não é confirmação.
- **Teste esperado:** B04: Recebido sem dataPg, 100 →confirmado 0/inferido 100 na proposta; legado preservado até aprovação.

#### C04 — Receitas a receber: vencidas, hoje, futuras

- **Identidade/fonte:** Previsto: saldo em aberto; obrigações Receita em aberto.
- **Função/arquivo/consumidores:** PFPersonalReview.analyze; PFAnalysisMath.model receivables — automacao/dashboard_revisao.js:11; automacao/analise_financeira_core.js:47; quadro 02.1, fluxo, pendências e alertas.
- **Permissões/atualização:** consulta; baixa/edição apenas no fluxo autorizado; U1 e virada do dia local.
- **Data/filtros/status:** vencimento no escopo; partições <hoje, =hoje, >hoje; F1; não subtrair realizado de outro período para obter pendência; ativos abertos; parcial só saldo comprovado; liquidado sem data vai para qualidade.
- **Composição/contagem/ausências:** saldo por obrigação e partições exclusivas; ID distinto de obrigação; pagamento parcial não cria nova obrigação; saldo/data desconhecido não é zero; não inventar baixa.
- **Teste esperado:** B17: 500 vencido+400 hoje+2.100 futuro=3.000; três IDs sem sobreposição.

#### C05 — Despesas previstas

- **Identidade/fonte:** Previsto por vencimento; transacoes Despesa.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFPersonalMath.model totalExpense — automacao/resumo_periodo.js:11–14; automacao/dashboard_pessoal.js:25–26; Dashboard, controle de gastos, quadro 02.2, gráficos e relatórios.
- **Permissões/atualização:** consulta; editar apenas lançamento de origem pelo fluxo autorizado; U1: recomputar da mesma base após mutação/restauração/sincronização.
- **Data/filtros/status:** vencimento válido no intervalo/máscara; hoje só classifica atraso, sem cortar previsão futura; F1: conteúdo e intervalo de vencimento declarados; ativos, quitados ou pendentes, uma vez cada.
- **Composição/contagem/ausências:** pagas e abertas pelo vencimento, uma vez cada; IDs distintos; conflito invalida o agregado afetado como confirmado; valor/data ausente não vira zero; indicar cobertura e exclusões.
- **Teste esperado:** B01: 5.600 pagas+2.900 pendentes no mesmo conjunto de vencimento=8.500 previstas.

#### C06 — Despesas pagas confirmadas

- **Identidade/fonte:** Realizado confirmado; Despesa com dataPg válida.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFAnalysisMath.totals — automacao/resumo_periodo.js:13; automacao/analise_financeira_core.js:35; quadro 02.2, análise, orçamento, Dashboard e gráficos.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** consumo confirmado; investimento separado; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** Despesa 100 com dataPg amanhã →pago 0 hoje,100 ao atingir a data; cancelado fora. Harmonização ainda não implementada.

#### C07 — Despesas inferidas sem data

- **Identidade/fonte:** Realizado inferido, compatibilidade histórica; Despesa liquidada sem data válida.
- **Função/arquivo/consumidores:** PFPersonalReview.analyze; fallback de PFAnalysisMath.day — automacao/dashboard_revisao.js:13; automacao/analise_financeira_core.js:10; conferência e histórico identificado.
- **Permissões/atualização:** consulta, sem baixa automática; U1: data corrigida na origem transfere composição para confirmado.
- **Data/filtros/status:** fallback por vencimento somente com status liquidado e sem dataPg válida; F2 com data inferida explicitada; ativos declarados liquidados; texto de data inválida sozinho não prova pagamento.
- **Composição/contagem/ausências:** vista inferida separada de C06; IDs distintos sem repetir confirmado; mostrar lacuna de data; inferência não é confirmação.
- **Teste esperado:** Pago sem data, vencimento 02/12,100 →inferido 100/confirmado 0 propostos; não remover fallback legado sem aprovação.

#### C08 — Despesas a pagar: vencidas, hoje, futuras

- **Identidade/fonte:** Previsto: saldo em aberto; obrigações Despesa abertas.
- **Função/arquivo/consumidores:** PFAnalysisMath.model pending/payables com tipo Despesa; PFPeriodReport.metrics — automacao/analise_financeira_core.js:47; automacao/resumo_periodo.js:11; quadro 02.2, calendário, fluxo e controle de gastos.
- **Permissões/atualização:** consulta; baixa/edição apenas no fluxo autorizado; U1 e virada do dia local.
- **Data/filtros/status:** vencimento no escopo; partições <hoje, =hoje, >hoje; F1; não subtrair realizado de outro período para obter pendência; ativos abertos; parcial só saldo comprovado; liquidado sem data vai para qualidade.
- **Composição/contagem/ausências:** saldo a pagar, sem investimentos de C11; ID distinto de obrigação; pagamento parcial não cria nova obrigação; saldo/data desconhecido não é zero; não inventar baixa.
- **Teste esperado:** 350 vencido+200 hoje+2.350 futuro=2.900; parcial 100/40/60 só se vínculo de pagamento comprovado.

#### C09 — Investimentos previstos

- **Identidade/fonte:** Previsto por vencimento; tipo explícito Investimentos.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFAnalysisMath.totals — automacao/resumo_periodo.js:11; automacao/analise_financeira_core.js:35; quadro 02.3, planejamento de fluxo e relatórios.
- **Permissões/atualização:** consulta; editar apenas lançamento de origem pelo fluxo autorizado; U1: recomputar da mesma base após mutação/restauração/sincronização.
- **Data/filtros/status:** vencimento válido no intervalo/máscara; hoje só classifica atraso, sem cortar previsão futura; F1: conteúdo e intervalo de vencimento declarados; ativos, quitados ou pendentes, uma vez cada.
- **Composição/contagem/ausências:** aportes por vencimento, não estoque da carteira nem consumo; IDs distintos; conflito invalida o agregado afetado como confirmado; valor/data ausente não vira zero; indicar cobertura e exclusões.
- **Teste esperado:** 1.000 previstos com 600 realizados e 400 em aberto no mesmo conjunto →1.000, sem somar novamente a despesas.

#### C10 — Investimentos realizados

- **Identidade/fonte:** Realizado confirmado; aportes Investimentos com dataPg válida.
- **Função/arquivo/consumidores:** PFPeriodReport.select/metrics; PFAnalysisMath.totals — automacao/resumo_periodo.js:13; automacao/analise_financeira_core.js:35; quadro 02.3, fluxo e resultado de caixa.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** saída para investimento; não é rendimento ou patrimônio; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** Aporte confirmado 600 →realizado 600, consumo inalterado, caixa reduz 600; não deduzir estoque da carteira desse aporte.

#### C11 — Investimentos pendentes

- **Identidade/fonte:** Previsto: saldo em aberto; aportes Investimentos em aberto.
- **Função/arquivo/consumidores:** PFAnalysisMath.model pending + tipo; seleção PFPeriodReport — automacao/analise_financeira_core.js:47; automacao/resumo_periodo.js:12–14; quadro 02.3, fluxo e alertas.
- **Permissões/atualização:** consulta; baixa/edição apenas no fluxo autorizado; U1 e virada do dia local.
- **Data/filtros/status:** vencimento no escopo; partições <hoje, =hoje, >hoje; F1; não subtrair realizado de outro período para obter pendência; ativos abertos; parcial só saldo comprovado; liquidado sem data vai para qualidade.
- **Composição/contagem/ausências:** saldo do aporte não realizado; ID distinto de obrigação; pagamento parcial não cria nova obrigação; saldo/data desconhecido não é zero; não inventar baixa.
- **Teste esperado:** Dos 1.000 previstos,400 em aberto →pendente 400, sem subtrair pagamentos de outro intervalo.

#### C12 — Custos financeiros e participação

- **Identidade/fonte:** Realizado confirmado; classificação explícita de Rubrica/Sub-Item a confirmar; despesas C06.
- **Função/arquivo/consumidores:** category atual é heurística; resolvedor canônico não localizado — automacao/dashboard_pessoal.js:12, :19; index.html:3948; quadro 02.4, Card 01, Perspectiva e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** juros/multas financeiras/tarifas/encargos identificados são subconjunto de despesas; ambíguos não classificados; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** 40+20+35+15=110;110/8.500=1,29%; sem cadastro confiável mostrar identificação parcial, nunca somar 110 outra vez.

#### C13 — Essenciais e não essenciais

- **Identidade/fonte:** Realizado confirmado; settings.essentialRubrics explícito; demais naturezas do catálogo a validar.
- **Função/arquivo/consumidores:** PFAnalysisMath.settings/model essential; category não comprova natureza — automacao/analise_financeira_core.js:15, :49; automacao/dashboard_pessoal.js:12; quadro 02.6, reserva, economia e controle de gastos.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** essencial explícito, não essencial explícito e não classificado; fora da lista não significa não essencial; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** B12: Diversos marcado essencial, pago 400 em mês completo →essencial 400; ausência de marca exige limitação.

#### C14 — Fontes de renda e concentração

- **Identidade/fonte:** Realizado confirmado; cliente/fonteReceita/descrição/Rubrica com origem do agrupamento indicada.
- **Função/arquivo/consumidores:** source/model do Dashboard — automacao/dashboard_pessoal.js:10, :22, :26; quadro 02.6, Perspectiva e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** agrupar recebimentos; descrição não comprova pagador único; percentual só denominador positivo; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** Salário 8.000+freelance 2.000 →2 fontes/maior 80%; fallback por descrição deve ser declarado aproximado.

#### C15 — Economia potencial

- **Identidade/fonte:** Simulação/hipótese; Card 01 futuro; cadastro de variáveis elegíveis; quickSavings e quickWins distintos.
- **Função/arquivo/consumidores:** investmentSections/sessionQuickTotal atuais; elegibilidade automática não implementada — automacao/analise_financeira.js:101, :124–130; automacao/dashboard_revisao.js:42; quadro 02.6/02.9 e adoção explícita no Card 02.
- **Permissões/atualização:** simular em sessão sem gravar lançamentos/fichas; U3: recálculo explícito; não sobrescrever cenário personalizado.
- **Data/filtros/status:** referência, horizonte, taxa/unidade e data da taxa explícitos; F4: adoção explícita de entrada; renda fixa independente do filtro transacional; cenário calculado; edição de entrada invalida ou identifica resultado anterior.
- **Composição/contagem/ausências:** base elegível×percentual 0–30, inicial 10 proposto no plano; não somar ao realizado/reserva/capacidade; cenários são alternativas, não valores reais somáveis; entrada/taxa ausente é Não informado ou bloqueia resultado; zero explícito válido.
- **Teste esperado:** 3.000 elegíveis×10%=300 simulados; reserva e despesas reais inalteradas; sem classificação não presumir base 3.000.

#### C16 — Reserva atual

- **Identidade/fonte:** Patrimônio/posição declarada; Meu Planejamento Financeiro: goals kind reserve/current; conciliação com legado pendente.
- **Função/arquivo/consumidores:** PFAnalysisMath.model goals/reserve; PFEmergencyReserve.read legado — automacao/analise_financeira_core.js:53–54; automacao/reserva_emergencia.js:11; quadro 02.5, Dashboard, Card 02 e orientações.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** reserva selecionada por escopo; não somar preferência legada; múltiplas metas exigem prova de não sobreposição; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** B13:3.500 legado×5.000 fichas →conflito informado, sem escolher maior/mais recente ou somar.

#### C17 — Meta de reserva

- **Identidade/fonte:** Patrimônio/posição declarada; goals.target da reserva selecionada; meta em meses é cenário derivado distinto.
- **Função/arquivo/consumidores:** PFAnalysisMath.model goals/targetReserve — automacao/analise_financeira_core.js:49, :53–54; quadro 02.5, Card 02 e planejamento.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** meta monetária declarada proposta como referência; essentialMonthly×reserveMonths não a substitui; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** Meta 15.000 continua 15.000 sem essenciais; meta calculada indisponível sem base, nunca 0 presumido.

#### C18 — Restante e progresso da reserva

- **Identidade/fonte:** Patrimônio/posição declarada; C16/C17 no mesmo escopo e reserva.
- **Função/arquivo/consumidores:** model gap/progress e UI progress existente — automacao/analise_financeira_core.js:53; automacao/analise_financeira.js:52, :56; quadro 02.5 e Card 02.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** restante=max(0,meta−reserva); percentual 100×reserva/meta se meta>0; barra limitada 100 e excedente em texto; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** 3.500/15.000→23,33%, faltam 11.500;16.000/15.000→106,67%, barra 100 e excedente 1.000.

#### C19 — Adicionais e histórico da reserva

- **Identidade/fonte:** Patrimônio/posição declarada; movimentos individuais do planejamento não localizados; current não prova aportes.
- **Função/arquivo/consumidores:** resolvedor não localizado; não derivar eventos de saldo — automacao/analise_financeira_core.js:13, :25–26, :53; quadro 02.5 e histórico Card 02.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** somar só movimentos confirmados vinculados à reserva; não inventar histórico; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** Saldo 3.500 sozinho →adicionais/histórico Não informado; aportes comprovados 200+300→500; não criar esses registros.

#### C20 — Aporte mensal destinado à reserva

- **Identidade/fonte:** valor de destinação **informado manualmente a cada mês**, conforme disponibilidade financeira e decisão do usuário. **Origem dos recursos: Receita Recebida.** A origem não é uma fórmula de preenchimento.
- **Função/arquivo/consumidores:** Receita Recebida já mapeada em PFPersonalMath.model, PFAnalysisMath.model/totals e PFPeriodReport.select/metrics — automacao/dashboard_pessoal.js:13–26, automacao/analise_financeira_core.js:34–35 e automacao/resumo_periodo.js:11–14. Campo mensal/persistência próprios dessa destinação ainda precisam ser localizados ou propostos em lote autorizado, reaproveitando o planejamento existente. Consumidores: planejamento, quadro02.5 e Card02.
- **Permissões/atualização:** usuário autorizado informa, edita e confirma o valor na origem mensal; os demais módulos consultam o mesmo valor salvo, sem cadastro duplicado. Confirmar gravação antes de indicar sucesso, recalcular consumidores após confirmação e preservar cenário personalizado. Não substituir a entrada ao mudar Receita Recebida.
- **Data/filtros/status:** referência mensal explícita (ano/mês) e owner/conta/pessoa; valor manual confirmado distinto de campo vazio. A Receita Recebida permanece referência de origem, com seus próprios critérios de realização; não usar receita prevista como recebida.
- **Composição/contagem/ausências:** sem percentual, rateio ou sobra calculados automaticamente; usuário decide quanto destinar naquele mês. Não repetir o valor nos meses seguintes nem gerar lançamentos automaticamente. Campo vazio é Não informado; zero informado é R$0,00. Evitar registros duplicados da mesma destinação/escopo/mês. Não deduzir saldo bancário, realização de transferência ou aumento da reserva apenas desta informação.
- **Teste esperado:** mês1 com Receita Recebida10.000 e aporte manual500 →consumidores mostram500; alteração da receita para12.000 preserva500. Mês2 sem preenchimento →Não informado, sem copiar500. Edição confirmada para300 atualiza todos os consumidores sem criar nova receita. Zero e vazio são distintos. Os números são massa fictícia, não recomendação de aporte.

#### C21 — Capital livre para investir, informado mensalmente

- **Identidade/fonte:** valor **manual mensal**, definido pelo usuário segundo sua disponibilidade financeira. **Origem dos recursos: Receita Recebida.** Não é toda a receita nem saldo automaticamente calculado após despesas.
- **Função/arquivo/consumidores:** mesma cadeia de Receita Recebida de C20; automacao/dashboard_pessoal.js:13–26, automacao/analise_financeira_core.js:34–35, automacao/resumo_periodo.js:11–14. Campo mensal e persistência ainda precisam ser conferidos em implementação autorizada. Consumidores: planejamento e referência de capital livre nos simuladores, incluindo Card04, sem sobrescrever cenário editado.
- **Permissões/atualização:** edição manual confirmada na origem mensal autorizada; consulta compartilhada nos módulos; atualizar referências após salvamento. Não criar outro lançamento de receita nem executar investimento/transferência ao informar capital disponível.
- **Data/filtros/status:** ano/mês de referência e owner/conta/pessoa; confirmado, zero ou não informado. Cada informação mensal é referência daquele mês; não tratá-la automaticamente como movimento para somar a um estoque patrimonial.
- **Composição/contagem/ausências:** usuário define o montante, sem fórmula automática de percentual, rateio, despesas ou reserva. Não preencher com Receita Recebida integral, não replicar no mês seguinte nem acumular os capitais mensais como saldo por presunção. Evitar duplicação da mesma informação/escopo/mês. Campo ausente é Não informado; zero explícito é válido. Não presumir fórmula de bloqueio ou teto de alocação não solicitado.
- **Teste esperado:** Receita Recebida10.000, aporte à reserva manual500 e capital livre manual1.000 →mostrar500 e1.000 nos respectivos consumidores, sem transformar a receita em20.000 nem gerar transferência. Nova receita ou recarga preserva os valores salvos. Mês seguinte sem entrada não recebe1.000 automaticamente. A confirmação não define um terceiro campo de aporte mensal para investimentos nem comprova aportes realizados.

#### C22 — Limites de gastos

- **Identidade/fonte:** Previsto: orçamento confirmado; budgets account/person/month/rubric/limit.
- **Função/arquivo/consumidores:** PFPlanningStore e PFAnalysisMath.model budgets — automacao/planejamento_pessoal_store.js:7–14; automacao/analise_financeira_core.js:50; controle de gastos, quadro 02.9 e relatórios.
- **Permissões/atualização:** consulta; editar budgets pelo fluxo autorizado; U2 para limite, U1 para despesas.
- **Data/filtros/status:** mês próprio do limite; recorte parcial identificado; F3 e Rubrica/mês; não comparar limite mensal com subitem/parcial sem ressalva; ficha ativa; distinguir confirmado, zero, ausência e sugestão.
- **Composição/contagem/ausências:** limite confirmado por escopo; sugestão de previsto separada; uma ficha por conta/pessoa/Rubrica/mês; não somar geral com categorias sobrepostas; ausência não é zero nem despesa prevista; indicar cobertura.
- **Teste esperado:** B15/B16:ausente≠zero; limite 8.000/previsto 8.500 →excesso 500 apenas nas categorias cobertas.

#### C23 — Uso, excesso e restante do limite

- **Identidade/fonte:** Previsto: orçamento confirmado; C22+C05/C06 com bases explícitas.
- **Função/arquivo/consumidores:** model budgets spent/remaining/ratio; budgetSection — automacao/analise_financeira_core.js:50; automacao/analise_financeira.js:53; controle de gastos, quadro 02.9 e alertas.
- **Permissões/atualização:** consulta; editar budgets pelo fluxo autorizado; U2 para limite, U1 para despesas.
- **Data/filtros/status:** mês próprio do limite; recorte parcial identificado; F3 e Rubrica/mês; não comparar limite mensal com subitem/parcial sem ressalva; ficha ativa; distinguir confirmado, zero, ausência e sugestão.
- **Composição/contagem/ausências:** excesso previsto=max(0,previsto−limite); restante pago=limite−pago; usado=pago/limite se>0; uma ficha por conta/pessoa/Rubrica/mês; não somar geral com categorias sobrepostas; ausência não é zero nem despesa prevista; indicar cobertura.
- **Teste esperado:** Limite 8.000/previsto 8.500/pago 5.600 →excesso 500/restante 2.400/usado 70%; cobertura parcial não confirma excesso global.

#### C24 — Saldo previsto antes dos aportes

- **Identidade/fonte:** Previsto por vencimento; C01−C05 no mesmo vencimento/escopo.
- **Função/arquivo/consumidores:** PFPeriodReport.metrics plannedBalance; totals.surplus só após seleção correta — automacao/resumo_periodo.js:11; automacao/analise_financeira_core.js:35; quadro 02.7, Card 02 e controle de gastos.
- **Permissões/atualização:** consulta; editar apenas lançamento de origem pelo fluxo autorizado; U1: recomputar da mesma base após mutação/restauração/sincronização.
- **Data/filtros/status:** vencimento válido no intervalo/máscara; hoje só classifica atraso, sem cortar previsão futura; F1: conteúdo e intervalo de vencimento declarados; ativos, quitados ou pendentes, uma vez cada.
- **Composição/contagem/ausências:** receitas−despesas previstas, sem abertura; IDs distintos; conflito invalida o agregado afetado como confirmado; valor/data ausente não vira zero; indicar cobertura e exclusões.
- **Teste esperado:** 10.000−8.500=1.500; aporte previsto 1.000 separado; caixa previsto após aportes 500 com outro nome.

#### C25 — Resultado realizado antes dos aportes

- **Identidade/fonte:** Realizado confirmado; C02−C06.
- **Função/arquivo/consumidores:** PFPeriodReport.metrics actualBalance; PFAnalysisMath.totals surplus — automacao/resumo_periodo.js:11; automacao/analise_financeira_core.js:35; quadro 02.7 e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** recebimentos−consumo pago, sem abertura; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** B06:10.000−8.500=1.500 antes dos aportes; não é saldo bancário.

#### C26 — Movimento de caixa após aportes

- **Identidade/fonte:** Realizado confirmado; C02−C06−C10.
- **Função/arquivo/consumidores:** PFAnalysisMath.totals result; PFPersonalMath.model result — automacao/analise_financeira_core.js:35; automacao/dashboard_pessoal.js:26; Dashboard, análise, quadro 02.7 e fluxo.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** investimento como saída financeira, sem reclassificar consumo; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** B06:10.000−8.500−1.000=500; mesmo resultado em consumidores de mesma identidade/filtros.

#### C27 — Poupança e sobra após aportes

- **Identidade/fonte:** Realizado confirmado; C25/C02 e C26/C02, duas identidades.
- **Função/arquivo/consumidores:** totals.saving antes; Dashboard saving atual após — automacao/analise_financeira_core.js:35; automacao/dashboard_pessoal.js:26, :120; quadro 02.7, Dashboard, análise e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** poupança 100×C25/C02; sobra 100×C26/C02; denom.<=0 não calculável; nomes explícitos propostos; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** B06:15,00% antes/5,00% após; receita 0→Dados insuficientes; nenhuma fórmula legada trocada sem aprovação.

#### C28 — Quantidades total, realizada e pendente

- **Identidade/fonte:** Previsto por vencimento; IDs das obrigações do escopo e estado de liquidação.
- **Função/arquivo/consumidores:** qualidade model/conjuntos dos seletores; agregador distinto a harmonizar — automacao/analise_financeira_core.js:57; automacao/dashboard_revisao.js:12–14; nove grupos e listas de composição.
- **Permissões/atualização:** consulta; editar apenas lançamento de origem pelo fluxo autorizado; U1: recomputar da mesma base após mutação/restauração/sincronização.
- **Data/filtros/status:** vencimento válido no intervalo/máscara; hoje só classifica atraso, sem cortar previsão futura; F1: conteúdo e intervalo de vencimento declarados; ativos, quitados ou pendentes, uma vez cada.
- **Composição/contagem/ausências:** contar obrigação uma vez; parcial separado ou partição combinada explícita; não somar contagens de eixos de data distintos; IDs distintos; conflito invalida o agregado afetado como confirmado; valor/data ausente não vira zero; indicar cobertura e exclusões.
- **Teste esperado:** B09:2 linhas/mesmoID→1 identidade+conflito, sem escolher total 100/200; parcial 100/40/60→1 obrigação.

#### C29 — Saldo de abertura

- **Identidade/fonte:** Patrimônio/posição declarada; planejamento.openings balance/date por owner/conta/pessoa.
- **Função/arquivo/consumidores:** PFAnalysisMath.model openRecord/opening — automacao/analise_financeira_core.js:45–46; fluxo, quadro 02.8 e relatórios.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** última abertura pertinente+movimentos anteriores; não duplicar abertura; manter bloqueios por conteúdo/transferência; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** Abertura 1.000+movimento anterior 200→1.200; sem abertura mostrar movimento e saldo indisponível, não presumir 0.

#### C30 — Fluxo: entradas, saídas e acumulado

- **Identidade/fonte:** Realizado confirmado; C02/C06/C10; C29 só para saldo.
- **Função/arquivo/consumidores:** PFAnalysisMath.cashFlow; cashData/reportRows — automacao/analise_financeira_core.js:39; automacao/relatorios_pessoais.js:68, :177; quadro 02.8, análise, Dashboard e relatórios.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** entradaC02; saídaC06+C10; líquido=entrada−saída; acumulado de movimento distinto de abertura+acumulado; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** Entradas 7.000/consumo 5.000/aporte 600→movimento 1.400; abertura 1.000→saldo 2.400; sem abertura não presumir saldo.

#### C31 — Saldo projetado e momentos críticos

- **Identidade/fonte:** Simulação/hipótese; C29/C30+pendênciasC04/C08/C11+hipóteses identificadas.
- **Função/arquivo/consumidores:** PFAnalysisMath.cashForecast; relatórios cashData — automacao/analise_financeira_core.js:cashForecast; automacao/relatorios_pessoais.js:177–191; quadro 02.8/02.9, previsão e relatórios.
- **Permissões/atualização:** simular em sessão sem gravar lançamentos/fichas; U3: recálculo explícito; não sobrescrever cenário personalizado.
- **Data/filtros/status:** referência, horizonte, taxa/unidade e data da taxa explícitos; F4: adoção explícita de entrada; renda fixa independente do filtro transacional; cenário calculado; edição de entrada invalida ou identifica resultado anterior.
- **Composição/contagem/ausências:** separar registros existentes de estimativas históricas; data ausente não vira data presumida; cenários são alternativas, não valores reais somáveis; entrada/taxa ausente é Não informado ou bloqueia resultado; zero explícito válido.
- **Teste esperado:** Saldo 2.400+entradas 500−saídas 400→2.500 projetado; sem abertura apenas movimento projetado, saldo indisponível.

#### C32 — Atenção e próximos passos

- **Identidade/fonte:** Interpretação local de realizado/previsto identificado; C04/C08/C23/C31/C15 com evidência e cobertura.
- **Função/arquivo/consumidores:** PFAnalysisMath.model insights; PFPersonalReview.priorities — automacao/analise_financeira_core.js:58; automacao/dashboard_revisao.js:44; quadro 02.9 e orientações locais.
- **Permissões/atualização:** consulta local e acesso à origem, sem escrita ou envio à IA; U1/U2 das fontes; descartar alerta de resultado invalidado.
- **Data/filtros/status:** mesma referência/horizonte do indicador motivador; F5: mesmos critérios da origem; auditoria de banco completo identificada; somente evidência verificável; ausência não prova risco.
- **Composição/contagem/ausências:** até 3 orientações com valor/motivo/acesso à origem; limiares e desempate precisam aprovação; um alerta por regra/escopo/evidência; composição por IDs distintos; Dados insuficientes onde falta fonte; sem ocorrência significa nada identificado.
- **Teste esperado:** Vencidas 350 e economia hipotética 300 permanecem conceitos distintos; limite ausente não aciona excesso confirmado.

#### C33 — Acumulação e prazo da meta

- **Identidade/fonte:** Simulação/hipótese; C16/C20/C15 por adoção explícita; cenário initial/deposit/term/rate.
- **Função/arquivo/consumidores:** PFAnalysisMath.futureValue; revisão delega; prazo com rendimento a definir — automacao/analise_financeira_core.js:42; automacao/dashboard_revisao.js:22; automacao/analise_financeira.js:124–137; Card 02 e simulador compartilhado.
- **Permissões/atualização:** simular em sessão sem gravar lançamentos/fichas; U3: recálculo explícito; não sobrescrever cenário personalizado.
- **Data/filtros/status:** referência, horizonte, taxa/unidade e data da taxa explícitos; F4: adoção explícita de entrada; renda fixa independente do filtro transacional; cenário calculado; edição de entrada invalida ou identifica resultado anterior.
- **Composição/contagem/ausências:** depósito no fim do mês; taxa mensal; anual efetiva→(1+i)^(1/12)−1; teto atual 600 meses; cenários alternativos; cenários são alternativas, não valores reais somáveis; entrada/taxa ausente é Não informado ou bloqueia resultado; zero explícito válido.
- **Teste esperado:** 2.000+500×12 a 0%=8.000; faltam 11.500/aporte 500→23 meses; meta atingida 0; sem aporte/rendimento→sem previsão; teto/taxa positiva testados no lote pertinente.

#### C34 — Renda fixa

- **Identidade/fonte:** Simulação/hipótese; entradas+taxas PFOfficialRates com unidade/data/fonte; C21 se comprovado.
- **Função/arquivo/consumidores:** PFFixedIncome.read/annualRate/point/calculate e PFAnalysisMath.futureValue — automacao/renda_fixa.js:18, :27–28; automacao/indices_oficiais.js; Card 04, guia local por adoção e relatórios.
- **Permissões/atualização:** simular em sessão sem gravar lançamentos/fichas; U3: recálculo explícito; não sobrescrever cenário personalizado.
- **Data/filtros/status:** referência, horizonte, taxa/unidade e data da taxa explícitos; F4: adoção explícita de entrada; renda fixa independente do filtro transacional; cenário calculado; edição de entrada invalida ou identifica resultado anterior.
- **Composição/contagem/ausências:** mesmas entradas por produto; taxa ausente não 0; bruto/hipotético/data de validade explícitos; cenários são alternativas, não valores reais somáveis; entrada/taxa ausente é Não informado ou bloqueia resultado; zero explícito válido.
- **Teste esperado:** Taxa ausente bloqueia produto; zero explícito válido quando aplicável; filtros de lançamentos não mudam renda fixa; sem consulta de taxa atual nesta rodada.

#### C35 — Patrimônio e dívidas informadas

- **Identidade/fonte:** Patrimônio/posição declarada; planejamento.snapshots/debts por escopo e data.
- **Função/arquivo/consumidores:** PFAnalysisMath.model/amortize — automacao/analise_financeira_core.js:41, :51–52; planejamento, análise, orientações e relatórios.
- **Permissões/atualização:** consulta nos consumidores; editar ficha original autorizada; migração separada; U2: revisão do store confirmada por owner; não presumir sincronização remota.
- **Data/filtros/status:** data própria da ficha até a referência; acumulado não reduzido pelo intervalo de vencimento; F3: owner, conta e pessoa; exceção de filtro transacional explicitada; ficha ativa pertinente; histórico de saldo não prova movimento.
- **Composição/contagem/ausências:** patrimônio=ativos−passivos; invested já incluído em ativos; dívida não é soma presumida de futuras parcelas; ID distinto de ficha; não somar reservas/posições sobrepostas; ficha ausente é Não informado; conflito exige conciliação.
- **Teste esperado:** Ativos 10.000/passivos 4.000/investido 2.000→patrimônio 6.000, não 8.000; dívida ausente não 0; não adicionar metas sobrepostas aos ativos.

#### C36 — Médias, comparação e capacidade

- **Identidade/fonte:** Realizado confirmado; meses completos comparáveis de C02/C06 com cobertura.
- **Função/arquivo/consumidores:** previousRange/model closedMonths/monthlyIncome; PFPeriodReport.priorRange — automacao/analise_financeira_core.js:36–37, :49, :59; automacao/resumo_periodo.js:6; Cards 01/02, comparativos, reserva e orientações.
- **Permissões/atualização:** consulta; correção somente no registro original autorizado; U1: mesma base/referência em cards, detalhes, gráficos e relatório.
- **Data/filtros/status:** dataPg válida no intervalo efetivo e até hoje; não presumir vencimento; F2: conteúdo e período de realização explícitos; restrição inicial de vencimento preservada quando ativa; ativos liquidados; data futura fora do confirmado; conflito data/status sinalizado.
- **Composição/contagem/ausências:** capacidade=max(0,média receita−média despesa), déficit separado; filtro que exclua componente→não aplicável; ID distinto; parcial depende de vínculo de pagamento comprovado; sem data efetiva não compõe confirmado; declarar inferido separadamente.
- **Teste esperado:** Mês parcial fora da média completa; base anterior 0→Sem base; dois meses completos 10.000/8.500→capacidade 1.500; registro não prova completude.

### Cobertura dos nove grupos e demais consumidores

| Grupo | Contratos | Consumidores preservados |
|---|---|---|
| 02.1 Receitas | C01–C04, C28 | Dashboard, análise, gráficos, relatórios e quadro futuro |
| 02.2 Despesas | C05–C08, C28 | Controle de gastos, calendário, Dashboard e relatórios |
| 02.3 Investimentos | C09–C11, C26 | Fluxo, relatórios, quadro e referência para simulador |
| 02.4 Custo financeiro | C12, C05/C06 | Card 01, Perspectiva, quadro e relatórios |
| 02.5 Reserva | C16–C20, C33 | Planejamento, Card 02, Dashboard e quadro |
| 02.6 Perspectiva | C12–C15, C36 | Classificação, fontes de renda, economia e quadro |
| 02.7 Resumo | C24–C28 | Resumo existente, análise, Dashboard e relatórios |
| 02.8 Fluxo | C29–C31, C04/C08/C11 | Análise, calendário, relatório de fluxo e quadro |
| 02.9 Atenção/ação | C22–C23, C31–C32, C15 | Regras locais e acesso à origem, sem IA externa |

C21/C33–C36 também cobrem capital/aporte, projeções, renda fixa, patrimônio/dívidas e médias. Guia local de dez passos conserva hipóteses de sessão identificadas; Gemini do cabeçalho é superfície separada. Nenhum outro consumidor deve criar fórmula paralela para o mesmo indicador. A tabela é cobertura contratual; não afirma implantação do novo quadro.

### Lacunas que bloqueiam escritas e migração

Antes das escritas 03–05 ou conciliação real, exigir em cópia isolada: backup recuperável de ambas as versões, restauração comprovada, owner/permissões, atomicidade ou bloqueio do lote, concorrência, repetição após recarga, falha parcial e offline. Sem essas evidências, operação insegura bloqueada e sem sucesso fictício.

- planejamento_pessoal_store.js:9/:12 tem transação/revisão/expected; isso não comprova sincronização das fichas com servidor.
- salvarLocalStorage usa banco mestre/chave mensal e envio posterior; múltiplas setItem não provam atomicidade de lote financeiro.
- Reserva legada estende pacote de nuvem. Conciliar com goals não é só trocar getter; exige autorização separada, backup validado e reversão.
- Preservar bloqueios de conflito e recuperação aprovada; nunca forçar banco do celular sobre a nuvem ou executar uma recuperação só porque foi localizada.
- Pagamentos parciais, estornos, movimentos da reserva e mensais específicos permanecem não verificados até confirmação das estruturas existentes.
- Notas privadas e credenciais ficam fora de indicadores, relatórios e massas fictícias.

### D-01 — primeiro lote de código proposto para autorização

**Efeito concreto:** receita 100 com dataPg 20/12 aparece hoje 08/12 como recebida no Dashboard e gráficos. Proposta: retirar somente receitas com data efetiva válida posterior à referência do conjunto realizado desses dois consumidores. Com essa massa, recebido passa 100→0 e previsto por vencimento continua 100.

**Contrato autorizado se o D-01 for aprovado:** apenas a parcela C02/G03 relativa à dataPg futura, preservando fallback histórico de G04 sem resolvê-lo. A aprovação pontual não aprova os demais contratos, nem permite migração.

Arquivos candidatos, para confirmar na leitura anterior à edição:

- automacao/analise_financeira_core.js: reaproveitar valid e referência numa única função pura compartilhada de exclusão de liquidação futura. Eventual função nova é proposta, não API existente. Não mudar chosen/totals globalmente neste lote.
- automacao/dashboard_pessoal.js:model: seleção income/receita realizada. Séries, resultado e percentuais derivados acompanham o conjunto, sem mudar fórmula nem restringir previsto/pendente por hoje.
- automacao/graficos_visao_geral.js:model: income e referenceIncome apenas quando basis realizado. Preservar basis previsto/dateMode; corte de realização usa dataPg válida, mesmo se agrupado por vencimento.
- Regressões focadas existentes test_dashboard_pessoal.cjs/test_graficos_visao_geral.cjs e teste curto entre os dois modelos; recursos_aprovados.json só no ponto pertinente se necessário, sem remover proteções.

Dashboard/gráficos são embutidos antes do núcleo em aplicar_dashboard.py:44/:58. Conferir disponibilidade da função quando model executa e testes autônomos antes de implementar; não duplicar fórmula como fallback silencioso. Se a solução demandar mudança maior de ordem/importações ou outros indicadores, registrar necessidade antes de ampliar o lote.

| Aceite do D-01 (hoje 08/12, seleção dezembro) | Esperado | Limite |
|---|---|---|
| Receita 100: dataPg/vencimento 20/12 | Realizado 0, previsto 100 | Reproduz B02 |
| dataPg 08/12 ou 07/12 | Realizado 100 se dentro dos filtros | Hoje inclusivo |
| vencimento 02/12, dataPg 20/12; gráfico agrupado por vencimento | Realizado 0 | Corte usa pagamento, não agrupamento |
| vencimento 20/12, dataPg 07/12 | Recebimento válido até hoje preservado quando incluído no agrupamento/intervalo atual | Não excluir antecipação só pelo vencimento futuro |
| Pendente 100 para 20/12 | Previsto 100, pendente 100 no escopo, realizado 0 | Não cortar previsão |
| Recebido sem dataPg válida | Legado preservado e lacuna mantida | B03/B04 fora do lote |
| basis previsto nos gráficos | Conjuntos previstos preservados | Não uniformizar previsão híbrida |
| Tipo/Rubrica/Sub-Item/busca/máscaras | Mesma elegibilidade, só corte adicional no realizado de receitas | Sem semântica nova de filtro |
| Total/série mensal/composição/denominador de receita | Futuro ausente de todas as composições afetadas | Não deixar total 0 e detalhe 100 |
| Entradas dos modelos | Sem mutação, armazenamento ou rede | Massa fictícia e função pura |

Fora do D-01: despesas/aportes futuros, datas/status inválidos, cancelados, deduplicação, conversão monetária, fontes de reserva/meta, novos cards/telas, SQL, taxas atuais e publicação. A correção de receita não encerra B02–B14. Não reescrever HTMLs à mão ou gerar oficialmente os três HTMLs nesta subetapa; mudar apenas fontes canônicos e testes pertinentes conforme plano.

Antes da edição: checkpoint local dos arquivos candidatos. Depois: testes focados, comparação fonte/dois consumidores e registro dos resultados/reversão (restaurar checkpoint). Suíte completa, geração oficial e pacote ficam para encerramento. Aprovação do D-01 não autoriza GitHub, Supabase ou dados reais.

### Registro de decisões

| Item | Estado em 01-C | Próxima ação |
|---|---|---|
| Preparar proposta 01-C | Autorizado e concluído documentalmente | Não significa aprovar valores divergentes |
| D-01/C02/G03: corte de recebimento futuro | Proposto, aguardando aprovação | Aprovação pode ser restrita a esse lote, preservando fallback |
| Demais mudanças de significado/fonte/filtro, G01/G04–G17 | Propostas, não implementadas | Confirmar por ID/lote antes da mudança dependente |
| Reserva/meta e demais campos não localizados | Conflito/lacuna preservados | Confirmar ficha/escopo/estrutura; migração separada |
| Fonte de aporte mensal à reserva e capital livre | **Definida pelo usuário: Receita Recebida** | Destinação manual mensal definida pelo usuário; não presumir percentual, rateio ou repetição; implementação ainda não autorizada |
| Publicação, Supabase e dados reais | Fora do escopo | Não executar |

### Verificações da 01-C

Revisados mapa/diário, plano pertinente, AGENTS.md, recursos aprovados e funções afetadas. Verificação documental de 36 contratos com 14 campos obrigatórios (teste incluído), nove grupos e caminhos de arquivo. As 18 provas de 01-B são histórico, não testes novos. Nenhuma correção foi anunciada como aprovada ou testada.

Alterados apenas docs/mapa_integracao.md e docs/PROGRESSO_CODEX.md. Checkpoint prévio: work/checkpoints/01c/. Cópias de entrega: outputs/docs/. Verificação binária final:423 originais preservados e nenhuma fonte adicionada ao app.


### Esclarecimento do usuário após 01-C — origem em Receita Recebida

O usuário informou, antes de aprovar o D-01: “a fonte para aporte mensal destinado à reserva e capital livre para investir vem do item Receita Recebida”. Essa definição atualiza C20/C21 e prevalece sobre a proposta anterior de procurar uma fonte patrimonial para esses dois valores. As observações anteriores de campo não localizado permanecem somente como histórico da inspeção, não como recusa da fonte agora informada.

Definido: origem Receita Recebida. Pendente: valor fixo/percentual/saldo após despesas ou outra regra; referência mensal/recorte/acumulação para capital livre; deduções e valores já destinados; tratamento de receitas sem data confirmada. Nenhuma dessas escolhas é inferida da simples indicação de origem. O aporte mensal para investimentos e os adicionais efetivamente realizados não foram definidos por essa mensagem.

D-01 continua aguardando aprovação. Nenhum código, dado real ou contrato de destinação foi implementado. A fonte não implica destinar100% nem disponibilizar a mesma parcela duas vezes. Mudança documental registrada com checkpoint em work/checkpoints/01c_fonte_recebida/.


### Definição complementar do usuário — preenchimento manual mensal

O usuário definiu que aporte mensal destinado à reserva e capital livre para investir serão lançados **manualmente, a cada mês, a critério da disponibilidade financeira do usuário**, e que a fonte é **Receita Recebida**. Esta definição resolve a pendência anterior de fórmula: não há cálculo automático de valor fixo recorrente, percentual, rateio ou saldo após despesas. C20/C21 passam a refletir essa escolha; referências anteriores à regra a definir são históricas.

A fonte dos recursos é distinta do lugar de registro do valor manual: a proposta mantém um único registro no planejamento, consultado pelos demais módulos, sem duplicar receita. O campo/persistência específico ainda deve ser localizado ou proposto antes da implementação. Não estão autorizados novos cadastros financeiros, migração, aumento automático da reserva, transferência, investimento, repetição mensal automática ou teto automático de destinação. O usuário definiu a forma de informar os dois valores, não a aprovação do D-01.

D-01 segue pendente. Esta rodada apenas atualiza a documentação, com checkpoint em work/checkpoints/01c_destinacao_manual/.


## Execução 01-D — lote D-01 concluído nos fontes

### Autorização e resultado

Após definir os dois campos manuais mensais, o usuário respondeu “aprovado pode seguir”. Executado o D-01 explicitamente apresentado: retirar apenas recebimentos com dataPg válida futura do realizado do Dashboard e dos gráficos. A aprovação não foi estendida a todos os contratos nem à implementação dos campos manuais.

- Regra única: PFAnalysisMath.isFutureSettlement(t,today), em automacao/analise_financeira_core.js. Usa valid existente e compara dataPg com a referência injetada; data ausente/inválida não é redefinida por este helper.
- Dashboard: exclui receita liquidada com data futura de active, propagando o corte a income, soma recebida, séries mensais, fontes/concentração, composições, resultado e percentuais derivados. registered/plannedIncome/pending mantêm sua base anterior.
- Gráficos: exclui receita futura de active apenas no realizado e aplica a mesma regra a referenceIncome. Isso mantém total, série mensal, lista e denominador consistentes. basis previsto permanece com os conjuntos anteriores. Corte usa dataPg mesmo se agrupamento usa vencimento.
- Exemplo aprovado: receita100 com vencimento/dataPg20/12, referência08/12 →recebido0 nos dois módulos, previsto100. Receita paga em08/12 permanece100; antecipação até hoje não é excluída apenas por ter vencimento futuro.
- Regras antigas de ausência de data, status, despesas/aportes futuros, cancelamento e duplicidade não foram alteradas neste lote. Seus achados permanecem pendentes. Entradas manuais mensais C20/C21 continuam requisitos registrados, sem formulário implementado.

### Arquivos e dependência compartilhada

Alterados três fontes: analise_financeira_core.js, dashboard_pessoal.js e graficos_visao_geral.js. Registrado contratos_calculo.recebimentos_ate_referencia em recursos_aprovados.json, consumido pelo teste dedicado e seu wrapper Python de descoberta futura. Nenhuma proteção preexistente foi removida.

Os nove testes que carregavam os módulos isolados receberam carregamento explícito do núcleo: test_cards_dashboard_40, test_comparacao_receitas_despesas, test_dashboard_fonte, test_dashboard_interacoes, test_dashboard_pessoal, test_graficos_comparativos, test_graficos_evolucoes, test_graficos_visao_geral e test_reserva_emergencia (todos .cjs em automacao/). Esses ajustes são de dependência da VM, sem novas funcionalidades.

Em test_graficos_comparativos.cjs, o esperado de receita de janeiro passou122.522→120.022 centavos e a quantidade2→1: recebimento25 com dataPg20/01 deixa de contar em15/01. Comparativo agrupado por vencimento também exclui esse recebimento futuro. Acrescentadas provas de exclusão por ID e retorno do total122.522 ao atingir20/01; nenhuma asserção foi simplesmente removida para ignorar a mudança.

Novos testes: automacao/test_recebimentos_referencia.cjs e .py. O teste carrega Dashboard/gráficos antes do núcleo, como na ordem relativa de embutimento, e chama os modelos após a exportação do núcleo. Não foi preciso alterar ordem/importações do gerador nem adicionar módulo de produção. Chamadores isolados dos modelos devem carregar o núcleo antes de consultar receitas realizadas; não existe fallback silencioso que volte a incluir o futuro.

### Verificações efetivamente realizadas

1. Novo contrato Node:15 cenários comparados entre os dois modelos, com verificações adicionais de referência, intervalo, hoje inclusivo, antecipação, agrupamento por vencimento, máscaras de meses, pessoa/Rubrica/Sub-Item/busca/tipo, totais/séries/composição/denominador, previsto e pendente preservados, fallback legado e imutabilidade. Passou.
2. Wrapper Python: python -B -m unittest discover -s automacao -p 'test_recebimentos_referencia.py'. Passou (1 teste).
3. Onze testes Node existentes passaram: test_dashboard_pessoal, test_cards_dashboard_40, test_comparacao_receitas_despesas, test_dashboard_fonte, test_dashboard_interacoes, test_graficos_visao_geral, test_graficos_comparativos, test_graficos_evolucoes, test_analise_financeira, test_meses_multiplos e test_resumo_periodo_41.
4. python -B automacao/verificar_recursos_aprovados.py passou, conferindo preservações dos HTMLs recebidos. Isso não comprova implantação do D-01 nesses HTMLs, que continuam os originais.
5. test_reserva_emergencia.cjs requer uma pasta de canais gerados. Chamado sem essa pasta falha por argumento ausente; chamado contra os HTMLs recebidos falha na premissa de canal gerado index.html/teste-gemini. A falha com a pasta recebida foi reproduzida com teste e módulos originais do ZIP em work/baseline_01d/automacao. Não foi removida a asserção nem gerado pacote para contorná-la; este teste fica pendente do encerramento com canais gerados.

Não executados: suíte completa, geração oficial, publicação, navegador, conferência visual, PDF/impressão nem tráfego real de sincronização. O plano adotado reserva a geração/suíte integral ao encerramento. Nenhuma alegação de publicação ou implantação no HTML.

### Preservação, entrega e reversão

Checkpoint anterior à edição: work/checkpoints/01d_01/, com manifesto e hashes dos arquivos candidatos; novos arquivos estão listados no manifesto para reversão. Restaurar os candidatos alterados do checkpoint e remover somente os dois novos arquivos de teste reverte o código deste lote; preservar os esclarecimentos do usuário no diário/mapa.

Os13 arquivos originais alterados são3 fontes,1 contrato e9 fixtures de teste. Os410 demais arquivos originais do ZIP permanecem idênticos, incluindo todos os HTMLs. Há dois novos arquivos de teste e os dois documentos de integração adicionados nas rodadas anteriores. Qualquer cache de execução é material intermediário e não integra a entrega.

Cópias revisáveis dos15 arquivos de código/contrato/testes estão em outputs/01-D-D01/automacao; diff em outputs/01-D-D01/alteracoes_D01.diff. Documentos atualizados em outputs/docs/. Essas cópias são fontes para revisão, não pacote de publicação ou HTML instalável; não há instrução de envio ao GitHub nesta rodada.

Estado: D-01 concluído nos fontes, aguardando revisão. Próxima subetapa/lote não iniciado. B03/B04/B07–B14 e correção de despesas/aportes futuros exigem os respectivos contratos e lotes;01-E e escritas de dados reais não são autorizadas implicitamente pela conclusão desta correção.


## Verificação complementar solicitada — teste de reserva resolvido

O usuário pediu resolver a pendência do teste dependente de canais gerados. Executado somente o teste focado existente:

`python -B -m unittest discover -s automacao -p 'test_reserva_emergencia.py' -v`

O wrapper existente gerou os canais em TemporaryDirectory, usando a versão de teste V5.1.57 já fixada no próprio teste, e chamou test_reserva_emergencia.cjs com a pasta correta. A geração inclui verificações estáticas/sintáticas do gerador; não executa a suíte completa nem publica. A pasta temporária é removida ao término do contexto. A versão usada é identificação do teste, não mudança da versão do projeto ou afirmação sobre versão publicada.

**Resultado: PASSOU — 1 teste unittest, em aproximadamente15 segundos.** Foram aprovadas as asserções de reserva nos três canais index.html, distribuicao/app.html e teste-gemini/app.html, além do formulário/indicadores do Dashboard. O teste usa armazenamento/sessões simulados e massas fictícias para persistência, isolamento por conta, intercâmbio de pacotes PC/celular, zero/vazio, confirmação, validação e conflitos. Isso não comprova sincronização em servidor real nem conferência visual no navegador.

A falha anterior era da execução direta contra HTMLs recebidos, sem os canais preparados que o teste exige. Não precisou corrigir produção, enfraquecer asserção ou modificar o gerador: bastou executar seu wrapper adequado. Esta verificação complementar encerra a pendência de reserva registrada no D-01; os registros anteriores permanecem como histórico.

Não foram alterados fontes/testes/contratos de código, HTMLs do repositório, dados reais ou Supabase. Nenhuma publicação, pacote de distribuição final ou suíte completa. A geração em cópia temporária foi específica para o teste solicitado; a entrega oficial final continua separada. Documentos de mapa/diário e cópias de entrega atualizados. Checkpoint documental: work/checkpoints/teste_reserva_isolado/.


## 01-E — conferência isolada do lote D-01

### Autorização e limites

O usuário considerou aprovada a conferência do teste de reserva e autorizou passar à próxima tarefa. Executada a01-E prevista após o primeiro lote: conferir inclusão, edição, baixa, exclusão, restauração e sincronização sobre dados fictícios. A aprovação não foi estendida à correção automática de novos defeitos, implantação de campos manuais ou alterações de dados reais.

Ambiente: VM Node com cópia em memória das funções nativas de index.html e fontes atualizados do D-01; DOM, armazenamento, confirmações e agendamento de sincronização simulados. Sem navegador, banco real, Supabase ou rede. Campos de formulário são fictícios. Funções de cadastro/correção/normalização/persistência/baixa/lixeira/recarga/coleta/aplicação de pacote foram extraídas do arquivo recebido e executadas, em vez de reimplementar os cálculos. Catálogo de referências e funções visuais auxiliares não financeiras foram simulados.

O script preserva o let transacoes do próprio carregador nativo, para não comparar uma cópia desacoplada da que os handlers editam. A referência de data é controlada pelo teste e não altera o relógio do computador.

### Resultados

**14 estados/verificações passaram** para receita recebida nos modelos Dashboard, gráficos e núcleo de análise sob mesmo recorte válido; o valor previsto foi conferido separadamente. A UI real de renderização do Dashboard na VM acompanhou as alterações após os callbacks periódicos. A função render dos gráficos foi exercitada com seu modelo real e construtor visual substituído por texto do resultado: verifica invalidação de cache, não aparência.

| Operação fictícia | Recebido esperado e observado | Previsto esperado e observado |
|---|---|---|
| Banco vazio | 0 | 0 |
| Incluir receita100 com pagamento futuro20/12 e referência08/12 | 0 | 100 |
| Editar valor para150, ainda futuro | 0 | 150 |
| Baixar por dataPg08/12 | 150 | 150 |
| Retirar baixa | 0, com pendente150 | 150 |
| Reaplicar baixa de hoje | 150 | 150 |
| Excluir para lixeira | 0 | 0 |
| Recuperar da lixeira | 150 | 150 |
| Recarregar banco mestre simulado | 150 | 150 |
| Receber pacote com receita200 futura | 0 | 200 |
| Repetir recebimento do mesmo pacote | 0, um registro, sem duplicação | 200 |
| Receber pacote com baixa atual | 200 | 200 |
| Alterar pacote para250 e conferir atualização dos gráficos | 250 | 250 |
| Preparar receita300 para amanhã09/12 | 0 | 300 |

Valores monetários da tabela em reais; arquivo de evidência usa centavos. As funções de consulta não alteraram os lançamentos. Houve histórico de recuperação e agendamento de sincronização no ambiente simulado; isso não é envio ao servidor.

Também passaram quatro testes existentes focados:

- test_sincronizacao_automatica.cjs: cópias equivalentes, histórico, divergência bloqueada, lixeira, falha sem confirmação falsa e deduplicação de requisições de retorno.
- test_sync_celular.cjs: recebimento com backup/consentimento simulados, cancelamentos, conflitos, troca de conta, falha de armazenamento e diagnóstico sem falso sucesso.
- test_cloud_refresh.cjs: renovação concorrente de sessão, retry limitado, falha preservando dados e bloqueios de identidade, com clientes/requisições simulados.
- test_analise_estabilidade.cjs: invalidação de renderização da análise quando dados, dia ou tema mudam, sem reconstruções contínuas por mudanças visuais irrelevantes.

### Lacuna E01 — virada do dia não invalida a tela

Prova: em08/12 foi registrada uma receita fictícia de300 com dataPg09/12. Recebido corretamente0 nos dois módulos. Avançada somente a referência para09/12, mantendo base e filtros, o cálculo puro passou corretamente a300, mas a tela automática do Dashboard e a função de renderização dos gráficos continuaram mostrando0. Uma atualização forçada exibiu300 em ambos.

Causa comprovada no fonte: assinatura de cache em dashboard_pessoal.js:render inclui base/filtros/reserva/tema, mas não today(); estado de cache em graficos_visao_geral.js:render também não inclui today(). Os callbacks periódicos retornam sem recalcular quando só muda o dia. O teste de estabilidade da análise já cobre mudança de dia nesse terceiro módulo, mas isso não protege Dashboard/gráficos.

Esse achado afeta diretamente o corte temporal do D-01: recebimento que passa a ser válido após meia-noite pode permanecer fora do realizado até outra alteração/recarga/atualização. Não há prova de perda de dados; a atualização forçada recupera o valor correto. Os14 estados anteriores não significam que o aceite de atualização automática esteja integralmente cumprido.

### D-02 proposto — correção mínima de atualização por data

- Incluir a referência local do dia na assinatura de renderização de Dashboard e gráficos, reutilizando today() existente. Capturar referência de forma consistente para a consulta, sem modificar o fuso, filtros ou critérios de recebimento.
- Manter os timers atuais; não criar novos intervalos, gravar dados, forçar recálculos contínuos ou redefinir o período selecionado na virada do mês.
- Regressão: receita300 de amanhã mostra0 hoje e300 no próximo dia pelo fluxo automático; nova chamada no mesmo dia sem alteração não reconstrói a tela; previsto permanece300, outras regras/fallback preservadas.
- Fontes candidatos: automacao/dashboard_pessoal.js e automacao/graficos_visao_geral.js; teste focado/contrato pertinente. Sem HTMLs oficiais, migração ou publicação.
- Estado: **proposto, não autorizado nem implementado**. A01-E manda registrar lacunas e parar para aprovação; por isso não foi aplicado como extensão silenciosa do D-01.

### Evidências e preservação

Script de conferência: work/verificar_01e.cjs. Resultado: work/resultado_01e.json, com cópia de entrega outputs/01-E/resultado_01E.json. A lacuna E01 está marcada como lacuna, não como teste de aceitação aprovado. O script é material intermediário de diagnóstico; não foi adicionado um teste permanentemente verde que trate o defeito como comportamento desejado.

Nenhum fonte/teste/contrato de produção adicional alterado nesta rodada; somente mapa/diário. Os15 arquivos de código/contrato/testes do D-01 continuam idênticos às cópias entregues. HTMLs do projeto preservados; sem suíte completa ou geração/publicação oficial. Conferência de UI em navegador e sincronização real continuam não verificadas. Teste de reserva resolvido na rodada anterior permanece válido, sem repetição desnecessária.


## 01-D — lote D-02 aprovado e concluído

### Correção e alcance

O usuário aprovou explicitamente fazer Dashboard/gráficos recalcularem na mudança do dia, sem novos timers nem alterações nos dados. Implementado somente esse lote, fechando a lacuna E01 da conferência01-E.

- dashboard_pessoal.js:render captura uma referência diária local, inclui-a na assinatura de cache e usa a mesma referência no modelo, revisão e demais consultas temporais daquela renderização.
- graficos_visao_geral.js:render captura a referência, inclui-a no estado de cache e usa-a no modelo e inicialização pertinente do filtro por dono.
- Os callbacks/timers existentes continuam os mesmos; ao mudar o dia, a consulta seguinte invalida o cache. No mesmo dia, base/filtros/estado iguais continuam sem reconstrução.
- O período escolhido não é reinicializado pela mudança de mês/ano. Não houve mudança de fuso, regra de recebimento, fallback, valores previstos ou entrada manual mensal.
- Não há persistência, migração, transferência ou acesso a dados reais nessa correção. A atualização ocorre no próximo callback existente quando o app está executando; não se promete execução de timer com navegador suspenso/fechado.

### Arquivos

Dois fontes modificados neste lote: automacao/dashboard_pessoal.js e automacao/graficos_visao_geral.js. Registro em recursos_aprovados.json: contratos_calculo.atualizacao_recebimentos_por_dia. Novos testes permanentes: test_virada_dia_recebimentos.cjs e .py.

O novo teste reaproveita a massa/handlers da prova01-E, mas agora exige o comportamento correto de atualização automática; não considera a lacuna antiga como sucesso. Carrega handlers nativos em VM com armazenamento/DOM/rede simulados e exercita modelo real. O construtor visual dos gráficos é substituído por texto para testar a invalidação sem afirmar fidelidade visual/browser.

Checkpoint anterior: work/checkpoints/01d_02/, com hashes e lista dos dois novos arquivos para reversão. Restaurar os três arquivos alterados desse checkpoint e remover somente os dois testes novos reverte o código do D-02, preservando o D-01. Documentação histórica deve ser preservada com o motivo da reversão.

### Verificações e resultados

- Teste novo Node passou:14 estados de operações da01-E, recebido0 antes da data e300 no dia seguinte por atualização automática nos dois consumidores;30 chamadas adicionais estáveis sem reconstrução; virada de mês/ano mantendo período; base, filtros, armazenamento e quantidade de timers preservados.
- Regressão comprovada: o mesmo teste aplicado aos dois renders anteriores do checkpoint falha na exigência de atualização automática do Dashboard; com os fontes corrigidos passa. Resultado anterior em work/regressao_D02_antes.txt.
- Wrapper Python passou: python -B -m unittest discover -s automacao -p 'test_virada_dia_recebimentos.py' -v (1 teste).
- Seis testes Node relacionados passaram: test_dashboard_pessoal, test_cards_dashboard_40, test_comparacao_receitas_despesas, test_graficos_visao_geral, test_recebimentos_referencia (mantém15 cenários D-01) e test_mes_vigente.
- python -B -X utf8 automacao/verificar_recursos_aprovados.py passou. A verificação confere preservações dos HTMLs existentes; não significa implantação do D-02 nos HTMLs originais.
- Uma chamada de captura do verificador teve falha de decodificação da saída no Windows; a execução explícita em UTF-8 passou sem alteração no verificador ou em suas asserções.

**E01 encerrada no recorte testado:** a mudança de data agora atualiza os recebimentos automaticamente, sem refresh forçado. Testes de sincronização e reserva aprovados nas rodadas anteriores não foram repetidos, pois não houve mudança nos respectivos mecanismos. Não se afirma sincronização real nem teste visual de navegador.

### Entrega e pendências

Cópias dos5 arquivos deste lote: outputs/01-D-D02/automacao/. Diff incremental contra checkpoint do D-01: outputs/01-D-D02/alteracoes_D02.diff. Documentos atualizados: outputs/docs/. São fontes revisáveis, não pacote instalável; para revisão acumulada considerar os fontes D-01 com as substituições D-02.

Nenhum HTML do projeto foi alterado. Sem suíte completa, geração oficial/publicação ou novos campos de planejamento. Permanecem pendentes os demais achados B03/B04/B07–B14, contratos semânticos não aprovados e implementação futura dos dois campos manuais mensais. Não considerar toda a integração01 concluída por resolver D-01/E01. Próximo lote/subetapa não iniciado; o plano determina revisão antes de novo lote.


## 01-D — lote D-03: data inválida não comprova recebimento

### Escopo e autorização

Após aprovar o D-02, o usuário autorizou continuar. Foi anunciado e executado o próximo defeito comprovado B03: receita ainda pendente com texto/data inválida em dataPg aparecia como recebida. O lote é restrito a Receita; a decisão semântica B04 (status explicitamente liquidado sem data válida) permanece como no comportamento legado, sem correção silenciosa.

**Antes:** Receita100, vencimento02/12, status Pendente, dataPg inválida →Dashboard recebido100/pendente0. **Depois:** recebido0/pendente100, previsto100, sem alteração no lançamento original. O resultado passa a coincidir com análise, gráficos e relatório no recorte testado.

### Implementação e qualidade dos dados

- dashboard_pessoal.js:paid usa PFAnalysisMath.valid para a evidência de data de Receita, em vez de Boolean(dataPg). A lista exata de status legados liquidados permanece inalterada. Outros tipos mantêm seu comportamento anterior neste lote.
- dashboard_revisao.js:settled usa o mesmo validador canônico para Receita. O diagnóstico de conflito passa pelo critério settled, evitando chamar uma receita pendente com texto inválido de “pagamento/status conflitantes” ou “recebido sem data”. A data preenchida inválida continua listada em invalidDates.
- Uma data válida com status Pendente ainda sinaliza conflito e continua seguindo o critério existente de evidência de liquidação. Data válida futura segue excluída do realizado por D-01. Não se decide nova política de status nesta rodada.
- Receitas com status Pago/Recebido/Paga/Recebida/Liquidado/feito e sem data válida continuam no fallback legado. Isso não é declaração de que sejam realizado confirmado no novo glossário; a distinção confirmado/inferido permanece pendente em B04.
- Valores, datas, status e armazenamento não são corrigidos automaticamente; o usuário continua responsável por corrigir o registro original pelo fluxo permitido. Só o cálculo e sua classificação de qualidade mudam.

O núcleo PFAnalysisMath.valid já existe e não foi modificado; não foi criada outra fórmula de validação. Dashboard e revisão consultam o mesmo validador quando avaliam Receita. A revisão já era consumida junto ao núcleo no fluxo do app; os testes focados carregam explicitamente essa dependência.

### Testes e contrato

Novo test_recebimentos_data_invalida.cjs, com wrapper Python homônimo. Registrado em contratos_calculo.receita_com_data_invalida de recursos_aprovados.json. O teste D-01 existente foi atualizado somente no esperado agora substituído por D-03: receita com data inválida/status pendente passa de recebido100 para0 e pendente100; não se removeu a proteção de futuro, previsão ou fallback.

Passaram:

1. 40 combinações: data ausente, null, vazia, espaço, texto inválido, dia impossível, mês impossível e29/02 em ano não bissexto; cruzadas com cinco status não liquidados. Recebido0, pendente100 e previsto100; composição/série sem recebimento, qualidade adequada e conciliação com análise/gráficos/relatório; entradas imutáveis.
2. 48 combinações de datas ausentes/inválidas com os seis status liquidados legados, preservando fallback. Também conferidos data válida com status conflitante, data futura, filtros e preservação das outras categorias.
3. Seis testes Node relacionados: dashboard_pessoal, dashboard_revisao, cards_dashboard_40, investimentos_382, recebimentos_referencia (D-01) e virada_dia_recebimentos (D-02), todos com prefixo test_ e sufixo .cjs.
4. Wrapper Python focado: python -B -X utf8 -m unittest discover -s automacao -p 'test_recebimentos_data_invalida.py' -v (1 teste).
5. Verificador de recursos aprovados, executado em UTF-8, sem mudanças nas proteções.

Prova de regressão: o teste novo, aplicado aos dois fontes anteriores do checkpoint, falha por falso recebimento; os fontes corrigidos passam. Evidência em work/regressao_D03_antes.txt. A primeira montagem do script auxiliar de comparação teve colisão de nome de variável; foi corrigida no material intermediário antes de executar a prova, sem mudança no teste de produção.

Os testes usam massas fictícias/VM; não houve consulta de banco, Supabase, sincronização real, navegação visual ou publicação. Não foi repetida a suíte completa nem a geração oficial, reservadas ao encerramento do plano. Verificação de recursos dos HTMLs recebidos comprova preservação, não implantação do lote nesses HTMLs.

### Entrega, reversão e pendências

Checkpoint anterior: work/checkpoints/01d_03/, manifesto com hashes dos quatro arquivos alterados e lista dos dois novos testes. Restaurar os quatro arquivos do checkpoint e retirar somente os dois testes novos reverte o D-03, preservando D-01/D-02. Manter histórico documental da revisão/reversão.

Cópias dos6 arquivos deste lote: outputs/01-D-D03/automacao/. Diff incremental contra o estado D-02: outputs/01-D-D03/alteracoes_D03.diff. Mapa/diário atualizados em outputs/docs/. Entrega de fontes revisáveis, sem pacote instalável ou instrução de publicação.

B03 encerrado no recorte de Receita sem status liquidado e data inválida. B04 e demais conflitos semânticos, cancelados/exclusões, valores ausentes e IDs repetidos continuam pendentes de seus lotes. Data inválida em Despesa/Investimentos não foi corrigida por extensão tácita; o teste protege a restrição de escopo. Os dois campos manuais mensais continuam requisitos documentados, sem nova implementação nesta rodada. Próximo lote não iniciado.


## 01-D — lote D-04: exclusões e cancelamentos nos indicadores

### Autorização e regra reutilizada

Após aprovar o D-03, o usuário autorizou continuar. Foi anunciado e tratado B07: alguns módulos incluíam em totais registros explicitamente cancelados/excluídos, enquanto o relatório por período já os retirava. Foi reutilizada exatamente a regra existente do relatório, sem decidir nova classificação financeira ou alterar os registros.

Regra canônica: PFAnalysisMath.isActiveRecord(t). Ativo significa registro presente, sem deleted:true, excluido:true ou cancelado:true e sem status reconhecido de cancelamento/exclusão (cancelado/cancelada/excluido/excluida/deleted, com a normalização de caixa/acentos já usada no relatório).

A regra não infere exclusão por descrição livre, não converte o texto de flag “true” em booleano, não passa a remover status apenas parecidos e não muda o tratamento de sinais monetários. Espaços/termos adicionais em status não foram normalizados por uma política nova; foi preservado o critério exato preexistente.

### Alterações e cadeia compartilhada

- analise_financeira_core.js: nova função pura isActiveRecord, movida da regra do relatório e exportada em PFAnalysisMath; accepts a aplica antes dos demais filtros financeiros.
- dashboard_pessoal.js:model usa o mesmo predicado ao formar rows/scope. Totais previstos/realizados, composição, custos, pendências, listas e séries passam a derivar somente do conjunto ativo do escopo.
- graficos_visao_geral.js:accepts recusa inativos com a mesma função antes de analisar valor e filtros; categorias, totais, renda de referência e detalhes usam o conjunto resultante.
- resumo_periodo.js: o seletor local active passa a referenciar C.isActiveRecord; o relatório mantém o comportamento anterior, sem outra cópia da fórmula.
- recursos_aprovados.json: registrado contratos_calculo.registros_ativos, com função, fontes, teste e wrapper.

O agregador totals permanece uma função de soma dos conjuntos já selecionados, não um segundo filtro: chamadas de baixo nível devem passar pelo seletor ativo. Auditoria de base completa, mecanismo de lixeira, exclusão/restauração, normalização do banco e funções especializadas de previsão não foram reescritos neste lote. Os quatro seletores e seus consumidores derivados foram o escopo verificado; não se afirma cobertura universal de funções que recebam arrays arbitrários sem seleção.

Não há apagamento, edição de flag/status, baixa ou escrita de dados por esse predicado. Restaurar corretamente um registro na origem pode fazê-lo voltar aos totais; a consulta não executa essa restauração.

### Testes e resultados

Novo test_registros_ativos.cjs, com wrapper test_registros_ativos.py. Usados apenas VM e dados fictícios.

1. Passaram66 combinações:11 marcadores de cancelamento/exclusão ×3 tipos (Receita/Despesa/Investimentos) ×2 situações de pagamento. Para cada caso, um controle ativo25 e um registro inativo100: só25 integra os seletores da análise, Dashboard, gráficos e relatório; previsto/realizado/composição concordam e o registro original continua na massa sem mutação.
2. Pendências e listas não incluem inativo; juros cancelados não entram em custo financeiro. Fluxo e séries não carregam o ID excluído do conjunto. Não se introduz contagem distinta por ID como solução para B09: os IDs dessa prova são únicos.
3. Flags falsas, flag string “true”, texto livre de cancelamento e status não reconhecido mantêm a política anterior do relatório; despesa ativa negativa conserva o sinal. Restauração lógica testada em cópia (flagtrue→false) volta ao total sem alterar a cópia original. Cancelado com data futura também fica fora da previsão.
4. Nove testes Node relacionados passaram: analise_financeira, resumo_periodo_41, dashboard_pessoal, graficos_visao_geral, recebimentos_referencia (D-01), virada_dia_recebimentos (D-02), recebimentos_data_invalida (D-03), relatorios_conciliacao e fluxo_caixa_relatorio, todos com prefixo test_ e sufixo .cjs.
5. Wrapper Python focado passou (1 teste): python -B -X utf8 -m unittest discover -s automacao -p 'test_registros_ativos.py' -v. Verificador de recursos aprovados também passou.
6. Prova de regressão: o mesmo teste aplicado aos quatro fontes anteriores do checkpoint falha porque a análise soma o cancelado; fontes corrigidos passam. Evidência em work/regressao_D04_antes.txt.

Essas provas não acessaram banco pessoal, Supabase, nuvem real ou navegador. Os testes relacionados confirmam que os três lotes anteriores permanecem compatíveis. Não se executou a suíte completa nem a geração oficial reservada ao encerramento. O verificador dos HTMLs recebidos confirma preservações; não comprova implantação do D-04 nesses arquivos.

### Entrega, reversão e estado

Checkpoint: work/checkpoints/01d_04/, com hashes e manifesto. Para reverter o código deste lote, restaurar os cinco arquivos alterados desse checkpoint e remover somente os dois testes novos listados. Preservar histórico documental da revisão/reversão.

Cópias dos7 arquivos do lote: outputs/01-D-D04/automacao/. Diff incremental contra D-03: outputs/01-D-D04/alteracoes_D04.diff. Mapa/diário atualizados em outputs/docs/. Fontes para revisão, não pacote instalável nem instrução de publicação.

B07 encerrado nos seletores descritos e nos marcadores explícitos reconhecidos pela regra anterior. Permanecem pendentes B08 (ausências convertidas em zero), B09 (IDs conflitantes), escolhas semânticas como B04 e demais decisões do mapa. Campos manuais mensais continuam requisitos registrados. Nenhum HTML do projeto alterado; próximo lote não iniciado.


## 01-D — lote D-05: valores ausentes e zero explícito

### Autorização e objetivo

O usuário aprovou D-04 e autorizou seguir com etapas posteriores. Foi anunciado o tratamento de B08: valores ausentes/sem interpretação numérica não podem se tornar zeros presumidos. Executado lote de fontes e adaptação de geração, sem abrir banco real ou reinterpretar zeros já salvos.

Antes: null/string vazia eram aceitos como zero nos seletores e convertidos a0 por normalizarTransacoes. Depois: os seletores excluem valores desconhecidos e os diagnosticam; o adaptador preserva desconhecidos como null na carga normalizada, bloqueia novas gravações vazias e mostra Não informado no formatador nativo. Zero explícito continua válido e contado.

**Limite histórico:** não existe prova para distinguir um zero verdadeiro de um zero anteriormente produzido por coerção. Nenhum zero histórico é convertido em ausência, nem recuperado por estimativa. Não houve migração de bancos reais. A adoção futura de normalização em banco pessoal deve respeitar o backup/consentimento de dados reais do plano; esta rodada não executou carregamento em armazenamento real.

### Seleção, diagnóstico e interface

- Novo PFAnalysisMath.hasKnownAmount(t), usando a aritmética em centavos já existente: rejeita ausência, string vazia/espaço e valor não finito/fora da faixa segura; mantém zeros explícitos e valores válidos que o projeto já aceitava. Não modifica a regra de arredondamento.
- accepts da análise, model do Dashboard, accepts dos gráficos e seleção do relatório por período usam a mesma validação. O agregador de baixo nível continua recebendo conjuntos já validados.
- Dashboard, análise e gráficos passam a disponibilizar invalidAmounts; revisão/qualidade e avisos dos gráficos mostram a quantidade de valores excluídos. O novo diagnóstico informa explicitamente “Base ativa carregada, antes dos filtros.” Não é contagem apenas do recorte nem demonstração de completude da base. Considera tipos financeiros reconhecidos; auditoria global de tipos desconhecidos permanece separada.
- Foram reutilizados os blocos de qualidade/aviso e estilos existentes. O rótulo de valores ausentes já existia no catálogo; adicionadas traduções inglês/espanhol para a explicação do escopo e nova mensagem de validação, sem alterar textos cadastrados.
- Nenhuma quantia desconhecida entra nas composições, séries, pendências ou quantidades financeiras dos quatro seletores. Uma base ativa com valores excluídos não deve ser interpretada como completamente conhecida só porque a soma dos válidos é0; o diagnóstico identifica a lacuna.

### Fronteira de carga, gravação e formato

Novo módulo canônico automacao/aplicar_valores_validos.py, integrado a aplicar_dashboard.py. Ele aplica mudanças pontuais às funções nativas na composição de HTMLs; nenhum HTML extenso foi reescrito manualmente nesta rodada.

1. normalizarTransacoes: valores ausentes, vazios ou não interpretáveis pelo formato numérico existente passam a null no objeto normalizado. Números finitos/numeric strings válidos seguem convertidos pelo mecanismo existente; zero e ajustes negativos já cadastrados preservados. O objeto de entrada não é modificado. Não se promete preservar texto monetário malformado no campo normalizado: null representa dado não calculável; não se escolhe um valor monetário substituto.
2. validarValorLancamento: usa hasKnownAmount para rejeitar vazio/ausência/inválido antes da gravação; mantém a restrição anterior do formulário contra valor negativo. Zero explícito continua permitido. Rejeitar entrada não apaga/substitui o valor já salvo.
3. formatarMoeda nativo: ausência/inválido mostra Não informado; zero explícito continua moeda0. Não foram reescritos todos os formatadores independentes de subsistemas antigos; conferência transversal de consumidores fora do recorte continua no plano.

O adaptador é idempotente e exige âncoras reconhecidas. Fonte ou bloco parcial inesperados interrompem a composição em vez de aplicar correção incompleta. Não altera regiões protegidas de autenticação/carga/sincronização conferidas por hash. O validador do formulário utiliza o núcleo já disponível na interação do usuário; normalização de bootstrap não depende do núcleo para preservar ausência.

A mudança está preparada para a geração final, não implantada nos HTMLs recebidos. O módulo novo deve acompanhar os demais fontes do gerador: foi incluído na entrega deste lote. Nenhuma tabela nova, API, campo de banco ou cadastro financeiro paralelo.

### Verificações

Passaram os três testes do wrapper focado test_valores_ausentes.py:

- 60 combinações (10 formas de ausência/invalidez ×3 tipos ×2 situações de pagamento) com controle25, zero0 e um valor inválido: só os dois registros conhecidos contam; soma25; desconhecido fora de séries/composição/pendências e diagnosticado; entradas imutáveis.
- Zero numérico/textual explícito, centavos e ajustes negativos nas leituras, contador antes dos filtros e cancelados excluídos da qualidade financeira. Sem alterar a política anterior de negativos do formulário.
- Carga, repetição de normalização, validação e formato nativos nos três canais (pessoal/distribuição/teste-gemini) em VM. Foram exercitados os próprios handlers salvarLancamento/atualizarCampoInline: rejeição de ausência preserva valor anterior100 e não chama salvamento. Normalizador original foi confirmado convertendo null→0; versão adaptada preserva null nos três canais.
- Idempotência e proteção contra âncora/bloco desconhecido; hashes de todas as regiões protegidas preservados antes/depois do adaptador nos três canais.
- Composição em memória de três canais via aplicar_dashboard;230 scripts inline compilados, sem executar esses scripts no navegador ou escrever HTMLs no projeto.
- Caminho gerar.generate de distribuição conferido em memória, incluindo suas proteções/patches e compilação de scripts. Não foi chamado build/site nem gerada publicação final.

Também passaram12 testes Node relacionados: analise_financeira, resumo_periodo_41, dashboard_pessoal, dashboard_revisao, graficos_visao_geral, cards_39, recebimentos_referencia, virada_dia_recebimentos, recebimentos_data_invalida, registros_ativos, relatorios_conciliacao e traducoes_35 (prefixo test_, sufixo .cjs). Verificador de recursos aprovados passou.

Regressão demonstrada: o teste de seletores contra os fontes anteriores falha por contabilizar uma ausência como registro de zero. Evidência em work/regressao_D05_antes.txt. Os lotes D-01–D-04 seguem protegidos pelos testes relacionados. Sem suíte completa, consulta a dados reais, publicação, sincronização real ou conferência visual de navegador.

### Entrega e reversão

Checkpoint: work/checkpoints/01d_05/, com hashes e manifesto. Este lote altera9 arquivos originais de fontes/contrato e acrescenta1 adaptador+2 testes. A reversão de código consiste em restaurar os9 arquivos e remover somente os3 novos listados, preservando lotes anteriores e o histórico documental. Não é plano de reversão de dados reais, que não foram acessados.

Cópias dos12 arquivos do lote: outputs/01-D-D05/automacao/. Diff incremental contra D-04: outputs/01-D-D05/alteracoes_D05.diff. Mapa/diário em outputs/docs/. Não são pacote instalável nem instrução de publicação. HTMLs do projeto permanecem idênticos aos recebidos.

B08 tratado nos quatro seletores e fronteiras nativas descritas, com limite expresso para zeros históricos e consumidores antigos independentes. A etapa01 inteira ainda não está encerrada: B09 e decisões de interpretação continuam pendentes. Campos manuais mensais permanecem requisitos registrados.

### Próxima decisão necessária — B09 / D-06 proposto

A fonte recebida pode conter duas linhas com o mesmo ID. A triagem fictícia mostrou duas receitas100 do mesmo ID somadas como200, embora haja uma identidade distinta. Não há evidência para escolher100,200 ou uma das versões como valor oficial. Continuação das etapas não autoriza escolher silenciosamente entre esses valores.

Proposta para revisão: manter todos os registros intactos, mostrar o conflito de identidade e marcar os agregados afetados como **Não confirmado** até conciliação na origem. Se a soma das linhas for mostrada para conferência, identificá-la como soma não confirmada; não chamá-la de total oficial. Indicadores não afetados permanecem disponíveis. Não deduplicar, apagar ou selecionar versão automaticamente. A lista deve permitir conferir as versões, sem inventar dado de desempate.

Teste esperado proposto: duas versões do ID1 geram conflito, não confirmação automática de100/200; dois IDs distintos de100 permanecem total200; repetição do mesmo pacote não cria nova obrigação; correção autorizada dos IDs na origem remove o conflito e recalcula. Essa política ainda precisa de confirmação do usuário antes da implementação, por ser decisão semântica de totais/identidade prevista na01-C/G06. D-06 não iniciado.

## D-06 — política B09 aprovada e implementada nos fontes

- Aprovação do usuário: preservar todas as linhas e indicar Não confirmado até conciliação de IDs repetidos, sem selecionar versão, deduplicar ou excluir.
- PFAnalysisMath.recordIdentity/identityTotals/identityNotice compartilham a detecção. A comparação normaliza somente a chave consultada (texto e espaços externos); não altera IDs gravados. Considera registros ativos da base autorizada; filtrar uma versão não confirma a outra. IDs ausentes mantêm o diagnóstico anterior.
- Dashboard, análise, gráficos e relatório por período qualificam os grupos afetados; os grupos independentes continuam disponíveis. Detalhes exibem IDs e todas as versões conflitantes. Os três relatórios legados recebem aviso no documento; o relatório por período também qualifica células e comparações.
- Números internos permanecem somas de linhas para conferência, acompanhadas de metadados de confirmação; não são valores oficiais quando houver conflito. Consumidores devem respeitar esses metadados. Contagens distinguem linhas e IDs distintos, sem presumir quantidade de obrigações conciliadas.
- Conteúdo das versões é escapado e protegido de tradução automática; mensagens fixas incluídas no catálogo de idiomas. Não há gravação, exclusão, novo timer ou acesso a dados reais.
- Validação: 36 combinações do teste novo, dez testes Node relacionados, wrapper Python novo, três testes de valores ausentes (60 combinações, três canais e 230 scripts compilados em memória) e verificador de recursos aprovados passaram. O teste novo reprova os fontes do checkpoint por falta da indicação de confirmação.
- Checkpoint: work/checkpoints/01d_06/. Entrega incremental: outputs/01-D-D06/. Documentos: outputs/docs/. Fontes/testes para revisão, sem pacote de instalação ou publicação.
- HTMLs oficiais continuam originais. Suíte completa, geração oficial e conferência transversal 01-E permanecem para encerramento. Não se declara concluída a Etapa 01 nem implantada a correção.
- B09 tratado nesse recorte. Permanecem oito decisões de contrato: B04, B05, B06, B10, B11, B12, B13 e B14. C20/C21 (campos manuais mensais provenientes da Receita Recebida) continuam documentados e ainda não implementados.

## D-07 — B06: identidades de poupança explicitadas

- Usuário aprovou continuar após D-06. Executado o recorte de nomenclatura proposto em B06/C27: Dashboard passa a mostrar “Taxa de poupança após aportes” e a fórmula (Receita recebida − despesa paga − aportes pagos) ÷ receita recebida. A análise já identifica “antes de aportes”.
- Nenhuma fórmula, classificação, filtro, status, data ou registro foi alterado. O valor do Dashboard continua após aportes; o da análise continua antes. Não são indicadores equivalentes e não se deve impor igualdade entre eles. C27 completo, inclusive qualificação confirmado/inferido, depende das decisões restantes.
- Acrescentadas traduções EN/ES e contrato de preservação. Teste existente passa a proteger o exemplo receitas10000/despesas8500/aportes1000: Dashboard5%, análise15%, resultado após aportes500 em ambos, entrada imutável e rótulos explícitos.
- Passaram testes Node de Dashboard, análise, identidade conflitante e idiomas, além do verificador de recursos. Aplicação do catálogo idempotente nos oito HTMLs em memória, sem gravá-los.
- O wrapper Python de idiomas passou na parte Node, mas falhou ao exigir igualdade dos HTMLs existentes com as fontes atualizadas. A divergência também foi verificada com o catálogo anterior ao D-07. A asserção foi preservada: requer geração oficial no encerramento; não é teste integral aprovado.
- Checkpoint: work/checkpoints/01d_07/. Entrega incremental: outputs/01-D-D07/ (quatro arquivos de código/contrato/teste e diff incluindo os dois documentos). Não é pacote instalável. HTMLs, dados reais, servidor e publicação não alterados; suíte completa e geração final não executadas.
- B06 resolvido no recorte de nomenclatura. Restam sete decisões semânticas: B04, B05, B10, B11, B12, B13 e B14. A Etapa 01 e a conferência transversal 01-E não estão concluídas. Campos manuais mensais C20/C21 seguem documentados, ainda não implementados.

## Sete decisões finais — delegadas pelo usuário e encerradas documentalmente

- Autorização posterior: “favor fazer todas as sete decisões que faltam sem pedir aprovação”. Substitui a necessidade anterior de reapresentar B04/B05/B10/B11/B12/B13/B14 para decisão, sem autorizar migração de dados reais ou publicação.
- Contratos completos em docs/DECISOES_FINAIS_ETAPA_01.md e índice docs/decisoes_finais_etapa_01.json. Decididos evidência confirmado/inferido, eixos temporais, transferências, natureza financeira, essencialidade/média, reserva canônica com legado separado e busca textual comum.
- Cada contrato define precedência, casos ausentes/conflitantes, compatibilidade, exemplos de aceitação e fontes candidatas. Nenhuma escolha de valor real, migração ou soma de reservas conflitantes foi executada.
- Zero aprovações semânticas pendentes neste conjunto de sete. Isso não significa zero tarefas de programação: a implementação dos sete contratos continua pendente, na ordem registrada; D-01 a D-07 permanecem como antes.
- Rodada documental: código, testes, contratos de recursos implantados e HTMLs não alterados. Validação documental de sete IDs únicos, seções/regras/casos/fontes existentes, igualdade das cópias e integridade dos fontes originais contra entregas anteriores e dos arquivos preservados contra o ZIP. Não executados testes do app, suíte completa, geração oficial, publicação ou acesso a dados reais.
- Checkpoint: work/checkpoints/01d_decisoes_finais/. Documentos e diff: outputs/docs/ e outputs/01-D-Decisoes-Finais/. 01-E e encerramento da Etapa01 ainda pendentes, assim como campos manuais mensais C20/C21.

## D-08 — implementação das sete decisões delegadas

- Autorização: o usuário pediu implementar as sete decisões, dispensando novas aprovações. Implementados B04/B05/B10/B11/B12/B13/B14 em fontes canônicos e consumidores, preservando D-01 a D-07.
- B04: PFAnalysisMath.settlement separa confirmed/future/inferred/pending. Realizado dos quatro seletores exige data efetiva válida até hoje; status sem data continua consultável em subtotal inferido e no Total informado, com valores/detalhes preservados. Datas inválidas e divergências de status continuam no diagnóstico. Despesas e aportes futuros também ficam fora do confirmado.
- B05: previsto usa vencimento; fluxo previsto por liquidação preserva o modo híbrido com nome próprio; realizado confirmado usa evidência datada; Total informado é modo explícito separado. Séries usam o mesmo eixo da base, sem alterar datas gravadas.
- B14: helper único searchMatches consulta por substring literal os seis campos descricao/categoria/subItem/observacao/cliente/fonteReceita, com normalização somente na consulta. Não concatena campos para fabricar correspondência. Dashboard, análise, gráficos e relatórios usam a regra.
- B10: transferências próprias explicitamente identificadas ficam fora do consolidado externo por padrão; inclusão é movimentação explicitamente identificada e fluxo por conta segue controles próprios. Candidatos por descrição continuam para conferência; nenhuma contrapartida é criada. Notas mostram as linhas excluídas e a soma bruta, sem chamá-la de saldo transferido.
- B11/B12: classifications referencia Rubrica/Sub-Item no settings do planejamento da conta/pessoa exatos. Sub-Item prevalece sobre Rubrica; essentialRubrics existente continua como evidência positiva, não como lista de não essenciais. Ausência/conflito mantém estado desconhecido; regex não classifica oficialmente. Natureza financeira e essencialidade são independentes; custo é subconjunto, sem nova soma às despesas.
- Escolha técnica de persistência: o catálogo existente fornece nomes de Rubricas/Sub-Itens; as escolhas por escopo ficam no planejamento já existente, junto dos critérios essenciais, sem novo banco. Formulário oferece seletores por Rubrica/Sub-Item; validatePlan/importação/exportação/PFPlanningStore preservam e validam classifications, coveredMonths e reserveGoalId. Conflitos de revisão continuam protegidos pelo store transacional existente.
- B12: média essencial só é confirmada em meses encerrados integralmente incluídos, com cobertura atestada, classificação completa e IDs sem conflito. Meses sem linhas não geram zero automaticamente; cobertura explicitamente atestada permite zero. Estimativa dos meses com registros permanece separada no modelo; falta de evidência impede meta/cobertura oficial da reserva. Formulário permite atestar os meses sem presumir completude.
- B13: uma ficha de reserva elegível pode ser usada; múltiplas exigem seleção de ficha primária no formulário. Seleção indisponível fica sinalizada. Meta monetária cadastrada e meta calculada em meses são separadas. Legado é exibido com origem própria; divergência impede reserva integrada confirmada, cobertura e progresso. Não houve migração nem soma de fontes. O formulário legado conserva sua função, com nome explícito.
- Dashboard lê planejamento de forma assíncrona por API protegida, aproveitando o ciclo existente; resposta tardia não cruza donos, troca de conta limpa o cache, leitura não grava. Nenhum timer adicionado. Planejamento continua no armazenamento local existente; não foi criada sincronização em nuvem ou alegada equivalência entre dispositivos.
- Análise, Dashboard, gráficos e os quatro relatórios exibem critérios e subtotais inferidos; alertas dos relatórios preservam a falta de data, sem pôr esses valores no caixa confirmado. Textos principais adicionados ao catálogo PT/EN/ES; conteúdo cadastrado é escapado/protegido.
- Teste novo test_contratos_finais.cjs/.py cobre 60 casos de evidência, quatro seletores, eixos/séries, seis campos de busca, transferências, precedência/validação da classificação, cobertura, seleção/conflito de reserva, formulário real, persistência, resposta tardia e Dashboard renderizado em DOM simulado. Regressões antigas tiveram expectativas substituídas quando a decisão mudou o comportamento, mantendo proteção do subtotal inferido; fixtures de contextos inalterados continuam verificadas.
- Validação completa e evidências finais registradas no relatório docs/VALIDACAO_D08.md. Não confundir inspeção automatizada/DOM simulado com conferência visual em navegador ou dados reais.
- Checkpoint e hashes: work/checkpoints/01d_08/. Entrega inclui fontes cumulativos e HTMLs gerados para conferência, sem publicação, GitHub, Supabase, SQL ou dados reais. Os HTMLs recebidos no projeto de trabalho permanecem preservados; geração e sincronização de validação ocorreram em pastas isoladas.
- As sete decisões estão implementadas nos fontes. Isso não declara encerrada toda a integração de 13 etapas. Campos manuais mensais C20/C21 continuam requisito separado e não foram implementados neste lote. Conferência visual, experiência completa e fechamento transversal da Etapa01 permanecem atividades próprias.

Validação final D-08: suíte completa 205/205 e rechecagem final 34/34 aprovadas; geração oficial V5.1.58 concluída em pasta isolada. Ver docs/VALIDACAO_D08.md para escopo, pacotes e limites.

## 02-A — Quadro Completo: receitas, despesas e investimentos

- Usuário aprovou a conferência anterior e autorizou continuar; em 10/12/2026 forneceu nova base. Comparados 443 arquivos: 438 idênticos à cópia aprovada e cinco HTMLs sincronizados diferentes, sem novas diferenças nas fontes financeiras. Base recebida preservada; trabalho em work/projeto_10_12/planejamento-financeiro-main.
- A aprovação visual do D-08 foi registrada como aceite do usuário, sem atribuir ao agente uma inspeção em navegador. O mapa de contratos vigente foi confirmado como referência para a 02-A; pendências como C20/C21 não foram presumidas resolvidas.
- Inserido item02 — Quadro Completo de Lançamentos, imediatamente após o Resumo Executivo. Os nove cards anteriores continuam disponíveis; somente a numeração exibida após a inserção foi deslocada. IDs internos, seletores, gráficos e ações anteriores preservados.
- Grupos 02.1/02.2/02.3 consultam receitas/despesas/investimentos. Novo agrupador PFAnalysisMath.integratedLedger reutiliza chosen, sum, paid, settlement e recordIdentity. Previsto por vencimento; realizado por data efetiva válida até referência; pendências em vencidas/hoje/futuras sem sobreposição. Inferidos e liquidações futuras aparecem separados, sem compor realizado confirmado.
- Quantidade por ID distinto e linhas de origem visíveis. IDs repetidos/ausentes, valor desconhecido e limite numérico inseguro impedem confirmar o agregado afetado. Linhas com valor desconhecido participam da contagem de candidatos e da qualificação, sem serem somadas como zero nem alteradas. A qualificação respeita cada indicador: pendência sem valor não desqualifica outro recebimento datado.
- Os três grupos abrem por detalhes nativos fechados inicialmente, em grade de três colunas com os estilos existentes. Grupos 02.4–02.9 ficam explicitamente ainda não integrados, para a 02-B; não recebem fórmulas provisórias.
- Somente leitura: sem cadastro, novo banco, endpoint, escrita financeira, migração ou timer. Filtros atuais e máscaras de meses são herdados; não introduzido Banco completo nesta subetapa. Detalhamento por lançamento, controles próprios, PDF específico e navegação ampliada pertencem à 02-C.
- Preservada a proteção desktop/touch do Dashboard existente; esta subetapa não declara integração visual do novo quadro ao shell móvel. A biblioteca de cálculo é compartilhável; navegação móvel e responsividade completa permanecem na conferência da 02-C/02-D.
- Versão declarada do gerador atualizada para V5.1.59, com notas PT/EN/ES. Teste de versão atualizado preservando a verificação de independência do contador do GitHub. Composição dos oito HTMLs estabilizada e três aplicativos sincronizados, com regiões protegidas intactas.
- Testes, geração e pacotes finais: docs/VALIDACAO_02A.md. Checkpoint: work/checkpoints/02a/. Sem acesso a dados reais, Supabase, SQL, GitHub ou publicação. Parada após a 02-A conforme divisão do plano; próxima subetapa 02-B integra os seis grupos restantes.

## 02-B — nove grupos integrados, V5.1.60

Em 10/12/2026, o usuário autorizou continuar após a conferência do relatório fornecido. A conferência explicou a diferença entre vencimento e pagamento sem alterar lançamentos. Base de trabalho: projeto de 10/12 acrescido da 02-A aprovada (V5.1.59); hashes dos 18 arquivos da entrega anterior conferidos antes das alterações. Checkpoint recuperável em work/checkpoints/02b.

- Grupos 02.1–02.3 preservados. Integrados 02.4 custo financeiro, 02.5 reserva de emergência, 02.6 perspectiva pessoal, 02.7 resumo financeiro, 02.8 fluxo de caixa e 02.9 atenção/próximo passo, todos com detalhes nativos fechados inicialmente e estilos existentes.
- PFIntegratedOverview compõe os seletores compartilhados. Soma, agrupamentos, fonte de renda, taxa após aportes e progresso de metas usam helpers do núcleo. Sem cadastro, base, banco, endpoint ou fórmula financeira paralela; consulta sem persistência. A taxa após aportes exige receita recebida positiva e resultado numericamente seguro, como o critério de comparação aprovado.
- Custo financeiro exige natureza explicitamente financeira no planejamento, com precedência do Sub-Item. Juros/multas/tarifas/encargos identificados por rótulo exato existente; os demais ficam em outros custos identificados. Descrição não cria classificação. Subtotal identificado e classificação parcial são apresentados separadamente; custos não são somados novamente às despesas. Essencialidade é uma dimensão independente; não classificadas permanecem explícitas.
- Reserva usa reserveState e a ficha primária do planejamento no escopo exato de conta/pessoa, com posição atual independente do intervalo de lançamentos. Meta cadastrada, falta, progresso e excedente usam goalStatus; a barra termina em 100%, preservando percentual real e excedente separados. Reserva legada não é somada e divergência continua não confirmada. Meta calculada em meses exige classificação, cobertura mensal atestada e integridade dos registros dos meses completos.
- Adicionais realizados, campo mensal de reserva C20 e valor mensal livre C21 não ganham fonte fictícia. A ficha contém saldo consolidado, sem movimentos individuais integrados. Campos mensais continuam manuais, conforme disponibilidade do usuário, com origem Receita Recebida, para implementação própria posterior. Economia automática do Card 01 permanece indisponível até sua integração; cenário anual existente do simulador é hipótese em sessão da mesma conta, sem soma ao realizado/reserva.
- Resumo preserva previsto por vencimento e realizado por data efetiva, taxas antes/depois de aportes e quantidades por IDs distintos. Filtros que excluem bases necessárias tornam indicadores compostos não aplicáveis; não são ignorados. Identidades conflitantes, IDs ausentes e valores desconhecidos qualificam somente os agregados afetados. Contagem pode permanecer válida com valor desconhecido, sem transformar ausência em zero.
- Fluxo reutiliza PFPersonalReports.integratedCash, adaptador do cashSnapshot/cashData existente. Não replica saldo inicial, projeção nem calendário. Abertura compatível ausente permanece não informada; zero explícito é válido. Audita também o transporte desde a abertura; saldos/projeções afetados por valor ausente, inferido ou identidade conflitante não recebem confirmação. Pendências sem data futura válida participam da hipótese condicional, mas não produzem um menor saldo datado confirmado. Dono, data de referência e filtros da fonte são conferidos antes de compor o fluxo.
- Alertas usam as regras locais existentes, priorizando problemas de integridade, reserva, atrasos, risco datado e limites cadastrados comparáveis. Limite zero é válido; ausência não vira limite. Comparação de orçamento não ocorre com mês parcial ou filtro que recorte a base. Estimativas e observações não são aconselhamento nem resultado financeiro realizado.
- Dashboard continua usando sua atualização e guarda de autenticação existentes; nenhum timer adicional. Leitura tardia do planejamento e simulação em sessão respeitam dono. Não há gravação financeira, migração, SQL, acesso à conta real ou publicação nesta subetapa. O PDF pessoal conferido não integra testes nem pacote.
- Versão do gerador V5.1.60 e notas PT/EN/ES, novo módulo registrado como recurso obrigatório. Oito HTMLs sincronizados e estabilizados; regiões protegidas intactas. 207 testes passaram com fontes congeladas por SHA-256. Após um ajuste estritamente visual de duas casas decimais nos percentuais, repetidos os contratos 02-A/02-B e conferida a geração; os cinco arquivos de execução afetados pelo ajuste foram identificados e os demais hashes permaneceram iguais. Verificador e geração oficial em pasta vazia aprovados. Detalhes em docs/VALIDACAO_02B.md.
- Testes executam VM/DOM simulado e geração real de arquivos, com dados fictícios. Não atestam inspeção visual em navegador, acesso real ao armazenamento ou sincronização externa. Preservado o guard desktop/touch existente. Controles próprios do quadro, Banco completo, detalhamento de registros, PDF específico, acessibilidade e adaptação móvel ficam para 02-C/02-D. Parada após 02-B; próxima subetapa é 02-C.

## 02-C — consulta e detalhamento, V5.1.61

Em 10/12/2026, o usuário apresentou os grupos da 02-B funcionando e autorizou a próxima subetapa. Pediu expressamente deixar para depois cobertura/meta em meses, adicionais e campos mensais da reserva. Essas fontes e regras não foram alteradas. Base V5.1.60 conferida contra os 21 hashes da entrega anterior; checkpoint em work/checkpoints/02c.

- Quadro mantém nove grupos e cálculos da 02-B. Novo PFLedgerConsult compõe integratedLedger/PFIntegratedOverview/integratedCash; não cria fórmula financeira, banco, cadastro, migração, escrita financeira ou timer periódico.
- Controles locais: Período selecionado/Banco completo, expandir/recolher nove grupos, lista de todos os lançamentos do escopo, detalhes do indicador ou explicação da fonte, voltar aos grupos/topo, salvar quadro em PDF e imprimir. Alterar o escopo do quadro não muda filtros globais.
- Banco completo remove datas, máscara de meses e atalho Atrasados somente nesta consulta, preservando conta, pessoa, tipo, Rubrica, Sub-Item, busca e demais filtros de conteúdo. Considera ambas as datas válidas e inclui registros ativos sem classificação ou sem datas na lista completa. Dados de valor desconhecido continuam explícitos, sem conversão em zero. Se houver mais de dez anos de intervalo, a lista completa continua disponível, e os indicadores informam o limite canônico sem truncamento silencioso.
- Indicadores transacionais abrem linhas de origem com ID, tipo, Rubrica, Sub-Item, descrição, vencimento, pagamento/recebimento, valor e status. Todas as versões de IDs repetidos permanecem; contagem distinta não elimina linhas. Subtotal de valores cadastrados é para conferência, não substitui resultado líquido, saldo, taxa ou meta. Maior fonte detalha apenas as linhas dessa fonte. Indicadores sem movimentos próprios explicam a origem; a reserva consolidada não fabrica histórico.
- Consulta é atualizada pelo fluxo existente. Estado dos grupos/detalhes é local à interface e isolado por dono; troca de conta, bloqueio de valores e saída limpam a consulta e fecham a janela de impressão correspondente. Leitura tardia não restaura conta anterior. Impressão revalida dono/dados/filtros/planejamento antes de imprimir; popup bloqueado ou fonte indisponível falham sem exibir dados antigos.
- PDF do quadro reaproveita preparePaper/printStyles e o diálogo de impressão existentes. Inclui escopo, filtros, referência, valores dos nove grupos e lista/detalhe escolhido, sem botões. A exportação geral do Dashboard preserva os valores envolvidos nos novos botões de consulta. Tabelas impressas mantêm cabeçalhos e todas as colunas.
- No celular/toque, o quadro está em Análise Financeira → 02 — Quadro Completo de Lançamentos. O guard desktop/touch do Dashboard foi mantido. Composição e fontes são as mesmas, com uma coluna no toque e três no PC. Tabelas móveis mostram todos os campos como linhas rotuladas; não escondem dados para caber. Botões/summary nativos, foco visível, rótulos acessíveis, regiões de consulta e rolagem respeitando movimento reduzido.
- Fontes alteradas: dashboard_pessoal.js, analise_financeira.js, aplicar_dashboard.py, idiomas.js, recursos_aprovados.json e metadados/testes de versão. Novos quadro_consulta.js/.css e test_quadro_02c.cjs/.py. Oito templates sincronizados, composição estável e regiões protegidas intactas. PT/EN/ES preservados.
- Validação: 208 testes completos aprovados, com hashes de execução congelados durante a suíte e reconferidos antes de empacotar. Testes focados exercitaram instalação do Dashboard com módulo novo, renderização móvel real em DOM simulado, expansão, detalhes, banco completo, impressão/PDF, preservação do PDF geral, mudanças de escopo, privacidade, leitura tardia e imutabilidade. Após proteção pontual de nomes de alertas contendo tokens de substituição, os contratos 02-A/02-B/02-C foram repetidos, com cinco arquivos afetados identificados e os demais hashes preservados. Verificador de recursos e geração oficial em pasta vazia aprovados.
- Limites: testes de interface usam VM/DOM simulado; não constituem inspeção visual em navegador ou impressão física. Sem acesso à conta real, Supabase, publicação, SQL ou alteração de dados pessoais. C20/C21 e adicionais individuais continuam adiados. A conferência integrada final da Etapa 02 é a próxima subetapa, 02-D. Parada após 02-C.

## Correção da 02-C — controles apagavam o quadro, V5.1.62

O usuário relatou e apresentou imagem do quadro vazio após clicar nos controles. A falha foi reproduzida antes da correção, com Dashboard/controlador reais em VM e uma conta fictícia conectada sem iframe: o Dashboard identificava o dono como local por ausência de parent.pfdUser, enquanto reportContext usava sessionOwner da Análise. A guarda estrita rejeitava a divergência e limpava o conteúdo.

- Base V5.1.61 conferida contra os 22 hashes da entrega anterior. Checkpoint em work/checkpoints/correcao_02c. Esta é uma correção da 02-C, não a execução da 02-D.
- owner() do Dashboard agora utiliza a identificação canônica da sessão da Análise e mantém fallback explícito para janela incorporada/local. reportContext reutiliza essa mesma função; composição, leitura tardia do planejamento, simulação e validação da consulta passam a concordar sobre o dono.
- A validação de igualdade de dono/autenticação não foi removida. Troca de conta continua invalidando a consulta. Quando não é possível confirmar uma sessão, os dados não são mostrados e um aviso substitui a área vazia, em PT/EN/ES.
- Novo teste test_quadro_sessao.cjs/.py executa os módulos reais do Dashboard e controlador com identidade de nuvem sem iframe, local e iframe. Exercita Banco completo, Expandir todos, indicador, lista completa, troca de conta, bloqueio e ausência de timers novos. O teste falhava antes e passou depois. O contrato prévio de contexto inválido foi ajustado para exigir o aviso e ausência de dados, preservando proteção e fechamento da janela de impressão.
- Versão V5.1.62, notas PT/EN/ES e contrato registrados. Oito templates sincronizados com composição estável e regiões protegidas intactas. 209 testes completos passaram com hashes de execução congelados e reconferidos para entrega. Verificador e geração oficial em pasta vazia aprovados; três aplicativos gerados contêm a correção e a versão correspondente.
- Sem alteração de lançamentos, migração, limpeza de armazenamento, nova persistência ou publicação. Valores e fórmulas financeiras não foram alterados. Testes de interface usam VM/DOM simulado; não se declara acesso à sessão real do usuário ou inspeção visual em navegador. Reserva/campos adiados continuam pendentes; próxima subetapa segue 02-D.

## 02-D — testes automáticos concluídos; conferência visual pendente

Em 10/12/2026, o usuário autorizou continuar após a correção da 02-C e solicitou evitar retrabalho/custo de validação. Base V5.1.62 conferida pelos 19 hashes da entrega anterior. Nenhuma função, CSS, template de aplicativo, versão ou fórmula financeira foi alterada nesta rodada; apenas testes, massa fictícia, contrato de QA e documentação.

- Novo contrato test_quadro_02d.cjs/.py usa quadro_02d_base.json e concilia 20 snapshots entre quadro, Dashboard, núcleo compartilhado, relatório de fluxo e resumo por período. Exercita inclusão, edição, baixa, exclusão, restauração e recebimento de nova base em memória; também banco vazio, valor desconhecido, filtro parcial, só receita/despesa, pessoa sem registros, duplicidade, reserva sem meta e limite zero/ausente. Entradas originais permanecem intactas.
- Referências do PDF confirmadas: receitas previstas10000; despesas previstas8500; pagas5600; pendentes2900 em350 vencidas/200 hoje/2350 futuras; sobra prevista antes de investimentos1500; reserva3500/meta15000 =23,33%, faltam11500. Custos financeiros identificados110 já pertencem às despesas, sem dupla soma. Adicionais e campos mensais continuam indisponíveis por decisão anterior do usuário.
- Critérios explícitos: a massa complementar mistura referências que excluem aportes com referências que os incluem. No fluxo canônico, recebidas7000 − pagas5600 − aportes600 = movimento800; abertura1000 resulta em saldo1800. Condicional: abertura1000 + previstas10000 − despesas8500 − investimentos1000 =1500. Os saldos2400/2500 do exemplo complementar excluem investimentos e não foram forçados como resultado do fluxo que inclui aportes. Participação financeira realizada usa110/5600 (1,96%); 110/8500 (1,29%) tem base prevista diferente. Nenhuma fórmula foi trocada para fazer exemplos incompatíveis coincidirem.
- Testes específicos rodaram primeiro. Suíte final: 210 aprovados, sem alterações nos hashes durante a execução. Verificador aprovado e geração oficial em pasta vazia concluída. Runtime de produção permanece idêntico ao da V5.1.62; o único arquivo anterior de automação alterado é o contrato de QA recursos_aprovados.json.
- Tentativa de Chrome headless com perfil isolado e base fictícia foi bloqueada antes de abrir a página: criação do canal IPC negada (mojo/crashpad). O navegador controlado recusou file:// por política de segurança; nenhum contorno de protocolo, servidor alternativo ou controle de outra superfície foi usado. Não houve teste visual executado, screenshot de aprovação, impressão física ou acesso à conta real.
- Automação experimental de navegador e logs de falha ficaram somente em work/. Não foram incluídos como recurso aprovado nem como teste supostamente aprovado. Preparada página manual Conferencia_Visual_02D_V5.1.62.html em outputs/02-D, com componentes da geração oficial, plano em memória e valores fictícios; sem credenciais, conexão à nuvem ou gravação financeira. Seus 12 scripts foram compilados, mas a execução visual não foi atestada.
- Estado: parte automática da 02-D concluída; responsividade real, navegação visual, claro/escuro, teclado e impressão/PDF precisam de conferência manual. Não declarar encerrada a 02-D nem iniciar a Etapa03 como se o aceite visual existisse. C20/C21, adicionais e demais fontes adiadas continuam pendentes. Nenhuma publicação, migração ou alteração de dados reais.

## Retomada — preparação da Etapa 03

O usuário autorizou continuar após a pausa. A conferência visual da 02-D segue pendente; não foi presumido aceite. Realizado levantamento somente leitura dos editores de Dt Pg, salvamento, histórico e wrappers de metadados. Anexo G não localizado no projeto nem na Área de Trabalho pelos nomes pertinentes; solicitada decisão entre requisitos do PDF principal e aguardar esse anexo. Nenhuma implementação ou alteração de dados/versão. Runtime V5.1.62 idêntico aos hashes da 02-D; sem repetir testes sem mudança. Levantamento em outputs/Preparacao-03/LEVANTAMENTO_DT_PG.md. Próxima ação depende da referência escolhida pelo usuário.

## 03-A — edição rápida de Dt Pg, V5.1.63

O usuário forneceu o texto do Anexo G na conversa, resolvendo a referência pendente. Implementada a subetapa A conforme esse texto e o plano principal; a 03-B continua para a matriz ampliada. A conferência visual da 02-D não foi presumida realizada. Checkpoint em work/checkpoints/03a; base fonte preservada a partir da V5.1.62 com os testes da 02-D.

- A célula original Dt Pg, inclusive vazia, passa a abrir rascunho com texto DD/MM/AAAA, calendário, Hoje, Salvar, Cancelar e acesso ao editor completo. Enter salva explicitamente e Esc cancela. Abrir, digitar, escolher calendário, Hoje, perder foco e cancelar não salvam a data.
- Marcador estável na célula preserva a identificação após a decoração de colunas do desktop. O módulo recompõe o botão ao final de renderTable existente, sem alterar a estrutura dos demais campos, acrescentar colunas ou editar pelo Quadro Completo.
- Validação compartilhada de data real; ID único por chave estável, valor conhecido, tipo/status reconhecidos e ausência de marcadores de parcial/ambiguidade. Registros incompatíveis são encaminhados ao editor completo. Limpar data requer confirmação. Data futura exige confirmação explícita e continua fora do realizado confirmado conforme a regra canônica já existente.
- Antes de gravar, revalida dono autenticado, snapshot completo do registro e marca do banco mestre/token local. Conflito não é sobrescrito. authenticatedOwner da Análise expõe a identificação já existente sob autenticação, independentemente do ocultamento visual de valores; não substitui sessionOwner nem altera suas guardas.
- Salvar chama atualizarCampoInline original para dataPg. Esse fluxo reutiliza normalizarTransacoes, salvarLocalStorage e as regras existentes de status. O identificador e todos os campos anteriores, exceto data/status/ID de status derivado, são conferidos antes de confirmar a operação. Sem novo cadastro, tabela ou banco.
- Um diário transitório em memória acompanha as chaves escritas pelos métodos existentes durante a chamada síncrona. Atualização visual e agendamento da nuvem são adiados até concluir persistência e histórico antes/depois. Falhas simuladas nas quatro chaves financeiras e no histórico restauraram memória e valores anteriores, sem envio agendado. Os métodos de armazenamento e callbacks globais são restaurados no finally. Falha na recuperação é declarada não confirmada e bloqueia novas edições rápidas. Isso não cria persistência paralela nem substitui os mecanismos de conflito/sincronização do aplicativo.
- Histórico usa registrarHistorico existente, com ação ALTERAÇÃO DT PG e valores antes/depois de data/status. A sincronização ocorre pelo agendamento existente após persistência local; não há confirmação fictícia de recebimento da nuvem. Offline com sessão identificada permanece no fluxo já existente de sincronização pendente; identidade indisponível bloqueia a edição rápida.
- O script é adaptado para pfdLocal nos dois aplicativos com isolamento. Testes usam a atualização, a normalização, o salvamento e o histórico extraídos do código real, com armazenamento fictício. Cobrem dois modos de armazenamento, metadados, status, confirmação, conflito, perda de sessão, parcial, dez falhas com recuperação e os eventos do editor instalado. A identidade usada nos testes distingue conta conectada sem iframe e namespace de iframe.
- CSS restrito à célula original, com foco visível, rótulos, controles de toque e suporte claro/escuro. A impressão preserva a data salva mesmo quando há rascunho aberto. Nenhum timer periódico novo.
- Novo aplicar_edicao_data.py integrado ao compositor oficial; cinco arquivos novos obrigatórios do recurso/testes. Notas PT/EN/ES e contrato atualizados. Oito templates sincronizados com composição estável e regiões protegidas intactas. Suíte completa: 212 testes aprovados, com hashes de execução congelados/reconferidos. Verificador e geração oficial em pasta vazia aprovados; os três canais contêm V5.1.63 e o módulo correto.
- Sem acesso/gravação em dados reais, Supabase, migração, limpeza de armazenamento ou publicação. Interface validada por eventos/DOM simulado, não por inspeção visual em navegador ou uso de conta real. Próxima: 03-B — ampliar conferência de receita/despesa, atraso/antecipação, parcial, filtros/ordenação, offline e conflito. C20/C21 e demais campos adiados permanecem pendentes.

## Ajuste da 03-A — digitação direta de Dt Pg, V5.1.64

O usuário esclareceu que desejava lançar manualmente a data na coluna, sem clicar em Editar. A V5.1.63 exigia um botão inicial; essa interação foi substituída conforme o pedido. Base conferida contra os 21 hashes da entrega anterior; checkpoint em work/checkpoints/correcao_03a.

- Campo nativo de data sempre visível na célula Dt Pg, inclusive vazia, com digitação manual e calendário do navegador. O botão Editar data foi retirado da célula. O foco mantém o mesmo input, sem recriá-lo, sem abrir modal e sem chamar o editor completo.
- Hoje/Salvar/Cancelar aparecem somente como confirmação compacta na própria linha. Enter/Salvar confirma; Esc/Cancelar descarta; digitação, calendário e perda de foco não gravam. Um valor incompleto do campo nativo não é confundido com uma limpeza de data, evitando apagar a data salva por preenchimento parcial.
- Núcleo de validação, identificação, conflitos, persistência, recuperação, status, histórico e sincronização permanece byte a byte igual antes da camada de interface. O editor completo original continua na coluna Ação. A data salva continua sendo a usada na impressão quando há rascunho aberto.
- Aplicador migra tanto a célula original antiga quanto o botão da V5.1.63 e permanece estável junto aos compositores de estilos e Voltar ao topo. Campos, ordem das colunas, demais edições e Quadro Completo não foram alterados.
- Testes de eventos atualizados verificam input sempre visível, ausência do botão, preservação da identidade do input no foco, digitação/calendário/Hoje sem gravar, Enter explícito, vazio/incompleto, Cancelar/Esc e impressão do valor salvo. Mantidos os testes de regras financeiras, namespace, metadados, conflito e dez falhas simuladas de armazenamento com recuperação.
- 212 testes completos aprovados com hashes de execução congelados/reconferidos. Verificador aprovado e geração oficial V5.1.64 em pasta vazia concluída. Os três aplicativos gerados foram conferidos para o campo direto e módulo correto, com armazenamento isolado nos canais correspondentes. Regiões protegidas e composição estável preservadas.
- Sem publicação, acesso à conta real, gravação de dados pessoais ou migração. A interface foi testada em DOM/eventos simulados; não se declara inspeção visual em navegador. Conferência visual da 02-D e matriz ampliada da 03-B continuam pendentes. Campos da reserva adiados permanecem pendentes.

## Documento 01 / etapa 15 — retirada de textos

# Retirada de textos — V5.1.65
1. Base: V5.1.64 aprovada; pedido do Documento 01/etapa 15 priorizado.
2. Causa: contractNotice compartilhada acrescentava o bloco repetido em cada renderização.
3. Antes: critérios, busca, média/cobertura, reserva/meta e origem legada expostos abaixo dos filtros e alertas.
4. Depois: metodologia fechada nas duas telas; busca nos filtros; reserva/meta em seus cards; alertas preservados.
5. Dados, cálculos, filtros, fontes de reserva, armazenamento e service workers preservados; nenhum dado pessoal alterado.
6. 213 verificações aprovadas: 212 na suíte e o único teste restante no reteste, após atualizar expectativa do texto retirado; verificador e geração aprovados.
7. Dez recortes comparados à V5.1.64: modelos e quadros iguais (20 comparações); oito filtros de apresentação aprovados.
8. Evidências separadas: comparacao_calculos.json, antes_bloco.html, depois_bloco.html e logs.
9. Sem publicação; versão em uso não confirmada. Conferência visual no aplicativo, PC/celular, claro/escuro e impressão/PDF pendentes.

Detalhes: regiões protegidas e composição estável preservadas; metodologia existente delega ao componente compartilhado. Alertas de classificação incompleta, inferidos, transferências e conciliação mantidos. Sem avanço na 03-B, migração ou integração da reserva do PDF 02. Consulta pública da versão indisponível; conferir V5.1.65 publicada em dezembro/2026 nas duas posições das imagens, após filtros e reabertura. A implementação automatizada não equivale a validação visual.

## Classificações nos formulários — 14-B

# Classificações nos formulários — V5.1.66
1. 14-B: implementada a consulta automática dos padrões já cadastrados, em Novo/Editar e Lançamento rápido.
2. Natureza e Essencialidade aparecem após Sub-Item e antes de Descrição; nesta entrega são somente leitura.
3. Fonte oficial preservada: settings.classifications, PFAnalysisMath.classification e PFPlanningStore existente.
4. Um único escopo é recuperado; múltiplos escopos exigem escolha explícita de conta/pessoa, sem fallback silencioso.
5. Sub-Item prevalece sobre Rubrica; ausência permanece Não classificado; essencialidade não se aplica a receitas.
6. Respostas tardias e troca de conta não preenchem campos; sem nova base, escrita, timer, migração ou alteração dos lançamentos.
7. 215 testes completos aprovados; verificador aprovado, geração oficial em pasta vazia e três canais conferidos.
8. Núcleo, store e rotinas originais de salvar/editar/rápido preservados; interface testada em DOM simulado.
9. 14-C pendente: definir/alterar o padrão pelo lançamento com confirmação; exceções, lote e sincronização também pendentes.

Checkpoint: work/checkpoints/classificacao_14b. Referência: PDF Instrucoes_Codex_Classificacao_Automatica_Despesas, aprovado para prosseguimento em subetapas. Esta entrega não implementa 14-C/14-D/14-E nem declara concluído o documento completo. Conferência visual em sessão real, PC/celular, claro/escuro e sincronia entre dispositivos pendentes.

## Reserva de Emergência Principal

# Reserva de Emergência Principal — V5.1.67
1. Fonte existente: goals de reserva e settings.reserveGoalId por dono, conta e pessoa; sem novo cadastro.
2. Rótulos simplificados: Reserva de Emergência Principal, Seleção automática e Salvar configurações.
3. Opções mostram somente nomes; IDs permanecem nos valores internos para salvar a escolha correta.
4. Nenhuma ficha mantém saldo desconhecido e oferece o cadastro original já configurado como reserva.
5. Uma ficha elegível é automática, inclusive quando a selecionada foi excluída; nenhuma gravação acontece na consulta.
6. Várias fichas preservam escolha válida ou pedem outra; o salvamento revalida a seleção na transação existente.
7. 216 testes completos aprovados; verificador, geração em pasta vazia e três canais conferidos.
8. Testados zero/uma/várias, nomes, escolha salva/recarga/exclusão, escopos e igualdade dos indicadores: 2000/4000 = 50%.
9. Saldo, meta, demais configurações e fontes preservados; integração do legado e sincronização PC/celular continuam fora deste lote. Sem publicação; visual pendente.

Checkpoint: work/checkpoints/reserva_principal. Referência: Instrucoes_Codex_Reserva_Emergencia_Principal, escolha do usuário pela alteração menor. Não integra nem concilia as fontes legada/planejamento e não implementa 14-C. Conferência visual em sessão real, PC/celular, claro/escuro e sincronia entre dispositivos pendentes.

## Conciliação local da reserva

# Conciliação local da reserva — V5.1.68
1. Usuário confirmou na conversa a opção 2: ficha principal e valor antigo representam a mesma reserva.
2. Implementada a confirmação explícita nas configurações, por dono/escopo e ID da ficha, usando a estrutura existente.
3. Saldo e meta não mudam; o valor antigo é preservado e nunca somado à ficha principal.
4. Valores iguais sozinhos não confirmam identidade; a confirmação registra o snapshot do valor antigo e sua meta em meses.
5. Atualizações futuras da ficha oficial alimentam os indicadores; mudar a fonte antiga ou a ficha exige nova conferência.
6. A troca da seleção atualiza os valores exibidos e desmarca a confirmação; o salvamento revalida fonte, conta e seleção na transação.
7. 217 testes completos aprovados; verificador, geração oficial e três canais conferidos; dados fictícios e DOM simulado.
8. Persistência, sincronização financeira antiga e lançamentos preservados; nenhuma migração, nova tabela ou publicação.
9. PENDENTE: sincronização PC/celular da ficha oficial e da confirmação, conferência visual e classificação 14-C; este lote não conclui a integração completa.

Checkpoint: work/checkpoints/integracao_reserva. Referência: Codex_02_Integracao_Reserva_Emergencia_Atualizado, usuário confirmou a identidade das fontes. Lote local, sem sincronização nova da ficha oficial e sem 14-C. Conferência visual em sessão real, PC/celular, claro/escuro e sincronia entre dispositivos pendentes.

## Sincronização manual da reserva

# Sincronização manual da reserva — V5.1.69
1. Novo botão Sincronizar reserva em Meu Planejamento Financeiro: usar a mesma conta e V5.1.69 nos dois dispositivos.
2. Reutiliza endpoint, sessão, trava de envio e tabela financeira atuais; sem nova tabela, RPC ou biblioteca.
3. Transporta apenas fichas de reserva e seleção/meta em meses/conciliação dos escopos; não duplica nem soma saldos.
4. Fonte oficial continua no planejamento; base de comparação e cópias de segurança ficam no mesmo registro plans por dono.
5. Alterações nos dois lados são bloqueadas, preservadas e comparadas antes da escolha; decisão obsoleta não sobrescreve nova cópia.
6. PATCH e store condicionais; falhas/rede/offline/troca de conta não confirmam gravação; cópias podem ser baixadas e restauradas.
7. Pacote financeiro preserva a reserva remota; edições financeiras durante envio continuam pendentes. Adaptação dos três canais conferida.
8. 221 testes completos aprovados, verificador e geração final em pasta vazia aprovados; testes de HTTP/IndexedDB/PC-celular simulados.
9. NÃO testado em Supabase nem dispositivos reais; nada publicado e nenhum dado real alterado. Não é sincronização de reserva em segundo plano; 14-C permanece pendente.

Checkpoint: work/checkpoints/sync_reserva. Referência: Codex_02_Integracao_Reserva_Emergencia_Atualizado; continuação autorizada pelo usuário. Transporte manual do domínio da reserva; não inclui classificações/ativos/dívidas/notas do planejamento. Primeiro reaproveita sincronização financeira, depois sincroniza a reserva com CAS. Não se declara teste real nem implantação. Teste em dois dispositivos com conta real, conferência visual e claro/escuro pendentes. Os limites históricos do lote local V5.1.68 foram substituídos pelo contrato reserva_nuvem.

## Retomada prioritária — classificação pelo Novo Lançamento (14-C)

- Usuário aprovou V5.1.69 e solicitou diagnóstico/preparação, informando 16% de créditos; não foi iniciada implementação funcional.
- Direção desejada: Novo Lançamento define a Essencialidade; o quadro em Metas e categorias essenciais reflete o padrão, sem ser cadastro principal.
- Confirmado: 14-B mantém seletores desabilitados; classificação oficial está em settings.classifications e essentialRubrics herdado.
- Novo/Editar/Rápido devem compartilhar gravação segura e reuso mensal, preservando o salvamento existente, PF/PJ, recorrência e demais campos.
- Ponto crítico: ao tornar o quadro consulta, Salvar configurações não pode limpar classifications/essentialRubrics por ausência de controles.
- Gravar padrão exige confirmação do impacto em consultas históricas e coordenação entre IndexedDB e armazenamento dos lançamentos, com recuperação/concorrência.
- Exceção individual não existe no leitor atual; não oferecer sem extensão aprovada. Sincronização V69 transporta reservas, não classificações.
- Plano e retomada: outputs/Retomada-Classificacao-14C; checkpoint: work/checkpoints/pre_14c_entrada. Base funcional continua V5.1.69.
- Somente documentação e checkpoint alterados; não publicar como versão e não repetir testes gerais antes da implementação necessária.

## Classificação pelo Novo Lançamento — 14-C

# Classificação pelo Novo Lançamento — V5.1.70
1. Natureza e Essencialidade podem ser definidas em Novo/Editar/Rápido; Salvar classificação grava o padrão oficial, com confirmação do impacto.
2. Salvar lançamento permanece original e separado; cancelar o lançamento não desfaz uma classificação já salva explicitamente, como informa a interface.
3. Rascunho de classificação pode ser descartado sem alterar campos financeiros; submit financeiro não descarta silenciosamente uma classificação pendente.
4. Padrões antigos são recuperados e reutilizados nos meses seguintes; Sub-Item prevalece e campo não alterado preserva herança.
5. O quadro em Metas e categorias essenciais é consulta; Salvar configurações preserva classifications e essentialRubrics existentes.
6. API revalida dono/campos/padrão/base carregada na transação existente. Sem novo banco, migração ou escrita nos lançamentos ao salvar classificação.
7. 222 testes completos aprovados; verificador e geração oficial aprovados; módulos e três canais conferidos; interface e persistência em ambiente simulado.
8. Edição de data, PF/PJ, recorrência, reserva e sua sincronização V69 preservadas. Código e cópias de retomada registrados.
9. Sincronização de classificações e exceção individual permanecem pendentes. Nada publicado; teste real/visual pendente. Este lote salva um padrão compartilhado.

Checkpoint: work/checkpoints/classificacao_14c. Referência: prioridade explícita do usuário e plano de retomada 14-C. Escolhida gravação de classificação independente e explícita dentro do lançamento, para evitar uma transação fictícia entre dois armazenamentos. Não há exceção individual nem sincronização das classificações. Não se declara teste real nem implantação. Teste em dois dispositivos com conta real, conferência visual e claro/escuro pendentes. O modo de consulta da 14-B foi substituído pelo editor explícito da 14-C, conforme contrato atualizado.

## Sincronização das classificações — V5.1.71

Sincronização das classificações — V5.1.71
1. Botão Sincronizar classificações em Meu Planejamento Financeiro, separado de Sincronizar reserva.
2. Transporta Natureza, Essencialidade e categorias essenciais anteriores de todos os escopos da conta; Sub-Item e herança preservados.
3. Fonte continua Novo/Editar/Rápido; quadro antigo permanece consulta. Salvar classificação e Salvar lançamento continuam separados.
4. Base e token próprios, cópias antes de substituir, comparação nos conflitos, escolha revalidada e gravação condicional.
5. Receber classificações preserva reserva, metas, cobertura, demais fichas e metadados da reserva. Coleta financeira e PATCH preservam os dois domínios.
6. Rascunho aberto permanece preservado; descarte-o para consultar o padrão recebido antes de editar. Alterações concorrentes não são confirmadas como sincronizadas.
7. 226 testes completos aprovados; verificador, geração oficial, três canais e pacote conferidos. HTTP, DOM e IndexedDB simulados.
8. Atualizar PC e celular; salvar padrão e sincronizar primeiro na origem, depois no outro dispositivo. Ambos devem usar esta versão.
9. Nada publicado pelo Codex. Teste visual e dois dispositivos/Supabase reais pendentes. Exceção individual, lote e sincronização automática em segundo plano fora desta entrega.

## Proposta de exceção individual após V5.1.71 — 12/12/2026
1. V5.1.71 aprovada pelo usuário; publicação e teste real não verificados.
2. Próxima pendência avaliada: Somente este lançamento, conforme PDF da Etapa14-C.
3. Leitor atual ignora exceção; normalizador preserva metadados e comparador financeiro detecta diferenças.
4. Recorrência atual copiaria a exceção: precisa de adaptação para as próximas ocorrências usarem o padrão.
5. Proposta: campo opcional no lançamento, precedência por campo e retorno ao padrão; sem novo banco ou migração.
6. Modalidade individual salva com o lançamento; padrão compartilhado mantém o fluxo explícito existente.
7. Sincronização individual seguirá os lançamentos; classificacoes_v1 permanecerá só para padrões.
8. Quatro constatações verificadas com funções reais em VM e dados fictícios; aplicativo não modificado.
9. Proposta completa em outputs/Excecao-Individual-Proposta/PROPOSTA_PARA_APROVACAO.txt; aguardando decisão sobre a extensão.

## Exceção individual implementada — V5.1.72

Exceção individual — V5.1.72
1. Novo, Editar e Rápido oferecem Aplicar a: Padrão da Rubrica/Sub-Item ou Somente este lançamento.
2. Exceção individual é rascunho até Salvar lançamento; Cancelar descarta. O padrão compartilhado mantém Salvar classificação independente e confirmação de impacto.
3. Campo opcional classificacaoIndividual; prioridade por campo sobre Sub-Item/Rubrica/fallback; Usar o padrão herda e Não classificado explícito continua desconhecido. Receita não exige essencialidade.
4. Voltar ao padrão remove a exceção somente ao salvar. Mudança de contexto pede manter/retornar; gravação do padrão em andamento impede trocar modalidade.
5. Persistência original integrada com journal, conferência de ID/dono/base/banco mestre, histórico, recuperação de falhas e efeitos/sincronização depois do commit. Sem novo banco, migração, tabela, API ou timer.
6. Recorrências novas não copiam a exceção; a origem conserva sua escolha. Metadados PF/PJ, regras de valores/datas/status, edição Dt Pg, demais campos e padrões preservados.
7. Exceção acompanha os lançamentos na sincronização financeira; Sincronizar classificações continua sendo somente para padrões. Esquemas inválidos bloqueados antes de normalizar/importar/receber, inclusive lixeira recebida.
8. 229 testes completos aprovados; verificador, geração oficial, módulos/canais e pacote conferidos. DOM, armazenamento e HTTP simulados; nenhuma escrita em conta real.
9. Atualizar ambos os dispositivos; nada publicado pelo Codex. Conferência visual e PC/celular reais pendentes. Classificação em lote continua fora desta entrega.

## Consulta de classificações — 14-D1 / V5.1.73

Consulta das classificações — 14-D1 / V5.1.73
1. Metas e categorias essenciais > Classificação de Rubricas e Sub-Itens recebe busca e filtros Todos, Com pendências e Completos.
2. Contadores mostram combinações Rubrica/Sub-Item, não lançamentos; completude significa Natureza e Essencialidade conhecidas, com herança/fallback existentes.
3. Catálogo usa despesas ativas da conta/pessoa selecionada e padrões/categorias antigas do escopo; sem corte pelo mês. Linhas de outra conta/pessoa/dono não entram.
4. Exceções individuais não contam como padrão compartilhado definido. Novo/Editar/Rápido continuam sendo o ponto de cadastro; nenhum editor adicional foi criado.
5. Busca ignora acentos/caixa e mostra vazio quando necessário. Estado preservado em reconstruções do mesmo dono/escopo, limpo na troca de conta, sem alterar filtros financeiros ou rascunhos de configuração.
6. Enter na busca não envia Salvar configurações. Consulta sem persistência, timers, rede ou mudança de dados. CSS hidden explícito e atualização de contador compatível com tradução.
7. 231 testes completos aprovados; verificador, geração oficial e três canais conferidos. Dados fictícios e DOM simulado; código preservado durante a suíte.
8. V72, exceção individual, recorrência, Dt Pg, reserva, sincronização de padrões e lançamentos preservados. Pacote cumulativo e hashes conferidos.
9. 14-D1 concluída; classificação em lote e conferência visual/real permanecem pendentes. Nada publicado pelo Codex.

## Priorização após V5.1.73 — 14-D2 adiada e 14-E direcionada
1. Usuário aprovou V73 e autorizou pular trabalho não necessário para economizar tempo/créditos.
2. Classificação em lote (14-D2) adiada: conveniência para vários padrões distintos, não dependência do fluxo atual; não implementada nem declarada concluída.
3. Consulta continua leitura; cadastro principal pelo lançamento, padrão compartilhado e exceção individual preservados.
4. Próxima etapa é 14-E: parte automatizada já coberta pelos 231 testes, verificador e geração da V73.
5. Runtime comparado com os hashes da suíte V73, sem diferenças; nenhuma repetição de testes ou mudança funcional nesta avaliação.
6. Roteiro curto em outputs/Conferencia-14E/AVALIACAO_E_ROTEIRO.txt; não criar registros fictícios no banco real.
7. Conferência visual e operação/sincronização em PC/celular reais continuam pendentes; não presumir pelo aceite geral.
8. Sem nova versão, ZIP funcional, commit ou publicação. Última entrega V5.1.73, 63 arquivos.
9. Após conferência, retomar pendência funcional necessária do plano; C20/C21 e adicionais continuam adiados.

## 03-B — conferência automatizada complementar após V5.1.73
1. Usuário autorizou passar à próxima etapa; retomada da sequência original após os complementos de classificação.
2. Matriz existente conferida; realizados somente 38 cenários complementares, sem refazer o editor nem repetir a suíte de 231 testes.
3. Doze casos de receita/despesa antecipada/no prazo/atrasada, conferindo status, data, ID, outros campos, histórico e repetição.
4. Dois casos de filtro/ordenação simulados por ID, dois de falha offline no agendamento depois do commit e dois de alvo removido.
5. Vinte casos de marcadores de parcial bloqueados; namespaces principal e iframe em todos os grupos.
6. Aplicativo e runtime V73 intactos por comparação integral de hashes; sem build, nova versão ou pacote funcional.
7. Parte automatizada da 03-B concluída; uso visual/offline/reconexão/PC-celular reais e 14-E continuam pendentes.
8. Evidências e roteiro em outputs/03-B/RESULTADO_E_RETOMADA.txt; nenhum upload ao GitHub necessário nesta rodada.
9. Próxima: 04-A1, diagnóstico de auditoria somente leitura; confirmar detalhes do Anexo A. Lote e C20/C21/adicionais permanecem adiados.

## 04-A1 — diagnóstico da auditoria somente leitura
1. Usuário autorizou a próxima subetapa; inspecionados comparador, navegação/perfil, isolamento, backup/lixeira, exportações e gerador.
2. Dez provas em VM/dados fictícios confirmaram limitações de assinatura sem ID/status, valor ausente versus zero e módulo legado só desktop.
3. Carregador normaliza/grupa/grava e validador básico não é auditoria completa; não reutilizar esses caminhos como leitor da auditoria.
4. Perfil de ehAdministrador é preferência local; verificação remota dos manuais não comprova política administrativa financeira. Servidor não consultado.
5. Proposta: fotografia somente leitura do mestre atual por dono, quatro regras, contagens distintas, lista/filtros e relatórios do mesmo snapshot.
6. Não inventar histórico bruto anterior à carga nem obrigatoriedades de campos opcionais; nenhuma correção/exclusão/nuvem nessa fase.
7. Runtime V73 integralmente igual à suíte aprovada de 231 testes; sem nova suíte, versão, pacote funcional ou publicação.
8. Diagnóstico/evidências em outputs/04-A1; sem acesso a dados, armazenamento, sessão ou rede reais.
9. Próxima 04-A2: interface/motor somente leitura; confirmar detalhes do Anexo A antes de dependências. 14-E real permanece pendente.

## 04-A2 — primeira auditoria somente leitura / V5.1.74

Auditoria do banco — 04-A2 / V5.1.74
1. Oitava ação em Segurança abre um painel compartilhado, somente leitura, com Analisar banco atual. A navegação móvel usa a ação original existente.
2. Fotografia do mestre atual por dono, sem carregador, normalizador, gravação, correção, exclusão ou sincronização financeira. JSON inválido não vira banco vazio.
3. Quatro regras: duplicidades, campos em branco, datas/status e integridade. ID repetido difere de conteúdo semelhante; opcionais, zero/negativo, antecipação, futuro, parcial e classificação individual respeitados.
4. Resumo conta linhas uma vez com erro prevalecendo; IDs distintos e ocorrências separados. Lista paginada, busca e filtros próprios, sem mexer nos filtros financeiros.
5. Perfil Administrador existente e identidade conferidos em cada operação e após awaits; fotografia SHA-256 e raw/token exatos bloqueiam consulta/exportação desatualizada. Mudança de conta fecha o painel e limpa os resultados.
6. Resumo / PDF usa o diálogo de impressão existente; Excel contém todas as ocorrências da mesma fotografia, com campos dedicados, texto escapado e strings sem fórmulas. Não há download automático sem clique.
7. 234 testes completos aprovados; verificador, geração oficial vazia, três canais e pacote conferidos. Regras, armazenamento, DOM e interfaces de exportação simulados; fontes preservadas durante a suíte.
8. Perfil local não é declaração de política administrativa remota; banco analisado é o estado atual, sem recuperar dados já transformados antes da análise. Anexo A/nove cards/regras adicionais, correções e comparação de nuvem fora desta subetapa.
9. Nada publicado ou aplicado em banco real pelo Codex. Conferência visual, PDF/Excel reais e uso em dispositivos reais pendentes; V73 e demais recursos preservados.

## 04-B3 — prévia sem gravação / V5.1.75

Prévia de revisão da auditoria — 04-B3 / V5.1.75
1. Segurança > Auditoria do banco > Analisar banco atual > Simular revisão deste ID abre a prévia para um ID único; registros com ID ausente ou repetido não são escolhidos automaticamente.
2. Ação simulada: revisar um campo (Descrição, Rubrica, Sub-Item ou Valor), enviar à lixeira, manter ou ignorar. Antes/depois, quantidade e referência da fotografia são exibidos sem gravação; não há botão Aplicar.
3. Mudança de Rubrica/Sub-Item com classificação individual exige manter ou retirar na simulação; valor parcial exige editor completo. Zero e negativos conhecidos são válidos; valor usa até dois decimais e não aceita vazio como zero.
4. Mesmo controlador autenticado da auditoria confere dono, perfil local, fotografia bruta, token e epoch antes/depois de operações assíncronas. Consulta alterada é bloqueada e precisa de nova análise.
5. Interface escapa textos e usa DTO dedicado, sem notas/campos privados. Descartar, reanalisar e fechar limpam a prévia; editar opções remove o resultado anterior. Não altera filtros financeiros.
6. Sem salvamento, exclusão, histórico, sincronização, migração, tabela ou biblioteca nova. Não liga o laboratório em memória ao armazenamento financeiro real.
7. 236 testes completos aprovados; verificador, geração oficial vazia, módulos/CSS e regiões protegidas dos três canais conferidos. Dados, armazenamento, DOM e exportações simulados; visual e dispositivos reais pendentes.
8. Perfil local não comprova política administrativa financeira remota. Gravação real exige backup restaurável e proteções do adaptador efetivo; plano registrado em 04-B2. Anexo A/regras adicionais e itens adiados continuam pendentes.
9. Nenhum banco pessoal foi acessado, nada publicado pelo Codex. Recursos anteriores preservados; pacote cumulativo da V5.1.74.

## V5.1.76 — fechamento das partes de consulta da auditoria

Auditoria — fechamento das partes de consulta / V5.1.76
1. Preserva auditoria local, quatro regras, relatórios e prévia por ID único da V5.1.75. Nenhuma alteração de lançamento foi habilitada.
2. Testar com dados fictícios permite conferir a prévia mesmo sem ocorrências reais. O controlador de demonstração não lê o mestre nem consulta a nuvem; tela e exportações são identificadas como fictícias. Analisar banco atual retorna ao real.
3. Comparar com a nuvem faz consulta GET explícita na mesma conta, conferida antes/depois. Não aplica pacote, envia banco, normaliza registros ou confirma sincronização.
4. Comparação por ID e campos selecionados distingue iguais, campos diferentes, somente local/nuvem e problemas não comparáveis. ID repetido/ausente e estrutura inválida não viram igualdade. Ausência de cópia ou falha de conexão não é banco vazio nem divergência.
5. Resultados são fotografias datadas; a nuvem pode mudar depois da consulta. Lista paginada, Excel completo com resumo e strings sem fórmulas, PDF completo da mesma fotografia. Sem notas, sessão, token ou campos privados nos relatórios.
6. Guardas de dono/perfil, raw/token e epoch bloqueiam resultado/exportação obsoletos. Reanalisar, trocar conta, bloquear ou fechar limpa resultados; testes cobrem retornos assíncronos tardios. Perfil é o controle local existente, sem política administrativa remota nova.
7. 239 testes completos aprovados, verificador e geração oficial vazia, três canais, módulos/CSS, funções financeiras e ZIP conferidos. Dados/DOM/HTTP/exportações simulados; visual, servidor e dispositivos reais pendentes.
8. Correções reais, exclusão, ignorar persistente, histórico de correção e desfazer seguem bloqueados. Ensaios de recuperação não comprovam adesão de todos os gravadores, Storage nativo e locks entre abas. Esses trabalhos NÃO estão encerrados como implementação de produção.
9. Nada publicado pelo Codex. Sem SQL, tabela, migração ou biblioteca nova. Anexo A completo, 14-E real, classificação em lote e C20/C21/adicionais da reserva permanecem pendentes/adiados conforme escopo anterior.

## V5.1.77 — proteção inicial e verificação nativa

Proteção inicial e verificação de gravação — V5.1.77
1. Proteção nativa integrada antes dos gravadores dos três apps, preservando o charset, a guarda Gemini e os corpos/regiões financeiros originais. Prelúdio envolve o carregador antes de sua primeira execução.
2. Presença de marcador de recuperação financeira bloqueia carregamento e set/remove/clear financeiros. Envio não-GET à tabela financeira também é recusado. Não cria marcador financeiro nesta entrega; não altera o fluxo normal sem pendência.
3. Prefixos pessoal, distribuição e teste-gemini são distintos. Autenticação e notas permanecem fora da barreira financeira. Exceção nativa na geração é limitada ao bootstrap canônico, conferido byte a byte; acesso direto fora dele continua bloqueado.
4. Novo botão Verificar proteções de gravação na auditoria executa ensaio com chaves temporárias exclusivas, sem ler/gravar lançamentos e sem enviar rede. Verifica aliases posteriores, remoção/limpeza, leitura de cópia íntegra após outra inválida, API de lock e limpeza.
5. Colisões são recusadas sem apagar chaves existentes. Teste temporário não bloqueia envio financeiro em outras janelas; nomes de teste são distintos de marcadores financeiros. Resultado é datado e só aparece após revalidar conta/perfil.
6. Coordenação completa, recuperação após reiniciar e correções reais continuam explicitamente pendentes/desabilitadas. Não existe produtor de diário financeiro, Aplicar correção, exclusão ou desfazer nesta entrega.
7. 243 testes completos aprovados; verificador, geração oficial vazia e três canais/módulos/CSS/pacote conferidos. Storage/Web Locks/DOM/HTTP simulados: resultado no navegador do usuário ainda precisa ser conferido.
8. Preserva consulta local, modo fictício, prévia e comparação de nuvem da V5.1.76. Não modifica SQL, tabelas, banco mestre, dados pessoais ou credenciais. Sem nova biblioteca, migração ou timer.
9. Próximo: colher o resultado do navegador real, concluir adesão dos gravadores/rollback de memória e recuperação durável antes de ligar correção individual. Versão não publicada pelo Codex; V5.1.76 foi informada como publicada pelo usuário.

## V5.1.78 — coordenação local do mestre e memória

Coordenação local dos gravadores — V5.1.78
1. Integra preflight antes dos gravadores nomeados e verificação de base no limite nativo de Storage e no envio financeiro. Não libera correções individuais, exclusão ou desfazer.
2. Cada janela conserva a base do mestre carregada/persistida por ela. Leitura comum do mestre não atualiza a base de escrita; mudança externa recusa a gravação antiga em vez de sobrescrever a outra versão.
3. Em conflito ou pendência, a janela fica bloqueada e mostra aviso para recarregar. A memória volta ao último mestre conhecido somente se a conta permanece identificada como a mesma. Troca/perda de conta não recebe restauração de dados privados da conta anterior.
4. Escritas próprias atualizam a base; falha de quota do editor DtPg continua recuperável pelo journal existente. Recebimento/envio e aliases ficam sujeitos à barreira. Métodos financeiros e regiões protegidas originais preservados.
5. 30 cenários específicos passaram com carregador, salvador, histórico, editor DtPg e isolamento originais dos três canais, incluindo duas instâncias simuladas com banco compartilhado e leitura que não autoriza sobrescrita.
6. 244 testes completos aprovados com fontes congelados; verificador, geração oficial vazia, três canais, módulos/CSS e pacote conferidos. Storage/HTTP e instâncias simulados; não houve alteração de banco pessoal ou teste real entre abas.
7. Oito capacidades locais da V5.1.77 foram confirmadas pela imagem enviada pelo usuário. Isso não comprova coordenação completa ou recuperação após reiniciar; os dois campos permanecem Pendente e correções reais permanecem Não.
8. Próximo: integrar diário financeiro durável e retomada segura após interrupção. Esta barreira local não é transação atômica entre abas; clientes antigos, IndexedDB e gravadores externos/não participantes não são declarados cobertos universalmente.
9. Sem SQL, biblioteca, migração, timer ou publicação pelo Codex. Consulta/prévia/comparação/modo fictício e demais recursos anteriores preservados. Itens adiados e Anexo A completo permanecem fora desta entrega.

## V5.1.79 — correção individual com recuperação

Correção individual com recuperação — V5.1.79
1. Entrega funcional para editar descrição, rubrica, sub-item ou valor de um lançamento pela auditoria: prévia antes/depois, confirmação e Aplicar correção individual. IDs primários e demais campos/registros preservados. Exclusão e desfazer continuam fora deste escopo.
2. Exige conta/perfil autorizado, sessão confirmada quando aplicável, mesma base/token e uma única janela financeira. Workers atualizados recusam outras janelas; novas navegações participantes aguardam o bloqueio. Gemini mantém a correção real desabilitada.
3. Diário local de duas cópias SHA-256 guarda antes/depois das cinco chaves financeiras conhecidas. A cópia anterior é conferida em restauração isolada antes da escrita. Falta de espaço ou falha de validação recusa a correção.
4. Progresso é persistido antes/depois de cada escrita. Após interrupção, o boot tenta recuperar antes de carregar o banco. Operação confirmada é preservada; incompleta é restaurada. Estado externo inesperado ou cópias inválidas bloqueiam sem sobrescrever. Isso não é teste de queda física de energia.
5. Memória e base são atualizadas depois da confirmação durável. Sincronização só é agendada depois; sucesso local não confirma servidor. Offline/conflito seguem o fluxo existente, sem envio forçado, SQL ou migração.
6. Baixar backup da última correção exporta apenas o diário financeiro da mesma conta. Próxima correção substitui o backup local anterior; baixe-o primeiro se quiser guardá-lo. O arquivo é cópia para conferência/recuperação assistida, sem importador novo nem desfazer automático.
7. 248 testes completos aprovados com fontes congelados; verificador, geração em pasta vazia, ativos/CSS/ordem nos três canais, workers e ZIP conferidos. Motor cobre falhas de cada chave e novas instâncias a partir de todas as fronteiras persistidas; integração usa carregador/gravador/histórico originais.
8. Storage, SW, autenticação, rede e reload são simulados nos ensaios. Não houve alteração de dados financeiros pessoais nem teste real no servidor/dispositivos. Janela única é condição de uso, não garantia para clientes antigos ou código externo não participante.
9. Pacote cumulativo sobre V5.1.78, sem publicação pelo Codex. Recursos anteriores preservados. Conferir visualmente e usar somente correção legítima após instalar; não criar erro no banco para testar. Demais itens adiados permanecem registrados.

## E00 - recuperação da auditoria e escopo preservado

Consultar E00_MAPA_RECUPERACAO_AUDITORIA.md e E00_PREPARACAO_E_RISCOS.md. Matriz limitada ao diário da correção individual; não comprova cobertura da lixeira/IndexedDB/notas pelo backup geral. Completar matriz na E02. Fontes V5.1.79 conferidos contra ZIP fornecido em 15/12; sem alterações executáveis.

## V5.1.81 — consulta e revisão da auditoria

Nove grupos existentes, comparação de suspeitas por linhas, acesso condicionado ao editor original e inventário recolhido de referências. Sem mudança em CSS, cálculos, corpo do editor, motor ou sincronização. E01.03 exclusão/desfazer permanece seguinte; cobertura documental em docs/E01_02_REVISAO_81.md.

## V5.1.82 — lixeira e desfazer condicionado

Novo plano puro auditoria_mutacoes.js integrado antes do motor; diário de seis chaves para operações novas, V2 compatível. Encaminhamento de entradas marcadas da lixeira ao motor durável e desfazer da última operação com conferência pós-estado/nuvem. Transporte original, layout e funções financeiras preservados. Cobertura e limites: docs/E01_03_LIXEIRA_DESFAZER_82.md.

## V5.1.83 — decisões locais da auditoria

auditoria_decisoes.js é módulo puro anterior ao motor. commitDecision valida e grava somente metadados locais por conta/modalidade, sem tocar o diário financeiro ou agendar envio. Interface mantém avisos técnicos e decisões separados. Chave fora do transporte/backup financeiro atual; incluir no levantamento E02. Operações financeiras individuais preservadas; lotes permanecem bloqueados. Próximo E01.04.

## E01.04 — V5.1.84

Relatórios resumo, detalhado e histórico; Excel com histórico separado. Comparação somente leitura preservada. 257 testes aprovados; geração de três canais conferida. Publicação e conferência visual pelo usuário pendentes. Próximo: E02 conforme Plano Executivo.

## E02.01 — matriz integral, base V5.1.84

Conferidas 20 fontes, 12 campos por fonte e sete ensaios simulados. Matriz em E02_01_MATRIZ.json; leitura em E02_01_INTEGRACAO_RECUPERACAO.md. Lacunas de transporte e restauração integral do planejamento identificadas; mecanismos complementares preservados. Sem alteração executável ou de versão. Próximo: E02.02, página 7, backup/restauração antes de ampliar transporte e centralizar acesso.

## E02.02 — V5.1.85: recuperação local do planejamento

Backup integral do planejamento com SHA, metadados e restauração transacional com cópia anterior. Transporte integral ainda pendente na E02.02. 260 testes aprovados; geração de três canais conferida. Publicação e conferência visual pelo usuário pendentes. Próximo: continuar E02.02; transporte integral e ensaios entre cópias antes de centralizar controles.

## E02.02 — V5.1.86: transporte integral do planejamento

Transporte integral no endpoint existente, base/token/cópias por dono, CAS e projeções coerentes de reserva/classificações. Backup inclui planningSync. Provas simuladas; real/visual pendentes. 263 testes aprovados; geração de três canais conferida. Publicação e conferência visual pelo usuário pendentes. Próximo: E02.04, consumidores/PC/celular. Centralização E02.03 condicionada à comprovação.

## E02.04 — V5.1.87: retorno visível da sincronização

Corrigido retorno escrito em bloco oculto: estado por conta reaplicado a todas as instâncias e após render. Mensagem nativa confirmada em laboratório fictício; transporte e cálculos preservados. 265 testes aprovados; geração de três canais conferida. Publicação e conferência visual pelo usuário pendentes. Próximo: E02.04, consumidores/PC/celular. Centralização E02.03 condicionada à comprovação.

## E02.04 — V5.1.88: revisão atual nos consumidores

Análise e novos relatórios conferem a revisão corrente; rotina existente atualiza painel após alteração externa. Falha bloqueia relatório obsoleto. Ciclo local observado em navegador desktop e largura móvel; transporte/CSS/cálculos preservados. 267 testes aprovados; geração de três canais conferida. Publicação e conferência visual pelo usuário pendentes. Próximo: E02.04, consumidores/PC/celular. Centralização E02.03 condicionada à comprovação.

## Etapa 02 — fechamento documental na V5.1.88

E02.01/E02.02/E02.04 consolidadas no escopo local/simulado, com evidência de navegador local; 267 testes finais V88 aprovados. Matriz atual em E02_MATRIZ_V88.json e limites/retomada em E02_FECHAMENTO_V88.md. E02.03 permanece condicionada à comprovação de ambiente real. Sem alteração executável ou de versão nesta rodada. Próximo: página 7, E02.03, conferir pré-requisitos e manter os controles complementares.

## V5.1.89 — Identidade visual revisada

Plano visual pp.1–6, etapas 01–06 preparadas para conferência. 270 testes e geração oficial aprovados. Layout e fundos gerais preservados. Detalhes em IDENTIDADE_VISUAL_REVISADA_89.md. Retomar roteiro financeiro E02.03, Plano Executivo p.7, condicionado à comprovação real.

## E02.03 — V5.1.90: acesso central à sincronização

Plano Executivo p.7; Anexo Técnico pp.15–16 e 55. Após o usuário confirmar que realizou as conferências e está tudo OK, centralizados os acessos na Gestão do planejamento. Confirmações separadas; controles complementares e recuperações preservados em detalhes recolhidos. Relato do usuário sem versão informada, separado da prova simulada/local. 272 testes completos, verificador, geração oficial e navegador local PC/mobile claro/escuro aprovados. CSS/transporte/cálculos intactos; nada publicado. Detalhes em E02_03_CENTRAL_90.md. Próximo: E03.01, Plano Executivo p.8, preservar Dt Pg e conferir regressão existente.

## E03.01 — Dt Pg preservada na V5.1.90

Plano Executivo p.8; Anexo Técnico pp.64–65 (G). Conferência de regressão concluída nos cenários automatizados: 3 testes existentes aprovados e script canônico/namespace confirmado nos três canais. Nenhum defeito demonstrado que justifique alterar fontes ou refazer o editor. Parciais continuam no editor completo; gravação explícita, histórico, IDs, confirmação e recuperação preservados. Não houve novo teste em banco real/dispositivo físico; limites registrados em E03_01_CONFERENCIA_DT_PG.md. Sem código, versão ou pacote novo: permanece V5.1.90. Próximo: E03.02, p.8, conferir recorrência existente antes de implementar.


## E03.02 — prévia isolada; integração ainda pendente

Plano Executivo p.8; Anexo Técnico pp.66–67 (H). Recorrência antiga identificada/testada em pessoal/distribuição (1 teste Python). Componente isolado de prazos, ajustes, seleção e cancelamento aprovado em 144 verificações Node. Demonstração local disponível; não inspecionada em navegador nesta rodada. Nenhuma mudança de produção ou versão: V5.1.90. Não há ZIP de publicação. Detalhes em E03_02_PREVIA_ISOLADA.md. Retomar E03.02 na integração ao salvamento, com E03.03/E03.04 antes de ativar gravações em lote; item ainda sem aceite integral.

## Etapa 03 — V5.1.91: recorrência com prévia e recuperação

Plano Executivo p.8, E03.02–E03.04; Anexo Técnico pp.66–67 (H). Prévia ligada ao formulário; original salvo explicitamente pelo fluxo normal, cópias só após confirmação em separado. Prazos, ajuste, seleção, IDs, dia original, equivalências na base completa e diário protegido reutilizado. Perfil Admin/HTTPS/PWA/janela única continuam exigidos; offline/conflito falham sem forçar. 276 testes completos, verificador e geração aprovados; navegador local PC/mobile nos dois temas com commit fictício. Sem prova nova de servidor/dispositivo físico. CSS antigos e transportes preservados; nada publicado. Detalhes em E03_FECHAMENTO_91.md. Próximo: E04.01 — Plano Executivo p.9, conferir sete fichas existentes antes de alterar.

## E04.01 — V5.1.92: fichas no contexto financeiro

Plano Executivo p.9; Anexo Técnico p.12. Sete formulários canônicos encaminhados às respectivas áreas, sem duplicar registros. Acesso antigo mantido. Dados, IDs, revisão/histórico existentes, rascunhos e filtros preservados. 278 testes completos, verificador e geração aprovados. Navegador local fictício: rascunho e edição do mesmo ID, desktop escuro/mobile claro. Nenhuma prova nova de nuvem/aparelho físico. Detalhes em E04_01_FICHAS_92.md. Próximo: E04.02 — Economia, página 9.

## E04.02 — V5.1.93: oportunidades de economia

Executivo p.9; original06/AnexoB pp.44–46, consolidação p.19. Cinco seções, resumo5+3, Top5+Outras, drilldown local sem filtros globais, comparação equivalente, hipótese0–30% sem gravação e até3 orientações locais. Fontes ausentes de fixa/variável/assinatura sinalizadas: base/economia/projeções indisponíveis, sem inferência por essencialidade/recorrência. Valores ausentes não viram zero. Dados/cenários/ações preservados. 281 testes completos, verificador e geração aprovados; navegador fictício desktop/mobile claro/escuro e preparação de impressão em destino adaptado. Não comprova PDF físico/nuvem/aparelhos. Detalhes em E04_02_ECONOMIA_93.md. Próximo: E04.03 — Controle dos Gastos, página9. Nada publicado.

## E04.02 — V5.1.94: fonte de classificação resolvida

Executivo p.9; original06/AnexoB pp.44–46. Comportamento fixa/variável e assinatura no próprio lançamento, Novo/Editar/Rápido. Mesmos salvamento, conta/ID, histórico, reversão, backup e pacote financeiro. Sem migração presumida. Economia usa variáveis não essenciais/não financeiras; subconjuntos e desconhecidos sinalizados. Dashboard/Quadro seguem fonte automática e seu recorte; projeção anual só em mês completo encerrado. 284 testes completos, verificador e geração aprovados; navegador fictício confirmou perfil salvo e3300/330/2970/3960, mobile/temas/Receita. Sem prova de servidor/aparelho físico. Supersede a limitação de fonte registrada na V93; detalhes em E04_02_CLASSIFICACAO_94.md. Pacote cumulativo sobre V92/V93<=90. Próximo: E04.03 — Controle dos Gastos, página9. Nada publicado.

## Pré-classificação V5.1.95 — PDF p.2 itens4.C–4.E

Frequência opcional no perfil por lançamento, limpeza manual explícita e aplicação seletiva de arquivo privado pelo importador existente. O lote usa diário, recuperação, conta, janela única e conferência da nuvem existentes; banco divergente bloqueia. Valores/datas/status/IDs/recorrência e planejamento preservados. Arquivos pessoais não integram o pacote público. Testes e limites em PRECLASSIFICACAO_95.md e manifesto da entrega. E04.03 suspensa; próxima conferência: publicarV95, aplicar arquivo privado e testar na mesma conta PC/celular. Sugestões automáticas para novos lançamentos ainda pendentes.

## Pré-classificação V5.1.96 — sugestões e prioridade manual

PDF Pré-classificação p.1 itens2–3 e p.2 item4.E. Aplicação V95 confirmada pelo usuário no PC e celular. V96 adiciona regras privadas no planejamento da conta, importação explícita, preenchimento exato em Novo/Editar/Rápido e escolha manual preservada. Carga não altera lançamentos; não há inferência ambígua nem cópia automática. Backup e sincronização integral existentes preservam regras. Ver SUGESTOES_CLASSIFICACAO_96.md e manifesto da entrega para testes, limites e publicação. Após conferir V96: E04.03 — Controle dos Gastos, Executivo p.9.

## E04.03.01 — V5.1.97: navegação do Controle dos Meus Gastos

Executivo p.9; AnexoD pp.53–57, subetapa01 na p.57; simplificação E2/T14. Card03 renomeado, seis destinos, um conteúdo por vez e cadastro central único, sem duplicar ficha. Consultas e cálculos existentes preservados; nenhum CSS, banco, sincronização ou regra privada foi alterado.292 testes completos, verificador e geração aprovados. Evidências antes/depois em iframe1200/390, claro/escuro e consulta móvel; não comprovam PWA completa, celular físico ou servidor. Relatório E04_03_01_CONTROLE_LAYOUT_97.md. Pacote incremental sobreV96<=90. Aceite visual do usuário pendente. Próximo: E04.03 subetapa02 Dados;03 Orçamento e04 Orientações também pendentes. Nada publicado pelo Codex.

## E04.03.02 — V5.1.98: dados do Controle dos Meus Gastos

Executivo p.9; Anexo D pp.54–57, subetapa02 da p.57. V97 aprovada pelo usuário. Seis indicadores, previsto/pago/pendente canônicos, comparação distinta de excesso/restante/sobra, categorias e pendências com detalhe local sem mudar filtros. Limites centrais com cobertura completa por mês/rubrica; zero, ausência, cobertura parcial e recortes incompatíveis separados. Dados ambíguos, parciais e datas inválidas não confirmados. Nenhuma gravação financeira, SQL, migração, CSS, sincronização ou reclassificação.294 testes completos, verificador e geração aprovados. Evidências privadas em iframe1200/390 com dados fictícios, claro/escuro; não comprovam PWA completa ou aparelhos. Detalhes em E04_03_02_CONTROLE_DADOS_98.md. Incremental sobreV97<=90; aceite visual da V98 pendente. Próximo E04.03.03 Orçamento/referência automática;04 Orientações depois. Nada publicado pelo Codex.

## E04.03.03 — V5.1.99: orçamento e referência automática

Executivo p.9; Anexo D pp.55–57, subetapa03 na p.57. V98 aprovada. Limite central explícito (inclusive zero) tem prioridade; ausência mostra referência dinâmica de despesas previstas como sugestão. Cobertura parcial mantém origens por categoria sem misturar um limite total. Editor central único aproveita mês/rubrica, carrega valor salvo e mostra referência do mês/rubrica completos. Salvar é personalização explícita; retorno ao automático exige confirmação e usa remoção recuperável, com escopo/conta/conflito protegidos. spendingData/V98, store, sincronização, CSS e lançamentos preservados.296 testes completos, verificador e geração oficial aprovados. Navegador fictício conferiu PC/celular claro/escuro, salvar, confirmação e cancelar; sucesso da remoção/recuperação testado automaticamente. Não comprova aparelhos, PWA completa ou servidor. Ver E04_03_03_ORCAMENTO_99.md. Pacote incremental V98<=90; aceite visual V99 pendente. Próxima E04.03.04 Orientações e testes. Nada publicado pelo Codex.

## E04.03.04 — V5.1.100: orientações, gráfico e relatório da seção

Executivo p.9; Anexo D pp.54–57, subetapa04. Usuário autorizou apósV99. Até três dicas locais confirmadas, acesso aos cards01/02 e reserva existentes, gráfico previsto/pago/limite e aviso próximo a partir de80% do previsto. Relatório da seção com seis partes, filtros, origens e lançamentos, independente do card aberto, sem controles. Funções canônicas anteriores, CSS, dados, classificações/regras, store e nuvem preservados.300 testes completos, verificador e geração aprovados; transporte simulado entre duas cópias com offline/retomada/conflito e fontes dos três canais conferidos. Navegador fictício1200/390 claro/escuro e relatório preparado em destino adaptado; não prova aparelhos, servidor, PDF físico ou paginação real. Ver E04_03_04_ORIENTACOES_100.md. Quatro subetapas implementadas; aceite visual da V100 e conferências físicas pendentes. Pacote incremental V99<=90. Próxima E04.04 Diagnóstico, Executivo p.9; finalizar integração apósE05. Nada publicado pelo Codex.

## E04.04.01 — V5.1.101: diagnóstico e layout em seis cards

Executivo p.9; Anexo F pp.61–63, subetapa01 na p.63. Seis cards no item05 — Como Está Minha Vida Financeira?, um detalhe por vez, atalhos às consultas existentes e personalização opcional recolhida. Questionário original de dez passos/formulário único e Gemini separados, sem mudanças em cálculos, CSS, dados, store ou transporte. Inventário dos dez passos/fontes em E04_04_01_DIAGNOSTICO_LAYOUT_101.md.302 testes completos, verificador e geração aprovados; navegador fictício1200/390 claro/escuro, rolagem e acesso opcional ao passo1/10. Não comprova aparelhos, PWA completa, servidor ou impressão real. Aceite visual V101 pendente. Pacote incremental V100<=90. Próxima E04.04.02 Integração;03 orientações/personalização e04 relatórios/testes depois; integração final prevista apósE05. Nada publicado pelo Codex.


## V5.1.102 — E04.04.02 — Integração

Executivo p.9; Anexo F pp.61–63, subetapa02 p.63. Seis cards conectados às fontes centrais, contas pendentes detalhadas, reserva atual por conta/pessoa e capacidade mensal somente em meses completos encerrados e atestados. Nova projeção de consulta; funções canônicas anteriores, armazenamento, nuvem, CSS e assistentes preservados. Relatório: docs/E04_04_02_DIAGNOSTICO_INTEGRACAO_102.md. Validação final de 306 testes, verificador, geração oficial e reconstrução incremental; evidências privadas fictícias. Próxima03 orientações/personalização, depois04 relatórios/testes; integração final apósE05. Nada publicado pelo Codex.


## V5.1.103 — E04.04.03 — Orientações e personalização

Executivo p.9; Anexo F pp.61–63, subetapa03 p.63. Até3 orientações com motivo/valor/fonte/ação; mesmas fontes V102, sem cálculos ou gravações novas. Perguntas opcionais nos mesmos campos do assistente, acesso direto0/6/7/8, respostas somente de sessão, retorno e isolamento. Layout/CSS, fórmulas do questionário, nuvem e Gemini preservados. Relatório docs/E04_04_03_DIAGNOSTICO_ORIENTACOES_103.md. Fechamento:310 testes completos, verificador, geração oficial, hashes e reconstrução; evidências fictícias privadas. Próxima E04.04.04 relatórios/testes; final apósE05. Nada publicado pelo Codex.


## V5.1.104 — E04.04.04 — Relatórios e testes

Executivo p.9; Anexo F pp.61–63, subetapa04 p.63. PDF/impressão do item05: seis itens, até3 prioridades, filtros e fontes, idioma atual, saída estática sem formulário/contexto livre; dados atuais ao clique e guarda de conta. Banco vazio não comprova zero/equilíbrio/limite cumprido; zero explícito preservado, qualificação somente no diagnóstico.314 testes completos, verificador e geração oficial aprovados. Capturas fictícias1200/390 claro/escuro; prévia real e PDF português3páginas, renderizado/inspecionado; en/es automáticos, não físicos. Relatório docs/E04_04_04_DIAGNOSTICO_RELATORIOS_104.md. Próxima E05.01 Acumulação, Executivo p.10 e Anexo C pp.47–52; final do diagnóstico na E05.04. Dados/CSS/store/nuvem/Gemini preservados; nada publicado.


## V5.1.105 — E05.01 / C01 — Acumulação

Executivo p.10; Anexo C pp.47–52, subetapa01 p.51. Item02 renomeado, cinco partes internas para sete conteúdos; cinco cards principais e formulário/cenário único preservados. Projeção de leitura com previstos/realizados e médias dos mesmos meses completos encerrados/atestados; capacidade antes dos aportes separada da após aportes. Reserva oficial consolidada, histórico/retiradas não informados e sem migração.318 testes, verificador/geração, fontes/hashes/dependências/reconstrução; dez capturas fictícias1200/390 claro/escuro. Relatório docs/E05_01_C01_ACUMULACAO_INDICADORES_105.md. Próxima E05.01/C02 reserva e histórico (C49/51), depoisC03 cenário eC04 PDF; final diagnóstico naE05.04. Nada publicado.


## V5.1.106 — E05.01 / C02 — Posição consolidada da reserva

Executivo p.10; Anexo C pp.49/51. Base105 aprovada. Fonte oficial da reserva, nome/data, meta/restante, percentual, barra limitada100 e excedente; ausência/conciliação/seleção primária explícitas. Detalhes identificam saldo inicial, adicionais, retiradas e mensal planejado não informados. Modelo validado: somente saldo consolidado. Histórico e gráfico reais pendentes; proposta integrada documentada, sem migração, novo campo persistido ou movimento inventado. Nenhuma gravação pela análise ou timer adicional. Relatório docs/E05_01_C02_RESERVA_CONSOLIDADA_106.md. Testes novos de matemática e desktop/mobile, atualização pela ficha persistida; resultado da suíte completa/geração/hashes/reconstrução no ESTADO.json do pacote. Seis capturas fictícias privadas1200/390 claro/escuro, sem aparelho físico/Supabase real. PróximaC03 simulador/meta/orientações/Card01, depoisC04 PDF; histórico futuro depende de backup e migração aprovada. Temas/CSS/fontes/ícones/store/nuvem/cenário anteriores preservados. Nada publicado pelo Codex.


## V5.1.107 — E05.01 / C03 — Cenário de acumulação

Executivo p.10; Anexo C pp.50/51. Formulário único simplificado, taxa inicial0 nas opções avançadas, presets6/12/24/36/60/120/240 e personalizado1..600. Fonte oficial/capacidade válida, origem e mudança da referência explícitas sem sobrescrever edição; restaurar valores da fonte atual mantendo taxa/prazo. Economia mensal Card01 só por escolha, substitui aporte sem somar. Recálculo no input preserva campo/foco, aceita vírgula decimal, invalida projeções antigas; capital próprio e rendimento separados, meta até600 meses com mesmas fórmulas. Comparações de renda/ações em detalhes; rodapé da meta usa ficha oficial. Sem novo storage/timer/escrita; fonte financeira real Receita Recebida. Relatório docs/E05_01_C03_CENARIO_ACUMULACAO_107.md. Testes independentes de juros/meta e UI desktop/mobile, idiomas; resultado completo no ESTADO.json. Nativo PC/claro com dados fictícios e duas capturas privadas; não aparelho físico/Supabase real. C04 PDF/impressão seguinte; histórico real da C02 continua condicionado a modelo/migração aprovada. Nada publicado pelo Codex.


### Fechamento da validação107

323 casos únicos verificados. A execução completa teve321 sucessos e2 falhas exclusivamente na estrutura dos testes antigos: prefixo da limpeza da sessão e dependência da assinatura de renderização. Foram corrigidos somente test_planejamento_retorno.py e test_quadro_02c.cjs, preservando/reforçando as verificações, e os3 métodos dos módulos afetados passaram na repetição. Hashes comprovam que nenhum fonte do aplicativo mudou entre a suíte completa e a repetição. Resultado consolidado em work/validacao_cenario_107_consolidada_resultado.json; log original mantido com suas2 falhas, não reescrito como execução limpa. Geração/verificador/reconstrução conferidos. Pacote22 arquivos, limite90.


## V5.1.108 — E05.01 / C04 — PDF da acumulação

Executivo p.10; Anexo C p.51. Documento estático de cinco seções/sete conteúdos, contexto/filtros/data/origens e hipóteses separadas da reserva oficial. Lê cenário/rascunho atual validado; inválido não reutiliza resultado anterior. Mesmo documento pelo cabeçalho e topo com item selecionado; guards de conta/bloqueio preservados. Sem controles, notas, contexto livre, escrita ou mudança no layout da aplicação; apenas impressão com CSS localizado. PDF fictício nativo Edge A4paisagem3páginas, renderizado/inspecionado; EN/ES e desktop/mobile automatizados. Amostras privadas fora do ZIP. Relatório docs/E05_01_C04_ACUMULACAO_RELATORIOS_108.md. Suíte/verificador/geração/hashes/reconstrução no ESTADO.json. E05.02 já coberta funcionalmente na C03/V107, sem duplicar controles. Próxima E05.03 Renda Fixa, Executivo p.10/Anexo E58–60; depoisE05.04/fechamento do diagnóstico. Histórico real C02 não migrado; sem servidor/aparelho físico/publicação pelo Codex.


## V5.1.109 — E05.03 / subetapa01 — Renda fixa

Executivo p.10; Anexo E p.60. Calcular sem reconfirmação; quatro cards fechados e retorno, invalidação e validação nativa das taxas preservadas. Impressão inclui resultado calculado mesmo com card fechado. Fórmulas e360 resultados fictícios iguais à V108; controlador oficial preservado com apenas dois textos ajustados. CSS, núcleo financeiro, dados, nuvem e relatórios pessoais intactos. Contrato substitui exigências da confirmação pela solução autorizada e limites. Dez capturas nativas privadas antes/depois, claro/escuro, desktop/viewport móvel; sem telefone físico/consulta real/PDF nativo109. Suíte completa, geração e pacote até90 arquivos registrados no ESTADO.json. Relatório docs/E05_03_01_RENDA_FIXA_SIMPLIFICADA_109.md. Próxima subetapa02: taxas junto aos produtos e capital livre/aporte do planejamento separado da reserva; depois03 resultados/PDF/responsividade. E05.03 ainda não concluída; nada publicado pelo Codex.


## V5.1.110 — E05.03 / subetapa02 — Taxas e valores

Executivo p.10; Anexo E pp.59/60. Seis cards selecionáveis com taxas/estados/data; CDI120, Selic referência, IPCA histórico+juro real manual, Prefixado ausente e anualização da Poupança preservados. Modelo atual sem campos próprios de capital livre/aporte mensal para investir: fallback0 editável e ausência explícita conforme anexo, sem usar reserva/patrimônio/banco/economia/capacidade nem criar cadastro paralelo. Personalizações de sessão, sem escrita financeira. Consulta/cache/fórmulas intactos, status observável;360 resultados iguais à109. Testes controlador real com respostas fictícias/PT-EN-ES/canais e visual nativo Chrome claro/escuro1200/390, clique/teclado. Suíte completa/geração/hashes/pacote registrados no ESTADO.json. Relatório docs/E05_03_02_RENDA_FIXA_TAXAS_VALORES_110.md. Próxima subetapa03: resultados/PDF/impressão/responsividade; E05.03 ainda não concluída. Sem telefone físico/servidor real/publicação pelo Codex.


## V5.1.111 — E05.03 / subetapa03 — Conferência final

Executivo p.10; Anexo E p.60. Impressão somente de resultado calculado compatível com campos atuais; bloqueia rascunho silencioso/inválido/ausente e preserva guardas de sessão. Data/origem no resultado, paginação localizada por data-pa-section mantido no clone. Tabelas móveis até580px com todos os indicadores rotulados por produto; desktop/PDF preservados, sem largura mínima/colunas removidas. Fórmulas/read/índices oficiais intactos,360 resultados iguais à110 e60 cenários independentes. PDF nativo Chrome fictício A4paisagem3páginas, renderizado/inspecionado; evidências privadas fora do ZIP. Sem aparelho físico/consulta real/escrita financeira. Suíte completa/geração/hashes/reconstrução no ESTADO.json. Relatório docs/E05_03_03_RENDA_FIXA_CONFERENCIA_111.md. E05.03 concluída no escopo das três subetapas; fontes de capital/aporte ausentes permanecem fallback explícito. Próxima E05.04/Executivo p.10, incluindo fechamento E04.04 compartilhado. Histórico real C02 segue pendente; Etapa05 não toda concluída; nada publicado pelo Codex.


## E05.04 — Fechamento integrado sobre V5.1.111

Executivo p.10; E04.04 p.9; Anexo F61–63. Análise confirmou integração já implementada, sem alteração funcional/versionamento. Novos ensaios cruzam diagnóstico, acumulação, renda fixa, assistente e relatórios: mesma fonte de reserva/limites/amostras; distinguir antes/depois dos aportes; hipóteses não alteram dados reais; edição/recebimento do planejamento atualizam fontes preservando cenários, aviso de origem e limpeza da sessão. PC/celular automatizados, sem banco/servidor físico. Suíte completa/verificador/geração/hashes e reconstrução no ESTADO.json. JavaScript de produção/HTML/CSS/versão111/gerador/nuvem intactos. Relatório docs/E05_04_FECHAMENTO_INTEGRADO_111.md. Fechamento E04.04/E05.04 conferido; ausências de capital/aporte próprio e histórico real C02 permanecem explícitas. Próxima E06.01/16-A–B, Executivo p.11/Anexo24–27, diagnóstico do Fluxo de Caixa antes de editar. Pacote opcional só testes/documentação, limite90; nada publicado pelo Codex.


## E06.01 /16-A — diagnóstico concluído sobre V5.1.111

Executivo p.11; Anexo Técnico pp.24–27. Mapa, contratos, lacunas e plano mínimo em `docs/E06_01_16A_DIAGNOSTICO_FLUXO_CAIXA_111.md`. Quatro testes Node, fixture fictícia e verificador PASS; hashes de execução iguais ao fechamento E05.04. Sem alteração funcional, nova versão ou publicação. Próximo 16-B (nomes e controles); E06.01 ainda em andamento.


## V5.1.112 — E06.01 /16-B concluído

Executivo p.11; Anexo pp.24–25. Fluxo de Caixa com rótulos simples, datas acessíveis no mesmo formulário e opções técnicas/metodologia recolhidas; avisos relevantes mantidos. Fórmulas, modelos, armazenamento, nuvem e relatórios canônicos preservados. Relatório `docs/E06_01_16B_FLUXO_CAIXA_112.md`; resultados finais no ESTADO.json da entrega. Próximo E06.02 /16-C–D: cinco indicadores e gráfico adaptável, sem presumir zero na ausência de registros.


## V5.1.113 — E06.02 /16-C–D concluída

Executivo p.11; Anexo p.25. Cinco cards do Fluxo de Caixa, despesas/aportes separados, resumo mensal/diário e evolução preservada; lacunas não ligadas e ausência não vira zero. Percentuais somente entre meses inteiros consecutivos com base válida. 340 testes completos PASS; geração oficial, verificador e ensaio visual fictício PC/celular nos dois temas. Núcleos, dados, CSS, persistência e relatórios canônicos preservados. Relatório `docs/E06_02_16CD_FLUXO_CAIXA_113.md`. Pacote cumulativo111/112, limite90; nada publicado pelo Codex. Próxima E06.03 /16-E–F, Executivo p.11; Anexo pp.25–26.


## V5.1.114 — melhoria de saldo inicial solicitada pelo usuário

Consulta automática de data/valor do cadastro; botão reutiliza o editor com ID e campos preenchidos. Zero apenas como padrão não salvo na ausência de cadastro no escopo; fórmulas/valores/CSS intactos. Rótulos simplificados e explicação do transporte automático. 8 testes direcionados PASS, geração/verificador; suíte completa não repetida a pedido do usuário. Relatório `docs/MELHORIA_SALDO_INICIAL_114.md`. Próxima E06.03 /16-E–F, Executivo p.11; Anexo pp.25–26.


## Correção de publicação114 — glossário compartilhado

Removida duplicação de Receitas recebidas que sobrescrevia Received income e bloqueava o teste de respostas do assistente. Verbete canônico reutilizado; sete testes direcionados, verificador e geração PASS. Sem mudança de fórmulas/dados/CSS/editor/versão. Relatório `docs/CORRECAO_PUBLICACAO_114.md`. Complemento do pacote114; próximo E06.03 permanece.
