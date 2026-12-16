# Exceção individual — proposta mínima

PROPOSTA MÍNIMA — CLASSIFICAÇÃO SOMENTE DESTE LANÇAMENTO
Base: V5.1.71 aprovada pelo usuário em 12/12/2026. Diagnóstico apenas; aplicativo não alterado e V5.1.72 ainda não criada.

SOLICITAÇÃO E LIMITE
Continuação da Etapa 14. O PDF Instrucoes_Codex_Classificacao_Automatica_Despesas, página 1, seção 14-C, determina: “Implementar exceção individual apenas se compatível com a estrutura atual; caso contrário, apresentar proposta mínima para aprovação.”
A autorização para seguir foi usada para concluir esta avaliação. Não foi interpretada como aprovação prévia de um esquema individual ainda não apresentado.

O QUE FOI COMPROVADO
1. PFAnalysisMath.classification lê cfg.classifications e essentialRubrics; ignora uma exceção no lançamento.
2. normalizarTransacoes copia campos adicionais, e o comparador financeiro reconhece mudanças nesses campos.
3. recurringCandidates copia todos os campos do lançamento anterior: copiaria também uma exceção individual. Exige adaptação explícita para que a próxima ocorrência reutilize o padrão compartilhado.
4. O domínio classificacoes_v1 contém padrões do planejamento, não exceções por lançamento. A exceção deve acompanhar o lançamento pelo fluxo financeiro existente.
5. Verificação executou funções reais da V71 em VM com registros fictícios; apenas calendário/centavos da função de recorrência tiveram colaboradores simulados. Sem navegador, banco ou conta reais.

COMPORTAMENTO PROPOSTO PARA APROVAÇÃO
A. Em Novo, Editar e Rápido, oferecer Aplicar a: Padrão da Rubrica/Sub-Item (comportamento atual) ou Somente este lançamento.
B. Padrão compartilhado mantém Salvar classificação explícito, confirmação e impacto histórico atuais.
C. Somente este lançamento fica em rascunho e é gravado junto do Salvar lançamento original. Cancelar não grava a exceção; falha de persistência não pode deixar sucesso falso ou envio parcial. Não gravar em blur/troca de campo.
D. Exceção individual prevalece por campo sobre Sub-Item, Rubrica e fallback antigo. Campos sem exceção continuam herdando. Não classificado explícito permanece desconhecido; nunca significa Não essencial/Não financeiro. Receita não exige essencialidade.
E. Oferecer Voltar ao padrão para retirar a exceção individual, com confirmação no salvamento. Mostrar que o lançamento possui exceção. Ao mudar Tipo/Rubrica/Sub-Item de uma exceção existente, exigir escolha explícita de manter para o novo contexto ou voltar ao padrão; não apagar silenciosamente.
F. Recorrências novas usam o padrão compartilhado e não copiam a exceção do mês anterior. O lançamento de origem conserva sua exceção. Não regravar ocorrências/históricos antigos.
G. Sincronizar exceção junto dos lançamentos, com os conflitos e backups financeiros existentes. Sincronizar classificações continua transportando somente os padrões. Atualizar ambos os dispositivos para a versão que implementar a exceção.

EXTENSÃO TÉCNICA MÍNIMA
Campo opcional por lançamento, nome proposto classificacaoIndividual, com version:1, financial e essential. Valores por campo: inherit, unknown e os valores explícitos já existentes. inherit não sobrepõe o padrão; unknown explícito é uma decisão desconhecida do próprio lançamento. Ausência do campo mantém o comportamento antigo integralmente.
O campo pertence ao lançamento/ID existente. Não criar tabela, API, biblioteca, store ou cadastro paralelo. Não migrar registros antigos nem completar defaults em massa. Decidir validação estrita e tratamento de cópias/duplicações antes da implementação; recorrência deve remover o campo nas novas ocorrências.
PFAnalysisMath.classification será o leitor único da precedência, e os consumidores devem refletir a mesma regra. Validar o campo no caminho de salvamento/importação e rejeitar versão/esquema inválidos antes de concluir a operação. Preservar o campo quando editar dados não relacionados.
Integrar rascunho à escrita original, com conferência de ID/dono/contexto, proteção contra estado concorrente, persistência verificada e recuperação em falha. Não simular transação conjunta entre localStorage e IndexedDB: nesta modalidade não há escrita de padrão no IndexedDB.
Preservar regras de PF/PJ, pagamentos parciais, datas, valores, histórico, edição Dt Pg e sincronizações V69/V71. Não modificar literalmente regiões protegidas. Se a integração exigir mudança nessas regiões ou nova migração, retornar com evidência antes de ampliar o escopo.

ARQUIVOS A AVALIAR NA IMPLEMENTAÇÃO
- automacao/analise_financeira_core.js: leitura/validação e precedência.
- automacao/classificacao_despesas_formulario.js e CSS: escolha da modalidade, rascunho e retorno ao padrão.
- Novo módulo/aplicador apenas se necessário para integrar a escrita financeira original sem alterar regiões protegidas; preservar aplicação nos três canais.
- automacao/desktop_aprovado.js: recorrências/PF-PJ, removendo só a exceção na nova ocorrência.
- Fluxos de importação, backup, sincronização financeira e demais cópias: comprovar preservação, não presumir por uma única função.
- automacao/recursos_aprovados.json, idiomas/notas/versão e testes relevantes.

CRITÉRIOS DE ACEITE
Mesma Rubrica/Sub-Item com duas despesas: exceção altera somente uma; padrão e outros meses intactos. Retorno ao padrão; herança por campo; desconhecido explícito; receita; escolha do escopo; edição de outros campos preserva exceção; mudança de contexto pede escolha; Novo/Editar/Rápido; Cancelar; valor inválido; quota/falha intermediária; concorrência/conta/dados protegidos; histórico; recorrência sem propagar exceção; filtros/relatórios/reserva usam mesma regra; backup/importação e PC/celular com conflitos. Nenhum teste deve escrever dados reais.
Antes da entrega funcional: suíte completa exigida pelo AGENTS, verificador, geração oficial vazia, três canais e pacote cumulativo com hashes. Não repetir agora a suíte de 226 testes: o aplicativo não foi alterado neste diagnóstico.

RETOMADA
Após aprovação desta proposta, implementar a extensão mínima e validar. A V5.1.71 permanece a última entrega funcional. Não enviar esta proposta ao GitHub como atualização do aplicativo.
