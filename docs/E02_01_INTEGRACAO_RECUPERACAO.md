# E02.01 — Matriz de integração e recuperação

Plano Executivo: páginas 3 (matriz obrigatória) e 7 (E02.01). Base aprovada: V5.1.84.

Leitura estática e sete ensaios automatizados existentes com dados fictícios; nenhuma consulta a banco pessoal ou servidor. O aplicativo continua V5.1.84.

A matriz completa, com todas as células e evidências, está em E02_01_MATRIZ.json. **Comprovada** sempre se limita ao nível descrito: código ou simulação. Não equivale a comprovação PC/celular/servidor.

## Resultado que orienta a próxima implementação

- Os transportes complementares de reserva e classificações cobrem partes do planejamento, não todas as fichas. Devem permanecer.
- Saldos iniciais, orçamentos, patrimônio, dívidas, metas comuns, economias, configurações gerais e lixeira das fichas não têm transporte integral localizado.
- Exportar planejamento baixa o plan, mas deixa owner/revision e metadados de sincronização de fora. Não há importador integral localizado; exportação isolada não comprova restauração.
- O JSON financeiro comum cobre transações e referências. Histórico/lixeira financeiros, reserva legada, fichas IndexedDB e decisões locais não devem ser presumidos incluídos. Diário da última correção tem outro escopo.
- Notas permanecem independentes; conteúdo não foi lido nem misturado às finanças.

## Visão resumida de cobertura

| Fonte | Envio | Recebimento | Backup | Restauração |
|---|---|---|---|---|
| Lançamentos | comprovada | comprovada | comprovada | comprovada |
| Rubricas/Sub-Itens | comprovada | comprovada | comprovada | comprovada |
| Cópia mensal dos lançamentos | não aplicável | comprovada | não aplicável | comprovada |
| Saldos iniciais | não coberta | não coberta | comprovada | não coberta |
| Orçamentos | não coberta | não coberta | comprovada | não coberta |
| Patrimônio | não coberta | não coberta | comprovada | não coberta |
| Dívidas | não coberta | não coberta | comprovada | não coberta |
| Metas comuns | não coberta | não coberta | comprovada | não coberta |
| Economias cadastradas | não coberta | não coberta | comprovada | não coberta |
| Configurações gerais | não coberta | não coberta | comprovada | não coberta |
| Reserva principal | comprovada | comprovada | comprovada | comprovada |
| Classificações compartilhadas | comprovada | comprovada | comprovada | comprovada |
| Classificação individual | comprovada | comprovada | comprovada | comprovada |
| Lixeira das fichas | não coberta | não coberta | comprovada | comprovada |
| Reserva informada no painel — legado | comprovada | comprovada | não coberta | não coberta |
| Histórico financeiro | comprovada | comprovada | não coberta | comprovada |
| Lixeira financeira | comprovada | comprovada | não coberta | comprovada |
| Decisões locais da auditoria | não coberta | não coberta | não coberta | não coberta |
| Diário e marcadores de correção | não aplicável | não aplicável | comprovada | comprovada |
| Notas pessoais | comprovada | comprovada | pendente | pendente |

## Matriz detalhada

### Lançamentos

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | localStorage planejamento_financeiro_banco_mestre_v1; IDs estáveis; inclui classificacaoIndividual quando presente. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |
| versao | comprovada | Pacote financeiro versao 1; backup versao_banco 2; não confundir com versão do app. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |
| leitores | comprovada | Tabela, Dashboard, Fluxo, Análise, relatórios, calendário, assistentes. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |
| gravadores | comprovada | Gravadores existentes; editor Dt Pg; motor protegido da auditoria. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |
| envio | comprovada | Pacote financeiro: transacoes normalizadas; transporte autenticado existente. | index.html:4882 |
| recebimento | comprovada | aplicarPacoteNuvem grava mestre e cópia mensal; fluxo existente. | index.html:4900 |
| backup | comprovada | JSON financeiro exporta transacoes e referências. Não é backup integral de todos os domínios. | index.html:4335 |
| restauracao | comprovada | Restaurador financeiro valida IDs e aplica transacoes/referências; normaliza/status podem ser recalculados. | index.html:4496 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | index.html:4882, index.html:4900, automacao/classificacao_individual.js:7, automacao/auditoria_transacao.js:32 |

