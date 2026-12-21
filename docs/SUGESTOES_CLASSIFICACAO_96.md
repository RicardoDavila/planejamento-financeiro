# V5.1.96 — sugestões da planilha nos lançamentos

Roteiro: PDF Pré-classificação de despesas em lote, página 1, itens 2 e 3; página 2, item 4.E. Complementa a aplicação da V5.1.95, que o usuário confirmou no PC e no celular. A próxima etapa do Plano Executivo é E04.03 — Controle dos Gastos, página 9, após conferir esta entrega.

## Comportamento

Novo, Editar e Rápido podem preencher Comportamento, Frequência e Assinatura por uma regra exata de Tipo Despesa, Rubrica, Sub-Item e Descrição. O preenchimento é um rascunho editável. Só Salvar lançamento grava o perfil pelo fluxo existente. Cancelar não altera o lançamento. Não há geração de parcelas, recorrências ou outros registros.

Um perfil já salvo, inclusive a limpeza manual explícita, impede a substituição automática. Qualquer escolha manual no formulário também prevalece sobre novas consultas e respostas tardias. Mudar o contexto remove uma sugestão anterior somente quando ela ainda não foi modificada manualmente. Alterar um lançamento não muda outros registros nem a regra geral. Natureza financeira e Essencialidade continuam independentes.

A comparação aceita apenas normalização Unicode e espaços nas extremidades; não presume correspondência por texto parecido. Receita e Investimentos não recebem essas sugestões. Descrição ausente, inclusive o marcador Sem descrição, só permite sugestão se o par Rubrica/Sub-Item tiver uma única regra. Quando há dúvida, os campos permanecem manuais.

## Regras privadas e armazenamento

O código público não contém a planilha, dados de lançamentos ou regras pessoais. O botão Carregar regras de sugestões, no bloco de classificação do formulário, recebe um JSON privado de regras e pede confirmação da quantidade. O arquivo não é um backup financeiro e não deve ser selecionado em Segurança → Restaurar.

As regras ficam no campo opcional `expenseRules` do planejamento da conta, no IndexedDB existente. O formato legado sem esse campo permanece válido. A carga usa a transação de substituição existente, confere conta e revisão, preserva os demais dados e metadados do planejamento e mantém a cópia anterior em `recoveryBackup`. Uma restauração isolada da cópia antecede a gravação. Falha de armazenamento não confirma sucesso.

Backup integral e Sincronizar planejamento transportam as regras pelo fluxo existente. Não foi criada tabela ou SQL. A sincronização integral considera também uma primeira carga contendo somente regras, mantém suas cópias e bloqueia conflitos. As cópias devem ser conferidas nos dois aparelhos atualizados antes de editar. Clientes antigos não conhecem o campo; atualizar PC e celular para V5.1.96.

Cancelar o cadastro não remove regras carregadas explicitamente para a conta. Não há opção de promover automaticamente uma mudança individual a regra futura. Para alterar regras gerais, é necessária uma nova carga explícita de arquivo validado; isso também não reclassifica registros existentes.

## Verificações

Testes específicos cobrem correspondência exata, campos divergentes, descrição ausente ou ambígua, não aplicação a receitas/investimentos, escolha manual, limpeza, reabertura, Novo/Editar/Rápido, contexto, resposta tardia, troca de conta, cancelamento e gravação original. A carga de regras foi testada com memória e IndexedDB simulados, incluindo cópia anterior, restauração, idempotência, revisão concorrente, quota e isolamento. Envio/recebimento, falta de conexão e conflito foram ensaiados com dois clientes simulados.

No navegador local, uma regra fictícia preencheu Fixa/Mensal/Sim; o comando de salvar usou a função normal do aplicativo. A leitura confirmou o novo registro fictício, seu valor e o perfil gravado. O laboratório não acessou conta ou servidor reais. Não houve ensaio desta versão em celular físico ou Supabase real. Resultado da suíte completa, geração oficial, quantidade e hashes do pacote constam do manifesto de entrega.

A conferência privada verificou 79 regras de despesas: 443 registros da referência têm correspondência inequívoca; 11, sem descrição e com par ambíguo, ficam para preenchimento manual em novos cadastros. Os 46 registros de outros tipos são ignorados. Isso não modifica a classificação já aplicada aos 454 registros da V5.1.95.

## Uso e continuidade

Publicar o pacote incremental sobre V5.1.95 e conferir V5.1.96 nos aparelhos. No formulário de cadastro, carregar uma vez o arquivo privado de regras. Depois usar Sincronizar planejamento para levá-las ao outro aparelho. Um novo cadastro com os quatro campos correspondentes deve receber uma sugestão; mudar os seletores manualmente deve prevalecer após salvar e reabrir. Valores, datas e descrição continuam sob controle do usuário.

O arquivo de regras e os backups ficam fora do GitHub. Nenhum dado real foi aplicado pelo Codex nesta entrega. Após a conferência do usuário, retomar E04.03, página 9 do Plano Executivo. Não é necessário reaplicar o lote da V5.1.95.
