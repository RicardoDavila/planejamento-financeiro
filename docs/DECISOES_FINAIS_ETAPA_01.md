# Decisões finais dos sete contratos — Etapa 01

Estado posterior: implementados nos fontes em D-08; ver registro de implementação ao final. Os parágrafos sobre implementação futura abaixo pertencem ao fechamento documental anterior.

Data: 08/12/2026. Autorização: o usuário delegou as sete decisões restantes e dispensou novas aprovações. Todas estão decididas abaixo. Este documento define o comportamento para implementação; não declara que os consumidores existentes já o executem.

O mapa e os registros anteriores permanecem como histórico. Em conflitos de orientação relativos a B04, B05, B10, B11, B12, B13 ou B14, prevalece esta decisão posterior. A implementação pode prosseguir em lotes sem reapresentar essas escolhas para aprovação. A autorização não é uma instrução para publicar, acessar dados reais, sobrescrever conflitos ou migrar saldos.

| Item | Decisão final | Efeito esperado |
|---|---|---|
| B04 | Confirmado por data efetiva; inferido por status separado | Ausência de data não comprova caixa confirmado |
| B05 | Previsão por vencimento e fluxo por liquidação são bases diferentes | Recebimento antecipado não apaga a previsão do vencimento |
| B10 | Transferência própria explícita fora do consolidado; movimentos por conta separados | Não inflar receita, despesa ou poupança com movimentação própria |
| B11 | Natureza financeira definida por classificação explícita de Rubrica/Sub-Item | Regex fornece sugestão, não classificação oficial |
| B12 | Essencialidade explícita compartilhada; média identificada por cobertura | Despesa sem marca não vira automaticamente discricionária |
| B13 | Ficha de reserva do planejamento é a fonte canônica; legado separado | Não somar nem eleger silenciosamente saldos concorrentes |
| B14 | Busca textual comum nos seis campos definidos | Mesma expressão produz o mesmo universo textual nos consumidores |

## B04 — realizado confirmado e inferido por status

**Regra:** uma liquidação com `dataPg` válida até o dia de referência compõe o realizado datado, independentemente de o status textual ainda estar pendente; a divergência de status continua visível no diagnóstico. Data efetiva futura compõe programação futura e não entra no realizado até esse dia. Data inválida nunca é evidência de pagamento.

Se existe apenas status reconhecido de liquidação, sem data válida, o valor é **inferido por status, sem data efetiva**. Pode ser posicionado pelo vencimento unicamente em um subtotal identificado como inferido. Não entra no subtotal confirmado. Sem vencimento válido, fica na lista sem período atribuído. Não duplicar esse valor em pendências comuns nem inventar data de pagamento. Status desconhecido não comprova liquidação; a lista compartilhada será a lista já reconhecida pelo núcleo, com normalização de caixa e acentos.

**Compatibilidade:** preservar a capacidade de consultar o total legado, com nome explícito “Total informado (confirmado + inferido)” e composição visível. Não exibir esse total sob “confirmado”. O padrão de comparação de realizado passa a usar somente a parcela datada; a mudança deve ser entregue junto com os rótulos e detalhes, sem trocar um número silenciosamente. O termo confirmado aqui refere-se à evidência no registro, não à conciliação bancária externa. Conflitos de ID continuam sujeitos ao D-06 e impedem tratar a soma como oficial.

**Casos de aceitação:** receita100, Recebido, sem dataPg, vencimento02/12 → confirmado0, inferido100, total informado100. A mesma receita com dataPg02/12 válida → confirmado100, inferido0. DataPg futura → confirmado0 até a referência alcançá-la; nunca recuar para vencimento para antecipar o recebimento. DataPg inválida e status Pendente → não liquidado, com diagnóstico. A mesma partição vale para despesas e aportes, com sinais e categorias preservados.

**Fontes/consumidores:** analise_financeira_core.js, dashboard_pessoal.js, dashboard_revisao.js, graficos_visao_geral.js, resumo_periodo.js e relatorios_pessoais.js. O helper de evidência deve ser compartilhado antes da troca de consumidores.

## B05 — previsto por vencimento e fluxo por pagamento

**Regra:** “Previsto por vencimento” seleciona todos os lançamentos ativos pelo vencimento no intervalo, liquidados ou não. “Realizado por pagamento/recebimento” seleciona a parcela datada pela data efetiva até hoje. “Fluxo previsto por liquidação” usa a data efetiva dos liquidados e o vencimento dos pendentes; esse fluxo híbrido continua disponível, mas com nome próprio.

