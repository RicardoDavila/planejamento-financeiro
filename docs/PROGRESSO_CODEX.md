# Progresso Codex — integração primordial

Base: ZIP fornecido em08/12/2026; SHA-256 bcac9125cba5567023048469ab540e66717fdd2d6343831f1f3343443daba308.
Plano: Plano_Codex_Integracao_Primordial_13_Etapas.pdf fornecido pelo usuário.

## 01-A — concluída e autorizada para avançar

- Leitura estática e inventário dos nove grupos, módulos, fontes, filtros, persistência e sincronização.
- Mapa: docs/mapa_integracao.md. Os 423 arquivos originais preservados.
- Nenhum dado real ou Supabase acessado; nenhum código alterado ou HTML gerado.
- Usuário aprovou seguir para 01-B na conversa.

## 01-B — concluída; avanço para 01-C aprovado

- Escopo: triagem preliminar somente leitura, com funções existentes em VM e massas fictícias.
- 18 verificações focadas: 5 comportamentos corretos, 5 defeitos reproduzidos nos modelos, 8 decisões de contrato. Todas as 18 observações esperadas foram reproduzidas; isso inclui falhas, não significa aplicativo aprovado.
- Defeitos: realização futura, data de pagamento inválida aceita no Dashboard, cancelados aceitos por alguns modelos, ausentes convertidos em zero e IDs repetidos somados. Casos dependentes da entrada estão explicitados no mapa; ocorrência real não investigada.
- Decisões: fallback de data, previsto por vencimento versus fluxo efetivo, poupança antes/depois de aportes, transferências, classificação financeira/essencial, reservas/metas e campos de busca.
- Inspeção: seis blocos financeiros idênticos às fontes em três HTMLs recebidos (18 comparações). Metadados de versão diferem; publicação e commit remoto não verificados.
- Arquivos do projeto: somente docs/mapa_integracao.md e este diário. Checkpoint do mapa anterior em work/checkpoints/01b/.
- Evidências: seção “Triagem 01-B” do mapa; script e resultados intermediários em work/triagem_01b.cjs e work/triagem_01b_resultados.json.
- Sem correções, escolhas de fonte oficial, migração, dados reais, navegador, Supabase, publicação, suíte completa ou geração de HTMLs.

## 01-C — proposta documental concluída; decisões pendentes

- Usuário autorizou preparar 01-C. Nenhum código implementado ou fonte conflitante escolhida.
- Mapa acrescido de 36 contratos completos, glossário G01–G18, fontes recomendadas, cobertura dos nove grupos, lacunas e critérios de segurança antes de escritas.
- Reserva/meta conflitantes preservadas. Após esclarecimento do usuário, fonte de aporte mensal à reserva e capital livre definida como Receita Recebida; montantes informados manualmente por mês, conforme disponibilidade e decisão do usuário. Adicionais realizados e mensal para investir permanecem separados e não confirmados.
- Preservada distinção confirmado/inferido, previsto por vencimento/fluxo efetivo, poupança antes/depois de aportes e simulado/real. Propostas semânticas exigem aprovação por ID/lote.
- Proposto D-01: só receitas com dataPg válida futura fora do realizado no Dashboard/gráficos; previsto e fallback histórico preservados. Disponibilidade da função compartilhada e composições devem ser conferidas antes da edição.
- Verificação documental de contratos/caminhos/cobertura, integridade dos 423 arquivos originais e igualdade das cópias. Sem repetir os 18 testes da 01-B, suíte completa ou geração oficial.
- Alterados só mapa e diário. Checkpoint em work/checkpoints/01c/; entregas em outputs/docs/.

## Registro histórico — proposta do D-01 antes da aprovação

Aprovação pontual do D-01 aplica somente a parcela C02/G03 referente à data efetiva futura; não aprova demais contratos, migração, reserva, publicação ou dados reais. Após autorização: checkpoint, solução compartilhada mínima, regressão entre dois modelos e atualização documental. Despesas/aportes futuros e demais achados ficam para outros lotes. A 01-D não foi iniciada.

## Esclarecimento posterior à01-C — fonte definida pelo usuário

- Receita Recebida é a origem do aporte mensal destinado à reserva e do capital livre para investir; C20/C21 e quadro de fontes atualizados.
- Pendente perguntar regra de destinação (valor/percentual/saldo após despesas ou outra), período/acumulação e prevenção de dupla disponibilidade. Nenhum percentual, dedução ou aporte total presumido.
- Não estender essa confirmação ao terceiro indicador, mensal destinado a investimentos, nem a movimentos realizados da reserva.
- D-01 ainda não aprovado; nenhum código implementado. Checkpoint documental: work/checkpoints/01c_fonte_recebida/.

## Definição complementar — dois valores manuais mensais

- Usuário definiu aporte mensal à reserva e capital livre para investir como entradas manuais mensais, conforme disponibilidade financeira; origem Receita Recebida.
- Pendência de fórmula resolvida: sem percentual, valor recorrente, rateio ou saldo após despesas automáticos; a pessoa decide o montante em cada mês.
- C20/C21 e tabela de fontes atualizados. Proposta de registro único no planejamento e consulta compartilhada; persistência específica ainda precisa ser confirmada em lote autorizado.
- Não gerar nova receita, transferência, investimento, aumento de reserva ou repetição automática por dedução. D-01 permanece sem aprovação; somente documentos alterados.
- Checkpoint: work/checkpoints/01c_destinacao_manual/.

## 01-D / D-01 — aprovado e concluído nos fontes; aguardando revisão

- Usuário aprovou prosseguir após esclarecer os campos manuais. Escopo implementado: excluir só receitas com dataPg válida futura do realizado no Dashboard/gráficos, preservando previsto/fallback.
- Helper único PFAnalysisMath.isFutureSettlement; ambos os consumidores e denominador dos gráficos usam a regra; composições e séries acompanham o corte.
- Alterados3 fontes+recursos_aprovados.json+9 fixtures de dependência. Novos test_recebimentos_referencia.cjs/.py. Sem alteração de HTMLs, gerador, reserva ou dados reais.
- Passaram15 cenários do contrato novo, wrapper Python,11 testes Node relacionados e verificação de recursos aprovados. Comparativo existente teve esperado ajustado para excluir25 ainda não recebidos, com asserções antes/depois da data.
- Teste de reserva contra pasta recebida falha em premissa de canais gerados; mesma falha reproduzida no teste original do ZIP. Pendente para geração no encerramento, sem enfraquecer asserção.
- Nenhuma suíte completa, geração oficial, publicação, navegador ou sincronização real. HTMLs existentes continuam sem implantação do D-01.
- Checkpoint: work/checkpoints/01d_01/. Código revisável e diff: outputs/01-D-D01/; documentos: outputs/docs/.
- Próxima ação: revisão do lote. Não iniciar01-E/novo lote sem aprovação. Os requisitos manuais mensais C20/C21 estão registrados, não implementados nesta correção.

## Verificação complementar — pendência de reserva encerrada

- Usuário pediu resolver o teste dependente de canais gerados.
- Executado python -B -m unittest discover -s automacao -p 'test_reserva_emergencia.py' -v: PASSOU,1 teste em aproximadamente15 segundos.
- Wrapper existente gera canais em pasta temporária com versão de teste V5.1.57 e chama o .cjs com argumento correto; pessoal/distribuição/teste-gemini e formulário do Dashboard aprovados nas asserções simuladas.
- Não houve correção de código: a execução direta anterior não preparava os canais exigidos. Pendência de reserva do D-01 encerrada; registros anteriores são históricos.
- Sem alteração dos HTMLs/fontes do projeto, suíte completa, dados reais, sincronização real, publicação ou pacote final. Pasta temporária removida automaticamente. Próxima subetapa/lote não iniciado.

## 01-E — conferência realizada; lacuna E01 aberta

- Usuário aprovou a conferência anterior e passar à próxima tarefa; executada01-E em VM isolada com dados fictícios.
- Passaram14 estados de inclusão, edição, baixa/remoção de baixa, exclusão, lixeira/restauração, recarga e aplicação/repetição de pacote. Modelos Dashboard/gráficos/análise conciliados; UI simulada do Dashboard acompanhou mutações e render dos gráficos reagiu à base.
- Quatro testes existentes passaram: sincronizacao_automatica, sync_celular, cloud_refresh e analise_estabilidade (arquivos test_*.cjs correspondentes).
- Descoberta E01: só avançar o dia não invalida o cache do Dashboard/gráficos. Cálculo300 correto no dia do recebimento, tela automática ainda0; refresh forçado resolve. Sem perda de dados demonstrada.
- D-02 proposto: incluir referência diária nas duas assinaturas de render, sem novo timer/fuso/filtro e com regressão de virada do dia. Ainda não autorizado nem implementado.
- Nenhuma alteração adicional de código ou dados reais. Evidências em work/verificar_01e.cjs e outputs/01-E/resultado_01E.json; mapa atualizado.01-E conferida com lacuna, sem declarar integração automática integralmente aprovada.
- Próxima ação: pedir aprovação do D-02 conforme parada para revisão prevista no plano. Não iniciar etapa02 ou novos campos manuais nesta rodada.

## D-02 — aprovado, implementado e conferido; E01 encerrada

- Usuário aprovou atualização por dia no Dashboard/gráficos sem timers novos ou alteração de dados.
- Ambos os renders capturam referência diária, incluem no cache e usam a mesma data na consulta. Período selecionado, fuso e regras de recebimento preservados.
- Alterados só os dois fontes e recursos_aprovados.json; adicionados testes test_virada_dia_recebimentos.cjs/.py. Checkpoint em work/checkpoints/01d_02/.
- Novo teste passou:14 estados, virada diária e mensal/anual,30 chamadas estáveis, filtros/storage/timers intactos. Teste aplicado aos renders anteriores falha, provando a regressão coberta.
- Passaram wrapper Python,6 testes Node relacionados e verificador de recursos. Não repetidos testes de reserva/sincronização sem mudança nesses mecanismos.
- E01 encerrada em VM simulada; navegador real/offline/servidor não atestados. HTMLs continuam originais; sem geração final ou publicação.
- Entrega incremental: outputs/01-D-D02/; mapa/diário: outputs/docs/. D-01 permanece preservado. Demais achados e campos manuais mensais pendentes em lotes separados; não avançado automaticamente.

## D-03 — concluído; B03 corrigido para Receita