### Rubricas/Sub-Itens

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | pf_catalogo_referencias_v3, extras e ocultos; tabelas de referência. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |
| versao | comprovada | Referências v3; JSON financeiro v2. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |
| leitores | comprovada | Cadastros, seletores, filtros, classificação e auditoria. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |
| gravadores | comprovada | Cadastro e pfGuardarCatalogoReferencias. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |
| envio | comprovada | tabelas_referencia, extras e ocultos no pacote. | index.html:4882 |
| recebimento | comprovada | Catálogo e extras/ocultos recebidos. | index.html:4900 |
| backup | comprovada | JSON financeiro exporta transacoes e referências. Não é backup integral de todos os domínios. | index.html:4335 |
| restauracao | comprovada | Restaurador financeiro valida IDs e aplica transacoes/referências; normaliza/status podem ser recalculados. | index.html:4496 |
| conflito | pendente | Round-trip com conflito dos catálogos completos ainda precisa ser comprovado. | index.html:4882 |
| offline | comprovada | Dados locais consultáveis sem rede. | index.html:4882 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | index.html:4882, index.html:4900, index.html:4335, index.html:4496 |

### Cópia mensal dos lançamentos

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | Chave de getChaveStorageAtual; cópia compatível com o mestre. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |
| versao | comprovada | Derivada; não é outra fonte financeira. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |
| leitores | comprovada | Compatibilidade do carregador. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |
| gravadores | comprovada | salvarLocalStorage, recebimento e diário no mês civil. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |
| envio | não aplicável | Não é enviada como segundo banco; mestre é a fonte. | index.html:4882 |
| recebimento | comprovada | Regravada a partir de transacoes recebidas. | index.html:4900 |
| backup | não aplicável | Transacoes oficiais já estão no JSON; cache não é backup adicional. | index.html:4335 |
| restauracao | comprovada | Recriada pelo gravador; diário guarda chave capturada. | automacao/auditoria_transacao.js:32 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | index.html:4882, index.html:4900, automacao/auditoria_transacao.js:32 |

### Saldos iniciais

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.openings: date, balance em centavos | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Fluxo de caixa | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Orçamentos

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.budgets: month, rubric, limit em centavos | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Controle dos Meus Gastos / limites | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Patrimônio

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.snapshots: date, assets, liabilities, invested, reason | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Patrimônio e relatórios | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Dívidas

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.debts: name, date, balance, initial, installment, rate, months, firstDue | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Dívidas e projeções | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Metas comuns

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.goals: kind goal, current/target em centavos, deadline | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Meu Planejamento / metas | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Economias cadastradas

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.quickWins: name, monthly em centavos | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Economias e simulações | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Configurações gerais

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.settings: savingTarget; demais campos reserva/classificação têm transportes parciais separados | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Esquema plan.version 1; DB v1; revision crescente no registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | PFAnalysisMath/PFPersonalAnalysis; Critérios, metas e cálculos | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.change/upsert; formulários existentes. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | não coberta | Gestão oferece exportar/atualizar; importador de arquivo integral do planejamento não localizado. validatePlan isolado não é restaurador. | automacao/analise_financeira.js:178, automacao/analise_financeira_core.js:13 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Reserva principal

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.goals kind reserve + settings.reserveMonths/reserveGoalId/reserveReconciliation; reserveSync. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| versao | comprovada | Plan/DB v1; envelope v1 com owner/token; revision local. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| leitores | comprovada | Planejamento e consumidores compartilhados. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| gravadores | comprovada | PFPlanningStore.change; engine.sync/restore do domínio. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| envio | comprovada | Extensão reserva_principal_v1; PATCH condicional updated_at, preservando payload financeiro. | automacao/reserva_nuvem.js:13 |
| recebimento | comprovada | Recebimento explícito pelo extrator/merge exclusivo do domínio. | automacao/reserva_nuvem_core.js:4 |
| backup | comprovada | Cópias local/remota retidas no registro Sync; botão baixa cópias JSON. Exportar planejamento omite metadados Sync. | automacao/reserva_nuvem_core.js:4 |
| restauracao | comprovada | engine.restore recompõe o domínio a partir da última cópia local e preserva a posição atual. Importação dessas cópias de arquivo em outro dispositivo não comprovada. | automacao/reserva_nuvem_core.js:4 |
| conflito | comprovada | Base/token + CAS remote updated_at e expectedRevision/expectedData; escolha explícita com duas cópias. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/reserva_nuvem_core.js:4, automacao/reserva_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |

### Classificações compartilhadas

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.settings.classifications + essentialRubrics; classificationSync. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| versao | comprovada | Plan/DB v1; envelope v1 com owner/token; revision local. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| leitores | comprovada | Planejamento e consumidores compartilhados. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| gravadores | comprovada | PFPlanningStore.change; engine.sync/restore do domínio. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |
| envio | comprovada | Extensão classificacoes_v1; PATCH condicional updated_at, preservando payload financeiro. | automacao/classificacao_nuvem.js:13 |
| recebimento | comprovada | Recebimento explícito pelo extrator/merge exclusivo do domínio. | automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Cópias local/remota retidas no registro Sync; botão baixa cópias JSON. Exportar planejamento omite metadados Sync. | automacao/classificacao_nuvem_core.js:4 |
| restauracao | comprovada | engine.restore recompõe o domínio a partir da última cópia local e preserva a posição atual. Importação dessas cópias de arquivo em outro dispositivo não comprovada. | automacao/classificacao_nuvem_core.js:4 |
| conflito | comprovada | Base/token + CAS remote updated_at e expectedRevision/expectedData; escolha explícita com duas cópias. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/classificacao_nuvem_core.js:4, automacao/classificacao_nuvem.js:13, automacao/planejamento_pessoal_store.js:8 |

### Classificação individual

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | transacoes[].classificacaoIndividual; precedência definida no módulo individual. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |
| versao | comprovada | Validação validateIndividual; integra registro transacional. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |
| leitores | comprovada | Modelos e consumidores de essencialidade/natureza. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |
| gravadores | comprovada | Novo/Editar/Rápido por gravador existente. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |
| envio | comprovada | Pacote financeiro: transacoes normalizadas; transporte autenticado existente. | index.html:4882 |
| recebimento | comprovada | aplicarPacoteNuvem grava mestre e cópia mensal; fluxo existente. | index.html:4900 |
| backup | comprovada | JSON financeiro exporta transacoes e referências. Não é backup integral de todos os domínios. | index.html:4335 |
| restauracao | comprovada | Restaurador financeiro valida IDs e aplica transacoes/referências; normaliza/status podem ser recalculados. | index.html:4496 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/classificacao_individual.js:7, index.html:4882, index.html:4900, index.html:4335 |

### Lixeira das fichas

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | plans.data.trash: kind e record completo; separada da lixeira financeira. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| proprietario | comprovada | IndexedDB plans por owner da conta autenticada; fichas com account/person, id. Todas/Todas é escopo explícito, não autorização de outra conta. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| versao | comprovada | Plan.version 1; revisão do registro. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| leitores | comprovada | Recuperação do planejamento. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| gravadores | comprovada | PFPlanningStore.remove/undo. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |
| envio | não coberta | Ausente dos extratores reserva_principal_v1 e classificacoes_v1 e do pacote financeiro básico. | index.html:4882, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| recebimento | não coberta | Nenhum recebimento integral destas fichas localizado nos transportes atuais. | index.html:4900, automacao/reserva_nuvem_core.js:4, automacao/classificacao_nuvem_core.js:4 |
| backup | comprovada | Exportar planejamento baixa somente plan (version e listas); não inclui owner/revision nem metadados reserveSync/classificationSync. Restauração isolada integral pendente. | automacao/analise_financeira.js:178, automacao/planejamento_pessoal_store.js:8 |
| restauracao | comprovada | Desfazer local recoloca ficha; bloqueia colisão de ID. Arquivo integral não tem importador localizado. | automacao/planejamento_pessoal_store.js:8 |
| conflito | comprovada | IndexedDB transacional; expectedRevision/expectedData no transporte e ficha esperada em editar/remover. Não comprova conflito remoto de ficha sem transporte. | automacao/planejamento_pessoal_store.js:8 |
| offline | comprovada | Armazenamento IndexedDB local; sem confirmação remota para fichas sem transporte. Quota/perda física do dispositivo não cobertas. | automacao/planejamento_pessoal_store.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/planejamento_pessoal_store.js:8, automacao/analise_financeira_core.js:13, automacao/analise_financeira.js:178 |

