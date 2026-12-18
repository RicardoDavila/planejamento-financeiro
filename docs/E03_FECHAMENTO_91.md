# Etapa 03 — V5.1.91: recorrência mensal integrada

Plano Executivo com Exclusão e Desfazer, página 8, E03.02–E03.04; Anexo Técnico, páginas 66–67 (H). A E03.01 foi conferida sem refazer Dt Pg; relatório correspondente incluído nesta entrega. Implementação e validação local concluídas; publicação e conferência do usuário no aplicativo permanecem posteriores.

## Resultado e uso

No formulário completo Novo/Editar, “Repetir este lançamento todos os meses” mostra 3/6/12/24 meses ou Personalizar período; 12 é sugestão. O prazo é de meses adicionais após o original; personalizado inteiro de 1 a 1200. Sem marcar, o salvamento normal não é interceptado.

Com a opção marcada, o botão diz “Salvar original e revisar repetições”. Esta ação salva o original pelo fluxo canônico, com seus metadados/classificações/permissões existentes, e só então abre a prévia. A interface informa isso antes de salvar e dentro da prévia. Cancelar a prévia não cria cópias futuras; o original explicitamente salvo permanece. Não é uma transação conjunta do formulário original com o lote, e não se apresenta como tal.

A prévia mostra vencimento, descrição, valor, status, quantidade e total. Permite ajustar valores/descrições e selecionar linhas; possíveis equivalências e ocorrências da mesma série são sinalizadas e não podem ser forçadas. Banco completo conferido novamente no motor. No celular os mesmos campos aparecem em blocos por repetição, sem ocultar dados ou comprimir datas. Cores, fontes e controles existentes preservados; novo CSS restrito ao diálogo.

Confirmar geração pede decisão explícita e revalida a fotografia/conta. Novos IDs são únicos; vencimentos usam o dia original, ajustam fevereiro/mês curto e recuperam o dia nos meses seguintes. Metadado recorrenciaDiaOriginal mantém essa referência nas novas cópias; séries antigas consultam a origem quando disponível. Cópias ficam Pendente, dataPg vazia, sem valores/parcelas pagas nem classificacaoIndividual. Tipo, rubrica, sub-item, pessoa, conta, moeda e observação aplicáveis são conservados. R$ 1.402,40 × 6 adicionais = R$ 8.414,40.

## Persistência e limites

Reutilizado o motor existente PFAuditTransactionFactory/PFAuditProtection, com novo plano puro repeat em PFAuditMutation. Mantidos diário com duas cópias SHA-256, leitura de retorno, teste isolado de restauração, bloqueio de janelas, identidade, conflito, recuperação no boot e efeitos/sincronização após confirmação local. O diário usa as chaves já existentes; não há nova tabela, serviço, SQL, base ou timer.

A geração usa as proteções atuais da auditoria: perfil Administrador, mesma sessão, HTTPS/contexto seguro, Service Worker atualizado, API de bloqueio e janela única. Sem essas condições o lote é recusado, sem contornar a proteção. O perfil é conferido antes de salvar o original com repetição; desmarcar permite o fluxo normal. Offline, conflito remoto, sincronização em andamento, troca de conta, fotografia obsoleta ou falha de armazenamento não viram confirmação de lote. Sucesso local não confirma nuvem; a fila existente continua responsável pelo envio.

O gerador antigo não escreve por um caminho alternativo: uma origem é encaminhada à mesma prévia protegida; múltiplas origens devem ser revisadas uma por vez no formulário. A prévia antiga e os demais recursos do painel permanecem. O backup da geração exporta o diário da última operação, com antes/depois; não é o backup financeiro geral. Como no motor existente, uma nova operação substitui a referência de última operação. Desfazer lote com vários IDs não foi liberado por esta entrega; recuperação de interrupção é automática pelo diário, com ambiguidade bloqueada.

## Validação

276 testes completos aprovados, verificador de recursos e geração oficial em pasta vazia. Testes novos: 146 verificações da prévia; 20 cenários do motor (pessoal/distribuição, IDs/status, histórico, seis falhas, snapshots/reinício, conflito, conta e cópias); formulário com duplo envio durante await, permissão recusada sem salvar, modo normal e botão restaurado após falha; três canais e namespace. O teste existente do motor individual continuou aprovado, assim como os demais testes da suíte. Storage, SW, HTTP e autenticação desses ensaios são simulados.

Navegador local: antes/depois em desktop e 390×844, nos temas claro/escuro. Nove campos originais mantiveram medidas/fontes. Prévia com 6/R$ 8.414,40, ajustes/seleção/cancelamento, fluxo normal e confirmação explícita observados. O salvamento original é a função real extraída do aplicativo; o provedor de commit do lote é fictício. Pós-sucesso sem nova edição/confirmação e com backup disponível foi conferido. Não comprova PWA completa, servidor ou dispositivos físicos. Nenhuma conta, dado real, credencial ou Supabase foi acessado.

## Entrega e retomada

Pacote incremental sobre V5.1.90 com caminhos/hashes/dependências e reconstrução conferidos; limite 90 arquivos. Checkpoint anterior local: work/checkpoints/e03_recorrencia_91/fontes_antes.zip. Prévia HTML isolada anterior permanece apenas demonstração, não atualização do aplicativo. Nada publicado pelo Codex.

Próximo: E04.01 — Plano Executivo, página 9: conferir a redistribuição das sete fichas existentes, preservando dados/histórico e evitando refazer navegação correta. A publicação V5.1.91 e a conferência de geração legítima no aplicativo atualizado ficam a cargo do usuário.