- Usuário aprovou continuar após D-02. Anunciado/executado B03: texto/data inválida não comprova recebimento de Receita sem status liquidado.
- Dashboard e revisão usam PFAnalysisMath.valid; receita100 pendente com data inválida fica recebido0/pendente100/previsto100, e data inválida continua no diagnóstico. Entrada original não é alterada.
- Preservados status liquidados/fallback B04, outras categorias, corte futuro D-01 e atualização diária D-02.
- Alterados2 fontes, teste D-01 no esperado substituído e recursos_aprovados.json. Novos test_recebimentos_data_invalida.cjs/.py.
- Passaram40 combinações pendentes e48 fallbacks legados,6 testes Node relacionados, wrapper Python e verificador de recursos. Teste novo rejeita fontes anteriores por falso recebimento.
- Checkpoint: work/checkpoints/01d_03/. Entrega incremental: outputs/01-D-D03/; mapa/diário em outputs/docs/.
- Sem mudança de HTMLs/dados reais, geração final/publicação ou suíte completa. Demais achados e campos manuais mensais seguem pendentes; próximo lote não iniciado.

## D-04 — concluído; regra compartilhada de registros ativos

- Usuário aprovou continuar após D-03. Anunciado/executado B07: cancelados/excluídos explícitos fora dos indicadores dos quatro seletores.
- Regra anterior do relatório por período movida para PFAnalysisMath.isActiveRecord e reutilizada em accepts da análise/gráficos, model do Dashboard e seleção do relatório. Sem nova interpretação de status ou alteração de registros.
- Alterados4 fontes+recursos_aprovados.json; novos test_registros_ativos.cjs/.py. Checkpoint em work/checkpoints/01d_04/.
- Passaram66 combinações,9 testes Node relacionados, wrapper Python e verificador. Regressão reprova os fontes anteriores por soma de cancelado. D-01/D-02/D-03 preservados.
- Entrega incremental: outputs/01-D-D04/; mapa/diário: outputs/docs/. Nenhum HTML, dado real ou servidor alterado; sem geração final/publicação ou suíte completa.
- B07 encerrado no escopo de seletores; B08/B09 e decisões semânticas continuam pendentes. Próximo lote não iniciado; campos manuais mensais não implementados nesta rodada.

## D-05 — concluído nos fontes; B08 tratado no recorte

- Usuário aprovou seguir com etapas posteriores. Corrigida distinção entre ausência/inválido e zero explícito nos quatro seletores, com PFAnalysisMath.hasKnownAmount e diagnóstico antes dos filtros.
- Novo aplicar_valores_validos.py integrado ao pipeline: normalização mantém desconhecido como null; formulário recusa vazio antes de gravar; formatador nativo mostra Não informado. Zero já salvo não é reinterpretado; nenhum dado real migrado.
- Testados60 casos, fronteiras nativas nos3 canais, handlers sem gravação em falha, idempotência/proteções,230 scripts compilados e distribuição em memória.3 testes Python focados,12 testes Node relacionados e verificador passaram; regressão detecta o defeito nos fontes anteriores.
- Alterados9 arquivos e adicionados adaptador+2 testes. Checkpoint work/checkpoints/01d_05/; entrega outputs/01-D-D05/; documentos outputs/docs/. HTMLs originais preservados, sem publicação/geração final ou suíte completa.
- Limites: não recuperar ausências de zeros históricos por presunção; consumidores independentes antigos seguem para conferência transversal. Campos manuais mensais ainda não implementados.

## Próxima decisão — B09 / D-06 não iniciado

- IDs repetidos não permitem escolher automaticamente versão/valor oficial. Preparada proposta no mapa: preservar linhas, sinalizar conflito e marcar totais afetados Não confirmado até conciliação, sem deduplicar/excluir.
- Necessária confirmação dessa política semântica antes de implementar; continuidade geral não resolve a escolha entre valores divergentes. Demais lotes sem conflito decisório podem seguir dentro do plano, sem dados reais/publicação.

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

## Correção de empacotamento da V5.1.65

Log fornecido pelo usuário identificou ENOENT em automacao/quadro_02d_base.json. Dependência fictícia existente localmente e em entrega anterior não incluída no incremental de 23 arquivos. Criado complemento de um arquivo e pacote corrigido de 24, sem alterar o aplicativo. Teste anteriormente falho passou isolado usando a massa extraída do ZIP. ZIPs íntegros e conferidos. Suíte e geração anteriores mantidas; aguardando nova execução no GitHub, sem publicação por Codex.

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

## 14/12/2026 — análise documental do plano revisado, sem implementação

Escopo autorizado: somente analisar. Executivo E1–15 lido; referências consultadas T1–7, T14, T18–19, T35–43. Nenhum ID E00–E09 entrou em execução. Relatório: outputs/Analise-Plano-Revisado/ANALISE_PLANO_REVISADO.md, na pasta de trabalho da conversa.
Checkpoint preservado: V5.1.79 aprovada; 248 testes e pacote de 99 arquivos são evidências anteriores, sem nova execução nesta rodada. Diferença fonte version.json V5.1.19 × metadado V5.1.79 confirmada; artefatos gerados anteriores declaram V5.1.79. Publicação/cache ativo ainda não comprovados. Auditoria possui quatro grupos de regras, não nove grupos completos; histórico/retencão e padronização de textos exigem conciliação com requisitos revisados.
Situação: análise concluída para apreciação; aplicativo/dados/fontes executáveis/pacote preservados. Exclusão e desfazer continuam adiados por decisão do usuário. Próximo proposto, somente quando autorizado: E00.01 — confirmar versão efetiva e checkpoint (E5; T1–7, 15–16, 35–43), sem refazer trabalho aprovado. Nenhum acesso ao Supabase ou publicação.

## 14/12/2026 — exclusão e desfazer incluídos no planejamento

Por solicitação do usuário, explicitar Exclusão e Desfazer em E01.03 (E6; T40–43), onde já estão previstos no plano. Integrar à auditoria existente sem nova página; exclusão pela lixeira e desfazer condicionado à ausência de alteração posterior. Preservar objetivo de simplificação, proteções e validação visual. Somente documentação atualizada; nenhuma implementação, teste novo, alteração financeira ou publicação. Implementação permanece adiada até a rodada correspondente. Detalhe: outputs/Analise-Plano-Revisado/INCLUSAO_EXCLUSAO_DESFAZER.md na pasta desta conversa.

## 14/12/2026 — PDFs atualizados com exclusão e desfazer

Pedido: gerar novos PDFs com a inclusão em E01.03. Documentos gerados em output/pdf/01_Plano_Executivo_Com_Exclusao_e_Desfazer.pdf (15 páginas) e output/pdf/02_Anexo_Tecnico_Com_Exclusao_e_Desfazer.pdf (67 páginas), na pasta de trabalho desta conversa. Atualizados E1/E6 e T1/T40–43; preservadas paginação e extração textual das demais páginas. Originais preservados. PDFs reabertos em modo estrito e páginas alteradas renderizadas/conferidas visualmente; hashes em REGISTRO_ATUALIZACAO_PDFS.json. Somente documentação: nenhuma implementação, teste novo do aplicativo, dado financeiro ou publicação. Exclusão e desfazer planejados na auditoria existente, sem nova página, aguardando rodada de implementação.

## 15/12/2026 — proposta visual de menu com cinco áreas

Pedido do usuário: montar/continuar proposta visual. Protótipo isolado em outputs/Proposta-Visual/menu-cinco-areas.html e cópia na pasta de visualizações desta conversa. Computador/celular com Visão Geral, Lançamentos, Planejamento, Simuladores e Configurações; resumo enxuto, detalhes recolhidos, fontes/cadastros existentes preservados no desenho. Dados fictícios, sem banco/rede. Navegação, cálculos e prévia conferidos com DOM simulado e sintaxe validada; sem conferência visual de navegador. Estado: proposta para avaliação, não implementada nem aprovada visualmente. Cinco áreas são alternativa de navegação aos documentos, sem substituir automaticamente o roteiro. Exclusão/desfazer só representados como previstos em E01.03. Nenhum ID de implementação iniciado, fonte executável do aplicativo alterado ou publicação realizada.

## 15/12/2026 — correção expressa da direção visual

O usuário rejeitou o menu de cinco áreas. Prioridade: manter o layout original e cards para todos os itens, inclusive internos. Preservar os oito cards principais da captura enviada, seus nomes/disposição e fluxo em cards; não substituir por menu lateral ou agrupar em cinco áreas. Simplificar textos, informações, cards redundantes e gráficos por inspeção de cada tela, sem excluir funções/alertas/controles nem presumir que conteúdo complementar deva sumir. Proposta anterior marcada rejeitada. Nova amostra isolada: outputs/Proposta-Visual/layout-original-simplificado.html, com tela inicial original e exemplos internos parciais. Não é inventário integral das telas existentes. Checagem estática aprovada; sem teste visual de navegador. Aplicativo e PDFs não alterados; nenhuma etapa de implementação iniciada.

## 15/12/2026 — fidelidade à interface original, ambas as propostas rejeitadas

O usuário apontou diferenças também na segunda proposta: paleta, layout, ícones e ausência de Assistente Financeiro, Tipo de Pessoa, idiomas e moedas. Ambas as recriações estão rejeitadas; nenhuma aprovação visual. Preservar a interface original completa, cabeçalho, controles, ícones, cores, temas, espaçamentos e cards. Simplificar o excesso de conteúdo das telas, sem redesenhar a identidade nem ocultar controles essenciais. Próxima proposta deve se apoiar na própria interface original com mudanças pontuais de conteúdo. Diretriz completa em outputs/Proposta-Visual/DIRETRIZ_LAYOUT_ORIGINAL.md. Rodada documental; aplicativo sem alterações, nenhuma nova versão ou publicação.

## Escopo vigente após reenvio dos documentos com exclusão/desfazer

Recebidos os PDFs 01_Plano_Executivo_Com_Exclusao_e_Desfazer.pdf e 02_Anexo_Tecnico_Com_Exclusao_e_Desfazer.pdf, e Instrucoes_Codex_Revisadas.txt. Arquivos e hashes registrados em outputs/Analise-Plano-Revisado/DOCUMENTOS_VIGENTES_E_ESCOPO.json.
Última instrução expressa do usuário: esquecer mudanças no layout, paletas, fontes e ícones; concentrar a simplificação nas informações e cálculos previstos nos PDFs. Essa orientação prevalece sobre trechos dos documentos que proponham reorganização/redesenho visual. Reduzir duplicações, reaproveitar cadastros e cálculos equivalentes, sem alterar silenciosamente regras financeiras aprovadas. Exclusão e desfazer continuam no planejamento E01.03; envio não inicia implementação. Nenhuma alteração de aplicativo, novo teste ou publicação nesta rodada.

## E00 — Preparação e riscos | E1–5 | T1–7, T15–16, T35–43