### Reserva informada no painel — legado

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | pf_reserva_emergencia_v1_<owner>; reserve em centavos e months. Não somar automaticamente à reserva principal. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |
| proprietario | comprovada | Conta via pfIdContaSync + namespace da modalidade; sem person próprio. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |
| versao | comprovada | Normalização própria; preferência separada, não lançamento. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |
| leitores | comprovada | Dashboard e reconciliação explícita da reserva. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |
| gravadores | comprovada | PFEmergencyReserve.save/receive. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |
| envio | comprovada | Campo reserva_emergencia estende pacote financeiro. | automacao/reserva_emergencia.js:12 |
| recebimento | comprovada | Extensão aplica somente campo presente/normalizado. | automacao/reserva_emergencia.js:12 |
| backup | não coberta | montarBackupCompleto não inclui reserva_emergencia. | index.html:4335, automacao/reserva_emergencia.js:12 |
| restauracao | não coberta | Restaurador JSON financeiro não recebe reserva legada. | index.html:4496, automacao/reserva_emergencia.js:12 |
| conflito | pendente | Usa token/fluxo financeiro; prova específica de conflito/recuperação de todo o domínio ainda pendente. | automacao/reserva_emergencia.js:12 |
| offline | comprovada | Preferência persiste localmente; gravação agenda envio sem comprová-lo. | automacao/reserva_emergencia.js:12 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/reserva_emergencia.js:12, index.html:4335, index.html:4496 |

### Histórico financeiro

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | localStorage planejamento_financeiro_historico_v1; retenção normal de até 500 eventos. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| versao | comprovada | Array legado; diário novo V3 incorpora seis chaves, V2 compatível. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| leitores | comprovada | Segurança, auditoria e relatórios. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| gravadores | comprovada | Gravadores originais / motor protegido. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| envio | comprovada | Campo historico no pacote financeiro. | index.html:4882 |
| recebimento | comprovada | Lista recebida quando presente. | index.html:4900 |
| backup | não coberta | JSON financeiro comum não contém historico. Diário cobre somente última operação capturada, não backup geral. | index.html:4335, automacao/auditoria_transacao.js:32 |
| restauracao | comprovada | Diário protegido restaura chaves capturadas; recuperação individual de entrada marcada aplica guardas. Arquivo financeiro comum não restaura este domínio. | automacao/auditoria_transacao.js:32 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |

### Lixeira financeira

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | localStorage planejamento_financeiro_lixeira_v1; retenção normal de até 200 entradas; operações protegidas preservam ID/entrada marcada. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| proprietario | comprovada | Mestre local da modalidade; sessão identifica envio/recebimento. tipoPessoa é filtro do registro. Não presumir partição física por usuário no app pessoal. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| versao | comprovada | Array legado; diário novo V3 incorpora seis chaves, V2 compatível. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| leitores | comprovada | Segurança, auditoria e relatórios. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| gravadores | comprovada | Gravadores originais / motor protegido. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |
| envio | comprovada | Campo lixeira no pacote financeiro. | index.html:4882 |
| recebimento | comprovada | Lista recebida quando presente. | index.html:4900 |
| backup | não coberta | JSON financeiro comum não contém lixeira. Diário cobre somente última operação capturada, não backup geral. | index.html:4335, automacao/auditoria_transacao.js:32 |
| restauracao | comprovada | Diário protegido restaura chaves capturadas; recuperação individual de entrada marcada aplica guardas. Arquivo financeiro comum não restaura este domínio. | automacao/auditoria_transacao.js:32 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | index.html:4882, index.html:4900, index.html:4335, automacao/auditoria_transacao.js:32 |

