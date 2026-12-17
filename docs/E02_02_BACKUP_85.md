# E02.02 — V5.1.85: backup e restauração local do planejamento

Plano Executivo página 7, primeiro bloco da E02.02. A etapa integral de sincronização ainda não está encerrada.

Gestão do planejamento mantém Exportar planejamento e acrescenta Restaurar planejamento / Baixar cópia anterior, sem alterar CSS, cores, fontes ou ícones. O novo arquivo pf-planning-backup v1 contém owner, revision, updatedAt, todas as listas validadas do plano (settings, openings, budgets, snapshots, debts, goals, quickWins, trash), metadados reserveSync/classificationSync e a última cópia de recuperação, quando existe. SHA-256 cobre formato, versão, data e registro.

Restaurar valida versão, conta, esquema fechado, valores em centavos e metadados; não descarta campos desconhecidos silenciosamente. Confere o hash e o round-trip em armazenamento isolado em memória antes da prévia. Após confirmação, a transação IndexedDB compara o registro completo com a fotografia da prévia e substitui de forma atômica. A revisão local cresce, não volta ao número antigo. A posição anterior e seus metadados ficam no mesmo registro, gravados na mesma transação. Há uma cópia anterior local; uma próxima restauração a substitui. Baixe-a para guardá-la por mais tempo.

Cancelar, arquivo corrompido, conta diferente, conflito da revisão ou falha transacional não autorizam substituição. O fluxo recarrega consumidores locais após confirmação. Não envia nada à nuvem, não restaura lançamentos nem notas. Metadados de sincronização são preservados como parte da fotografia histórica; isso não confirma o estado atual do servidor. Conferir as fichas antes de usar os transportes existentes.

Exportações antigas contendo somente plan continuam sendo arquivos de consulta; o restaurador integral as recusa por falta de owner/revision/metadados/hash. Não foi criado conversor que invente esses dados. Seleção aceita JSON até 25 MB. Download solicitado não é confirmação de que o usuário guardou o arquivo em disco.

Validação: 260 testes completos, verificador, geração oficial em pasta vazia, fontes canônicas dos três canais e regiões protegidas conferidos. Casos novos cobrem todas as listas, zeros/nulos/centavos, metadados, SHA inválido, perda de campos, prévia sem escrita, cancelar, confirmação, cópia anterior, edição concorrente, conta/perfil e quota. DOM, arquivos, IndexedDB/transações e identidade foram simulados. Não houve novo teste visual/nativo, servidor real, acesso a banco pessoal, SQL ou publicação pelo Codex.

Próximo: continuar E02.02, cobrindo transporte integral do planejamento, conflito entre duas cópias, offline e recarga. E02.03 (centralizar acesso à sincronização) permanece condicionado à comprovação. A matriz E02.01 é o retrato da V84; as células de backup/restauração do planejamento avançam nesta V85 conforme este documento, sem ampliar implicitamente a cobertura de envio/recebimento.