Rodada autorizada pelo usuário: seguir roteiro. Páginas iniciais aplicadas explicitamente: E1 ordem/checkpoints; E2 governança/glossário; E3 mapa/recuperação; E4 dependências (sem proposta de navegação, excluída pelo usuário); E5 E00.01–04. Base mais recente recebida: ZIP de 15/12/2026 21h12, commit no comentário beaa7e2e1e65e58c94f78ee41354f899afded4d5. 475 fontes idênticos à V5.1.79; diferença compartilhada local somente no progresso documental. Versões históricas de templates/fontes são substituídas pelo gerador; saída oficial anterior e caches conferidos em V5.1.79. Não alterar version.json por igualdade presumida.
Referências A–H e Etapa 16 localizadas, arquivos/intervalos hashados; não se presume aprovação técnica integral anterior. Cópia de código, não de dados pessoais, preservada em work/checkpoints/e00_v5179. Matriz limitada à correção atual em docs/E00_MAPA_RECUPERACAO_AUDITORIA.md; completa segue na E02. Diário cobre cinco chaves e não cobre lixeira; ampliar antes de excluir/desfazer na E01.03.
Evidência histórica reutilizada: 248 testes aprovados, recuperação e conflitos simulados, geração e ZIP de 99 arquivos; hashes conferidos contra fontes e pacote. Nenhuma nova execução, geração ou alteração executável nesta rodada. Sem layout/paleta/fontes/ícones, dados reais, Supabase ou publicação.
Estado: checkpoint registrado com pendências; versão instalada/última publicação ainda não confirmadas (pergunta ao usuário enviada); navegador real fica na E01.01. Relatório e decisões: docs/E00_PREPARACAO_E_RISCOS.md e outputs/Etapa-00-Preparacao desta conversa. Próximo: fechar/aprovar E00 conforme E00.04; E01.01 (E6; T2, 18–19, 35–43) ainda não iniciado.

## E00.01 | Executivo p.5 — versão no aplicativo confirmada por imagem

Usuário enviou captura do diálogo “Versão atual do projeto”, mostrando V5.1.79. Confirmação visual da versão declarada no aplicativo aberto registrada em outputs/Etapa-00-Preparacao/E00_01_VERSAO_CONFIRMADA_USUARIO.json. Supera a pendência anterior de versão instalada; não comprova Actions, commit publicado ou worker ativo. Base local permanece V5.1.79, sem alteração executável, novos testes ou publicação. Próximo ponto do mesmo item: registrar comprovação de publicação quando disponível; E01 ainda não iniciada.

## E00.01 | Executivo p.5 — conferência da base concluída

Nova captura do usuário: GitHub Actions mostra sucesso da execução “correcao individual com recuperacao”, workflow “Publicar aplicativo e distribuicao”, main. Com a captura do aplicativo V5.1.79 e o ZIP/geração local conferidos, E00.01 concluído no nível das evidências fornecidas. Worker/dispositivos e SHA remoto completo não foram inspecionados de forma independente. Próximo item de acompanhamento: E00.02 — referências A–H e Etapa 16 (E5); inventário existente e hashes reconferidos, sem reler ou refazer os trabalhos aprovados. Não iniciar E01 antes de fechar checkpoint E00.04. Nenhuma alteração executável ou operação financeira/publicação nesta rodada.

## E00.02–E00.04 | PDF 01 p.5 — fechamento da preparação para aprovação

Continuação autorizada pelo usuário. E00.02: referências A–H e Etapa 16 conferidas por arquivos/hashes e páginas físicas já inventariados; documentos fornecidos são as referências vigentes, sem presumir implementação ou aprovação funcional integral de cada requisito. Mapa em docs/E00_REFERENCIAS_DOCUMENTAIS.md. E00.03: mapa/recuperação previamente preparados consolidados, evidência simulada anterior reaproveitada; lixeira fora da cobertura atual, IndexedDB/transportes integrais na E02, notas independentes. E00.04: decisões, riscos, evidências e checkpoint fechados em docs/E00_FECHAMENTO.md e outputs/Etapa-00-Preparacao/FECHAMENTO_ETAPA_00.md.
Situação atual: preparação E00 concluída para aprovação; capturas do usuário já confirmaram versão V5.1.79 e sucesso da publicação exibida. Nenhuma nova execução de teste/geração ou alteração executável/financeira; sem acesso ao banco real, Supabase ou publicação pelo Codex. Preservar layout, paletas, fontes, ícones e todos os controles. Próximo: E01.01 — Executivo p.6; Anexo p.2, 18–19 e 35–43, após aprovação do checkpoint E00.04. Etapa 01 não iniciada.

## 16/12/2026 — E01.01 | Executivo p.6 | Anexo p.2, 18–19, 35–43

Etapa 00 aprovada pela continuação do usuário; análise/codificação locais autorizadas sem aprovação rotineira. Laboratório separado em work/e01_01_browser_v79 com módulos canônicos e corpos originais de persistência, origem loopback própria e duas despesas fictícias. Oito cenários passaram no navegador integrado com Storage/SHA-256/Web Locks/service worker/recarga nativos: guardas, consulta sem gravação, perfil/cancelamento, correção com IDs/centavos/histórico/backup, revisão antiga, segunda janela, interrupção injetada e recuperação antes de carregar. Identidade/perfil, referências/renderizadores e agendamento remoto são fixtures; sem teste real de RLS, servidor, energia, processo reiniciado, celular ou iframe de distribuição. Não confundir diagnóstico legado false com essas provas específicas.
Resultado: outputs/Etapa-01/E01.01/RESULTADO_NAVEGADOR.json; relatório: docs/E01_01_VALIDACAO_NAVEGADOR.md. Estado: validado nesse laboratório, limites explícitos. Abas fechadas e servidor encerrado; nenhum código de produção alterado, 475 fontes preservados, sem geração/suíte completa repetida, versão nova ou publicação. Exclusão/desfazer ainda dependem do escopo próprio. Próximo: E01.02 — nove grupos, Executivo p.6; Anexo p.35–39 (contexto p.2 e 18–19). Não pedir nova aprovação para análise/codificação já autorizadas.

## 16/12/2026 — E01.02 | incremento V5.1.80

Nove grupos no filtro existente, sem novos cards/redesenho. Regras locais e cobertura de catálogo/histórico/nuvem explícitas; nenhum ajuste automático. 249 testes completos, verificador e geração oficial aprovados; fontes congelados e três canais conferidos. CSS/motor/financeiro preservados. Testes desta rodada usam DOM/Storage/servidor simulados; sem nova conferência visual nem dados reais/publicação. Relatório docs/E01_02_NOVE_GRUPOS.md. Item E01.02 incremental, não integralmente fechado: faltam comparação lado a lado/abrir editor completo, variantes de nomes/textos e inventário de referências onde confiável. E01.03 exclusão/desfazer continua posterior; E01.04 relatórios detalhados também. Próximo: essas pendências E01.02, sem repetir itens aprovados.

## 16/12/2026 — E01.02 | comparação e revisão V5.1.81

Comparação de suspeitas com foco/rolagem; abertura do editor original com ID único numérico inteiro seguro e memória integral igual ao mestre; variações observadas por pessoa/conta e catálogo recolhido sem erros inventados. Pendências locais da V80 tratadas no escopo confiável; limites das fontes mantidos. 250 testes finais, verificador e geração oficial aprovados. Laboratório nativo com dados fictícios: comparação claro/escuro, largura padrão/390x844 e editor original aberto com ID 3; sem salvar ou alterar mestre/memória. Autenticação/referências são fixtures; sem teste completo de PWA/servidor. CSS e corpos financeiros preservados. Relatório docs/E01_02_REVISAO_81.md. Pacotes obrigatoriamente <=90, regra persistida em AGENTS.md. Próximo E01.03: exclusão e desfazer ainda não liberados. Sem publicação pelo Codex.

## 16/12/2026 — E01.03 | lixeira e desfazer V5.1.82

Exclusão individual recuperável, recuperação de entrada marcada na lixeira existente e desfazer condicionado da última operação implementados. Diário V3 inclui seis chaves; V2 permanece legível. Sem descarte de outras entradas, ID íntegro e renderização escapada. Desfazer bloqueia estado posterior divergente, base mensal diferente e conflito remoto conhecido; janela única e confirmação continuam exigidas. 253 testes completos aprovados, 60 fronteiras simuladas e oito cenários nativos com massa fictícia. Verificador/geração oficial/três canais/ZIP conferidos. Editor, funções financeiras e CSS preservados. Relatório docs/E01_03_LIXEIRA_DESFAZER_82.md. Sem publicação/dados pessoais/SQL. E01.03 ainda tem Manter/Ignorar persistentes e substituição coletiva pendentes; sem lote ou exclusão definitiva. Pacotes <=90.

## E01.03 — Manter/Ignorar persistentes | V5.1.83

Decisões locais por ocorrência e conta, com confirmação e retirada, sem alteração financeira ou sincronização. Fingerprints do registro/aviso e contexto pertinente; ocorrências independentes não invalidam revisões. Selos, contagem separada e exportações sem falsear totais técnicos. Formato local versionado e guardado em uma chave por conta/modalidade; fora do backup financeiro atual e do transporte da nuvem. 256 testes completos finais, verificador, geração e três canais conferidos. DOM/Storage/SW/SDK simulados; sem novo teste nativo/servidor/dados reais. Corpos e planos financeiros, backup/desfazer V82 e CSS preservados. Relatório docs/E01_03_DECISOES_83.md. Substituição coletiva continua bloqueada por falta de transação comprovada de catálogo/múltiplos vínculos; não entregar lote inseguro. Próximo E01.04; publicação/conferência do usuário pendentes. Pacotes <=90.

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

## E02.03 — retomada após V5.1.89: conferência da comprovação

Plano Executivo p.7; Anexo Técnico pp.15–16 e 55. Análise dos acessos concluída, sem alteração executável. Usuário aprovou prosseguir e selecionou que já conferiu PC/celular; versão e resultados ainda solicitados, sem presumir sucesso. Mapeamento e condição de liberação em E02_03_PREPARACAO.md. Preservados controles específicos, mecanismos, paleta V5.1.89 e dados. Não repetidos testes nem gerado pacote de publicação: somente documentação. Próximo: registrar os resultados e avaliar o requisito antes de centralizar os acessos.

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

## E06.03 — Fluxo de caixa, itens 16-E e 16-F

Plano Executivo p. 11, Anexo Técnico pp. 25–26. Base local V5.1.114 com sincronização separada em dc00896 e teste offline em 8c5c99a. Sem push. Ainda falta validar a sincronização real entre dispositivos.

A tabela existente exibe abertura, movimentação e fechamento por período, identifica intervalos parciais e discrimina valores inferidos na base de informados. Sem abertura, mostra movimentação acumulada. Os cards de pendências mostram total, quantidade e vencimento mais próximo. Ver contas reutiliza a consulta e preserva o recorte.

