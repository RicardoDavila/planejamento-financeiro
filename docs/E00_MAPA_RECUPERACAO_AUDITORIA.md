# E00.03 - Mapa de integração e recuperação do escopo da auditoria

Referências: Executivo E3/E5; Anexo T1–7, T15–16, T35–43. Estado: conferência do escopo atual concluída com limites explícitos. Não libera exclusão/desfazer ou operações reais. Matriz completa por célula em outputs/Etapa-00-Preparacao/MATRIZ_RECUPERACAO_E00.json da pasta desta conversa.

Legenda: **comprovada** significa apenas o nível de prova indicado (leitura estática/ensaio simulado); **pendente**, não demonstrado; **não coberta**, excluído da cobertura atual; **não aplicável**, fora desta transação.

| Fonte | Escrita da correção atual | Backup/recuperação do diário | Transporte | Limite |
|---|---|---|---|---|
| Banco mestre | Comprovada no escopo de edição | Antes/depois; recuperação simulada comprovada | Pacote de transações, leitura estática | Servidor/dispositivo real pendente |
| Cópia mensal | Comprovada, mês civil atual | Antes/depois; recuperação simulada comprovada | Reconstituída no recebimento | Não é base paralela |
| Histórico | Evento de operação/campos | Antes/depois das cinco chaves | Campo historico no pacote | Histórico completo antes/depois de todas as operações não comprovado |
| Data de alteração | Atualização local | Antes/depois | Metadado do pacote; round-trip integral pendente | Não equivale a sucesso remoto |
| Token de alteração | Controle local de versão | Antes/depois | Não presumir envio de chave local | Não é credencial |
| Diário/marcador | Somente motor privado | Duas cópias SHA-256, progresso e validação | Não aplicável como pacote geral | Exporta última operação; não prova retenção ilimitada |
| Lixeira | Não escrita pela edição atual | **Não coberta** pelas cinco chaves | Pacote genérico contém lixeira | Incluir escopo e comprovar recuperação antes de excluir |
| Fichas IndexedDB | Fora da correção atual | Pendente na matriz integral E02 | Não presumir cobertura pelo pacote básico | Preservar cadastros e revisões |
| Reserva/classificações | Transportes existentes preservados | Cobertura integral pendente E02 | Não retirar mecanismos complementares | Sem unificação de botões nesta rodada |
| Notas | Domínio independente | Não aplicável ao diário financeiro | Sincronização própria preservada | Não exportar conteúdo de notas em relatórios |

## Evidência reutilizada e limites

475 fontes do ZIP fornecido em 15/12 são idênticos aos da entrega V5.1.79 validada. Log histórico registra 248 testes aprovados, inclusive recuperação por novas instâncias de snapshots em todas as fronteiras persistidas, falhas por chave, conflitos, guardas e integração com carregador/gravador originais. Não houve nova execução, geração ou captura de dados financeiros na E00.

O ensaio usa Storage/SW/auth/reload/HTTP simulados, não é prova de queda física de energia nem teste real PC/celular/Supabase. E01.01 deve conferir o navegador isolado antes de ampliar a liberação. Backup geral comum não deve ser confundido com o diário que guarda as cinco chaves e metadados; a função validarBackup consultada verifica estrutura e IDs, sem certificar toda a cobertura IndexedDB.

Cópia do código fornecido: work/checkpoints/e00_v5179/codigo_original_15_12_2026.zip. SHA e commit do arquivo estão em CHECKPOINT.json. Isso é cópia de código, não backup do banco do usuário.

## Atualização E01.03 — V5.1.82

A indicação histórica de lixeira não coberta acima descreve a V79. Na V82, o diário V3 incorpora a lixeira para edição/exclusão/recuperação marcada/desfazer novos; falhas por chave, 60 fronteiras simuladas e restauração nativa das seis chaves conferidas. V2 permanece compatível. Isso não amplia a matriz integral E02, IndexedDB/notas ou transação remota. Consultar docs/E01_03_LIXEIRA_DESFAZER_82.md.

## Atualização E01.03 — decisões locais V5.1.83

Novo domínio: pf_audit_decisions_v1:<conta>, sob namespace da modalidade. Um valor local versionado contém eventos de decisão; guardas/compare-before-write/readback, sem gravação nas seis chaves financeiras. Não faz parte do diário, backup financeiro ou pacote de nuvem atual. Cobertura de exportação/recuperação integral a levantar na E02. Corrupção não autoriza criar lista vazia por cima. Ensaios atuais simulados; não confundir com o laboratório nativo de recuperação financeira da V82.