### Decisões locais da auditoria

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | pf_audit_decisions_v1:<conta> sob namespace da modalidade; events com fingerprint/action/at. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| proprietario | comprovada | Conta explícita no envelope e chave; guardas locais de owner/perfil. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| versao | comprovada | Envelope version 1. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| leitores | comprovada | Auditoria, relatórios e contagens de decisões. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| gravadores | comprovada | commitDecision protegido, separado das seis chaves financeiras. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| envio | não coberta | Decisão local não sincronizada. | automacao/auditoria_decisoes.js:8, index.html:4882 |
| recebimento | não coberta | Sem recebimento remoto de decisões. | automacao/auditoria_decisoes.js:8, index.html:4900 |
| backup | não coberta | Não incluída em backup financeiro/diário; histórico PDF/Excel não é backup reimportável. | automacao/auditoria_decisoes.js:8, index.html:4335 |
| restauracao | não coberta | Retirar decisão é novo evento local; não existe restaurador integral deste domínio. | automacao/auditoria_decisoes.js:8 |
| conflito | comprovada | Fingerprint/contexto + compare-before-write/readback; corrupto não sobrescrito por vazio. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32 |
| offline | comprovada | Metadado local; não promete persistência em outro dispositivo. | automacao/auditoria_decisoes.js:8 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/auditoria_decisoes.js:8, automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |

### Diário e marcadores de correção

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | Duas cópias SHA-256, antes/depois, progresso e token; última operação financeira. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| proprietario | comprovada | Conta/modalidade da operação, sessão/perfil conferidos. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| versao | comprovada | Diário V3; leitura V2 compatível. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| leitores | comprovada | Bootstrap de recuperação e proteção; backup da última correção. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| gravadores | comprovada | Motor privado; barreira nativa de Storage. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| envio | não aplicável | Não é enviado como banco geral. | automacao/auditoria_transacao.js:32 |
| recebimento | não aplicável | Não é recebido pelo transporte financeiro. | automacao/auditoria_transacao.js:32 |
| backup | comprovada | Exportação privilegiada da última operação da mesma conta. | automacao/auditoria_transacao.js:32 |
| restauracao | comprovada | Recuperação no boot antes de carregar o mestre; ambiguidade bloqueia. Não é importador geral do planejamento. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| conflito | comprovada | Barreira local/base/token e diário para correção; conflito remoto no fluxo financeiro existente. Ensaios simulados; não transação remota universal. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |
| offline | comprovada | Persistência local; sucesso local não confirma envio. Condições da correção protegida continuam exigidas. | automacao/auditoria_transacao.js:32 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/auditoria_transacao.js:32, automacao/auditoria_protecao_boot.js:3 |

### Notas pessoais

| Campo | Estado | Cobertura / limite | Evidência |
|---|---|---|---|
| estrutura | comprovada | IndexedDB notes por [owner,id]; domínio independente. | automacao/notas_core.js:88 |
| proprietario | comprovada | Owner UUID autenticado; notas fora dos relatórios financeiros. | automacao/notas_core.js:88 |
| versao | comprovada | Esquema e revisões próprios; consultar notas_core, não versão financeira. | automacao/notas_core.js:88 |
| leitores | comprovada | Interface de notas. | automacao/notas_core.js:88 |
| gravadores | comprovada | Transação IndexedDB e sincronização próprias. | automacao/notas_core.js:88 |
| envio | comprovada | Transporte específico de notas; fora do pacote financeiro. | automacao/notas_core.js:88 |
| recebimento | comprovada | Merge/revisões próprios; não aplicar como transacoes. | automacao/notas_core.js:88 |
| backup | pendente | Exportação de rascunho/nota não comprova backup integral restaurável do domínio. | automacao/notas_core.js:88 |
| restauracao | pendente | Recuperação/exportação integral em dispositivo distinto não comprovada nesta matriz. | automacao/notas_core.js:88 |
| conflito | comprovada | Versões e preservação de conflitos no motor de notas; servidor real não ensaiado aqui. | automacao/notas_core.js:88 |
| offline | comprovada | Notas locais pendentes; falha não confirma sincronização. | automacao/notas_core.js:88 |
| evidencia | comprovada | Fontes e âncoras conferidas; execução real não realizada. | automacao/notas_core.js:88 |

## Próximo: E02.02, página 7

Completar primeiro backup/restauração isolada versionados do planejamento com owner/revision e metadados, comparando IDs, centavos, vínculos, histórico/lixeira e revisão. Depois ampliar transporte do planejamento completo no endpoint existente, com conflito e preservação dos domínios complementares. Ensaiar duas cópias, recarga, falha e offline. Não centralizar botões antes dessa comprovação. Notas continuam separadas. Servidor real/PC/celular permanecem pendentes e não autorizam alegar cobertura completa.