Verificador aprovado e geração oficial em pasta vazia. A primeira execução de 342 testes apontou dois problemas, ordem da previsão e navegador simulado sem estado de rede. Após os ajustes, os dez testes direcionados passaram, incluindo ambos os casos. Os testes de interface usaram dados fictícios em computador e celular simulados. Pendente conferência visual nos dois temas e em dispositivo físico.

Próxima etapa E06.04, itens 16-G e 16-H, Plano Executivo p. 11 e Anexo Técnico pp. 26–27. Previsão de 30, 60 e 90 dias e revisão transversal.

## E06.04 — 16-G, previsão financeira

Plano Executivo p. 11 e Anexo Técnico p. 26. O Fluxo de Caixa abre a previsão de 30, 60 e 90 dias. Os cartões usam os totais acumulados existentes de cada prazo. Abertura indisponível mantém o aviso sem inventar saldo. Fechamento negativo ganha alerta. O Dashboard mantém a previsão recolhida ao entrar. Alteração local sobre V5.1.114, sem publicação.

Fontes de previsão JS/CSS, catálogo de idiomas, contrato, testes, três aplicativos e duas entradas atualizados. Conferidos exemplos fictícios no Edge em modo claro, notebook e largura simulada de 390 px. Saldo inicial R$ 6.249,00 e projeções de R$ 6.319,00, R$ 4.319,00 e -R$ 481,00. Geração oficial limpa e verificador aprovados. A suíte de 342 testes encontrou uma divergência nas traduções das entradas. Após sincronização, quatro testes de previsão e idiomas passaram, incluindo 18 cenários de previsão.

Próxima subetapa após aprovação, 16-H, Anexo Técnico p. 26. Conferência transversal dos totais, temas, acessibilidade e impressão. Sem validação em celular físico ou Supabase real. Preservar a pendência de sincronização entre dispositivos antes de publicar.

## E06.04 — 16-H concluído localmente

Plano Executivo p. 11 e Anexo Técnico p. 26. Base local 2304a7c. Sem mudança de versão pública, fórmulas, dados ou sincronização. Ajustes no gráfico da previsão em larguras estreitas, contraste nos dois temas, controles, foco e rolagem interna das tabelas. Fontes em automacao/analise_financeira.js, dashboard_pessoal.js, previsao_financeira.js e previsao_financeira.css, sincronizadas nos três aplicativos. Contrato e regressão test_fluxo_16h.cjs chamada por test_fluxo_caixa_relatorio.py.

Conferência com dados fictícios de dezembro, em reais. Receitas 7.110, despesas 2.611, aportes 750 e resultado 3.749. Abertura 2.500 e fechamento realizado 6.249. Confronto entre o modelo do Dashboard, análise, pontos do gráfico, tabela e relatório em cada agrupamento. Saldos verificados quando disponíveis. No PDF, o saldo condicional que inclui pendências tem outro escopo. Impressão no Edge em seis páginas inspecionadas. As prévias locais e o PDF não integram o repositório.

343 testes aprovados, verificador de recursos e geração oficial V5.1.114 em pasta vazia. Conferidos os três HTMLs gerados. Prévia isolada no Edge, larguras de 390 e 1126 px, temas claro e escuro. Menor contraste de texto medido na amostra da previsão de 4,84 para 1. Controles de expansão com pelo menos 44 px. Rolagem interna confirmada no celular simulado. Sem teste de telefone físico, publicação, cache da versão em produção ou Supabase real. Continua pendente a conferência da sincronização entre dispositivos antes do envio.

Próxima E07.01, Dashboard, gráficos e relatórios. Plano Executivo p. 12, referências técnicas pp. 3, 10–11, 13–14, 16, 18 e 22. Preservar Quadro Completo, nove grupos, dez cards e links de detalhe. Reorganização condicionada a aceite visual.

## E07.01 — Dashboard Pessoal, conferência e proposta visual

Plano Executivo p. 12, originais 02 e 12, Anexo Técnico pp. 3, 10–11, 13–14, 16, 18 e 22. Base a7cc493. A versão do aplicativo continua com os dez cartões na ordem atual. O protótipo local de navegação agrupa os dez acessos em cinco temas e mantém Quadro Completo e Resumo Executivo em destaque. Aguardando aceite visual antes de reorganizar o produto.

A regressão em automacao/test_cards_dashboard_40.cjs abre o Quadro no Dashboard com os módulos de consulta, composição e relatório. Verifica dez destinos distintos, grupos 02.1 a 02.9, 57 detalhes na amostra fictícia, consulta de todo o banco e presença das ações de impressão e PDF. No Edge, abertura dos dez painéis nas duas variantes, nove grupos e detalhe de receitas recebidas. Conferência visual em tema claro e escuro no notebook. A prévia isolada não imprime, não sincroniza e não foi incluída na publicação.

343 testes aprovados, verificador aprovado e geração oficial em pasta vazia. Conferidos os três aplicativos gerados. Sem alteração nos cálculos, dados, versão ou publicação. Próxima decisão na E07.01, escolher a organização visual. Depois E07.02, gráfico mensal por categoria, Plano Executivo p. 12. A conferência da sincronização em dispositivos reais continua pendente.

## E07.01 — organização aprovada e aplicada no Dashboard Pessoal

Plano Executivo p. 12 e Anexo Técnico p. 10. Após o aceite visual, os dez atalhos foram agrupados em Visão geral, Saúde financeira, Fluxo de caixa, Receitas e despesas e Custos e reserva. O Quadro Completo continua em destaque com o Resumo Executivo. Preservados ícones, famílias tipográficas, paleta, filtros, impressão e detalhes. A largura do notebook determina se os quatro grupos inferiores ocupam uma ou duas linhas. Atalhos por teclado adaptados às posições reais dos cartões. Navegação móvel independente.

Atualizados dashboard_pessoal.js, dashboard_pessoal.css, idiomas.js, contrato, testes e HTMLs correspondentes. Verificador aprovado, 343 testes aprovados e geração oficial em pasta vazia com conferência dos três aplicativos. No Edge com dados fictícios, conferidos os dois temas, as duas disposições, dez destinos, consulta e retorno do foco. O foco automático não foi observado no iframe isolado da prévia, mas foi confirmado em 10 de 10 retornos na página de teste direta. A regressão verifica os nove grupos e 57 detalhes da amostra. Sem gravação financeira, alteração de versão ou publicação.

Próxima E07.02, gráfico mensal por categoria, Plano Executivo p. 12. Manter a validação da sincronização real antes da publicação.

## E07.02 — Evolução mensal por categoria

Plano Executivo p. 12 e Anexo Técnico p. 3. Na amostra de setembro a dezembro, o percentual não existia quando faltava renda positiva. O gráfico também tratava ausência de despesa como zero. Mantido o percentual inicial e adicionados R$ e variação mensal. A referência usa o mês civil anterior com os mesmos filtros de categoria, mesmo fora da seleção, sem alterar os totais. Meses parciais recebem asterisco. A tabela permite conferir bases e lacunas.

Verificador aprovado, 343 testes passaram e os três aplicativos da geração oficial em pasta vazia contêm o módulo atualizado. Prévia isolada no Edge com dados fictícios, percentual no tema escuro e valores e variação no claro. Sem conferência da base pessoal, publicação ou mudança de versão.

Próxima E07.03, relatórios, Plano Executivo p. 12. Validar a sincronização real com o PC antes de publicar.

## E07.03 — Períodos e filtros dos relatórios

Plano Executivo p. 12 e Anexo Técnico p. 3. Gerencial, Analítico e Fluxo de Caixa compartilham a seleção de registros, datas, contas, tipos e situação, com totais do núcleo financeiro. O Resumo por Período usa a mesma regra de datas, mantendo sua previsão por vencimento. Trocar o período limpa somente o recorte temporal anterior. No intervalo original, o cabeçalho reflete a interseção com o autofiltro. Preservados os modos Resumido e Completo e a apresentação existente.

Verificador aprovado, 343 testes aprovados, incluindo regressão de troca do período, conciliação e modos. Geração em pasta vazia com os três módulos conferidos nos três aplicativos. Prévia local dos três relatórios em dois intervalos fictícios, com inspeção visual do Gerencial no Edge. Sem publicação, alterações financeiras ou mudança de versão.

Próxima E07.04, gráficos, legendas, toque, temas, PDF, impressão e retorno. A sincronização real aguarda conferência com o PC antes da publicação.

## E07.04 — Impressão e retorno dos gráficos

Plano Executivo p. 12 e Anexo Técnico p. 3. As legendas de impressão têm marcas coloridas por borda, independentes da impressão de fundos. A cópia exclui controles de ação e formata gráfico e tabelas para papel. Voltar aos Gráficos devolve o foco ao cartão de origem nas duas telas. Paleta e fontes de tela preservadas.

Verificador aprovado, 343 testes aprovados e geração oficial em pasta vazia. JS e CSS conferidos nos três aplicativos gerados. No Edge isolado, dados fictícios, dois temas, foco nos dois retornos, seleção com eventos de toque simulados e conferência do PDF de setembro a dezembro em duas páginas. A prévia destaca o gráfico mensal no topo. Sem teste em celular físico, impressora física ou dados pessoais. Sem mudança de versão ou envio ao GitHub.

Próxima E08.01, mapear calendário, calculadora e páginas elegíveis, Plano Executivo p. 13 e Anexo Técnico pp. 3 e 23. Manter a conferência da sincronização com o PC antes da publicação.

## E08.01 — Mapeamento das ferramentas auxiliares

Plano Executivo p. 13 e Anexo Técnico pp. 3 e 23. [Mapa e comandos de verificação](E08_01_FERRAMENTAS.md). Localizados os componentes originais, origens dos valores, páginas elegíveis, teclado e obstáculos. Reproduzido nos três aplicativos o salto de 31 de janeiro para março. Corrigida a troca de mês usando dia 1 como referência interna, sem alterações nos lançamentos ou na aparência.

Verificador aprovado, 344 testes aprovados e geração oficial em pasta vazia. O novo teste executou os dois componentes nos fontes e nos três HTMLs gerados com dados fictícios e DOM simulado. Conferência visual da integração e toque físico pendentes. Sem publicação ou mudança de versão.

Próxima E08.02, dois atalhos discretos e cópia do resultado sem gravação automática. Manter a conferência com o PC antes da publicação.

## E08.02 — Atalhos fixos e cópia do resultado

Plano Executivo p. 13 e Anexo Técnico p. 23. Reutilizadas as janelas existentes com botões empilhados na borda inferior direita. A calculadora permite copiar o visor, com confirmação após sucesso ou seleção para cópia manual se houver bloqueio. Nenhum lançamento é criado pela cópia. [Mapa atualizado](E08_01_FERRAMENTAS.md).

