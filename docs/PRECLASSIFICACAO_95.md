# V5.1.95 — Frequência e aplicação da pré-classificação

Localização no roteiro: Instruções de Pré-Classificação Manual, página 2, itens 4.C a 4.E. A E04.03 do Plano Executivo continua suspensa até concluir a conferência desta entrega.

## Resultado

Novo, Editar e Rápido passam a oferecer Frequência da despesa: Não informada, Mensal, Anual, Temporária ou Eventual. O campo pertence somente ao lançamento. Natureza financeira e Essencialidade continuam independentes. Frequência não altera Recorrente, não cria registros e não gera parcelas.

O perfil `classificacaoDespesa` mantém a versão 1. `frequency` é opcional para compatibilidade com registros existentes. `manual:true` conserva a intenção de limpar todos os campos do perfil. Editar uma data ou outro campo preserva o perfil. Validadores, comparação da auditoria, backup, lixeira e transporte financeiro conhecem os campos novos. Clientes anteriores precisam ser atualizados antes de editar ou sincronizar.

## Aplicação protegida

O arquivo privado de aplicação utiliza o seletor existente Segurança → Restaurar. A marca `pf_preclassificacao` o distingue de um backup comum: a V5.1.95 confere a base e aplica somente o perfil da despesa. Não restaura valores, datas, status, catálogos ou configurações. Backups sem essa marca seguem o fluxo anterior.

Cada ID e todos os campos fora do perfil devem coincidir com a fotografia conferida. IDs ausentes, repetidos, diferenças financeiras e alterações manuais posteriores bloqueiam o lote. A ordem das linhas não identifica um lançamento. A segunda aplicação do mesmo resultado é uma operação sem alterações, sem novos registros ou histórico repetido.

A confirmação mostra a quantidade de despesas. A gravação usa `PFAuditProtection.commitCorrection`, com conta e sessão confirmadas, Administrador, controle de janela única, conferência da nuvem, revisão da base, cópias antes/depois, teste isolado de restauração, diário durável e recuperação existentes. Não há um gravador alternativo. Histórico identifica o lote e o diário contém os valores anteriores/posteriores por registro. A sincronização ocorre pelo fluxo financeiro existente depois da confirmação local.

As cópias cobrem integralmente as chaves envolvidas na transação: banco mestre, banco mensal, histórico, data de alteração, token e lixeira. O planejamento em IndexedDB e as demais configurações não são alterados. Baixar backup da última correção na Auditoria permite preservar o diário. Desfazer individual não desfaz um lote com vários IDs; a recuperação de uma falha durante o lote continua automática pelo diário.

## Verificação e limites

Há testes para quatro frequências, perfil legado, limpeza manual, Novo/Editar/Rápido, cancelamento, classificação de Receita desabilitada, dois namespaces, validação de importação, persistência, pacote financeiro, lixeira, edição concorrente e falhas com reversão. O teste do lote cobre idempotência, campos financeiros protegidos, outra conta, nuvem indisponível, outra janela, cópias e reinício em cada ponto persistido. Armazenamento, autenticação e service worker são simulados nesses ensaios.

O formulário foi conferido em navegador local com dados fictícios: campo visível e seleção Mensal. Não foi comprovada visualmente a gravação nesse navegador; salvar/reabrir foi verificado nos testes automatizados. Não foram usados a conta real, Supabase real nem um celular físico. A suíte completa e a geração oficial devem constar do manifesto da entrega.

O arquivo privado foi conferido separadamente com a normalização oficial: 501 registros, 454 despesas classificadas conforme a planilha e 47 registros preservados. Essa conferência não grava no aplicativo. Se a base aberta tiver mudado, o lote é recusado e exige nova conferência.

## Continuidade

Publicar a atualização, conferir V5.1.95 nos aparelhos e aplicar o arquivo privado em uma única janela atualizada. Depois verificar os perfis e o envio/recebimento na mesma conta. Sugestões automáticas para novos lançamentos a partir dos grupos da planilha ainda não fazem parte desta entrega; nenhuma regra privada foi embutida no aplicativo público. Futuras sugestões devem respeitar perfis preenchidos e a limpeza manual explícita.

Não enviar planilhas, backups, arquivos de aplicação ou dados pessoais ao GitHub. O pacote de código é incremental sobre V5.1.94 e limitado a 90 arquivos.

## Continuação V5.1.96

O usuário confirmou a aplicação e a conferência no PC e celular. As sugestões para novos lançamentos descritas acima como pendentes foram implementadas na V96, com regras privadas, correspondência exata e prioridade manual; ver SUGESTOES_CLASSIFICACAO_96.md. A V96 não reaplica nem modifica o lote já classificado. Publicação e conferência da V96 permanecem separadas.