Cada controle, título, detalhe, série e comparação deve declarar a base usada. Não subtrair uma série por vencimento de outra por pagamento e chamar a diferença de saldo a receber. O saldo a receber/pagar é extraído das obrigações abertas, mantendo separado o inferido de B04. Quando existir restrição inicial de vencimento, a seleção por pagamento é a interseção dos dois filtros; não remover o filtro inicial. Datas inválidas ficam no diagnóstico e não recebem período inventado. Meses selecionados e limites temporais acompanham a base escolhida.

**Compatibilidade:** manter o fluxo híbrido existente da análise sob o nome explícito. A opção denominada apenas “previsto” deve passar a significar vencimento, de modo uniforme, com o modo anterior acessível e identificado. Não migrar datas gravadas nem alterar vencimentos para fazer séries coincidirem.

**Casos de aceitação:** receita1000 vence05/12 e recebe30/11 → previsão de dezembro1000; realizado de novembro1000; realizado de dezembro0; fluxo por liquidação de novembro1000 e de dezembro0. Sem restrição inicial de vencimento, novembro inclui o pagamento antecipado. Com filtro inicial “vencimento em dezembro”, o realizado de novembro inclui somente obrigações que também atendam a dezembro; o relatório declara ambos os eixos. Recebimento em atraso produz a situação simétrica.

**Fontes/consumidores:** chosen/cashFlow no núcleo, seleção do Dashboard/gráficos, relatório por período e relatórios pessoais. Núcleo deve centralizar a data de cada base; os consumidores não reinventam o eixo.

## B10 — transferências próprias

**Regra:** somente a marca explícita `transferenciaInterna === true` ou as naturezas exatas já reconhecidas “transferencia interna” e “transferencia entre contas” identificam transferência própria. Texto livre de descrição/Rubrica/Sub-Item gera candidato para revisão, sem exclusão automática. Normalizar caixa e acentos da natureza somente para leitura.

No consolidado de contas da mesma pessoa/dono, excluir transferências próprias explicitamente identificadas dos indicadores de receitas, despesas, resultado, poupança, essenciais e custos financeiros. Exibir quantidade e valor bruto das linhas excluídas para conferência; não chamar a soma bruta de saldo transferido e não presumir que as duas pontas existem. Sem vínculo, um par de valores iguais não comprova transferência nem elimina duplicidade.

Na visão de conta individual, manter entradas/saídas dessa conta em uma composição própria de movimentação, usando tipo e sinais registrados. Separar receita/despesa externa da movimentação interna; só esta última participa do fluxo da conta. Não fabricar a contrapartida, identificar automaticamente outra conta ou alegar saldo bancário conciliado. Se o registro não informa a conta, fica em “Não informada”, sem atribuí-lo a uma conta selecionada. Não cruzar donos nem PF/PJ automaticamente.

**Controle:** o consolidado usa a exclusão por padrão. A inclusão para auditoria é opção explícita e muda o título para “Movimentação incluindo transferências”; não reutilizar o mesmo nome de receita operacional. Harmonizar o controle entre consumidores e explicar a regra quando o painel não apresentar o controle.

**Casos de aceitação:** entrada100 explicitamente interna → receita externa consolidada0; saída100 explicitamente interna → despesa externa consolidada0; ambas continuam visíveis na conferência. A conta de entrada pode mostrar fluxo+100 e a de saída−100, quando as respectivas linhas existirem. Descrição “transferência interna” sem marca/natureza → continua no cálculo atual como candidato, com aviso, até classificação. Uma única ponta não gera segunda transação.

**Fontes/consumidores:** transfer/accepts no núcleo, filtros e metodologia do Dashboard, gráficos e dois motores de relatório. Sem alteração de lançamentos ou contabilidade real nesta decisão.

## B11 — custo financeiro

**Regra:** natureza financeira é uma classificação explícita compartilhada da Rubrica/Sub-Item. Sub-Item explicitamente classificado prevalece sobre a Rubrica; sem marca no Sub-Item, herdar a da Rubrica. Um conflito entre classificações do mesmo nível produz “Classificação conflitante”, sem escolher uma versão. Os estados são financeiro, não financeiro e não classificado; ausência não significa não financeiro.

Usar o cadastro de Rubricas/Sub-Itens existente como origem lógica da classificação. Caso sua estrutura atual não comporte essa propriedade, uma extensão deve ser implementada no mesmo domínio, com validação e preservação na importação/sincronização antes de o indicador depender dela; não criar um banco paralelo nem preencher registros automaticamente. Até existir suporte, a heurística atual fica identificada como “Estimativa por palavras-chave”, com candidatos e cobertura explícita, sem receber o nome de total oficial classificado.