Corrigida a ordem dos módulos de recorrência, atalhos e retorno ao topo após quatro falhas de reaplicação. Verificador aprovado, 344 testes aprovados na execução final e geração em pasta vazia com os dois fontes conferidos nos três aplicativos. Testes de área de transferência simulados. No Edge, prévia fictícia com painel simplificado, temas claro e escuro, calendário, calculadora e dois retornos com foco, filtro, texto e rolagem preservados. Sem celular físico, gravação financeira, alteração de versão ou publicação.

Próxima E08.03, movimentação e uso simultâneo no PC quando compatíveis e adaptação aos controles no celular. Sincronização real com o PC ainda pendente antes da publicação.

## E08.03 — Janelas móveis no PC e posicionamento no celular

Plano Executivo p. 13 e Anexo Técnico p. 23. [Mapa das ferramentas](E08_01_FERRAMENTAS.md). Calendário e calculadora simultâneos em telas compatíveis, arraste, Alt com setas, fechamento independente e teclado limitado à calculadora. Na tela estreita os atalhos procuram espaço livre junto a controles e valores.

Verificador aprovado, 344 testes aprovados, geração em pasta vazia com fontes e teclado conferidos nos três canais. Prévia local no Edge com dados fictícios, arraste simulado, fechamento, teclado e visualização móvel de 390 px. Não houve teste em celular físico, mudança de versão, gravação financeira ou publicação.

Próxima E08.04, verificar impressão e PDF, teclado, toque, temas e três canais. Validar a sincronização real com o PC antes da publicação.

## E08.04 — Revisão das ferramentas nos três canais

Plano Executivo p. 13 e Anexo Técnico p. 23. [Resultados e limites da conferência](E08_01_FERRAMENTAS.md). Ampliados os testes e o contrato, sem alteração funcional. Verificador aprovado e 344 testes aprovados. Geração oficial em pasta vazia, teste de ferramentas repetido nos três HTMLs gerados. No Edge, conferidos teclado, toque simulado, temas e seis impressões com dados fictícios. Pendentes celular, impressora física e sincronização com o PC. Sem publicação ou mudança de versão.

Próxima etapa após revisão da prévia, E09.01, validação final e manuais, Plano Executivo p. 14. Manter o pacote cumulativo e a publicação para depois da conferência com o PC.

## E09 — Verificação local sobre dc2be3c

Plano Executivo p. 14. [Matriz de 40 itens e comandos](E09_MATRIZ_VALIDACAO.md) e [guia para revisão local](E09_GUIA_LOCAL.md). E09.01 e E09.02 conferidas no notebook. Verificador dos recursos preservados, 344 testes aprovados e geração oficial em pasta nova com 29 arquivos, V5.1.114 nos três aplicativos. Executados também testes separados de cache, ferramentas e sincronização simulada sobre a geração. Sem alteração funcional ou de versão.

E09.03 parcial. Conferir instalação, atualização de cache, operação offline e sincronização no PC e celular, mantendo as duas bases protegidas. Confirmar teclado virtual e impressão física. E09.04 em revisão. Guia local de duas páginas conferido em PDF, sem substituir manuais publicados. Não houve acesso ao Supabase real, criação de pacote cumulativo ou publicação. A contagem do futuro pacote depende da comparação com a base remota atualizada e da validação dos arquivos.

## Plano Mestre Rev. 6 — 01 e 02.1 (p. 10)

A triagem do item 01 usou a base local 3a16b4e, conferida com o ZIP do notebook.
O item 02.1 corrige a abertura nas três versões. Antes, uma leitura inválida podia
gravar uma lista vazia. Agora só a ausência da chave mestre permite consultar a
mensal. Uma lista vazia válida permanece vazia. Erros de leitura, JSON inválido,
estruturas incompatíveis e IDs repetidos preservam a origem e bloqueiam a gravação
e o envio financeiro na janela. O aviso permite recarregar. Se o erro persistir,
preservar o armazenamento e verificar uma cópia segura antes de qualquer restauração.
Recarregar não repara dados corrompidos.

O teste automatizado test_leitura_segura.cjs cobre fontes e pode receber a pasta
da geração oficial. No Edge isolado, um ensaio com o carregador e a proteção
extraídos da geração confirmou o alerta, o bloqueio de gravação e envio, e a
reabertura após repor uma cópia fictícia com dois IDs (17 e 21) e 1.255 centavos.
Não houve uso de contas reais. A assinatura da região do carregador foi revista
após comparar as três versões com a adaptação de armazenamento por conta.

Próximo passo local, item 02.2, testar falhas e interrupções de gravação.
Antes de publicar, conferir visualmente o aplicativo completo e validar no PC
e celular com bases de teste. Para desfazer a mudança de código, reverter o
commit desta etapa sem alterar dados. A versão anterior tem o defeito de leitura,
portanto não a abrir sobre uma base suspeita.

## Plano Mestre Rev. 6 — 02.2 (p. 10)

Base local 2d8a865. Uma falha de quota na segunda escrita de salvarLocalStorage
deixava o mestre atualizado com o token anterior. A rotina agora verifica mestre,
cópia mensal, data de alteração e token antes de agendar sincronização. Se uma
escrita falhar, tenta repor os valores anteriores em ordem inversa. Ao detectar
valor de terceiro ou reversão incerta, interrompe a reversão e bloqueia a janela.
Conferir as cópias antes de continuar nesse caso. A restauração da memória depende
da identidade da conta. Mantidos o isolamento por conta, os interceptadores de
Storage e fetch, as verificações de pendências e o diário da auditoria.

Validação com dados fictícios nas fontes e na geração oficial pelo teste
test_gravacao_segura.cjs (14 casos por canal). Conferidos também os testes de
aliases, instalação repetida, bloqueio de envio, recuperação de auditoria em nova
instância, edição concorrente e reversão da data de pagamento. No Edge isolado,
a falha injetada na cópia mensal preservou os valores ao recarregar. A nova
tentativa gravou as duas cópias e agendou uma sincronização simulada.

Limites — o diário persistente da auditoria cobre as operações próprias dela.
A reversão da gravação comum usa memória e exige que o navegador continue em
execução. Fechamento forçado entre escritas e concorrência simultânea entre
aparelhos ainda precisam de validação. Não houve teste com contas reais.
Para desfazer o código, reverter o commit desta etapa sem tocar nos dados.
Próximo item 02.3, revisar armazenamento e sincronização entre aparelhos.

## Plano Mestre Rev. 6 — 02.3 (p. 10)

Base a1e4669. As versões pessoal e de distribuição recebem as regras pelo
gerador oficial. A chave da base confirmada, antes repetida na leitura e na
gravação, passou a ter uma única definição. Formato, nomes e isolamento por
conta permanecem iguais. A leitura confere conta e versão e recusa respostas
sem lista ou sem data. Antes de enviar, o aplicativo confere novamente conta,
versão, token e conteúdo local após aguardar os cabeçalhos de autenticação.

Se a conexão cair após o servidor aceitar os dados, a próxima leitura pode
confirmar o pacote coincidente sem repetir a escrita. A comparação inclui o
histórico e ignora a marca de horário local, como no recebimento com backup.
Quando as cópias diferem, continuam valendo a conciliação por ID e os bloqueios
de conflito. O teste integrado simula dois aparelhos e uma nuvem comum, queda
antes da leitura e após o envio, alteração durante a espera e troca de conta.
Foram conferidos os seis IDs sem repetição e o total fictício de R$ 70,00.
A cópia Gemini permaneceu somente leitura e a demonstração sem acesso à nuvem.

No PC e celular, usar conta de teste e cópias conferidas para validar a retomada
offline, edições concorrentes, troca de conta e ausência de duplicatas. Conferir
IDs, totais e histórico antes de publicar. Não houve acesso ao Supabase real.
Para voltar ao código anterior, reverter o commit desta etapa e gerar novamente.

## Plano Mestre Rev. 6 — 03.1 (p. 11)

Base 068b48f. O formulário já aguardava o editor e conferia o registro salvo.
Em uma edição, um retorno sem gravação podia deixar o registro antigo passar
nessa comparação. Foi reproduzido esse caso isolado, sem atribuir a ele todos
os relatos de conflito. Agora a prévia exige também alteração do token local.
A confirmação local continua separada da confirmação de envio à nuvem.

O botão Atualizar prévia não grava. Reconstrói as datas e compara o original,
a conta e o conteúdo salvo com a memória da janela. Mantém seleção, descrição
e centavos nas datas compatíveis e desmarca coincidências. Exige confirmação
explícita do novo lote. Troca de conta, original alterado ou memória desatualizada
exigem reabrir no contexto correto. A proteção transacional permanece ativa.

O teste de formulário cobre retorno silencioso, alteração da referência,
duplicação, ajustes, cancelamento e cliques repetidos. Edge em perfil isolado
com componentes da geração oficial, larguras solicitadas 1150 e 390 pixels,
original fictício em 31/12/2026 e doze vencimentos de janeiro a dezembro de
2027. Conferidos datas, valores, status pendente, atualização e cancelamento.
A gravação protegida e a classificação PF/PJ foram validadas em testes separados.
Ainda falta o fluxo completo com conta de teste no PC e celular e sincronização
real. Para desfazer, reverter o commit desta etapa sem alterar o banco.
Próximo item 03.2, filtros do card de dívidas e compromissos.

## Plano Mestre Rev. 6 — 03.2 (p. 11)

Base 3bdb92e. O card 02 aplicava igualdade literal ao tipo de pessoa, ocultando
PF e PJ em Todas. A seleção própria das dívidas inclui todas as fichas da
conta e data de referência em Todas. PF, PJ e Não classificado usam o tipo
registrado. Fichas gerais antigas com pessoa Todas aparecem na visão geral.
Editar por essa visão preserva a pessoa da ficha. Mantida a regra de conta
das fichas e a seleção dos demais cadastros. Nenhum dado foi reclassificado.

Lista, quantidade, saldo, parcelas informadas e cronograma partem da mesma
seleção. O relatório de análise para PDF e impressão indica pessoa e totais.
Parcela ausente é sinalizada à parte e zero informado permanece zero.

Conferência com dados fictícios nas três versões geradas, alternância dos
quatro filtros, outras contas, data futura, ausência de fichas, parcela zero
e desconhecida. Duas fichas somaram R$ 23.249,09 e R$ 1.048,77 por mês.
O Edge imprimiu o relatório de teste e o card isolado coube na área de 390 px.
Falta conferir com o aplicativo completo nos aparelhos reais. Para desfazer,
reverter o commit desta etapa e gerar novamente.

## Plano Mestre Rev. 6 — 04.1 (p. 12)

Base 5d5ef7c. O comparativo antigo lia vencimento mesmo na visão de recebimentos
e usava uma soma genérica ao filtrar rubrica, subitem ou descrição. Agora a
receita recebida e a despesa filtrada por Pago usam a data efetiva e a regra
de liquidação compartilhada com o resumo. O status histórico Pago é aceito
também para receitas. Pendências explícitas, datas ausentes e liquidações
futuras não entram no realizado. Previsão e total geral de despesas continuam
por vencimento. O detalhamento distingue vencimento de pagamento/recebimento.

A comparação mensal mostra os dois intervalos e limita o realizado à data de
corte. Dias fora dos intervalos têm valor nulo. Para um intervalo iniciado
em outro mês, o gráfico mensal indica que usa o último mês como referência.
No resumo os intervalos personalizados conservam o período equivalente, com
tratamento para o recorte do dia 1 até hoje. Sem base anterior não há percentual.

Os testes de gráficos e resumo rodaram nas três versões geradas. Em dados
fictícios até 10/02/2026, janeiro teve R$ 390,00 e fevereiro R$ 410,00.
O PDF do resumo impresso pelo Edge confirmou R$ 20,00 de diferença e 5,13%.
Foram testados também filtros, virada do ano, ano bissexto, dia 31 e ausência
de data efetiva. Pendente conferir visualmente a navegação e a impressão do
modal do gráfico nos aparelhos reais. Para desfazer, reverter este commit e
gerar novamente. O item 04.2 está ligado a 04.5 e 06.2 no plano.

## Plano Mestre Rev. 6 — 04.2, 04.5 e 06.2 (pp. 6, 8 e 26–28)

Base d90882d. Antes, uma única combinação mês/rubrica sem limite tornava
indisponível a comparação inteira. A visão Meu limite de gastos usa o mesmo
cálculo nos dois quadros, no gráfico e no relatório. O total cadastrado fica
separado do limite aplicável. Os valores pagos e previstos sem cobertura são
mostrados à parte. Mês incompleto ou filtro de conteúdo incompatível não gera
rateio. O limite zero é válido, sem divisão por zero. O aviso de proximidade
usa 80% dos pagamentos cobertos. Os saldos podem ser negativos.

No formulário existente, a média considera os três meses fechados anteriores
ao mês escolhido, até o último mês encerrado. Sem dados em um deles, o campo
novo fica em branco. A edição individual continua em ajustes avançados.
A lista preserva valores manuais e permite optar por meses seguintes, com
uma confirmação que indica valores substituídos. Usa a transação existente
do planejamento e a chave conta, pessoa, mês e rubrica. Não cria outra base.

Cenários fictícios de 65%, 100%, 120%, zero, ausência, PF/PJ, limites parciais,
dados de outro mês, edição, cancelamento, reutilização e conflito em lote.
No exemplo de R$ 90.000,00 o saldo após pagamentos foi R$ 4.641,90, a sobra
prevista R$ 5.390,04 e o uso 94,84%. Uma despesa de R$ 748,14 vencida no mês
anterior reproduziu a diferença. Isso não identifica a causa nos dados reais.
Edge isolado em 390 px e largura de computador com dados fictícios e persistência
simulada. A validação do armazenamento em memória foi separada. Falta conferir
o aplicativo completo nos aparelhos e a sincronização real. Para desfazer a
mudança de código, reverter este commit sem alterar o planejamento.

## Plano Mestre Rev. 6 — 04.3 (p. 24)

Base f53278d. A consulta já calculava média de gastos essenciais por data
efetiva, classificação confirmada e cobertura mensal atestada. O filtro
do mês corrente podia não incluir mês encerrado. A decisão local foi usar
os três meses anteriores completos quando o recorte atual não contém mês
encerrado e não há seleção de outros meses. Em períodos com meses completos,
mantém-se a seleção. O card identifica os meses e as lacunas. Ausência de
despesas observadas no mês, valor desconhecido ou classificação pendente
impedem a meta automática. Nenhum lançamento é criado ou reclassificado.

Configurar gastos essenciais abre as configurações existentes no escopo
do painel. A ficha oferece 3, 6, 9 e 12 meses e mantém prazos antigos.
O ajuste manual opcional e a meta anterior ficam no planejamento existente,
com confirmação. O retorno automático é explícito. A meta do objetivo de
reserva permanece separada e intacta. O saldo é o da reserva principal
confirmada, sem somar o legado nem resolver automaticamente divergências.

Testes fictícios nas três versões geradas. Média mensal de R$ 3.000,00
por seis meses, meta de R$ 18.000,00, reserva de R$ 2.000,00, faltam
R$ 16.000,00, progresso de 11,11% e cobertura de 0,67 mês. Conferidos
zero, ausência, prazo, conflito, persistência em memória, campos opcionais
na sincronização simulada, cancelamento e retorno automático no Edge
isolado. Faltam conferência visual no aplicativo completo e sincronização
nos dispositivos reais. Não houve alteração no Supabase. Para desfazer o
código, reverter este commit e preservar uma cópia do planejamento antes
de abrir uma versão antiga que desconheça os campos opcionais.

## Rev6 — Item 04.4 | página 25 — Receitas a receber

O cartão 03 já filtrava receitas pendentes pelo vencimento. Foram corrigidos
título, subtítulo, identificação do autofiltro, detalhamento e rótulo no
relatório. Mantidos o cálculo, a auditoria de datas inválidas e os títulos
dos compromissos a pagar. Nenhum dado financeiro foi alterado.

Nas três versões geradas, R$ 100 vencidos, R$ 200 vencendo hoje e R$ 300
a vencer somaram R$ 600. O autofiltro e a seleção do relatório devolveram
os mesmos três IDs. Testados PF/PJ, período, vencidos, data inválida,
receita recebida, despesa e lista vazia com dados fictícios.
Pendente conferência visual em dispositivos reais. Sem publicação.
Para desfazer a mudança de interface e contrato, reverter este commit.

## Rev6 — 05.1 | Recuperação de senha local (anexo, página 7)

Antes, o navegador persistia o código antes de o envio terminar e exibia
a resposta bruta do serviço em caso de erro. Agora a recuperação local
usa aleatoriedade do navegador e mantém o código apenas na memória da aba
após o envio. Validade de dez minutos e limite local de cinco erros por
código. Recarregar, voltar ao login ou solicitar outro envio invalida o
pedido anterior. O código é consumido antes de iniciar a gravação.
A confirmação de sucesso depende da releitura da credencial.

A assinatura de acesso em adaptacoes.json foi atualizada após conferir a
assinatura normalizada da base 79e1bea e os contextos do adaptador.
Testes locais com serviço simulado nos três canais verificam falha no envio,
expiração, limite, mudança de configuração, cancelamento, resposta atrasada
e uso único. Nenhum envio real ou alteração em produção. Para reverter o
código, reverter o commit completo, incluindo o contrato e a assinatura.

Limites e pendências de 05.1: a proteção local não substitui validação em
serviço autorizado e não impede adulteração do cliente. Não foi alterada
a recuperação de conta Supabase. Conferir perfis, RLS, armazenamento privado,
console e fluxo real em ambiente autorizado. CSP preservada nesta etapa.
Há manipuladores inline e dependências de eval em relatorios_modos.js,
idiomas.js e moedas.js. Revisão de exibição segura e 05.2 ainda em aberto.

## Rev6 — 05.1 | Exibição de lançamentos (anexo, página 7)

Corrigida a inserção direta de dados na tabela editável, nos alertas, na
previsão de 30 dias e no calendário. Reutilizada escaparHtml para campos
textuais e atributos. Identificadores de edição e exclusão são serializados
antes do escape do atributo em linhas e cartões. Sem alteração no cadastro,
nos dados armazenados, nos cálculos, na política do navegador ou no CSS.

Teste de regressão com registros fictícios e caracteres especiais nas três
versões locais e geradas. Conferidos o texto produzido, os identificadores
das ações da tabela e a preservação do objeto de origem. Não foram exercidos
cliques reais, importação Excel, sincronização nem navegação no celular.
Continuam pendentes as verificações de acesso no serviço autorizado e a
manutenção 05.2. Para desfazer este conjunto, reverter o commit completo.

## Rev6 — 05.2 | E-mail de recuperação local e revisão de saída

A regra anterior aceitava dois sinais de @. O primeiro cadastro e a troca
de endereço agora usam a validação de e-mail do navegador com verificações
adicionais e confirmação do endereço antes da gravação. O cancelamento
preserva o cadastro. Optou-se por não exigir nova confirmação ou validação
do endereço anterior ao alterar apenas a senha. A confirmação não verifica
existência nem posse da caixa postal. Sem envio real ou mudança no Supabase.

Testes com armazenamento simulado nos três canais e versões geradas.
No Edge, a função da versão pessoal gerada aceitou dois formatos válidos
e rejeitou sete inválidos em página isolada. A resposta local confirmou o
resultado antes de um erro no encerramento do servidor temporário.

Revisão de código da saída pessoal: o bloqueio local antecede window.close
e a tela orienta fechar manualmente. A conexão com a nuvem é mantida como
informa a confirmação. Distribuição delega a saída a pfdLogout. Sem mudança
nesses fluxos. Pendentes testes de saída reais, verificações de permissões,
revisão dos relatórios, rubricas e diagnósticos. Para desfazer, reverter o
commit completo com o adaptador e sua assinatura protegida.

## Rev6 — 05.2 | Rubricas e Excel (anexo, página 7)

O cadastro existente distingue ausência de argumento de cancelamento com
arguments.length. Foram adicionados testes de abertura, cancelamento e
gravação. O leitor Excel já rejeitava IDs inválidos e repetidos.

Retirada a correção ortográfica em massa da normalização de registros.
A edição explícita mantém suas regras. Não há restauração retroativa de
nomes já gravados. Na importação, validar a coluna Valor antes de gravar.
Aceitar zero, decimal numérico ou texto com vírgula ou ponto decimal sem
separador de milhar. Valor vazio fica ausente em registro novo. Interromper
a importação se o vazio substituiria um valor conhecido ou se o conteúdo
não for numérico. Na exportação, não converter ausência em zero.

Verificações com lançamentos e planilhas simulados nos três canais e
importação simulada nas versões geradas. Sem uso de arquivos financeiros
reais. Ainda conferir arquivo XLSX real de teste e interface dos dispositivos.
Não houve publicação. Para desfazer a alteração de código, reverter o commit.

## Rev6 — 05.2 | Relatórios pessoais e mensagens de erro

A impressão já orientava sobre bloqueio da janela. A falha na escrita
da página de impressão interrompia a ação sem orientar o usuário. Agora
fecha a janela incompleta e permite repetir a tentativa mantendo a prévia.
Preservados conteúdo, estilos e modos Resumido e Completo.