O custo financeiro realizado é subconjunto das despesas pagas confirmadas, com os mesmos filtros e período efetivo. Nunca somá-lo novamente às despesas totais. Transferências próprias excluídas e versões conflitantes seguem B10/D-06. Essencialidade é dimensão independente: uma despesa financeira pode também ser essencial, sem somar as duas dimensões entre si.

**Casos de aceitação:** juros40, multa20, tarifa35 e encargos15 explicitamente classificados → custo financeiro110 e despesa total110. “Multa de trânsito” sem classificação financeira → não entra como financeiro só por conter “multa”; aparece não classificada. Sub-Item explicitamente não financeiro sob Rubrica financeira → prevalece não financeiro. Todas as despesas classificadas não financeiras → custo0; nenhuma classificação suficiente → indicador “Não classificado”, com subtotal explicitamente classificado, se houver, sem confundi-lo com total completo.

**Fontes/consumidores:** category no Dashboard, classificação do catálogo, composição da análise e relatórios. Não ampliar regex para encerrar B11 artificialmente.

## B12 — essenciais e média mensal

**Regra:** usar uma classificação explícita comum de essencial, não essencial e não classificado. Prioridade: escolha explícita no Sub-Item; escolha explícita na Rubrica; marca existente `settings.essentialRubrics` do escopo exato. O último nível comprova essencialidade apenas das Rubricas listadas; as demais permanecem não classificadas. Não usar o escopo “Todas” como autorização para herdar silenciosamente uma classificação PF/PJ ou bancária diferente. Configurações divergentes no mesmo nível são conflito.

Preservar `essentialRubrics` já salvo como entrada válida; não convertê-lo em lista de exclusão. Palavras-chave atuais podem sugerir classificação, sempre como estimativa separada. O subtotal de essenciais explicitamente identificados não equivale ao total completo se existem despesas não classificadas. As dimensões financeira e essencial são independentes.

O total de essenciais do período e a média mensal de essenciais são indicadores distintos. A média usa somente meses de calendário encerrados antes de hoje, integralmente incluídos no período e nas máscaras de meses selecionados. Exibir meses usados, quantidade, soma e cobertura. Não extrapolar mês parcial nem dividir o total de vários meses por um denominador derivado apenas do primeiro/último lançamento.

Meses sem linhas não provam gasto zero nem falha de carga. Sem informação de cobertura, mostrar “média dos meses com registros”, identificar os meses omitidos e tratá-la como estimativa. Só incorporar zero em um mês sem gastos quando a completude desse mês estiver explicitamente atestada; sem tal mecanismo, não fabricar essa informação. Meta calculada de reserva e cobertura em meses ficam “Dados insuficientes” quando a média depende de mês parcial, classificação incompleta, conflito de identidade ou cobertura desconhecida.

**Casos de aceitação:** despesa400 em Diversos, paga em novembro fechado e Rubrica explicitamente essencial → subtotal essencial400 em todos os consumidores. Com novembro completo e cobertura suficiente, média400 para um mês. Dois meses completos e cobertos, totais400/600 → média500. Mês sem registros e sem cobertura → não inserir0 na média confirmada; explicitar limitação. Novembro integral e dezembro parcial → dezembro não compõe a média mensal fechada. Rubrica fora da lista não vira não essencial.

**Fontes/consumidores:** settings/essentialMonthly do núcleo, category e bloco de reserva do Dashboard, catálogo, análise e relatórios. A UI de classificação e a informação de cobertura são requisitos de implementação, não capacidades declaradas como existentes.

## B13 — reserva e metas

**Regra:** fonte canônica é uma ficha `goals` de espécie reserve do Meu Planejamento Financeiro, no dono e escopo exatos. Uma única ficha elegível pode fornecer saldo informado `current`, meta monetária `target` e data de referência. Mais de uma ficha elegível não autoriza somá-las nem escolher a maior, a mais recente ou a primeira. Mostrar “Reserva não selecionada — múltiplas fichas”; a seleção de ficha primária deve ser explícita e preservada no planejamento. Nenhum valor real é escolhido neste trabalho.

`settings.reserveMonths` é o parâmetro para uma **meta calculada em meses**, distinta da meta monetária cadastrada. A meta calculada é média essencial válida × meses; a cobertura é saldo informado ÷ média essencial válida, somente com denominador positivo e evidências suficientes de B12. Meta monetária15000 e meta calculada desconhecida continuam sendo informações diferentes, sem apagar15000 ou mostrar0.

O armazenamento legado da reserva permanece disponível como “Reserva informada no painel — legado”. Sem ficha canônica, pode ser consultado com essa origem, mas não deve ser promovido a ficha de planejamento nem misturado a ela. Se o legado e a ficha têm valores diferentes ou escopos não comparáveis, mostrar ambos com origem e “Conciliação pendente”; o indicador integrado fica não confirmado até conciliação. Igualdade numérica não comprova que representam o mesmo patrimônio; pode-se exibir a ficha com sua origem sem declarar conciliação automática.