Nos fluxos revisados de sessão, nuvem, backup, Excel e manuais, foram
retirados objetos de erro e de sessão dos registros de console. A consulta
financeira não inclui o corpo de erro REST na mensagem. O resumo distingue
acesso, conexão, limite de tentativas e conflito. Mantidos os mecanismos de
conflito e diagnóstico. O alerta Excel mostra coluna e linha para os erros
locais de valor e ID inválido. Sem alteração de dados ou permissões.

Testes isolados nas três versões e na geração oficial com falha simulada
de escrita, repetição, janela bloqueada e mensagens sintéticas. Não houve
impressão física, uso de conta real ou auditoria completa de bibliotecas.
Continuam pendentes validação visual, saída nos dispositivos, perfis, RLS,
Storage dos manuais e sincronização real. Para desfazer, reverter o commit
completo, incluindo adaptador, assinatura e fontes dos scripts.

## Rev6 — 06.1 | Sugestões de classificação (anexo, página 8)

O formulário já consulta planningSnapshot da conta. O botão de carga usa
um arquivo JSON privado pf-expense-suggestion-rules versão 1 com data
validado por validateExpenseRules. As regras da conta ficam em expenseRules
no planejamento e usam o backup e a sincronização existentes. Não foi
carregado nenhum arquivo particular. Não se presumiu que um catálogo externo
fosse válido. Com regras salvas, o botão de carga fica oculto. Sem regras,
permanece a opção de carga inicial com confirmação.

Regras exatas antigas continuam sem restrição de pessoa. Uma regra pode
informar person igual a PF ou PJ. Havendo correspondência exata, a regra
da pessoa precede a geral. Quando o tipo não está disponível e afeta a
escolha, o preenchimento fica manual. O rápido não consulta o seletor do
formulário de fundo. Um padrão de rubrica/subitem precisa ter descrição
vazia e defaultForPair igual a true. Não se convertem regras antigas em
padrões. Escolhas manuais e perfis já salvos têm prioridade. Nenhuma
sugestão grava o lançamento ao ser apresentada.

Regressões de validação, prioridade, troca PF/PJ e rascunho no formulário.
Exemplo fictício de supermercado nas três versões geradas com regra PF
variável, mensal e sem assinatura. Nenhuma regra foi aplicada ao PJ.
Ainda conferir dispositivos reais, administração da importação inicial
e conta com catálogo particular. Atualizar os dois dispositivos antes
de usar os novos campos opcionais, pois validadores antigos os rejeitam.
Antes de reverter este commit, guardar cópia do planejamento com as regras.
O item 06.2 já consta na revisão conjunta de 04.2 e 04.5.

## Rev6 — 07.1 e 07.2 | Primeira rodada de balanços (anexo, páginas 9 e 10)

O resumo de período usa a situação atual para pendências. Foi mantido
e a nova função statement, no mesmo módulo, usa vencimento e corte para
reconstruir a pendência de uma quitação posterior. A reconstrução é uma
estimativa, pois não há uma fotografia histórica de cada alteração.

Entrada na barra da Análise Financeira e em Relatórios no Dashboard.
Usa as carteiras da conta autorizada, com filtros próprios de período e
pessoa. Não herda filtros de conteúdo da página. Trimestre corrente por
padrão. A consulta não grava. O resultado gerencial separa aplicações,
resgates e retiradas explicitamente identificados. Não se exclui uma
rubrica apenas pelo nome. Transferências internas sem conciliação
impedem confirmar o saldo final. Nesta rodada somente abertura registrada
no início exato, com cobertura mensal confirmada e período completo, pode
produzir saldo final. Não há reconstrução automática de saldo anterior.

Exemplo de 07.2 conferido em centavos: realizado 25.000 (25%) e projetado
40.000. Casos simulados de PF, PJ, consolidado, duplicidade, ausência de
data, mudança de exercício e período, prévia e impressão nas três versões.
No Edge, formulário isolado com dados fictícios passou na troca de
trimestre, semestre e ano. Sem abertura do banco real.

Próxima rodada: oito cards, origem dos movimentos, conciliação adicional,
comparativos, conclusão e exportação Excel. Conferir visual nos dispositivos
e PDF real. Para desfazer a rodada, reverter o commit completo.

## Rev6 — 07.3 | Oito cartões de balanços e balancetes

O resultado principal continua visível. A prévia contém oito seções
recolhidas e a impressão recebe o documento completo sem controles.
Os totais previstos são os fluxos realizados mais os pendentes. O saldo
projetado só é mostrado com saldo final confirmado e sem movimentos
patrimoniais em aberto. As médias dividem o valor do grupo pelos meses
do recorte. As origens são consultadas pelo ID, datas e valores na própria
seção, sem abrir um editor. As classificações de despesas podem se sobrepor.

O comparativo usa o período anterior da mesma duração e o período
equivalente do ano anterior, sem duplicar o anual. Nos períodos em curso
alinha o corte por mês e dia. Variação percentual exige base positiva.
Os objetivos são os do escopo cadastrado. Valores atuais são rotulados
como atuais, sem inferir saldos históricos. A conclusão é local.

Testes em versões geradas com dados fictícios, incluindo soma mensal,
comparação, meses sem dados, origem, impressão simulada, privacidade e
imutabilidade. Edge isolado com os scripts e CSS da versão pessoal em
larguras de 340 e 1024 px, incluindo modo escuro na menor largura.
Pendentes Excel, PDF real, revisão no aplicativo completo e dispositivos
físicos. Não houve publicação. Para desfazer, reverter este commit.

## Rev6 — 07.4 | Exportações de balanços

O botão Exportar para Excel aparece na prévia dos balanços. A exportação
revalida a conta e usa o mesmo documento estático da impressão. Oito abas
incluem o recorte e a data de corte. Valores monetários e percentuais são
numéricos na precisão mostrada na tela. Rótulos e IDs ficam como texto.
Barras em caracteres na aba Evolução representam o resultado mensal sem
exigir um complemento ou nova biblioteca. A planilha é uma fotografia
da consulta, sem fórmulas. O XLSX depende da biblioteca já usada pelo app.

PDF A4 em paisagem pelo diálogo de impressão. Não imprimir controles.
Testes de geração e releitura da planilha com dados fictícios nos três
canais e rotas simuladas de desktop e celular. Edge em página local isolada
com a biblioteca real, gravação em memória e conferência dos totais.
Abertura no Excel instalado, download no celular, impressão física e
movimentações reais não foram testados. Para desfazer, reverter o commit.

## Rev6 — 08.1 — Explicação local dos gráficos mensais

Em Análises comparativas e na comparação de rubricas com o mês anterior, abra **Entender este gráfico**. A explicação usa os totais exibidos e os lançamentos filtrados. Indica a variação, destaca a rubrica quando os detalhes conferem e orienta o que verificar. Em caso de empate, não atribui a mudança a uma única rubrica.

O exemplo simulado de R$ 200 de aumento com R$ 120 em Transporte passou. Nas três páginas geradas, a comparação de dezembro e janeiro repassou os totais filtrados de R$ 100 e R$ 150. Conferência visual em tela real pendente.

Sem alteração de dados financeiros ou chamada externa. Gemini opcional depende de autorização separada. Integrações do item 08.3 adiadas. Para desfazer, reverta o commit desta etapa.

## Rev6 — 09.1 — Primeira parte, navegação da Home e Dashboard pessoal

A paleta existente fornece fundo, superfície, bordas, texto e ações pelos grupos de variáveis pf16 e pf16-v. A Home define formato, espaçamento, títulos e transição em dashboard_referencia.css. O Dashboard pessoal mantém os próprios botões, indicadores e estados de seleção em dashboard_pessoal.css. O brilho de navegação usa a cor de hover da paleta e a sombra dos cartões do Dashboard pessoal. A Home deixa de subir 3 px ao passar o mouse. O escopo é tela desktop com ponteiro preciso.

A geração oficial em pasta vazia confirmou uma definição do brilho em cada página e ausência do deslocamento anterior. Conferir visualmente mouse e Tab em ambos os temas, celular, monitor grande e impressão na etapa 09.2. Continuar o mapeamento de cores dos indicadores e das telas internas antes de considerar a etapa 09 concluída.

## Rev6 — 09.1 — Indicadores do Dashboard pessoal

Faixas laterais de tela no desktop usam a classificação da paleta semântica. Receitas em azul, despesas e vencidos em vermelho, investimentos em roxo, vencimentos de hoje e próximos em laranja e demais indicadores em ciano. A faixa não muda a cor do valor nem ocupa espaço no fluxo do cartão. A impressão não recebe essa regra.

Nos três HTMLs da geração oficial, cinco exemplos simulados mantiveram nome e valor e receberam a classificação esperada. Conferência visual dos dois temas, monitor grande, celular e impressão pendente. Próxima tela prevista no plano para a padronização é o Painel de Lançamentos.

## Rev6 — 09.1 — Painel de Lançamentos

No desktop, os indicadores de receitas previstas e recebidas usam faixa verde. Despesas pagas e a pagar usam faixa vermelha. O destaque ciano reutiliza as variáveis de navegação da Home. As faixas são exclusivas da tela e usam a classificação já existente dos cartões. A tabela, os filtros e os cálculos permanecem inalterados.

A geração em pasta vazia confirmou a folha incorporada e os quatro tipos nas três páginas principais. Falta conferir visualmente os dois temas e a impressão. A próxima tela do plano é Cadastro.

## Rev6 — 09.1 — Cadastro

No desktop, Novo Lançamento, Nova Rubrica e Novo Sub-Item recebem faixa ciano. Gerenciar Cadastro recebe faixa laranja. Os quatro atalhos usam o brilho da Home no mouse e no foco pelo teclado. A regra se limita à grade de atalhos e preserva os formulários.

Na geração oficial em pasta vazia, as três versões passaram nos testes de validação, duplicidade, cancelamento e renomeação com dados simulados. Falta conferir visualmente os dois temas. Próxima tela prevista no plano é Gráficos.

## Rev6 — 09.1 — Gráficos, Visão Geral

No desktop, os títulos das seções usam roxo. Os cartões recebem faixa vermelha para a categoria com maior participação nas despesas, ciano para a maior variação mensal e laranja para os recorrentes e seu total. O destaque ciano acompanha o mouse e o foco do teclado.

A comparação com a versão anterior confirmou que o JavaScript mudou apenas nos atributos de estilo. A geração em pasta vazia confirmou uma cópia do CSS e do script nas três páginas principais. Passaram 355 testes. A conferência visual dos temas e da impressão segue pendente. Próxima tela prevista no plano é Análise Financeira.

## Rev6 — 09.1 — Análise Financeira