Reconciliação é operação explícita, com preservação das duas versões, seleção de escopo, confirmação de gravação e possibilidade de desfazer conforme o armazenamento de planejamento. Esta decisão não executa migração, não altera a preferência antiga e não autoriza sobrescrever dados financeiros. Falta de data/escopo do legado deve ser indicada como tal.

**Campos mensais já definidos pelo usuário:** aporte mensal para reserva e capital livre para investir têm origem Receita Recebida e preenchimento manual a cada mês, conforme disponibilidade. Não derivar porcentagem, saldo, repetição, rendimento ou movimentação de reserva desses campos. Não inferir depósito a partir da variação de `current`. O terceiro campo “mensal destinado a investimentos” e depósitos adicionais não são automaticamente os mesmos conceitos.

**Casos de aceitação:** legado3500 e ficha5000 → mostrar ambos e conflito; não8500 e não eleição automática de5000 como conciliado. Uma ficha com meta15000 e sem média essencial suficiente → meta cadastrada15000, meta calculada/cobertura desconhecidas. Duas fichas elegíveis → nenhum saldo integrado oficial até seleção explícita. FichaPF não é somada à PJ nem transferida para o escopo Todas. Nenhuma leitura cria lançamento.

**Fontes/consumidores:** goals/settings no núcleo, PFPlanningStore, reserva_emergencia.js e Dashboard/relatórios. A preferência legada conserva suas funções atuais até a integração com indicação de origem estar implementada e testada.

## B14 — busca comum

**Regra:** a busca textual padrão consulta exatamente `descricao`, `categoria` (Rubrica), `subItem`, `observacao`, `cliente` e `fonteReceita`. Exibir dica com esses seis campos. Tratar campos ausentes como texto vazio; não usar o fallback de um campo como substituto dos demais. Uma expressão é encontrada por substring normalizada em qualquer campo individual, sem concatenar trechos de campos diferentes para fabricar uma correspondência.

Normalizar somente a expressão e os textos consultados: caixa, acentos, espaços externos e sequências de espaços. Expressão vazia não restringe. Não interpretar regex, curingas, operadores financeiros ou instruções no conteúdo. Não alterar o texto cadastrado, IDs, valores, datas, nome de conta, PF/PJ ou chaves de classificação.

Os seis campos são o padrão comum de Dashboard, análise, gráficos, detalhes e relatórios. Busca por conta, status, valor e datas continua nos controles próprios. Filtros explícitos de campo, se existirem, têm nome e escopo próprios; não afirmar equivalência com a busca comum. O relatório herda o mesmo filtro e descreve os campos consultados. A busca não substitui filtros de dono, conta, pessoa, tipo, datas ou máscaras; aplica-se em interseção com eles.

**Casos de aceitação:** “marcador exclusivo” somente em observacao → linha encontrada em todos os consumidores com os mesmos demais filtros. Texto somente em cliente ou fonteReceita também é encontrado. “ SAÚDE ” encontra saúde/SAUDE; texto original continua intacto. Descrição“marcador” e Rubrica“exclusivo” não produzem artificialmente a frase“marcador exclusivo”. Campo ausente não produz o texto“undefined”. Expressão“.*” procura os caracteres literais, sem executar regex.

**Fontes/consumidores:** accepts no núcleo, filtros do Dashboard/gráficos, resumo_periodo.js e relatorios_pessoais.js. Um helper textual único deve ser consumido por todos; testes devem comparar a seleção de IDs sob os mesmos demais filtros.

## Execução e encerramento

As sete escolhas estão encerradas por delegação do usuário; não há nova aprovação pendente para seus contratos. A sequência de implementação é B04/B05 (evidência e eixos), B14 (busca), B10 (transferências), B11/B12 (classificação e cobertura) e B13 (reserva). Preservar D-01 a D-07, introduzir helpers compartilhados e testes focados antes de trocar consumidores. Contratos de recursos aprovados só devem ser atualizados como comportamento implantado no respectivo lote, nunca para fingir que uma decisão documental já funciona no app.

A conferência 01-E, a suíte completa, a geração oficial em pasta vazia, a inspeção dos canais e o pacote revisável continuam necessários antes de encerrar a Etapa01. Não afirmar que a Etapa01 inteira ou as etapas02–13 foram concluídas por fechar os sete contratos. Falta de dados cadastrais não reabre a decisão de regra: produz o estado explícito de não informado/não classificado/conflito que cada contrato já define.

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