No desktop, títulos de seção em roxo, brilho ciano nos cartões de navegação e vermelho nos parágrafos identificados como alertas. O Fluxo de Caixa só destaca recebimentos atrasados com faixa vermelha quando existem registros no período.

Passaram 356 testes. Nas três páginas geradas, foram verificados cartões de recebimentos atrasados e contas a pagar com e sem registros, incluindo a presença de Ver contas. Conferência visual nos dois temas e na impressão pendente. Próxima tela prevista no plano é Ferramentas.

## Rev6 — 09.1 — Ferramentas, Segurança e Ajuda

As três áreas compartilham a grade de atalhos. No desktop, as faixas são laranja em Ferramentas, vermelhas em Segurança e azuis em Ajuda. O destaque ciano de navegação se aplica aos atalhos habilitados.

Passaram 357 testes. A geração oficial em pasta vazia confirmou os estilos e o código original dos comandos nos três HTMLs principais. No Chrome a 1600 × 1000, cartões simulados com os estilos gerados apresentaram as seis cores esperadas nos dois temas, faixas de 3 px e dimensões iguais entre os casos. A etapa 09.2 ainda requer conferência visual das telas completas, celular e impressão.

## Rev6 — 09.2 — Conferência parcial dos componentes

Comparação com b5d9d8a no Chrome a 1600 × 1000, usando cartões simulados das nove áreas nos dois temas. Os cartões medidos mantiveram dimensões e não tiveram transbordamento horizontal. A simulação não reproduz a navegação autenticada, os nomes dinâmicos de Segurança nem a composição integral das páginas.

A regra roxa geral dos cartões de Gráficos anulava as cores por indicador. Removida a cor conflitante. O Chrome confirmou vermelho, ciano e laranja nos dois temas, com faixas ausentes a 390 × 844 e no modo de impressão. Passaram 357 testes e a geração em pasta vazia com conferência dos três HTMLs.

Falta conferir as nove telas completas, filtros e totais integrados, celular real e relatórios impressos/PDF. Não incluir prévias ou dados simulados no pacote.

## Rev6 — 09.2 — Conferência de impressão dos relatórios

Amostra fictícia de 01 a 05/11/2026. Gerencial, Analítico e Fluxo de Caixa renderizados pelo módulo local para as contas A, B e Todas. Nove PDFs no Chrome, 39 páginas conferidas em miniatura no leitor do Windows, sem páginas em branco. Conferência ampliada da primeira página dos três gerenciais. Resultado após aportes de R$ 750 na A e R$ 220 na B, total de R$ 970 (receitas de R$ 1.300, despesas de R$ 280 e aportes de R$ 50).

O fluxo indicou saldos não informados com transferências excluídas. Na base de controle sem transferências, saldo inicial de R$ 500 e final de R$ 1.470, sendo R$ 1.050 na A e R$ 420 na B. Sem alteração de cálculo. Geração oficial e 357 testes aprovados. PDFs de demonstração fora do repositório. Ainda faltam telas completas autenticadas, filtros pela interface e celular real.

## Rev6 — 09.2 — Filtros de Gráficos no Chrome

Na Visão Geral isolada com dados fictícios, dezembro mostrou R$ 1.480 e o filtro Moradia reduziu o total para R$ 910. Após limpar, novembro mostrou R$ 1.490 e novembro com dezembro apresentou média de R$ 1.485. A seleção permaneceu ao voltar e o foco retornou ao atalho. Conferidos modos escuro e claro a 1600 × 1000. Corrigida a legenda para 1 mês. Geração verificada em três páginas e 358 testes aprovados.

A prévia local cobre somente a Visão Geral no desktop. Continuam pendentes a conferência das telas autenticadas e do celular real.

## Rev6 — 09.2 — Contraste e indicadores móveis

Na simulação do painel móvel isolado do Chrome, os controles sobre superfícies escuras tinham pouco contraste no tema claro e R$ 1.300,00 quebrava entre os centavos a 320 px. Ajustados os controles e a grade de indicadores estreita, sem reduzir a fonte.

Em 320, 350, 360, 375, 390 e 430 px, nos dois temas, a receita testada ocupou uma linha e não houve transbordamento horizontal da página. Em 36 combinações simuladas, os filtros PF, PJ e Todas exibiram respectivamente R$ 970, -R$ 120 e R$ 850. Passaram 359 testes e a geração oficial nas três versões. A 320 px o texto Desconectada ainda quebra dentro do botão. A simulação não inclui todos os controles da sessão autenticada. Conferir a barra com Notas, o botão flutuante e o filtro de pessoa no aparelho real.

## Rev6 — 09.2 — Barra móvel e seletor de pessoa

Até 430 px, a barra distribui os controles em três linhas e dá mais largura ao estado da nuvem. Notas recebe contraste claro e o seletor de pessoa reserva espaço para o assistente flutuante.

No Chrome com painel isolado, botão Notas simulado e dados fictícios, sete larguras de 320 a 430 px em dois temas e três versões geradas totalizaram 42 combinações. Desconectada e Sem confirmação mantiveram palavras inteiras. Houve separação entre o seletor e o botão flutuante. Passaram 360 testes. Conferência autenticada no celular e sincronização com o PC seguem pendentes. Nenhuma operação no banco ou no SQL de notas.

## Rev6 — 10.1 e 10.2 — Validação local parcial

Base local 3bd4e98, versão V5.1.114. Recursos preservados, 360 testes aprovados e saída em pasta vazia conferida nas três páginas principais e nos service workers. Sem publicação ou modificação dos dados pessoais.

### Medições no notebook

Tempos em milissegundos. Cinco repetições por cenário. A abertura mede o carregamento local até a tela protegida, em Chrome com rede externa bloqueada. A primeira série de abertura foi descartada porque uma leitura ocorreu antes do fim do carregamento. Nenhuma medição de login real. Celular emulado em 390 × 844, sem limitação de CPU para representar um aparelho físico.

| Cenário | Mediana | Cinco amostras |
|---|---:|---|
| Abertura local até o acesso protegido | 492 | 719, 492, 479, 472, 519 |
| Abertura com celular simulado | 335 | 350, 320, 335, 315, 340 |
| Abrir Visão Geral dos Gráficos | 127 | 55, 55, 140, 139, 127 |
| Aplicar ou remover filtro de Moradia | 103 | 126, 47, 112, 58, 103 |
| Alternar PF e PJ no painel móvel | 32 | 32, 33, 31, 33, 31 |
| Gerencial · concentrado | 893 | 961, 797, 915, 893, 856 |
| Gerencial · distribuído | 663 | 564, 588, 663, 1337, 782 |
| Analítico · concentrado | 1877 | 1840, 1877, 1835, 2170, 1944 |
| Analítico · distribuído | 1859 | 2516, 1842, 1859, 1776, 1988 |
| Fluxo de Caixa · concentrado | 1470 | 1467, 1410, 1473, 1470, 1661 |
| Fluxo de Caixa · distribuído | 1159 | 1465, 1123, 1159, 1072, 1196 |

Gráficos e painel móvel isolados com 1.200 registros sintéticos e uma rodada de aquecimento. Medição até dois quadros de animação após a ação. Relatórios medidos no Node pelo tempo de montagem do HTML de novembro, sem a conversão para PDF. A primeira base concentra 1.200 registros em cinco dias de novembro. A segunda distribui 100 por mês de 2026. A comparação serializada confirmou que os lançamentos permaneceram iguais, inclusive IDs e valores.

A montagem do Analítico merece acompanhamento. O ensaio não isolou uma causa nem demonstrou que uma alteração específica traria melhora. Não houve otimização nesta rodada, portanto não há comparação após alteração.

### Evidências e limites

- Leitura, gravação segura, edição, exclusão, recuperação e desfazer passaram nos testes locais de proteção e edição. Nenhum lançamento real foi excluído.
- Backup e restauração transacional do planejamento passaram em ambiente isolado. Histórico completo e lixeira não foram percorridos na sessão real.
- Conflitos, falhas de transporte, operação offline e recuperação têm cobertura automatizada. Não houve interrupção de gravação, restauração ou conflito provocado no banco pessoal.
- Filtros, temas, gráficos e relatórios foram exercitados em componentes isolados. As evidências de PDF e navegação estão na etapa 09.2. Importação e exportação de Excel pela interface autenticada ainda precisam de conferência.
- Login real, recuperação por e-mail, permissões de perfis e navegação autenticada não foram exercitados nesta rodada. Os ensaios usaram um perfil temporário sem credenciais.
- Sincronização no PC e no celular real, retomada sem rede e reconexão continuam pendentes de acesso aos aparelhos. Não foi aplicado nem testado SQL de notas no Supabase nesta rodada.

### Entrega e reversão

Apenas este registro mudou no repositório nesta rodada. Nenhuma alteração de comportamento ou manual. Para desfazer o registro, reverta o commit de documentação. A validação local não autoriza publicar. Os ensaios, dados sintéticos e relatórios de teste ficam fora do pacote.

## Rev6 — 10.2 — Transferência de lançamentos por Excel

A reimportação em uma base vazia perdia a conta e o tipo de pessoa. A planilha agora inclui Conta e TipoPessoa. A importação mantém vínculos locais preenchidos. O guia está em docs/IMPORTACAO_EXCEL.md.

No Chrome, funções das três páginas geradas com SheetJS 0.18.5 e arquivos XLSX em memória passaram em cinco cenários por página. Mesma base, base vazia e planilha antiga sobre base preenchida preservaram três IDs e resultado de R$ 970. ID repetido e valor inválido foram rejeitados antes da chamada de gravação. Backup e gravação simulados. A suíte do projeto passou nos 360 testes. Nenhum dado pessoal foi usado. Permanecem pendentes o ciclo autenticado com armazenamento real e a validação entre aparelhos.

Para reverter o código, reverta o commit desta etapa. A reversão não desfaz importações. Use backup JSON para recuperação dos dados.

## Rev6 — 10.2 — Interrupção na importação de Excel

Antes da correção, a falha na primeira gravação mantinha em memória o valor de R$ 22,75 e um lançamento novo, enquanto o armazenamento conservava o valor anterior de R$ 15,25. O importador agora descarta a lista provisória quando a gravação falha. Se a atualização da tela falhar após a confirmação, orienta a recarregar.

Teste de referência nas três versões com interrupção em cada uma das quatro chaves, falha no agendamento, falha na tela e sucesso. Em perfil temporário do Chrome, as funções extraídas dos HTMLs gerados passaram por 18 cenários com XLSX e armazenamento local, incluindo falta de espaço simulada. Sessão, backup e agendamento de nuvem simulados. Passaram os 360 testes e a geração oficial em pasta vazia. Permanecem pendentes a sessão autenticada e a sincronização entre aparelhos. Para desfazer a alteração de código, reverta este commit.
