/* Global UI language. Financial values, stored codes and user records stay canonical. */
(()=>{
const catalogue=[
["Paleta revisada de cards, controles, Notas, gráficos e tabelas, preservando fundos gerais e disposição.", "Revised palette for cards, controls, Notes, charts and tables, preserving page backgrounds and arrangement.", "Paleta revisada de tarjetas, controles, Notas, gráficos y tablas, preservando fondos generales y disposición."],

["Planejamento: painéis e relatórios conferem a revisão atual após alterações em outra janela.", "Planning: panels and reports check the current revision after changes in another window.", "Planificación: paneles e informes comprueban la revisión actual tras cambios en otra ventana."],
["Falhas de leitura bloqueiam relatórios desatualizados; a atualização reutiliza a rotina existente, sem novos temporizadores.", "Read failures block outdated reports; updates reuse the existing routine without new timers.", "Los fallos de lectura bloquean informes desactualizados; se reutiliza la rutina existente sin nuevos temporizadores."],

["Corrige o retorno da sincronização do planejamento: mensagens e conflitos permanecem visíveis após atualizar o painel.", "Fixes planning synchronization feedback: messages and conflicts remain visible after refreshing the panel.", "Corrige la respuesta de sincronización: mensajes y conflictos permanecen visibles al actualizar el panel."],

["Planejamento: sincronização integral das fichas pelo transporte existente, com cópias e comparação entre dispositivos.", "Planning: complete record synchronization through the existing transport, with copies and comparison between devices.", "Planificación: sincronización integral de fichas mediante el transporte existente, con copias y comparación entre dispositivos."],
["Reserva e classificações mantêm seus controles e são preservadas de forma coerente no planejamento completo.", "Reserve and classifications retain their controls and remain consistent with complete planning.", "La reserva y las clasificaciones mantienen sus controles y se preservan de forma coherente en la planificación completa."],
["Conflitos exigem escolha explícita; sucesso local não confirma envio. Notas permanecem independentes.", "Conflicts require an explicit choice; local success does not confirm sending. Notes remain independent.", "Los conflictos requieren una elección explícita; el éxito local no confirma el envío. Las notas siguen siendo independientes."],
["Sincronizar planejamento", "Synchronize planning", "Sincronizar planificación"],

["Planejamento: backup integral com revisão, metadados e verificação de integridade.", "Planning: complete backup with revision, metadata and integrity verification.", "Planificación: copia integral con revisión, metadatos y verificación de integridad."],
["Restauração local com prévia, confirmação e cópia da posição anterior; conta e edição concorrente são verificadas.", "Local restoration with preview, confirmation and a copy of the previous state; account and concurrent changes are checked.", "Restauración local con vista previa, confirmación y copia del estado anterior; se verifican la cuenta y los cambios simultáneos."],
["Este backup cobre as fichas do planejamento; lançamentos, notas e sincronização financeira mantêm seus próprios mecanismos.", "This backup covers planning records; entries, notes and financial synchronization retain their own mechanisms.", "Esta copia cubre las fichas de planificación; registros, notas y sincronización financiera mantienen sus propios mecanismos."],
["Restaurar planejamento", "Restore planning", "Restaurar planificación"],
["Baixar cópia anterior", "Download previous copy", "Descargar copia anterior"],

["Auditoria: Manter e Ignorar agora registram uma decisão local sobre a ocorrência, sem alterar o lançamento.", "Audit: Keep and Ignore now record a local decision about an issue without changing the entry.", "Auditoría: Mantener e Ignorar ahora registran una decisión local sobre una incidencia sin cambiar el registro."],
["As decisões permanecem nesta conta e dispositivo; mudanças no conteúdo ou contexto exigem nova revisão. Não são sincronizadas nem incluídas no backup financeiro.", "Decisions remain in this account and device; content or context changes require a new review. They are not synchronized or included in financial backups.", "Las decisiones permanecen en esta cuenta y dispositivo; cambios de contenido o contexto requieren nueva revisión. No se sincronizan ni se incluyen en la copia financiera."],
["Retirar decisão local permite rever a ocorrência. Alertas técnicos, cálculos, lixeira e desfazer financeiro permanecem preservados.", "Withdraw local decision allows reviewing the issue again. Technical alerts, calculations, trash and financial undo remain preserved.", "Retirar decisión local permite revisar de nuevo la incidencia. Se preservan alertas técnicos, cálculos, papelera y deshacer financiero."],
["Registrar decisão local", "Record local decision", "Registrar decisión local"],
["Retirar decisão local", "Withdraw local decision", "Retirar decisión local"],
["Mantida após revisão", "Kept after review", "Mantenida tras revisión"],
["Ignorada após revisão", "Ignored after review", "Ignorada tras revisión"],
["Sem decisão", "No decision", "Sin decisión"],
["Decisão indisponível", "Decision unavailable", "Decisión no disponible"],
["Decisão local", "Local decision", "Decisión local"],
["Data da decisão", "Decision date", "Fecha de la decisión"],
["Desfazer última alteração financeira", "Undo last financial change", "Deshacer último cambio financiero"],
["Manter/Ignorar registram uma decisão local sobre esta ocorrência, sem corrigir o lançamento. Retirar decisão permite revisar novamente.", "Keep/Ignore record a local decision about this issue without correcting the entry. Withdraw decision allows reviewing it again.", "Mantener/Ignorar registran una decisión local sobre esta incidencia sin corregir el registro. Retirar decisión permite revisarla de nuevo."],
["Auditoria: enviar um lançamento à lixeira com cópia validada, confirmação e recuperação protegida pelo mesmo ID.", "Audit: move one entry to trash with validated backup, confirmation and protected recovery using the same ID.", "Auditoría: enviar un registro a la papelera con copia validada, confirmación y recuperación protegida con el mismo ID."],
["Desfazer apenas a última operação, enquanto o estado posterior permanecer inalterado; conflitos e alterações posteriores bloqueiam a reversão.", "Undo only the last operation while its resulting state is unchanged; conflicts and later changes block reversal.", "Deshacer solo la última operación mientras su estado posterior no cambie; conflictos y cambios posteriores bloquean la reversión."],
["Exige uma única janela financeira atualizada. Manter e Ignorar continuam simulações; não há exclusão definitiva nem operações em lote.", "Requires one updated financial window. Keep and Ignore remain simulations; no permanent deletion or batch operations.", "Requiere una sola ventana financiera actualizada. Mantener e Ignorar siguen siendo simulaciones; sin eliminación definitiva ni operaciones por lotes."],
["Desfazer última operação", "Undo last operation", "Deshacer última operación"],
["Desfazer operação", "Undo operation", "Deshacer operación"],
["Ausente do banco.", "Absent from the source.", "Ausente de la base."],
["Enviar à lixeira", "Move to trash", "Enviar a la papelera"],
["Enviar à lixeira e Desfazer exigem confirmação, cópia validada e estado inalterado. Manter e Ignorar continuam apenas simulações.", "Move to trash and Undo require confirmation, validated backup and unchanged state. Keep and Ignore remain simulations.", "Enviar a la papelera y Deshacer requieren confirmación, copia validada y estado sin cambios. Mantener e Ignorar siguen como simulaciones."],
["Exclusão recuperável e desfazer da última operação exigem as proteções disponíveis nesta janela.", "Recoverable deletion and undoing the last operation require the protections available in this window.", "La eliminación recuperable y deshacer la última operación requieren las protecciones disponibles en esta ventana."],
["Auditoria: comparar suspeitas, conferir variações de nomes e abrir o editor completo quando o ID e a base forem compatíveis.", "Audit: compare suspected duplicates, review name variants and open the full editor when the ID and source are compatible.", "Auditoría: comparar sospechas, revisar variantes de nombres y abrir el editor completo cuando el ID y la base sean compatibles."],
["Comparar suspeitas", "Compare suspected duplicates", "Comparar sospechas"],
["Comparar suspeitas — somente leitura", "Compare suspected duplicates — read only", "Comparar sospechas — solo lectura"],
["Comparação de suspeitas", "Suspected duplicate comparison", "Comparación de sospechas"],
["Fechar comparação", "Close comparison", "Cerrar comparación"],
["Abrir editor completo", "Open full editor", "Abrir editor completo"],
["Registros semelhantes podem ser legítimos. Nenhum registro foi escolhido, excluído ou alterado.", "Similar records may be legitimate. No record was selected, deleted or changed.", "Los registros similares pueden ser legítimos. Ningún registro fue elegido, eliminado o modificado."],
["Campo", "Field", "Campo"],
["Valor original", "Original amount", "Valor original"],
["Nome repetido no catálogo", "Repeated name in the catalog", "Nombre repetido en el catálogo"],
["Sem uso nesta base; pode ser cadastro para uso futuro", "Unused in this source; may be intended for future use", "Sin uso en esta base; puede ser para uso futuro"],
["Variações de espaços, maiúsculas ou acentuação; conferir", "Variations in spaces, capitalization or accents; review", "Variantes de espacios, mayúsculas o acentos; revisar"],
["O banco em memória difere da análise. Recarregue e reanalise antes de editar.", "The in-memory source differs from the analysis. Reload and analyze again before editing.", "La base en memoria difiere del análisis. Recargue y analice de nuevo antes de editar."],
["Este ID não é compatível com o editor completo antigo. Use a revisão individual da auditoria para preservar o identificador.", "This ID is incompatible with the legacy full editor. Use individual audit review to preserve the identifier.", "Este ID no es compatible con el editor completo antiguo. Use la revisión individual de auditoría para preservar el identificador."],
["Auditoria organizada em nove grupos no filtro existente, com cobertura local, histórico e nuvem identificados separadamente.", "Audit organized into nine groups in the existing filter, with local, history and cloud coverage identified separately.", "Auditoría organizada en nueve grupos en el filtro existente, con cobertura local, historial y nube identificados por separado."],
["Grupo", "Group", "Grupo"],
["Todos os grupos", "All groups", "Todos los grupos"],
["Correção individual pela auditoria: gere a prévia, confira antes/depois e confirme Aplicar correção individual.", "Individual correction through the audit: generate a preview, review before/after and confirm Apply individual correction.", "Corrección individual por la auditoría: genere vista previa, revise antes/después y confirme Aplicar corrección individual."],
["Backup local validado, histórico e recuperação automática de operação interrompida; baixar a última cópia pela auditoria.", "Validated local backup, history and automatic recovery of interrupted operations; download the last copy through the audit.", "Copia local validada, historial y recuperación automática de operaciones interrumpidas; descargue la última copia por la auditoría."],
["Exige aplicativo atualizado e somente uma janela financeira aberta. Exclusão e desfazer permanecem indisponíveis. Sincronização segue o fluxo existente.", "Requires an updated app and only one financial window open. Deletion and undo remain unavailable. Synchronization uses the existing flow.", "Requiere aplicación actualizada y una sola ventana financiera abierta. Eliminación y deshacer siguen indisponibles. La sincronización usa el flujo existente."],

["Auditoria do banco", "Bank audit", "Auditoría del banco"],
["Análise e prévia não alteram dados. Uma correção individual só é gravada após confirmação.", "Analysis and preview do not change data. An individual correction is saved only after confirmation.", "El análisis y la vista previa no cambian datos. Una corrección individual se guarda solo tras confirmación."],
["Baixar backup da última correção", "Download last correction backup", "Descargar copia de la última corrección"],
["Aplicar correção individual", "Apply individual correction", "Aplicar corrección individual"],
["Controle de janela única verificado", "Single window control verified", "Control de ventana única verificado"],
["Diário e recuperação automática implementados", "Journal and automatic recovery implemented", "Diario y recuperación automática implementados"],
["Correção individual disponível nesta janela", "Individual correction available in this window", "Corrección individual disponible en esta ventana"],
["Verificação concluída. A disponibilidade depende das condições de execução informadas abaixo.", "Check completed. Availability depends on the runtime conditions shown below.", "Verificación terminada. La disponibilidad depende de las condiciones indicadas abajo."],
["Validando janela exclusiva e cópia de segurança…", "Validating exclusive window and backup…", "Validando ventana exclusiva y copia de seguridad…"],
["Nenhuma alteração foi necessária.", "No change was needed.", "No fue necesario ningún cambio."],
["Correção gravada e conferida localmente. Clique em Analisar banco atual. Confira a sincronização no painel existente.", "Correction saved and checked locally. Click Analyze current bank. Check synchronization in the existing panel.", "Corrección guardada y comprobada localmente. Pulse Analizar banco actual. Compruebe la sincronización en el panel existente."],
["Correção gravada localmente. Sincronização pendente; confira o painel e reanalise.", "Correction saved locally. Synchronization pending; check the panel and analyze again.", "Corrección guardada localmente. Sincronización pendiente; compruebe el panel y vuelva a analizar."],
["Backup da última correção solicitado. Guarde o arquivo baixado.", "Last correction backup requested. Keep the downloaded file.", "Copia de la última corrección solicitada. Conserve el archivo descargado."],
["A correção individual exige apenas esta janela aberta, cópia de segurança validada e confirmação. Exclusão real e desfazer não estão disponíveis. A sincronização usa o fluxo existente e pode permanecer pendente ou em conflito.", "An individual correction requires only this window open, a validated backup and confirmation. Real deletion and undo are unavailable. Synchronization uses the existing flow and may remain pending or in conflict.", "La corrección individual requiere solo esta ventana abierta, copia validada y confirmación. Eliminación real y deshacer no están disponibles. La sincronización usa el flujo existente y puede quedar pendiente o en conflicto."],
["Os testes de armazenamento usam chaves temporárias. A correção individual exige uma única janela financeira, diário validado e confirmação. Essas condições são verificadas novamente ao aplicar; não são uma garantia para clientes antigos ou processos externos.", "Storage tests use temporary keys. An individual correction requires a single financial window, validated journal and confirmation. These conditions are checked again when applying; they do not guarantee coverage for old clients or external processes.", "Las pruebas usan claves temporales. La corrección requiere una sola ventana financiera, diario validado y confirmación. Se verifica de nuevo al aplicar; no garantiza clientes antiguos ni procesos externos."],
["Gerar prévia não altera dados. Somente Aplicar correção individual, com confirmação e proteções verificadas, grava uma edição. Enviar à lixeira, Manter e Ignorar continuam apenas simulações. Fechar ou descartar remove a prévia.", "Generate preview does not change data. Only Apply individual correction, with confirmation and verified protections, saves an edit. Move to trash, Keep and Ignore remain simulations. Closing or discarding removes the preview.", "Generar vista previa no cambia datos. Solo Aplicar corrección individual, con confirmación y protecciones verificadas, guarda una edición. Papelera, Mantener e Ignorar siguen siendo simulaciones. Cerrar o descartar elimina la vista previa."],

["Esta janela foi bloqueada porque o banco mudou ou existe recuperação pendente. Nenhuma gravação nova desta janela será aceita. Recarregue para conferir a versão atual.", "This window was blocked because the bank changed or recovery is pending. No new writes from this window will be accepted. Reload to check the current version.", "Esta ventana se bloqueó porque cambió el banco o hay recuperación pendiente. No se aceptarán nuevas escrituras de esta ventana. Recargue para comprobar la versión actual."],
["Recarregar aplicativo", "Reload app", "Recargar aplicación"],
["Verificar proteções de gravação", "Check write protections", "Comprobar protecciones de escritura"],
["Verificação das proteções de gravação", "Write protection check", "Verificación de protecciones de escritura"],
["Verificando proteções com chaves temporárias…", "Checking protections with temporary keys…", "Comprobando protecciones con claves temporales…"],
["Verificação concluída. Correções reais continuam bloqueadas.", "Check completed. Real corrections remain blocked.", "Verificación terminada. Las correcciones reales siguen bloqueadas."],
["Proteção inicial nativa instalada", "Initial native protection installed", "Protección nativa inicial instalada"],
["Gravação e leitura temporárias", "Temporary write and read", "Escritura y lectura temporales"],
["Alias capturado após instalação bloqueado", "Alias captured after installation blocked", "Alias capturado después de instalar bloqueado"],
["Remoção protegida bloqueada", "Protected removal blocked", "Eliminación protegida bloqueada"],
["Limpeza geral bloqueada durante pendência", "Clear blocked while recovery is pending", "Borrado bloqueado mientras hay recuperación pendiente"],
["Cópia íntegra lida após outra cópia inválida", "Valid copy read after another invalid copy", "Copia íntegra leída tras otra copia inválida"],
["API de bloqueio exclusivo", "Exclusive lock API", "API de bloqueo exclusivo"],
["Chaves temporárias removidas", "Temporary keys removed", "Claves temporales eliminadas"],
["Coordenação de todos os gravadores", "Coordination of all writers", "Coordinación de todos los escritores"],
["Recuperação após reiniciar o navegador", "Recovery after browser restart", "Recuperación tras reiniciar el navegador"],
["Correções reais liberadas", "Real corrections enabled", "Correcciones reales habilitadas"],
["Não comprovado", "Not verified", "No comprobado"],
["O teste usa apenas chaves temporárias. Resultado positivo de uma capacidade não libera correções reais: coordenação de todos os gravadores e recuperação após reiniciar ainda precisam ser comprovadas.", "The test uses only temporary keys. A positive capability result does not enable real corrections: coordination of all writers and recovery after restart still need verification.", "La prueba usa solo claves temporales. Una capacidad positiva no habilita correcciones reales: falta comprobar coordinación y recuperación tras reiniciar."],
["Teste com chaves temporárias; não modifica lançamentos. Não comprova coordenação de todos os gravadores nem recuperação após reiniciar o navegador.", "Test with temporary keys; no entries are changed. It does not verify coordination of all writers or recovery after restarting the browser.", "Prueba con claves temporales; no modifica movimientos. No comprueba la coordinación de todos los escritores ni recuperación tras reiniciar el navegador."],
["Testar com dados fictícios", "Test with fictional data", "Probar con datos ficticios"],
["Comparar com a nuvem — somente leitura", "Compare with cloud — read only", "Comparar con la nube — solo lectura"],
["Comparação com a nuvem — somente leitura", "Cloud comparison — read only", "Comparación con la nube — solo lectura"],
["Excel da comparação", "Comparison Excel", "Excel de comparación"],
["PDF da comparação", "Comparison PDF", "PDF de comparación"],
["Simular revisão deste ID", "Simulate review of this ID", "Simular revisión de este ID"],
["Prévia — nenhum lançamento será alterado", "Preview — no entries will be changed", "Vista previa — no se cambiará ningún movimiento"],
["Ação simulada", "Simulated action", "Acción simulada"],
["Revisar um campo", "Review a field", "Revisar un campo"],
["Enviar à lixeira", "Move to trash", "Enviar a la papelera"],
["Manter", "Keep", "Mantener"],
["Ignorar ocorrência", "Ignore finding", "Ignorar incidencia"],
["Novo conteúdo", "New content", "Nuevo contenido"],
["Gerar prévia", "Generate preview", "Generar vista previa"],
["Descartar prévia", "Discard preview", "Descartar vista previa"],
["Escolha se necessário", "Choose if needed", "Elija si es necesario"],
["Retirar nesta simulação", "Remove in this simulation", "Retirar en esta simulación"],
["Classificação individual ao mudar Rubrica/Sub-Item", "Individual classification when changing category/sub-item", "Clasificación individual al cambiar categoría/subelemento"],
["Esta simulação não grava, não envia à lixeira, não registra histórico e não sincroniza. Fechar ou descartar remove apenas a prévia.", "This simulation does not save, move to trash, log history or sync. Closing or discarding only removes the preview.", "Esta simulación no guarda, envía a la papelera, registra historial ni sincroniza. Cerrar o descartar solo elimina la vista previa."],
["Aplicação de correções, exclusão real e desfazer continuam bloqueados nesta entrega. A coordenação completa dos gravadores e a recuperação no navegador ainda precisam ser validadas.", "Applying corrections, actual deletion and undo remain blocked in this release. Full writer coordination and browser recovery still need validation.", "Aplicar correcciones, eliminar realmente y deshacer siguen bloqueados en esta entrega. Falta validar la coordinación de escritores y la recuperación en el navegador."],
["A comparação usa IDs e campos selecionados. Ausência de conexão ou de cópia não significa divergência. São fotografias datadas; a cópia remota pode mudar depois da consulta. Nenhum dado é recebido, enviado ou marcado como sincronizado.", "Comparison uses IDs and selected fields. Missing connection or copy does not mean divergence. These are dated snapshots; the remote copy may change after the query. No data is received, sent or marked as synced.", "La comparación utiliza IDs y campos seleccionados. Falta de conexión o copia no significa divergencia. Son instantáneas fechadas; la copia remota puede cambiar después de consultar. No se reciben, envían ni marcan datos como sincronizados."],
["Nenhuma diferença nos campos comparados.", "No differences in the compared fields.", "Sin diferencias en los campos comparados."],
["Não há cópia cadastrada na nuvem. Isso não foi tratado como banco vazio.", "No cloud copy is registered. This was not treated as an empty bank.", "No hay copia registrada en la nube. No se ha tratado como banco vacío."],
["Consultando a nuvem sem alterar dados…", "Querying the cloud without changing data…", "Consultando la nube sin cambiar datos…"],
["Comparação concluída. Nenhuma sincronização foi realizada.", "Comparison completed. No sync was performed.", "Comparación terminada. No se realizó sincronización."],
["DADOS FICTÍCIOS. Nenhum lançamento real foi lido ou alterado.", "FICTIONAL DATA. No real entry was read or changed.", "DATOS FICTICIOS. No se leyó ni cambió ningún movimiento real."],
["Lançamentos locais", "Local entries", "Movimientos locales"],
["Lançamentos na nuvem", "Cloud entries", "Movimientos en la nube"],
["IDs iguais nos campos comparados", "IDs equal in compared fields", "IDs iguales en campos comparados"],
["IDs com campos diferentes", "IDs with different fields", "IDs con campos diferentes"],
["IDs somente locais", "Local-only IDs", "IDs solo locales"],
["IDs somente na nuvem", "Cloud-only IDs", "IDs solo en la nube"],
["Problemas não comparáveis", "Non-comparable issues", "Problemas no comparables"],
["Somente local", "Local only", "Solo local"],
["Somente nuvem", "Cloud only", "Solo nube"],
["Campos diferentes", "Different fields", "Campos diferentes"],
["Depois — simulado", "After — simulated", "Después — simulado"],
["Antes", "Before", "Antes"],
["Auditoria do banco", "Bank audit", "Auditoría del banco"],
["Auditoria do banco — somente leitura", "Bank audit — read only", "Auditoría del banco — solo lectura"],
["Analisar o banco completo deste dispositivo sem alterar lançamentos.", "Analyze this device’s full bank without changing entries.", "Analizar el banco completo de este dispositivo sin cambiar movimientos."],
["Analisar sem alterar lançamentos.", "Analyze without changing entries.", "Analizar sin cambiar movimientos."],
["Banco completo deste dispositivo, sem filtros de período. Nenhum lançamento será alterado.", "Full bank on this device, without period filters. No entries will be changed.", "Banco completo de este dispositivo, sin filtros de período. No se cambiará ningún movimiento."],
["Analisar banco atual", "Analyze current bank", "Analizar banco actual"],
["Resumo / PDF", "Summary / PDF", "Resumen / PDF"],
["Excel de todas as ocorrências", "Excel of all findings", "Excel de todas las incidencias"],
["Clique em Analisar banco atual para começar.", "Click Analyze current bank to start.", "Pulse Analizar banco actual para comenzar."],
["Analisando a fotografia do banco…", "Analyzing the bank snapshot…", "Analizando la instantánea del banco…"],
["Análise concluída, sem alterações no banco.", "Analysis completed without changing the bank.", "Análisis terminado sin cambios en el banco."],
["Banco válido e vazio. Nenhum lançamento foi analisado.", "Valid empty bank. No entries were analyzed.", "Banco válido y vacío. No se analizó ningún movimiento."],
["Analisados", "Analyzed", "Analizados"],
["Sem ocorrências", "Without findings", "Sin incidencias"],
["Com erros", "With errors", "Con errores"],
["Para revisar", "To review", "Para revisar"],
["Regra", "Rule", "Regla"],
["Todas as regras", "All rules", "Todas las reglas"],
["Gravidade", "Severity", "Gravedad"],
["Todas as gravidades", "All severities", "Todas las gravedades"],
["Erro", "Error", "Error"],
["Atenção", "Attention", "Atención"],
["Sugestão", "Suggestion", "Sugerencia"],
["Duplicidades", "Duplicates", "Duplicidades"],
["Campos em branco", "Blank fields", "Campos vacíos"],
["Datas e status", "Dates and status", "Fechas y estados"],
["Integridade", "Integrity", "Integridad"],
["Buscar ocorrência", "Search findings", "Buscar incidencia"],
["Nenhuma ocorrência para os filtros desta análise.", "No findings match this analysis filter.", "No hay incidencias para los filtros de este análisis."],
["Cada linha conta uma vez no resumo, mesmo com várias ocorrências. Conteúdo semelhante é uma suspeita para revisão, não uma exclusão confirmada.", "Each row counts once in the summary even with several findings. Similar content is a suspicion for review, not a confirmed deletion.", "Cada fila cuenta una vez en el resumen aunque tenga varias incidencias. Contenido similar es una sospecha para revisar, no una eliminación confirmada."],
["Os resultados referem-se apenas à fotografia analisada. Correções e comparação com a nuvem não fazem parte desta tela.", "Results refer only to the analyzed snapshot. Corrections and cloud comparison are not part of this screen.", "Los resultados se refieren solo a la instantánea analizada. Las correcciones y la comparación con la nube no forman parte de esta pantalla."],
["Auditoria disponível somente para Administrador.", "Audit is available to Administrators only.", "La auditoría está disponible solo para Administradores."],
["O banco mudou. Reanalise antes de continuar.", "The bank changed. Analyze it again before continuing.", "El banco cambió. Vuelva a analizarlo antes de continuar."],
["Banco mestre indisponível. A ausência não foi tratada como banco vazio.", "Master bank unavailable. Missing data was not treated as an empty bank.", "Banco maestro no disponible. Su ausencia no se trató como un banco vacío."],
["Não foi possível ler o JSON do banco. Análise indisponível, sem gravação.", "Could not read the bank JSON. Analysis unavailable; nothing was saved.", "No se pudo leer el JSON del banco. Análisis no disponible; no se guardó nada."],
["O banco não contém uma lista válida.", "The bank does not contain a valid list.", "El banco no contiene una lista válida."],
["A fotografia contém registros de outra conta. A análise foi bloqueada.", "The snapshot contains another account’s records. Analysis was blocked.", "La instantánea contiene registros de otra cuenta. Se bloqueó el análisis."],
["Excel solicitado. Confira o arquivo baixado; o banco não foi alterado.", "Excel requested. Check the downloaded file; the bank was not changed.", "Excel solicitado. Compruebe el archivo descargado; el banco no cambió."],
["Impressão aberta. Para PDF, escolha Salvar como PDF.", "Print dialog opened. For PDF, select Save as PDF.", "Impresión abierta. Para PDF, seleccione Guardar como PDF."],
["Excel indisponível: a biblioteca existente não foi carregada.", "Excel unavailable: the existing library did not load.", "Excel no disponible: no se cargó la biblioteca existente."],
["Resumo da auditoria — somente leitura", "Audit summary — read only", "Resumen de auditoría — solo lectura"],
["Ocorrências por regra", "Findings by rule", "Incidencias por regla"],
["Linha na análise", "Analysis row", "Fila del análisis"],
["Valor original", "Original value", "Valor original"],
["Motivo", "Reason", "Motivo"],
["Registro sem estrutura válida.", "Invalid record structure.", "Registro sin estructura válida."],
["ID ausente ou inválido.", "Missing or invalid ID.", "ID ausente o no válido."],
["Tipo de lançamento ausente ou não reconhecido.", "Missing or unrecognized entry type.", "Tipo de movimiento ausente o no reconocido."],
["Descrição não informada.", "Description not provided.", "Descripción no informada."],
["Rubrica não informada; o cadastro permite ausência.", "Category not provided; it is optional in the entry form.", "Rubro no informado; es opcional en el formulario."],
["Valor ausente ou inválido; não foi convertido em zero.", "Missing or invalid amount; it was not converted to zero.", "Importe ausente o no válido; no se convirtió en cero."],
["Vencimento ausente ou inválido.", "Missing or invalid due date.", "Vencimiento ausente o no válido."],
["Data de pagamento/recebimento inválida.", "Invalid payment/receipt date.", "Fecha de pago/cobro no válida."],
["Status de quitação sem data efetiva.", "Settled status without a settlement date.", "Estado de liquidación sin fecha efectiva."],
["Liquidação com data futura válida.", "Settlement with a valid future date.", "Liquidación con una fecha futura válida."],
["Data de liquidação informada com status pendente.", "Settlement date provided with pending status.", "Fecha de liquidación informada con estado pendiente."],
["Status não informado.", "Status not provided.", "Estado no informado."],
["Status fora dos rótulos usuais.", "Status outside the usual labels.", "Estado fuera de las etiquetas habituales."],
["Classificação individual inválida ou incompatível.", "Invalid or incompatible individual classification.", "Clasificación individual no válida o incompatible."],
["Registro possui informação de liquidação parcial.", "Record contains partial-settlement information.", "El registro contiene información de liquidación parcial."],
["Conteúdo semelhante em registros com IDs distintos.", "Similar content in records with different IDs.", "Contenido similar en registros con IDs distintos."],
["Acrescenta Auditoria do banco em Segurança, somente leitura, com quatro verificações, resumo, filtros e exportação de ocorrências, sem corrigir registros.", "Adds a read-only Bank audit under Security with four checks, summary, filters and finding exports, without correcting records.", "Añade Auditoría del banco en Seguridad, solo lectura, con cuatro comprobaciones, resumen, filtros y exportación de incidencias, sin corregir registros."],

["Contagem de combinações de Rubrica/Sub-Item do escopo, sem limite de mês. Exceções individuais permanecem nos lançamentos.", "Counts category/sub-item combinations in this scope, without a month limit. Individual exceptions remain on entries.", "Cuenta combinaciones de Rubro/Subelemento del ámbito, sin límite mensual. Las excepciones individuales permanecen en los movimientos."],
["Total de padrões:", "Total rules:", "Total de patrones:"],
["Completos:", "Complete:", "Completos:"],
["Com pendências:", "Pending:", "Con pendientes:"],
["Mostrar padrões", "Show rules", "Mostrar patrones"],
["Todos os padrões", "All rules", "Todos los patrones"],
["Com campos não classificados ou em conflito", "With unclassified or conflicting fields", "Con campos sin clasificar o en conflicto"],
["Com Natureza e Essencialidade definidas", "With Nature and Essentiality defined", "Con Naturaleza y Esencialidad definidas"],
["Buscar Rubrica/Sub-Item", "Search Category/Sub-item", "Buscar Rubro/Subelemento"],
["Não há padrões para este filtro.", "No rules match this filter.", "No hay patrones para este filtro."],
["Para definir um padrão, use Novo Lançamento, Editar ou Rápido.", "To define a rule, use New Entry, Edit or Quick.", "Para definir un patrón, use Nuevo movimiento, Editar o Rápido."],
["Acrescenta busca, filtros de pendências e contadores à consulta dos padrões de classificação, preservando o cadastro pelo lançamento e as exceções individuais.", "Adds search, pending filters and counters to classification rule consultation, preserving entry-based editing and individual exceptions.", "Añade búsqueda, filtros de pendientes y contadores a la consulta de patrones, preservando la edición desde los movimientos y las excepciones individuales."],

["Aplicar a", "Apply to", "Aplicar a"],
["Padrão da Rubrica/Sub-Item", "Category/Sub-item rule", "Patrón del Rubro/Subelemento"],
["Somente este lançamento", "Only this entry", "Solo este movimiento"],
["Natureza deste lançamento", "Nature of this entry", "Naturaleza de este movimiento"],
["Essencialidade deste lançamento", "Essentiality of this entry", "Esencialidad de este movimiento"],
["Usar o padrão", "Use the shared rule", "Usar el patrón"],
["Voltar ao padrão", "Return to the shared rule", "Volver al patrón"],
["Este lançamento possui classificação individual.", "This entry has an individual classification.", "Este movimiento tiene clasificación individual."],
["O padrão compartilhado continua sendo definido abaixo.", "The shared rule is still defined below.", "El patrón compartido sigue definiéndose abajo."],
["Exceção em rascunho. Salvar lançamento grava esta escolha; Cancelar descarta.", "Individual rule in draft. Save entry commits this choice; Cancel discards it.", "Excepción en borrador. Guardar movimiento confirma esta elección; Cancelar la descarta."],
["Retorno ao padrão em rascunho. Use Salvar lançamento para confirmar.", "Return to shared rule in draft. Save entry to confirm.", "Retorno al patrón en borrador. Guarde el movimiento para confirmar."],
["Retirar a exceção deste lançamento ao salvar e voltar ao padrão compartilhado?", "Remove the exception when saving this entry and return to the shared rule?", "¿Retirar la excepción al guardar este movimiento y volver al patrón compartido?"],
["O contexto do lançamento mudou. Manter a exceção para este novo contexto? Cancelar volta ao padrão compartilhado.", "The entry context changed. Keep the exception for this new context? Cancel returns to the shared rule.", "El contexto del movimiento cambió. ¿Mantener la excepción para este nuevo contexto? Cancelar vuelve al patrón compartido."],
["Aguarde a gravação do padrão compartilhado antes de mudar a modalidade.", "Wait for the shared rule to finish saving before changing the mode.", "Espere a que termine de guardarse el patrón antes de cambiar la modalidad."],
["Permite classificar somente um lançamento no Novo, Editar e Rápido, com retorno ao padrão e recorrências que reutilizam o padrão compartilhado.", "Allows individual entry classification in New, Edit and Quick, returning to the shared rule and keeping recurrences on that rule.", "Permite clasificación individual en Nuevo, Editar y Rápido, con retorno al patrón y recurrencias que utilizan el patrón compartido."],

["Salve a classificação no lançamento antes de sincronizar. Use a mesma conta e esta versão nos dois dispositivos. Clique neste botão primeiro no dispositivo com o padrão salvo e depois no outro. São transportados os padrões de Natureza, Essencialidade e as categorias essenciais anteriores de todos os escopos da conta.", "Save the classification in the entry form before syncing. Use the same account and app version on both devices. Click this button on the device with the saved rule first, then on the other. Nature, Essentiality and previous essential categories from all account scopes are included.", "Guarde la clasificación en el movimiento antes de sincronizar. Use la misma cuenta y versión en ambos dispositivos. Pulse primero en el dispositivo con el patrón guardado y después en el otro. Se incluyen Naturaleza, Esencialidad y categorías esenciales anteriores de todos los ámbitos de la cuenta."],
["Sincronizando as classificações…", "Syncing classifications…", "Sincronizando clasificaciones…"],
["Classificações recebidas da nuvem. Reabra as configurações antes de editar.", "Classifications received from the cloud. Reopen settings before editing.", "Clasificaciones recibidas de la nube. Vuelva a abrir la configuración antes de editar."],
["Cópia das classificações enviada. Alterações feitas depois do envio continuam locais.", "Classification copy sent. Changes made after sending remain local.", "Copia de clasificaciones enviada. Los cambios posteriores al envío siguen siendo locales."],
["Classificações iguais à cópia da nuvem.", "Classifications match the cloud copy.", "Clasificaciones iguales a la copia de la nube."],
["Os padrões foram sincronizados. Seu rascunho foi preservado; descarte-o para consultar o padrão recebido antes de editar.", "Rules were synced. Your draft was preserved; discard it to review the received rule before editing.", "Los patrones se sincronizaron. Su borrador se conservó; descártelo para consultar el patrón recibido antes de editar."],

["Classificações entre PC e celular", "Classifications across PC and mobile", "Clasificaciones entre PC y móvil"],
["Sincronizar classificações", "Sync classifications", "Sincronizar clasificaciones"],
["Baixar cópias das classificações", "Download classification backups", "Descargar copias de las clasificaciones"],
["Restaurar última cópia local das classificações", "Restore latest local classification backup", "Restaurar última copia local de las clasificaciones"],
["Usar as classificações deste dispositivo na nuvem", "Use this device’s classifications in the cloud", "Usar las clasificaciones de este dispositivo en la nube"],
["Usar as classificações da nuvem neste dispositivo", "Use cloud classifications on this device", "Usar las clasificaciones de la nube en este dispositivo"],
["Acrescenta Sincronizar classificações entre PC e celular, com cópias de segurança e proteção contra alterações simultâneas; preserva a reserva e os lançamentos.", "Adds manual classification sync across PC and mobile, with backups and conflict protection; preserves reserve and financial entries.", "Añade sincronización manual de clasificaciones entre PC y móvil, con copias y protección de conflictos; preserva reserva y movimientos."],

["Salvar classificação", "Save classification", "Guardar clasificación"],
["Descartar alterações da classificação", "Discard classification changes", "Descartar cambios de clasificación"],
["Selecione a conta e a pessoa do padrão que deseja definir.", "Select the account and person scope for the rule.", "Seleccione la cuenta y la persona del patrón que desea definir."],
["Escolha uma Rubrica para definir a classificação.", "Choose a category to define the classification.", "Elija un rubro para definir la clasificación."],
["Defina o padrão aqui e use Salvar classificação. O padrão é compartilhado; cancelar o lançamento não desfaz uma classificação já salva.", "Define the rule here and use Save classification. The rule is shared; cancelling the entry does not undo a classification already saved.", "Defina el patrón aquí y use Guardar clasificación. El patrón es compartido; cancelar el movimiento no deshace una clasificación ya guardada."],
["Salvando a classificação…", "Saving classification…", "Guardando clasificación…"],
["Classificação não alterada. O lançamento continua em rascunho.", "Classification unchanged. The entry remains a draft.", "Clasificación sin cambios. El movimiento sigue en borrador."],
["Classificação salva para os próximos lançamentos deste escopo. Use o botão Salvar do formulário para gravar o lançamento.", "Classification saved for future entries in this scope. Use the form’s Save button to save the entry.", "Clasificación guardada para los próximos movimientos de este ámbito. Use Guardar en el formulario para guardar el movimiento."],
["Alteração de classificação em rascunho. Use Salvar classificação ou descarte a alteração.", "Classification change in draft. Save the classification or discard the change.", "Cambio de clasificación en borrador. Guarde la clasificación o descarte el cambio."],
["Classificação sem alteração.", "Classification unchanged.", "Clasificación sin cambios."],
["Aguarde a gravação da classificação.", "Wait for the classification to finish saving.", "Espere a que se guarde la clasificación."],
["Salve ou descarte as alterações da classificação antes de salvar o lançamento.", "Save or discard classification changes before saving the entry.", "Guarde o descarte los cambios de clasificación antes de guardar el movimiento."],
["Categorias essenciais anteriores (consulta)", "Previous essential categories (view only)", "Categorías esenciales anteriores (consulta)"],
["Consulta dos padrões definidos no Novo Lançamento. Sub-Item prevalece sobre Rubrica; não classificado não significa não essencial ou não financeiro.", "View rules defined in New Entry. Sub-item overrides category; unclassified does not mean non-essential or non-financial.", "Consulta de patrones definidos en Nuevo movimiento. El subítem prevalece sobre el rubro; sin clasificar no significa no esencial o no financiero."],
["O padrão mudou em outra edição. Descarte o rascunho da classificação para recarregar.", "The rule changed in another edit. Discard the classification draft to reload.", "El patrón cambió en otra edición. Descarte el borrador de clasificación para recargar."],
["A conta ou os campos mudaram. Confira a classificação novamente.", "The account or fields changed. Review the classification again.", "La cuenta o los campos cambiaron. Revise nuevamente la clasificación."],
["Os lançamentos mudaram durante a confirmação. Confira e tente novamente.", "Entries changed during confirmation. Review and try again.", "Los movimientos cambiaron durante la confirmación. Revise e inténtelo de nuevo."],
["Permite definir e salvar a classificação no Novo Lançamento, Editar e Rápido; o quadro de configurações passa a refletir os padrões, preservando os cadastros existentes.", "Lets you define and save classification in New, Edit and Quick Entry; the settings view reflects the rules while preserving existing records.", "Permite definir y guardar la clasificación en Nuevo, Editar y Movimiento rápido; el cuadro de configuración refleja los patrones y conserva los registros existentes."],

["Reserva entre PC e celular", "Reserve between PC and mobile", "Reserva entre PC y móvil"],
["Salve as alterações antes de sincronizar. Use a mesma conta e esta versão do aplicativo nos dois dispositivos. A reserva é sincronizada por este botão: use-o no PC e no celular.", "Save changes before syncing. Use the same account and this app version on both devices. Sync the reserve with this button on both PC and mobile.", "Guarde los cambios antes de sincronizar. Use la misma cuenta y esta versión en ambos dispositivos. La reserva se sincroniza con este botón: úselo en el PC y el móvil."],
["Sincronizar reserva", "Sync reserve", "Sincronizar reserva"],
["Baixar cópias de segurança da reserva", "Download reserve backups", "Descargar copias de seguridad de la reserva"],
["Restaurar última cópia local", "Restore last local copy", "Restaurar última copia local"],
["Reabrir configurações", "Reopen settings", "Volver a abrir configuración"],
["Usar a reserva deste dispositivo na nuvem", "Use this device’s reserve in the cloud", "Usar la reserva de este dispositivo en la nube"],
["Usar a reserva da nuvem neste dispositivo", "Use the cloud reserve on this device", "Usar la reserva de la nube en este dispositivo"],
["Neste dispositivo", "On this device", "En este dispositivo"],
["Na nuvem", "In the cloud", "En la nube"],
["Nenhuma reserva disponível.", "No reserve available.", "No hay reserva disponible."],
["Sincronizando a reserva…", "Syncing the reserve…", "Sincronizando la reserva…"],
["Reserva recebida da nuvem. Reabra as configurações antes de editar.", "Reserve received from the cloud. Reopen settings before editing.", "Reserva recibida de la nube. Vuelva a abrir la configuración antes de editar."],
["Cópia da reserva enviada. Alterações feitas depois do envio continuam locais.", "Reserve copy sent. Changes made after sending remain local.", "Copia de la reserva enviada. Los cambios posteriores al envío siguen siendo locales."],
["Reserva igual à cópia da nuvem.", "Reserve matches the cloud copy.", "La reserva coincide con la copia de la nube."],
["PC e celular têm reservas diferentes. As duas cópias foram preservadas; escolha como continuar.", "PC and mobile have different reserves. Both copies were preserved; choose how to continue.", "El PC y el móvil tienen reservas diferentes. Se conservaron ambas copias; elija cómo continuar."],
["A cópia da reserva não está mais na nuvem. A cópia local foi preservada.", "The reserve copy is no longer in the cloud. The local copy was preserved.", "La copia de la reserva ya no está en la nube. Se conservó la copia local."],
["O planejamento mudou durante a sincronização. Tente novamente.", "The planning data changed during synchronization. Try again.", "La planificación cambió durante la sincronización. Inténtelo de nuevo."],
["Aguarde a sincronização da reserva em andamento.", "Wait for the current reserve sync to finish.", "Espere a que termine la sincronización de la reserva."],
["A reserva local mudou. Tente sincronizar novamente.", "The local reserve changed. Try syncing again.", "La reserva local cambió. Intente sincronizar de nuevo."],
["O envio da reserva falhou. A cópia local foi preservada.", "The reserve upload failed. The local copy was preserved.", "Falló el envío de la reserva. Se conservó la copia local."],
["A nuvem mudou durante o envio. As cópias foram preservadas.", "The cloud changed during upload. The copies were preserved.", "La nube cambió durante el envío. Se conservaron las copias."],
["Sincronize os lançamentos e tente novamente.", "Sync entries and try again.", "Sincronice los movimientos e inténtelo de nuevo."],
["Não há cópia local anterior para restaurar.", "There is no previous local copy to restore.", "No hay copia local anterior para restaurar."],
["Cópia local restaurada. Confira antes de sincronizar novamente.", "Local copy restored. Review it before syncing again.", "Copia local restaurada. Revísela antes de sincronizar de nuevo."],
["Acrescenta Sincronizar reserva para PC e celular, com confirmação da nuvem, proteção contra alterações simultâneas e cópias de segurança, sem alterar os lançamentos.", "Adds Sync reserve for PC and mobile, with cloud confirmation, concurrent-edit protection and backups, without changing ledger entries.", "Añade Sincronizar reserva para PC y móvil, con confirmación de la nube, protección contra cambios simultáneos y copias de seguridad, sin cambiar movimientos."],

["Conciliação da reserva", "Reserve reconciliation", "Conciliación de la reserva"],
["Saldo da ficha principal: {valor} · Valor antigo do painel: {antigo}.", "Primary record balance: {valor} · Previous dashboard amount: {antigo}.", "Saldo de la ficha principal: {valor} · Valor anterior del panel: {antigo}."],
["Confirmo que representam a mesma reserva. Usar a ficha principal como fonte oficial e preservar o valor antigo para conferência, sem somar saldos.", "I confirm they represent the same reserve. Use the primary record as the official source and preserve the previous amount for review, without adding the balances.", "Confirmo que representan la misma reserva. Usar la ficha principal como fuente oficial y conservar el valor anterior para revisión, sin sumar saldos."],
["A reserva ou o valor antigo mudou. Reabra as configurações antes de confirmar.", "The reserve or the previous amount changed. Reopen settings before confirming.", "La reserva o el valor anterior cambió. Vuelva a abrir la configuración antes de confirmar."],
["Valor anterior preservado para conferência", "Previous amount preserved for review", "Valor anterior conservado para revisión"],
["Permite confirmar a ficha principal como fonte oficial da mesma reserva, preservando o valor antigo sem somar saldos; alterações na origem antiga pedem nova conferência.", "Lets you confirm the primary record as the official source for the same reserve, preserving the previous amount without adding balances; changes to the old source require another review.", "Permite confirmar la ficha principal como fuente oficial de la misma reserva, conservando el valor anterior sin sumar saldos; los cambios en el origen anterior requieren nueva revisión."],

["Reserva de Emergência Principal", "Primary Emergency Reserve", "Reserva de emergencia principal"],
["Seleção automática", "Automatic selection", "Selección automática"],
["Salvar configurações", "Save settings", "Guardar configuración"],
["Não existe reserva de emergência cadastrada neste escopo.", "No emergency reserve is registered in this scope.", "No hay reserva de emergencia registrada en este ámbito."],
["Única reserva disponível: seleção automática.", "Only one reserve available: selected automatically.", "Única reserva disponible: selección automática."],
["Reserva principal selecionada.", "Primary reserve selected.", "Reserva principal seleccionada."],
["Escolha a reserva principal e salve as configurações.", "Choose the primary reserve and save the settings.", "Elija la reserva principal y guarde la configuración."],
["Cadastrar reserva de emergência", "Register an emergency reserve", "Registrar reserva de emergencia"],
["A reserva selecionada está indisponível. Escolha outra reserva principal.", "The selected reserve is unavailable. Choose another primary reserve.", "La reserva seleccionada no está disponible. Elija otra reserva principal."],
["Escolha uma reserva principal válida antes de salvar as configurações.", "Choose a valid primary reserve before saving settings.", "Elija una reserva principal válida antes de guardar la configuración."],
["Simplifica a Reserva de Emergência Principal: nomes sem IDs visíveis, seleção automática de uma única ficha e escolha preservada entre várias reservas.", "Simplifies the Primary Emergency Reserve: names without visible IDs, automatic selection of a single record, and preserved choice among multiple reserves.", "Simplifica la reserva de emergencia principal: nombres sin IDs visibles, selección automática de una única ficha y elección conservada entre varias reservas."],

["Classificação de despesas", "Expense classification", "Clasificación de gastos"],
["Escopo da classificação", "Classification scope", "Ámbito de la clasificación"],
["Classificação em conflito", "Conflicting classification", "Clasificación en conflicto"],
["Não se aplica", "Not applicable", "No corresponde"],
["Consultando a classificação cadastrada…", "Loading the saved classification…", "Consultando la clasificación guardada…"],
["Confirme a conta para consultar as classificações.", "Confirm the account to view classifications.", "Confirme la cuenta para consultar las clasificaciones."],
["Selecione o escopo", "Select the scope", "Seleccione el ámbito"],
["Selecione a conta e a pessoa do padrão que deseja consultar.", "Select the account and person scope of the rule to view.", "Seleccione la cuenta y la persona del patrón que desea consultar."],
["Nenhuma classificação cadastrada. Defina o padrão em Meu Planejamento Financeiro.", "No classification saved. Set the rule in My Financial Planning.", "No hay clasificación guardada. Defina el patrón en Mi planificación financiera."],
["Padrão compartilhado do escopo selecionado. Para alterar, use Meu Planejamento Financeiro.", "Shared rule for the selected scope. To edit it, use My Financial Planning.", "Patrón compartido del ámbito seleccionado. Para cambiarlo, use Mi planificación financiera."],
["Não foi possível consultar o planejamento. Os dados do lançamento foram preservados.", "Could not read the planning data. The entry fields were preserved.", "No se pudo consultar la planificación. Se conservaron los datos del movimiento."],
["Exibe Natureza e Essencialidade cadastradas nos formulários Novo, Editar e Lançamento rápido, com consulta ao padrão compartilhado do escopo selecionado.", "Displays saved Nature and Essentiality in New, Edit and Quick entry forms, using the shared rule for the selected scope.", "Muestra Naturaleza y Esencialidad guardadas en Nuevo, Editar y Movimiento rápido, consultando el patrón compartido del ámbito seleccionado."],

["Busca: descrição, Rubrica, Sub-Item, observação, cliente e fonte de receita.", "Search: description, category, subcategory, notes, customer and income source.", "Búsqueda: descripción, categoría, subcategoría, observación, cliente y fuente de ingresos."],
["Os indicadores acompanham os filtros selecionados.", "Indicators follow the selected filters.", "Los indicadores siguen los filtros seleccionados."],
["Reúne os critérios em Metodologia e leitura dos dados, fechada por padrão, e retira o bloco técnico repetido das páginas financeiras, preservando alertas e cálculos.", "Groups criteria under Methodology and data interpretation, collapsed by default, and removes repeated technical text from financial pages, preserving alerts and calculations.", "Reúne los criterios en Metodología y lectura de datos, cerrada por defecto, y retira el bloque técnico repetido de las páginas financieras, conservando alertas y cálculos."],

["Confirmar data de pagamento", "Confirm payment date", "Confirmar fecha de pago"],
["Deixa o campo Dt Pg diretamente disponível para digitação manual e calendário, sem clicar em Editar data.", "Makes the payment date field directly available for manual entry and calendar selection, without clicking Edit date.", "Deja el campo de fecha de pago directamente disponible para escritura manual y calendario, sin pulsar Editar fecha."],
["Enter ou Salvar confirma a data na própria linha; Cancelar ou Esc descarta o rascunho, preservando as validações e o histórico existentes.", "Enter or Save confirms the date in the same row; Cancel or Esc discards the draft, preserving existing validation and history.", "Enter o Guardar confirma la fecha en la misma fila; Cancelar o Esc descarta el borrador, conservando las validaciones y el historial existentes."],

["Identificando a conta. Tente novamente.", "Identifying the account. Please try again.", "Identificando la cuenta. Inténtelo de nuevo."],
["Informe uma data real no formato DD/MM/AAAA.", "Enter a valid date in DD/MM/YYYY format.", "Introduzca una fecha válida en formato DD/MM/AAAA."],
["Pagamento parcial ou registro ambíguo: use o editor completo.", "Partial payment or ambiguous record: use the full editor.", "Pago parcial o registro ambiguo: use el editor completo."],
["Status ambíguo: use o editor completo.", "Ambiguous status: use the full editor.", "Estado ambiguo: use el editor completo."],
["ID ausente ou repetido. Confira o registro no editor completo.", "Missing or duplicate ID. Check the record in the full editor.", "ID ausente o duplicado. Revise el registro en el editor completo."],
["Salvamento indisponível. Use o editor completo.", "Saving unavailable. Use the full editor.", "Guardado no disponible. Use el editor completo."],
["Gravação não confirmada. Recarregue a base antes de editar.", "Save unconfirmed. Reload the database before editing.", "Guardado no confirmado. Recargue la base antes de editar."],
["O registro ou a sessão mudou. Cancele e abra a edição novamente.", "The record or session changed. Cancel and reopen the editor.", "El registro o la sesión cambió. Cancele y vuelva a abrir la edición."],
["Salvamento assíncrono não compatível. Use o editor completo.", "Asynchronous saving unsupported. Use the full editor.", "Guardado asíncrono no compatible. Use el editor completo."],
["Outro campo foi alterado. Use o editor completo.", "Another field changed. Use the full editor.", "Otro campo cambió. Use el editor completo."],
["Gravação não confirmada.", "Save unconfirmed.", "Guardado no confirmado."],
["Falha na recuperação local. Gravação não confirmada; interrompa a edição e confira sua base.", "Local recovery failed. Save unconfirmed; stop editing and check the database.", "Falló la recuperación local. Guardado no confirmado; interrumpa la edición y revise la base."],
["Salvamento em andamento.", "Saving in progress.", "Guardado en curso."],
["Limpar a data e retornar o lançamento ao estado pendente?", "Clear the date and return the transaction to pending status?", "¿Borrar la fecha y devolver el movimiento al estado pendiente?"],
["A data é futura e não integrará o realizado confirmado até esse dia. Salvar mesmo assim?", "This is a future date and will not count as confirmed actuals until that day. Save anyway?", "La fecha es futura y no integrará lo realizado confirmado hasta ese día. ¿Guardar igualmente?"],
["Data salva; reabra a lista para atualizar a apresentação.", "Date saved; reopen the list to refresh the display.", "Fecha guardada; vuelva a abrir la lista para actualizar la presentación."],
["Data salva neste dispositivo; sincronização pendente.", "Date saved on this device; synchronization pending.", "Fecha guardada en este dispositivo; sincronización pendiente."],
["Data salva neste dispositivo; sincronização pelo fluxo existente.", "Date saved on this device; synchronization follows the existing flow.", "Fecha guardada en este dispositivo; sincronización mediante el flujo existente."],
["Nenhuma alteração na data.", "No change to the date.", "Sin cambios en la fecha."],
["ID não confirmado", "Unconfirmed ID", "ID no confirmado"],
["Editar data de pagamento", "Edit payment date", "Editar fecha de pago"],
["Editar data", "Edit date", "Editar fecha"],
["Edição rápida de Dt Pg", "Quick payment date editing", "Edición rápida de fecha de pago"],
["Data de pagamento DD/MM/AAAA", "Payment date DD/MM/YYYY", "Fecha de pago DD/MM/AAAA"],
["Editor completo", "Full editor", "Editor completo"],
["ALTERAÇÃO DT PG", "PAYMENT DATE CHANGE", "CAMBIO DE FECHA DE PAGO"],
["Acrescenta edição rápida da data de pagamento na lista original, com calendário, Hoje, Salvar e Cancelar.", "Adds quick payment date editing in the original list, with calendar, Today, Save and Cancel.", "Añade edición rápida de la fecha de pago en la lista original, con calendario, Hoy, Guardar y Cancelar."],
["Preserva campos e editor completo, registra data/status antes e depois e mantém o fluxo existente de sincronização; conflitos e casos parciais são bloqueados.", "Preserves fields and the full editor, records date/status before and after and keeps the existing synchronization flow; conflicts and partial cases are blocked.", "Conserva campos y editor completo, registra fecha/estado antes y después y mantiene el flujo de sincronización existente; bloquea conflictos y casos parciales."],

["Corrige o quadro vazio ao usar os controles com conta conectada à nuvem, unificando a identificação da consulta e do relatório.", "Fixes the empty overview when using controls with a cloud account by unifying query and report identity.", "Corrige el cuadro vacío al usar controles con una cuenta en la nube, unificando la identidad de la consulta y del informe."],
["Mantém a proteção contra troca de conta e mostra uma mensagem quando a sessão da consulta não puder ser confirmada.", "Preserves account-switch protection and shows a message when the query session cannot be confirmed.", "Mantiene la protección ante cambios de cuenta y muestra un mensaje cuando no se puede confirmar la sesión de la consulta."],
["Não foi possível confirmar a sessão desta consulta. Feche e abra o quadro novamente.", "Could not confirm this query session. Close and reopen the overview.", "No se pudo confirmar la sesión de esta consulta. Cierre y vuelva a abrir el cuadro."],

["Na lista completa, registros sem data ou tipo reconhecido permanecem para conferência; não entram automaticamente nos indicadores que exigem esses dados.", "In the full list, records without a date or recognized type remain available for review; they do not automatically enter indicators that require those details.", "En la lista completa, los registros sin fecha o tipo reconocido siguen disponibles para revisión; no entran automáticamente en los indicadores que requieren esos datos."],

["Intervalo maior que dez anos: os registros completos continuam disponíveis; indicadores exigem um período menor.", "Range exceeds ten years: full records remain available; indicators require a shorter period.", "Intervalo superior a diez años: los registros completos siguen disponibles; los indicadores requieren un período menor."],
["Realizado por data efetiva válida até a referência.", "Actuals by valid effective date through the reference day.", "Realizado por fecha efectiva válida hasta el día de referencia."],
["Previsto e pendente usam vencimento; inferidos e futuros não integram o realizado.", "Forecast and pending items use due dates; inferred and future items are not actuals.", "Los previstos y pendientes usan vencimiento; los inferidos y futuros no integran lo realizado."],
["Subtotal das linhas com valor informado", "Subtotal of rows with a known amount", "Subtotal de filas con importe informado"],
["Subtotal para conferência das linhas, sem somar indicadores ou substituir taxas, saldos e metas. Valores desconhecidos e versões conflitantes permanecem visíveis. O subtotal da lista usa os sinais cadastrados e não é resultado líquido.", "Subtotal for reviewing rows, without adding indicators or replacing rates, balances and goals. Unknown amounts and conflicting versions remain visible. The list subtotal uses recorded signs and is not a net result.", "Subtotal para revisar filas, sin sumar indicadores ni sustituir tasas, saldos y metas. Los importes desconocidos y las versiones en conflicto siguen visibles. El subtotal usa los signos registrados y no es un resultado neto."],
["Registros do indicador", "Indicator records", "Registros del indicador"],
["Lançamentos da consulta — somente leitura", "Query transactions — read only", "Movimientos de la consulta — solo lectura"],
["Pagamento/recebimento", "Payment/receipt", "Pago/cobro"],
["Nenhum registro neste indicador.", "No records for this indicator.", "Sin registros para este indicador."],
["Indicador não disponível neste recorte.", "Indicator unavailable in this scope.", "Indicador no disponible en este ámbito."],
["Valor do indicador", "Indicator value", "Valor del indicador"],
["Fonte: planejamento da conta atual. Posição, meta ou hipótese; não representa um lançamento individual.", "Source: current account planning. Position, goal or assumption; not an individual transaction.", "Fuente: planificación de la cuenta actual. Posición, meta o hipótesis; no es un movimiento individual."],
["Indicador sem lista de lançamentos própria. Consulte a ficha e os critérios em Meu Planejamento Financeiro; saldo consolidado não cria histórico de aportes.", "Indicator without its own transaction list. Check the record and criteria in My Financial Planning; a consolidated balance does not create contribution history.", "Indicador sin lista propia de movimientos. Consulte la ficha y los criterios en Mi Planificación Financiera; un saldo consolidado no crea historial de aportaciones."],
["Banco completo — todos os períodos", "Full database — all periods", "Base completa — todos los períodos"],
["Período selecionado", "Selected period", "Período seleccionado"],
["Filtros de conteúdo preservados", "Content filters preserved", "Filtros de contenido conservados"],
["Banco completo remove somente o recorte de datas e o atalho de atrasados desta consulta; não altera filtros globais. Reserva e meta são posições atuais. Transferências seguem o critério do escopo.", "Full database removes only this query's date range and overdue shortcut; global filters are unchanged. Reserve and goal are current positions. Transfers follow the scope criterion.", "Base completa elimina solo el intervalo de fechas y el atajo de vencidos de esta consulta; no cambia filtros globales. Reserva y meta son posiciones actuales. Las transferencias siguen el criterio del ámbito."],
["Banco completo", "Full database", "Base completa"],
["Expandir todos", "Expand all", "Expandir todos"],
["Recolher todos", "Collapse all", "Contraer todos"],
["Todos os lançamentos do escopo", "All transactions in scope", "Todos los movimientos del ámbito"],
["Salvar quadro em PDF", "Save overview as PDF", "Guardar cuadro en PDF"],
["Imprimir quadro", "Print overview", "Imprimir cuadro"],
["Voltar ao topo do quadro", "Back to overview top", "Volver al inicio del cuadro"],
["Voltar aos grupos do quadro", "Back to overview groups", "Volver a los grupos del cuadro"],
["Conferir", "Review", "Revisar"],
["Fonte: regras locais da Análise Financeira, aplicadas ao escopo exibido. Confira os registros, o orçamento e as hipóteses do fluxo antes de decidir.", "Source: local Financial Analysis rules applied to the displayed scope. Check records, budget and cash-flow assumptions before deciding.", "Fuente: reglas locales del Análisis Financiero aplicadas al ámbito mostrado. Revise registros, presupuesto e hipótesis del flujo antes de decidir."],
["02 — Quadro Completo de Lançamentos", "02 — Complete transaction overview", "02 — Cuadro completo de movimientos"],
["Acrescenta consulta por indicador, lista completa do escopo, Banco completo e controles de expansão no Quadro Completo.", "Adds indicator drill-down, a full scope list, Full database and expansion controls to the Complete Overview.", "Añade consulta por indicador, lista completa del ámbito, Base completa y controles de expansión al Cuadro Completo."],
["Inclui impressão/PDF do quadro e acesso pela Análise Financeira no celular, sem alterar lançamentos nem filtros globais.", "Includes overview printing/PDF and access through Financial Analysis on mobile, without changing transactions or global filters.", "Incluye impresión/PDF del cuadro y acceso desde el Análisis Financiero en el móvil, sin cambiar movimientos ni filtros globales."],

["{quantidade} registros sem natureza definida; não presumidos como não financeiros.", "{quantidade} records without a defined nature; not assumed to be nonfinancial.", "{quantidade} registros sin naturaleza definida; no se presumen no financieros."],
["Hipótese do fluxo existente em {data}; confira datas e disponibilidade.", "Existing cash-flow assumption on {data}; check dates and availability.", "Hipótesis del flujo existente en {data}; revise fechas y disponibilidad."],
["Valor de referência para conferência: {valor}.", "Reference value for review: {valor}.", "Valor de referencia para revisión: {valor}."],
["· {quantidade} IDs distintos · {linhas} linhas", "· {quantidade} distinct IDs · {linhas} rows", "· {quantidade} ID distintos · {linhas} filas"],
["Nenhuma ocorrência identificada pelos critérios disponíveis neste recorte.", "No occurrence identified by the criteria available in this scope.", "Ninguna incidencia identificada por los criterios disponibles en este ámbito."],

["Juros identificados", "Identified interest", "Intereses identificados"],
["Multas financeiras identificadas", "Identified financial penalties", "Multas financieras identificadas"],
["Tarifas identificadas", "Identified fees", "Tarifas identificadas"],
["Encargos identificados", "Identified charges", "Cargos identificados"],
["Outros custos financeiros identificados", "Other identified financial costs", "Otros costos financieros identificados"],
["Não aplicável", "Not applicable", "No aplicable"],
["Despesas com natureza financeira explícita; detalhamento por Rubrica/Sub-Item.", "Expenses explicitly classified as financial; breakdown by category/subitem.", "Gastos con naturaleza financiera explícita; desglose por categoría/subpartida."],
["Total financeiro identificado", "Identified financial total", "Total financiero identificado"],
["Participação identificada nas despesas", "Identified share of expenses", "Participación identificada en los gastos"],
["Sem base de comparação", "No comparison basis", "Sin base de comparación"],
["Classificação da natureza", "Financial classification", "Clasificación de naturaleza"],
["Classificação parcial", "Partial classification", "Clasificación parcial"],
["Classificação completa", "Complete classification", "Clasificación completa"],
[" registros sem natureza definida; não presumidos como não financeiros.", " records without a defined nature; not assumed to be nonfinancial.", " registros sin naturaleza definida; no se presumen no financieros."],
["Custos financeiros são subconjunto das despesas; não são somados novamente. Total identificado não significa classificação completa.", "Financial costs are a subset of expenses and are not added again. An identified total does not mean classification is complete.", "Los costos financieros son un subconjunto de los gastos y no se suman nuevamente. Un total identificado no significa clasificación completa."],
["Posição informada na ficha selecionada; não representa receita ou saldo bancário conciliado.", "Position entered in the selected reserve record; it is neither income nor a reconciled bank balance.", "Posición informada en la ficha seleccionada; no representa ingresos ni saldo bancario conciliado."],
["Meta monetária cadastrada", "Registered monetary goal", "Meta monetaria registrada"],
["Falta para a meta", "Remaining to goal", "Falta para la meta"],
["Excedente acima da meta", "Excess above goal", "Excedente sobre la meta"],
["Meta calculada em meses", "Goal calculated in months", "Meta calculada en meses"],
["Dados insuficientes", "Insufficient data", "Datos insuficientes"],
["Depende de média essencial com classificação e cobertura mensal completas.", "Requires an essential-expense average with complete classification and monthly coverage.", "Depende del promedio de gastos esenciales con clasificación y cobertura mensual completas."],
["Adicionais realizados", "Actual additions", "Adiciones realizadas"],
["Sem fonte integrada de movimentos individuais; saldo informado não cria histórico.", "No integrated source of individual movements; an entered balance does not create a history.", "Sin fuente integrada de movimientos individuales; un saldo informado no crea historial."],
["Valor mensal planejado para reserva", "Monthly amount planned for reserve", "Importe mensual planificado para la reserva"],
["Campo mensal manual de origem Receita Recebida ainda não integrado; nenhum percentual ou recorrência foi presumido.", "The manual monthly field funded by received income is not integrated yet; no percentage or recurrence was assumed.", "El campo mensual manual con origen en ingresos recibidos aún no está integrado; no se presumió porcentaje ni recurrencia."],
["Ficha de reserva selecionada", "Selected reserve record", "Ficha de reserva seleccionada"],
["Data da posição informada", "Date of entered position", "Fecha de la posición informada"],
["Reserva informada no painel — legado", "Reserve entered in the dashboard — legacy", "Reserva informada en el panel — legado"],
["Fonte preservada separadamente; não somada à ficha do planejamento.", "Source kept separately; not added to the planning record.", "Fuente conservada por separado; no se suma a la ficha de planificación."],
["Planejamento inválido ou não confirmado.", "Invalid or unconfirmed planning data.", "Planificación inválida o no confirmada."],
["Planejamento ainda não disponível.", "Planning data is not available yet.", "Planificación aún no disponible."],
["Conciliação pendente entre ficha e legado; posições preservadas.", "Reconciliation pending between record and legacy; both positions preserved.", "Conciliación pendiente entre ficha y legado; posiciones conservadas."],
["Selecione uma ficha primária de reserva válida no planejamento.", "Select a valid primary reserve record in planning.", "Seleccione una ficha primaria de reserva válida en la planificación."],
["Fonte: Meu Planejamento Financeiro, no escopo atual de conta/pessoa. Posição atual independente do período dos lançamentos.", "Source: My Financial Planning, within the current account/person scope. Current position is independent of the transaction period.", "Fuente: Mi Planificación Financiera, en el ámbito actual de cuenta/persona. Posición actual independiente del período de movimientos."],
["Despesas essenciais identificadas", "Identified essential expenses", "Gastos esenciales identificados"],
["Despesas não essenciais identificadas", "Identified nonessential expenses", "Gastos no esenciales identificados"],
["Despesas sem essencialidade definida", "Expenses without defined essentiality", "Gastos sin esencialidad definida"],
["Fontes por cliente, fonte ou descrição", "Sources by customer, source or description", "Fuentes por cliente, fuente o descripción"],
["Maior fonte recebida", "Largest received-income source", "Mayor fuente de ingresos recibidos"],
["Valor recebido da maior fonte", "Amount received from the largest source", "Importe recibido de la mayor fuente"],
["Economia potencial automática", "Automatic potential savings", "Ahorro potencial automático"],
["Fonte automática do Card 01 ainda não integrada; não substituída por estimativa manual.", "The automatic source from Card 01 is not integrated yet; no manual estimate was substituted.", "La fuente automática de la Tarjeta 01 aún no está integrada; no se sustituyó por una estimación manual."],
["Economia anual simulada — hipótese", "Simulated annual savings — assumption", "Ahorro anual simulado — hipótesis"],
["Cenário em sessão do Simulador de Investimentos, independente do período; não somado ao realizado, capacidade ou reserva.", "Session scenario from the Investment Simulator, independent of the period; not added to actual results, capacity or reserve.", "Escenario de sesión del Simulador de Inversiones, independiente del período; no se suma a lo realizado, capacidad ni reserva."],
["Perspectiva pessoal", "Personal perspective", "Perspectiva personal"],
["Natureza financeira e essencialidade são dimensões independentes. Fora da lista de essenciais não significa automaticamente não essencial.", "Financial nature and essentiality are independent dimensions. Being outside the essential list does not automatically mean nonessential.", "La naturaleza financiera y la esencialidad son dimensiones independientes. Estar fuera de la lista de esenciales no implica ser no esencial."],
["Indicador composto não aplicável ao filtro de conteúdo selecionado; filtros não foram removidos.", "Composite indicator does not apply to the selected content filter; filters have been preserved.", "Indicador compuesto no aplicable al filtro de contenido seleccionado; los filtros se conservan."],
["Resumo financeiro", "Financial summary", "Resumen financiero"],
["Saldo previsto por vencimento", "Forecast balance by due date", "Saldo previsto por vencimiento"],
["Receitas menos despesas previstas; investimentos separados. Não é saldo bancário.", "Forecast income minus expenses; investments separate. This is not a bank balance.", "Ingresos menos gastos previstos; inversiones separadas. No es saldo bancario."],
["Receitas recebidas menos despesas e aportes pagos, por data efetiva.", "Income received minus paid expenses and contributions, by effective date.", "Ingresos recibidos menos gastos y aportaciones pagados, por fecha efectiva."],
["Sem renda positiva para comparação", "No positive income for comparison", "Sin ingresos positivos para comparar"],
["Quantidade total de IDs no recorte", "Total distinct IDs in scope", "Total de ID distintos en el ámbito"],
["Quantidade de IDs realizados", "Number of settled IDs", "Cantidad de ID realizados"],
["Quantidade de IDs pendentes", "Number of pending IDs", "Cantidad de ID pendientes"],
["Quantidades por IDs distintos no universo selecionado por vencimento ou data efetiva; não some contagens de bases diferentes. Valores já apresentados nos grupos anteriores não são adicionados novamente.", "Counts use distinct IDs selected by due date or effective date; do not add counts from different bases. Values already shown in previous groups are not added again.", "Cantidades por ID distintos seleccionados por vencimiento o fecha efectiva; no sume recuentos de bases distintas. Los valores ya presentados en grupos anteriores no se suman nuevamente."],
["Abertura compatível no planejamento; ausência não é zero. Não é saldo bancário conciliado.", "Compatible opening in planning; absence is not zero. This is not a reconciled bank balance.", "Apertura compatible en la planificación; ausencia no es cero. No es saldo bancario conciliado."],
["Entradas realizadas", "Actual inflows", "Entradas realizadas"],
["Saídas realizadas, incluindo aportes", "Actual outflows, including contributions", "Salidas realizadas, incluidas aportaciones"],
["Movimentação líquida realizada", "Actual net movement", "Movimiento neto realizado"],
["Saldo acumulado datado", "Dated accumulated balance", "Saldo acumulado fechado"],
["Abertura mais movimentos confirmados por data efetiva; inferidos ficam separados.", "Opening plus confirmed movements by effective date; inferred amounts remain separate.", "Apertura más movimientos confirmados por fecha efectiva; los inferidos permanecen separados."],
["Movimentação líquida condicional", "Conditional net movement", "Movimiento neto condicional"],
["Hipótese do fluxo existente: todos os recebíveis selecionados e pagamentos pendentes do recorte.", "Existing cash-flow assumption: all selected receivables and pending payments in scope.", "Hipótesis del flujo existente: todos los cobros seleccionados y pagos pendientes del ámbito."],
["Saldo final projetado — condicional", "Projected final balance — conditional", "Saldo final proyectado — condicional"],
["Data do menor saldo projetado", "Date of lowest projected balance", "Fecha del menor saldo proyectado"],
["Fonte do fluxo ainda não disponível; movimentação realizada continua consultável.", "Cash-flow source is not available yet; actual movement remains available.", "Fuente del flujo aún no disponible; el movimiento realizado sigue disponible."],
["Projeção datada incompleta: existem pendências sem data futura válida. Nenhuma data foi inventada.", "Incomplete dated projection: some pending items have no valid future date. No date was invented.", "Proyección fechada incompleta: hay pendientes sin fecha futura válida. No se inventó ninguna fecha."],
["Existem inferidos ou liquidações futuras fora da composição deste fluxo; projeção completa não confirmada.", "Inferred amounts or future settlements are outside this cash-flow composition; the complete projection is unconfirmed.", "Hay inferidos o liquidaciones futuras fuera de este flujo; la proyección completa no está confirmada."],
["Valores e datas reutilizam o Relatório de Fluxo de Caixa. Projeção condicional não confirma disponibilidade bancária.", "Values and dates reuse the Cash Flow Report. A conditional projection does not confirm bank availability.", "Valores y fechas reutilizan el Informe de Flujo de Caja. La proyección condicional no confirma disponibilidad bancaria."],
["Confira os registros não confirmados", "Check unconfirmed records", "Revise los registros no confirmados"],
["IDs repetidos ou ausentes e valores desconhecidos impedem confirmar os totais afetados.", "Duplicate or missing IDs and unknown amounts prevent confirmation of affected totals.", "Los ID duplicados o ausentes y los importes desconocidos impiden confirmar los totales afectados."],
["Confira a fonte da reserva", "Check the reserve source", "Revise la fuente de la reserva"],
["Ficha e legado permanecem separados; selecione ou concilie a fonte antes de usar o progresso.", "Record and legacy remain separate; select or reconcile the source before using progress.", "Ficha y legado permanecen separados; seleccione o concilie la fuente antes de usar el progreso."],
["Contas ou recebimentos vencidos", "Overdue payments or receipts", "Pagos o cobros vencidos"],
["Confira os lançamentos em aberto com vencimento anterior ao dia de referência.", "Check open transactions with a due date before the reference day.", "Revise los movimientos abiertos con vencimiento anterior al día de referencia."],
["Evolução mensal por categoria", "Monthly trend by category", "Evolución mensual por categoría"],
["% da renda", "% of income", "% de ingresos"],
["Sem renda positiva", "No positive income", "Sin ingresos positivos"],
["Sem mês anterior", "No previous month data", "Sin datos del mes anterior"],
["Base não positiva", "Non-positive base", "Base no positiva"],
["Despesa da categoria ÷ receita do mesmo mês e filtros.", "Category expense ÷ income for the same month and filters.", "Gasto de la categoría ÷ ingresos del mismo mes y filtros."],
["Variação sobre o mês anterior completo, mesmo fora do período selecionado.", "Change from the full preceding month, even outside the selected period.", "Variación respecto al mes anterior completo, incluso fuera del período seleccionado."],
["Total mensal da categoria.", "Monthly category total.", "Total mensual de la categoría."],
["* Mês parcial", "* Partial month", "* Mes parcial"],
["Conferir valores e lacunas", "Review values and gaps", "Revisar valores y lagunas"],
["Base anterior", "Previous base", "Base anterior"],
["Copiar resultado", "Copy result", "Copiar resultado"],
["Resultado copiado", "Result copied", "Resultado copiado"],
["Resultado selecionado. Use a opção Copiar.", "Result selected. Use Copy.", "Resultado seleccionado. Usa Copiar."],
["Risco de saldo negativo na projeção datada", "Risk of negative balance in the dated projection", "Riesgo de saldo negativo en la proyección fechada"],
["Hipótese do fluxo existente em ", "Existing cash-flow assumption on ", "Hipótesis del flujo existente en "],
["; confira datas e disponibilidade.", "; check dates and availability.", "; revise fechas y disponibilidad."],
["O que merece atenção e próximo passo", "What needs attention and next step", "Lo que merece atención y próximo paso"],
["Observações locais sobre os registros selecionados. Limites só são usados quando cadastrados e comparáveis; estimativas não são resultados realizados.", "Local observations on selected records. Limits are used only when registered and comparable; estimates are not actual results.", "Observaciones locales sobre los registros seleccionados. Los límites solo se usan si están registrados y son comparables; las estimaciones no son resultados realizados."],
["Integra os nove grupos do Quadro Completo, incluindo custo financeiro, reserva, perspectiva, resumo, fluxo de caixa e próximos passos.", "Integrates all nine groups in the Complete Overview, including financial costs, reserve, perspective, summary, cash flow and next steps.", "Integra los nueve grupos del Cuadro Completo, incluidos costos financieros, reserva, perspectiva, resumen, flujo de caja y próximos pasos."],
["Reutiliza os cálculos canônicos e distingue posições, realizados, previstos e simulações; fontes ausentes permanecem não informadas.", "Reuses canonical calculations and distinguishes positions, actuals, forecasts and simulations; missing sources remain unspecified.", "Reutiliza cálculos canónicos y distingue posiciones, realizados, previstos y simulaciones; las fuentes ausentes permanecen sin informar."],

["{quantidade} IDs distintos · {linhas} linhas · {criterio} · contagem para conferência", "{quantidade} distinct IDs · {linhas} rows · {criterio} · count for review", "{quantidade} ID distintos · {linhas} filas · {criterio} · recuento para revisión"],
["Quadro Completo de Lançamentos", "Complete transaction overview", "Cuadro completo de movimientos"],
["Quadro Completo de Lançamentos e Indicadores Financeiros Integrados", "Complete overview of transactions and integrated financial indicators", "Cuadro completo de movimientos e indicadores financieros integrados"],
["Receitas, despesas e investimentos com critérios e quantidades compartilhados.", "Income, expenses and contributions with shared criteria and counts.", "Ingresos, gastos y aportaciones con criterios y cantidades compartidos."],
["Receitas vencidas", "Overdue receivables", "Ingresos vencidos"],
["Receitas com vencimento hoje", "Receivables due today", "Ingresos con vencimiento hoy"],
["Receitas a vencer", "Upcoming receivables", "Ingresos por vencer"],
["Total de despesas previstas", "Total forecast expenses", "Total de gastos previstos"],
["Despesas com vencimento hoje", "Expenses due today", "Gastos con vencimiento hoy"],
["Aportes previstos", "Forecast contributions", "Aportaciones previstas"],
["Liquidações futuras datadas", "Dated future settlements", "Liquidaciones futuras con fecha"],
["Integração ao quadro ainda não disponível.", "Integration into the overview is not available yet.", "Integración en el cuadro aún no disponible."],
["Fonte ou período indisponível", "Source or period unavailable", "Fuente o período no disponible"],
["Inferidos por status e liquidações futuras não compõem o realizado confirmado.", "Status-inferred values and future settlements are excluded from confirmed actual amounts.", "Los valores inferidos por estado y las liquidaciones futuras no integran el realizado confirmado."],
["Adiciona o item 02 — Quadro Completo de Lançamentos ao Dashboard Pessoal, preservando os cards existentes.", "Adds item 02 — Complete Transaction Overview to the Personal Dashboard, preserving existing cards.", "Añade el elemento 02 — Cuadro Completo de Movimientos al Panel Personal, conservando las tarjetas existentes."],
["Integra receitas, despesas e investimentos com critérios de vencimento e realização explícitos, contagens por ID e identificação de dados não confirmados.", "Integrates income, expenses and contributions with explicit due-date and settlement criteria, distinct-ID counts and identification of unconfirmed data.", "Integra ingresos, gastos y aportaciones con criterios explícitos de vencimiento y realización, recuentos por ID e identificación de datos sin confirmar."],
["Previstos e pendências: vencimento no período. Realizados: data efetiva válida até o dia de referência. Esses critérios podem selecionar lançamentos diferentes; não some previstos aos realizados. Quantidades por ID distinto.", "Forecast and pending items: due date in the period. Actual amounts: valid settlement date up to the reference day. These criteria may select different records; do not add forecast and actual amounts. Counts use distinct IDs.", "Previsiones y pendientes: vencimiento dentro del período. Realizados: fecha efectiva válida hasta el día de referencia. Estos criterios pueden seleccionar movimientos distintos; no sume previstos y realizados. Recuentos por ID distinto."],
["Subtotal das linhas com valor válido para conferência: {valor}. IDs repetidos, ausentes ou valores desconhecidos impedem confirmar o total.", "Subtotal of rows with valid amounts for review: {valor}. Duplicate or missing IDs and unknown amounts prevent confirmation of the total.", "Subtotal de filas con importes válidos para revisión: {valor}. Los ID repetidos o ausentes y los importes desconocidos impiden confirmar el total."],
["{quantidade} IDs distintos · {linhas} linhas · {criterio}", "{quantidade} distinct IDs · {linhas} rows · {criterio}", "{quantidade} ID distintos · {linhas} filas · {criterio}"],
["Fora do realizado confirmado", "Excluded from confirmed actual amounts", "Fuera del realizado confirmado"],
["Confira a ficha de reserva e as origens na seção Reserva de Emergência", "Check the reserve record and its sources in the Emergency Reserve section", "Revise la ficha de reserva y sus fuentes en la sección Reserva de Emergencia"],
["02.1 — Receitas", "02.1 — Income", "02.1 — Ingresos"],
["02.2 — Despesas", "02.2 — Expenses", "02.2 — Gastos"],
["02.3 — Investimentos", "02.3 — Investments", "02.3 — Inversiones"],
["02.4 — Custo financeiro", "02.4 — Financial cost", "02.4 — Costo financiero"],
["02.5 — Reserva de emergência", "02.5 — Emergency reserve", "02.5 — Reserva de emergencia"],
["02.6 — Perspectiva pessoal", "02.6 — Personal outlook", "02.6 — Perspectiva personal"],
["02.7 — Resumo financeiro", "02.7 — Financial summary", "02.7 — Resumen financiero"],
["02.8 — Fluxo de caixa", "02.8 — Cash flow", "02.8 — Flujo de caja"],
["02.9 — O que merece atenção e próximo passo", "02.9 — What needs attention and next step", "02.9 — Qué requiere atención y próximo paso"],
["Confira a ficha de reserva e as origens na seção 08", "Check the reserve record and its sources in section 08", "Revise la ficha de reserva y sus fuentes en la sección 08"],
["Cobertura não calculada: classificação ou cobertura mensal insuficientes.", "Coverage not calculated: insufficient classification or monthly completeness.", "Cobertura no calculada: clasificación o integridad mensual insuficientes."],
["Base dos valores previstos neste relatório: realizado confirmado + pendências, como fluxo. A previsão por vencimento está no Resumo Financeiro por Período.", "Basis for forecast values in this report: confirmed actual amounts plus pending items, as cash flow. Forecast by due date is available in the Financial Summary by Period.", "Base de los valores previstos en este informe: realizado confirmado más pendientes, como flujo. La previsión por vencimiento está en el Resumen Financiero por Período."],
["Custo financeiro explicitamente classificado", "Explicitly classified financial cost", "Costo financiero clasificado explícitamente"],
["Meta em meses — legado", "Target in months — legacy", "Meta en meses — anterior"],
["🏠 Essenciais identificados", "🏠 Identified essentials", "🏠 Esenciales identificados"],
["Subtotal de essenciais explicitamente classificados no período", "Subtotal of explicitly classified essentials in the period", "Subtotal de esenciales clasificados explícitamente en el período"],
["Meta ou reserva integrada não confirmada; confira as origens e a cobertura.", "Integrated target or reserve unconfirmed; check sources and completeness.", "Meta o reserva integrada sin confirmar; revise las fuentes y la integridad."],
["Gasto essencial médio informado igual a zero; cobertura em meses não calculável.", "Reported average essential spending is zero; coverage in months cannot be calculated.", "Gasto esencial promedio informado igual a cero; cobertura en meses no calculable."],
["Liquidados sem data efetiva válida — subtotal inferido", "Settled without a valid settlement date — inferred subtotal", "Liquidados sin fecha efectiva válida — subtotal inferido"],
["Liquidados sem data efetiva válida ficam no subtotal inferido por status e não integram o movimento confirmado.", "Settled records without a valid settlement date are included in the subtotal inferred from status and excluded from confirmed movement.", "Los liquidados sin fecha efectiva válida integran el subtotal inferido por estado y se excluyen del movimiento confirmado."],
["Custo financeiro: classificação incompleta; subtotal explicitamente classificado {valor}.", "Financial cost: incomplete classification; explicitly classified subtotal {valor}.", "Costo financiero: clasificación incompleta; subtotal clasificado explícitamente {valor}."],
["Média essencial: {valor} · Meses completos: {meses} · Cobertura atestada: {cobertura}.", "Essential average: {valor} · Complete months: {meses} · Confirmed completeness: {cobertura}.", "Promedio esencial: {valor} · Meses completos: {meses} · Integridad confirmada: {cobertura}."],
["Reserva do planejamento: {valor} · Meta monetária cadastrada: {meta}.", "Planning reserve: {valor} · Registered monetary target: {meta}.", "Reserva de planificación: {valor} · Meta monetaria registrada: {meta}."],
["Reserva informada no painel — legado: {valor}. Origem/escopo próprios; não somada à ficha.", "Reserve reported in the dashboard — legacy: {valor}. Separate source/scope; not added to the record.", "Reserva informada en el panel — anterior: {valor}. Fuente/ámbito propios; no sumada a la ficha."],
["Previsto por vencimento", "Forecast by due date", "Previsto por vencimiento"],
["Fluxo previsto por liquidação", "Forecast flow by settlement date", "Flujo previsto por liquidación"],
["Total informado (confirmado + inferido)", "Reported total (confirmed + inferred)", "Total informado (confirmado + inferido)"],
["Inferido por status, sem data efetiva", "Inferred from status, no settlement date", "Inferido por estado, sin fecha efectiva"],
["Transferências próprias fora do consolidado", "Internal transfers outside consolidated totals", "Transferencias propias fuera del consolidado"],
["Movimentação incluindo transferências", "Movement including transfers", "Movimientos con transferencias"],
["Indicadores externos; transferências explícitas excluídas", "External indicators; explicit internal transfers excluded", "Indicadores externos; transferencias explícitas excluidas"],
["Classificação de Rubricas e Sub-Itens", "Category and subcategory classification", "Clasificación de categorías y subcategorías"],
["Natureza", "Nature", "Naturaleza"],
["Financeiro", "Financial", "Financiero"],
["Não financeiro", "Non-financial", "No financiero"],
["Essencialidade", "Essential classification", "Clasificación esencial"],
["Essencial", "Essential", "Esencial"],
["Não essencial", "Non-essential", "No esencial"],
["Não classificado / herdar", "Unclassified / inherit", "Sin clasificar / heredar"],
["Cobertura mensal atestada", "Confirmed monthly completeness", "Integridad mensual confirmada"],
["Marque somente meses cujo cadastro de despesas está completo. Meses vazios não serão presumidos como gasto zero.", "Select only months with complete expense records. Empty months will not be assumed to have zero spending.", "Marque solo meses con registros de gastos completos. No se supondrá gasto cero en los meses vacíos."],
["Ficha primária de reserva", "Primary reserve record", "Ficha principal de reserva"],
["Automática somente quando existir uma única ficha", "Automatic only when there is a single record", "Automática solo cuando existe una única ficha"],
["Ficha indisponível — seleção preservada", "Record unavailable — selection preserved", "Ficha no disponible — selección conservada"],
["Reserva não selecionada — confira a ficha primária no planejamento.", "Reserve not selected — check the primary record in planning.", "Reserva no seleccionada — revise la ficha principal en la planificación."],
["Conciliação pendente — reserva integrada Não confirmado. As duas fontes foram preservadas.", "Reconciliation pending — integrated reserve Unconfirmed. Both sources have been preserved.", "Conciliación pendiente — reserva integrada Sin confirmar. Se conservaron ambas fuentes."],
["Reserva informada no painel — legado (R$)", "Reserve reported in the dashboard — legacy (R$)", "Reserva informada en el panel — anterior (R$)"],
["Planejamento ainda não disponível; classificação e reserva não confirmadas.", "Planning is not available yet; classification and reserve are unconfirmed.", "Planificación aún no disponible; clasificación y reserva sin confirmar."],
["Data efetiva; inferidos separados", "Settlement date; inferred values separate", "Fecha efectiva; inferidos separados"],
["Descrição, Rubrica, Sub-Item, observação, cliente e fonte", "Description, category, subcategory, notes, customer and source", "Descripción, categoría, subcategoría, observación, cliente y fuente"],
["Realizado confirmado por data efetiva; valores inferidos por status são apresentados separadamente. Busca: descrição, Rubrica, Sub-Item, observação, cliente e fonte de receita.", "Actual amounts confirmed by settlement date; values inferred from status are shown separately. Search: description, category, subcategory, notes, customer and income source.", "Realizado confirmado por fecha efectiva; valores inferidos por estado se muestran por separado. Búsqueda: descripción, categoría, subcategoría, observación, cliente y fuente de ingresos."],
["Escolhas explícitas deste escopo. Sub-Item prevalece sobre Rubrica; não classificado não significa não essencial ou não financeiro.", "Explicit choices for this scope. Subcategory overrides category; unclassified does not mean non-essential or non-financial.", "Selecciones explícitas para este ámbito. La subcategoría prevalece sobre la categoría; sin clasificar no significa no esencial ni no financiero."],
["Atesto a completude de {mes}", "I confirm completeness for {mes}", "Confirmo la integridad de {mes}"],
["Taxa de poupança após aportes","Savings rate after contributions","Tasa de ahorro después de las aportaciones"],
["(Receita recebida − despesa paga − aportes pagos) ÷ receita recebida","(Received income − paid expenses − paid contributions) ÷ received income","(Ingresos recibidos − gastos pagados − aportaciones pagadas) ÷ ingresos recibidos"],
["linhas para conferência","rows for review","filas para revisión"],
["Percentual da renda: Não confirmado","Income percentage: Unconfirmed","Porcentaje de ingresos: Sin confirmar"],
["Não confirmado", "Unconfirmed", "Sin confirmar"],
["Valores derivados das linhas, sem conciliação dos IDs.", "Values derived from rows; IDs have not been reconciled.", "Valores derivados de las filas, sin conciliación de los ID."],
["Linhas da seleção", "Selected rows", "Filas de la selección"],
["IDs distintos", "Distinct IDs", "ID distintos"],
["Conferir versões com IDs repetidos", "Review versions with duplicate IDs", "Revisar versiones con ID repetidos"],
["Não confirmado · {valor}", "Unconfirmed · {valor}", "Sin confirmar · {valor}"],
["Cobertura: Não confirmado", "Coverage: Unconfirmed", "Cobertura: Sin confirmar"],
["Base ativa carregada, antes dos filtros.","Loaded active dataset, before filters.","Base activa cargada, antes de los filtros."],
["Informe um valor válido; zero pode ser informado.","Enter a valid amount; zero is allowed.","Introduce un importe válido; se permite cero."],
["Receitas vs Despesas · {inicio} a {fim}", "Income vs Expenses · {inicio} to {fim}", "Ingresos vs Gastos · {inicio} a {fim}"],
["Receitas vs Despesas · {periodo}", "Income vs Expenses · {periodo}", "Ingresos vs Gastos · {periodo}"],["Neste período, as receitas recebidas superam as despesas pagas em {valor}.", "In this period, income received exceeds expenses paid by {valor}.", "En este período, los ingresos recibidos superan los gastos pagados en {valor}."],["Neste período, as despesas pagas superam as receitas recebidas em {valor}.", "In this period, expenses paid exceed income received by {valor}.", "En este período, los gastos pagados superan los ingresos recibidos en {valor}."],["Neste período, as receitas recebidas e as despesas pagas têm o mesmo valor.", "In this period, income received and expenses paid are equal.", "En este período, los ingresos recibidos y los gastos pagados tienen el mismo valor."],["Ainda não existem receitas recebidas registradas no período selecionado.", "No income received has been recorded in the selected period yet.", "Aún no hay ingresos recibidos registrados en el período seleccionado."],["Resultado do período = receitas recebidas − despesas pagas. Não representa saldo bancário acumulado e não incorpora saldo inicial nem aportes em investimentos.", "Period result = income received − expenses paid. It is not an accumulated bank balance and includes neither opening balance nor investment contributions.", "Resultado del período = ingresos recibidos − gastos pagados. No representa el saldo bancario acumulado ni incorpora saldo inicial o aportaciones a inversiones."],["Resultado: verde quando positivo, vermelho quando negativo e cinza quando zerado.", "Result: green when positive, red when negative and gray when zero.", "Resultado: verde si es positivo, rojo si es negativo y gris si es cero."],["Receitas recebidas menos despesas pagas", "Income received minus expenses paid", "Ingresos recibidos menos gastos pagados"],["Resultado financeiro", "Financial result", "Resultado financiero"],["Valores pagos no período", "Amounts paid in the period", "Importes pagados en el período"],["Sem variação mensal calculável neste recorte. Consulte a tabela abaixo.", "No monthly change can be calculated for this selection. See the table below.", "No se puede calcular la variación mensual para esta selección. Consulta la tabla inferior."],["Valores mensais — receitas, despesas e resultado", "Monthly values — income, expenses and result", "Valores mensuales — ingresos, gastos y resultado"],["Gráfico mensal; role para ver todos os meses", "Monthly chart; scroll to see all months", "Gráfico mensual; desplázate para ver todos los meses"],["Melhora a leitura de Receitas vs Despesas com totais, valores nas colunas, cores por sinal e interpretação local.", "Improves Income vs Expenses readability with totals, column values, sign colors and local interpretation.", "Mejora la lectura de Ingresos vs Gastos con totales, valores en columnas, colores por signo e interpretación local."],["Na seção 03, resultado financeiro corresponde a receitas recebidas menos despesas pagas; preserva os demais indicadores e a sincronização.", "In section 03, the financial result is income received minus expenses paid; other indicators and synchronization are preserved.", "En la sección 03, el resultado financiero es ingresos recibidos menos gastos pagados; se conservan los demás indicadores y la sincronización."],
["Integra a reserva informada na seção 08 ao indicador da seção 02, inclusive sem base de gastos essenciais.", "Integrates the reserve entered in section 08 with the section 02 indicator, including when essential expense data is unavailable.", "Integra la reserva indicada en la sección 08 con el indicador de la sección 02, incluso sin datos de gastos esenciales."],["Preserva reserva e meta em meses na conta e na sincronização existente, sem gerar lançamentos ou alterar o saldo.", "Preserves the reserve and target months in the account and existing synchronization, without creating transactions or changing the balance.", "Conserva la reserva y la meta en meses en la cuenta y la sincronización existente, sin generar movimientos ni modificar el saldo."],
["Entre no aplicativo para salvar a reserva.", "Sign in to the app to save the reserve.", "Inicia sesión en la aplicación para guardar la reserva."],["Aguarde o recebimento da nuvem antes de salvar.", "Wait for the cloud download to finish before saving.", "Espera a que termine la descarga de la nube antes de guardar."],
["Salvar reserva", "Save reserve", "Guardar reserva"],["Cobertura não calculada: sem gastos essenciais no período.", "Coverage not calculated: no essential expenses in the period.", "Cobertura no calculada: sin gastos esenciales en el período."],["Média mensal dos gastos essenciais cadastrados no período", "Monthly average of essential expenses registered in the period", "Promedio mensual de gastos esenciales registrados en el período"],["Reserva e meta salvas neste dispositivo e incluídas na sincronização da conta. Não geram lançamentos nem alteram o saldo.", "Reserve and target saved on this device and included in account synchronization. They do not create transactions or change the balance.", "Reserva y meta guardadas en este dispositivo e incluidas en la sincronización de la cuenta. No generan movimientos ni modifican el saldo."],["Informe uma reserva válida e uma meta de 1 a 36 meses.", "Enter a valid reserve and a target of 1 to 36 months.", "Indica una reserva válida y una meta de 1 a 36 meses."],["Informe uma meta de 1 a 36 meses.", "Enter a target of 1 to 36 months.", "Indica una meta de 1 a 36 meses."],["Resumo Financeiro por Período", "Financial Summary by Period", "Resumen financiero por período"], ["Pago / Recebido", "Paid / Received", "Pagado / Recibido"], ["Comparar com período anterior", "Compare with previous period", "Comparar con el período anterior"], ["Agrupamento", "Grouping", "Agrupación"], ["Opções selecionadas", "Selected options", "Opciones seleccionadas"], ["Indicadores por vencimento e realização", "Indicators by due date and settlement", "Indicadores por vencimiento y liquidación"], ["Receitas Previstas", "Expected income", "Ingresos previstos"], ["Receitas Recebidas", "Income received", "Ingresos recibidos"], ["Receitas a Receber", "Income receivable", "Ingresos por recibir"], ["Despesas Previstas", "Expected expenses", "Gastos previstos"], ["Despesas Pagas", "Paid expenses", "Gastos pagados"], ["Despesas a Pagar", "Expenses payable", "Gastos por pagar"], ["Investimentos previstos", "Expected investments", "Inversiones previstas"], ["Investimentos realizados", "Settled investments", "Inversiones realizadas"], ["Saldo Previsto", "Expected net result", "Resultado neto previsto"], ["Saldo Realizado", "Settled net result", "Resultado neto realizado"], ["Previsão: vencimento dentro do período, incluindo itens já liquidados. Pendências: somente itens desse conjunto que continuam em aberto, sem subtrair totais de datas diferentes.", "Forecast: due dates within the period, including settled items. Outstanding items: only unpaid items from that set, without subtracting totals based on different dates.", "Previsión: vencimientos dentro del período, incluidos los elementos liquidados. Pendientes: solo elementos de ese conjunto que siguen abiertos, sin restar totales de fechas diferentes."], ["Realizado: data de pagamento ou recebimento válida dentro do período e até a referência local. Liquidações sem data efetiva não são presumidas pela data de vencimento.", "Settled: a valid payment or receipt date within the period and through the local reference date. Settlement dates are not inferred from due dates.", "Realizado: fecha válida de pago o cobro dentro del período y hasta la referencia local. No se deducen fechas de liquidación a partir del vencimiento."], ["Saldo Previsto = receitas previstas − despesas previstas. Saldo Realizado = receitas recebidas − despesas pagas. Investimentos separados, sem duplicação como despesa. Estes resultados não representam saldo bancário disponível.", "Expected net result = expected income − expected expenses. Settled net result = income received − expenses paid. Investments are separate and not counted again as expenses. These results are not available bank balances.", "Resultado previsto = ingresos previstos − gastos previstos. Resultado realizado = ingresos recibidos − gastos pagados. Las inversiones se separan sin duplicarlas como gastos. Estos resultados no son saldos bancarios disponibles."], ["Evolução agrupada do período", "Grouped period trend", "Evolución agrupada del período"], ["Intervalo", "Interval", "Intervalo"], ["Total do período", "Period total", "Total del período"], ["Média mensal", "Monthly average", "Media mensual"], ["Intervalos sem registros têm zero movimento cadastrado; isso não confirma completude da base. Semanas começam na segunda-feira e terminam no domingo; bordas são limitadas ao período.", "Intervals without records have zero recorded movement; this does not confirm complete data. Weeks run Monday through Sunday; boundary weeks are limited to the selected period.", "Los intervalos sin registros tienen movimiento registrado cero; esto no confirma datos completos. Las semanas van de lunes a domingo; los límites se ajustan al período."], ["Comparação com período anterior equivalente", "Comparison with the equivalent previous period", "Comparación con el período anterior equivalente"], ["Realizado atual até", "Current settlements through", "Realizado actual hasta"], ["Realizado anterior até", "Previous settlements through", "Realizado anterior hasta"], ["Diferença em reais", "Difference in BRL", "Diferencia en reales"], ["Variação percentual", "Percentage change", "Variación porcentual"], ["Previsões e períodos encerrados comparam janelas completas; realizados do período em andamento comparam os dias transcorridos, limitados ao período anterior. Realizado de período ainda não iniciado não gera percentual. Pendências refletem a situação atual dos registros, não uma fotografia histórica.", "Forecasts and closed periods compare complete windows; settlements in an ongoing period compare elapsed days, capped at the previous period. A period that has not started has no settled percentage change. Outstanding items reflect the current record status, not a historical snapshot.", "Las previsiones y los períodos cerrados comparan ventanas completas; lo realizado en un período en curso compara días transcurridos, limitados al período anterior. Un período aún no iniciado no genera porcentaje realizado. Los pendientes reflejan el estado actual, no una fotografía histórica."], ["Variação = ((atual − anterior) ÷ anterior) × 100. Base anterior zero: N/A. Percentuais com duas casas decimais.", "Change = ((current − previous) ÷ previous) × 100. Zero previous value: N/A. Percentages use two decimal places.", "Variación = ((actual − anterior) ÷ anterior) × 100. Base anterior cero: N/A. Porcentajes con dos decimales."], ["Gráficos do resumo por período", "Period summary charts", "Gráficos del resumen por período"], ["Evolução de receitas e despesas realizadas", "Settled income and expense trend", "Evolución de ingresos y gastos realizados"], ["Previsto versus realizado", "Expected versus settled", "Previsto frente a realizado"], ["Despesas realizadas por rubrica", "Settled expenses by category", "Gastos realizados por categoría"], ["Evolução dos resultados acumulados", "Cumulative net result trend", "Evolución de resultados acumulados"], ["Resultados acumulados começam em zero no recorte; não são saldos bancários. Todos os gráficos usam as mesmas bases de data dos indicadores.", "Cumulative results start at zero in the selected scope; they are not bank balances. All charts use the same date bases as the indicators.", "Los resultados acumulados empiezan en cero en la selección; no son saldos bancarios. Los gráficos usan las mismas bases de fechas que los indicadores."], ["Lançamentos incluídos no resumo", "Transactions included in the summary", "Movimientos incluidos en el resumen"], ["Pagamento / recebimento", "Payment / receipt", "Pago / cobro"], ["Conta / carteira", "Account / wallet", "Cuenta / cartera"], ["Base incluída", "Included basis", "Base incluida"], ["Previsão e realização", "Forecast and settlement", "Previsión y realización"], ["Somente previsão", "Forecast only", "Solo previsión"], ["Somente realização", "Settlement only", "Solo realización"], ["Cada registro aparece uma vez no detalhamento; pode integrar as duas visões com datas distintas, sem somar previsão e realização entre si.", "Each record appears once in the detail; it may contribute to both views on different dates, without adding forecasts and settlements together.", "Cada registro aparece una vez en el detalle; puede integrar ambas vistas con fechas distintas, sin sumar previsión y realización entre sí."], ["Critérios e conferência", "Criteria and checks", "Criterios y verificación"], ["Verificação", "Check", "Verificación"], ["Valores ausentes ou inválidos excluídos", "Missing or invalid amounts excluded", "Importes ausentes o inválidos excluidos"], ["Liquidados por status sem data efetiva, no previsto", "Marked as settled without an effective date, in the forecast", "Marcados como liquidados sin fecha efectiva, en la previsión"], ["Liquidações datadas no futuro, fora do realizado", "Future-dated settlements excluded from settled totals", "Liquidaciones futuras excluidas de lo realizado"], ["Data local de referência", "Local reference date", "Fecha local de referencia"], ["Fuso horário do dispositivo", "Device time zone", "Zona horaria del dispositivo"], ["Vencido significa pendente com vencimento anterior à data local de referência; vencimento igual a hoje não é vencido. Datas sem hora são tratadas como dias de calendário.", "Overdue means outstanding with a due date before the local reference date; a due date of today is not overdue. Dates without times are calendar days.", "Vencido significa pendiente con vencimiento anterior a la fecha local de referencia; un vencimiento de hoy no está vencido. Las fechas sin hora son días de calendario."], ["Registros cancelados ou excluídos não integram os totais. Nenhum lançamento foi alterado ou reclassificado. Valores negativos mantêm o sinal dos ajustes cadastrados. Investimentos permanecem em indicadores próprios.", "Cancelled or deleted records are excluded. No transaction was changed or reclassified. Negative amounts retain the sign of recorded adjustments. Investments remain in separate indicators.", "Los registros cancelados o eliminados se excluyen. No se modificó ni reclasificó ningún movimiento. Los importes negativos conservan el signo de los ajustes registrados. Las inversiones mantienen indicadores propios."], ["Confira os filtros do resumo por período.", "Check the period summary filters.", "Compruebe los filtros del resumen por período."], ["Data de referência inválida.", "Invalid reference date.", "Fecha de referencia no válida."], ["Resumo por período indisponível. Recarregue a versão atualizada.", "Period summary unavailable. Reload the updated version.", "Resumen por período no disponible. Recargue la versión actualizada."], ["Opções alteradas. Gere novamente o resumo por período.", "Options changed. Generate the period summary again.", "Opciones modificadas. Genere de nuevo el resumen por período."], ["Etapa41: novo Resumo Financeiro por Período no Dashboard, com vencimento e realização separados, comparação, gráficos e exportação.", "Step41: new Financial Summary by Period in the Dashboard, with separate due-date and settlement views, comparison, charts and export.", "Etapa41: nuevo Resumen financiero por período en el Dashboard, con vencimiento y liquidación separados, comparación, gráficos y exportación."],["Etapa Extra06: CDI, Selic efetiva, IPCA e Poupança consultados no Banco Central ao abrir o simulador a cada dia. Datas e ajustes manuais preservados.", "Extra Step06: CDI, effective Selic, IPCA and savings rates retrieved from the Central Bank on the first simulator opening each day. Dates and manual adjustments preserved.", "Etapa Extra06: CDI, Selic efectiva, IPCA y ahorro consultados en el Banco Central al abrir el simulador cada día. Fechas y ajustes manuales conservados."], ["IPCA+ e Prefixado continuam manuais, com acesso à fonte oficial por título e vencimento; consulta direta do Tesouro indisponível.", "IPCA+ and fixed-rate bonds remain manual, with access to the official source by bond and maturity; direct Treasury retrieval unavailable.", "IPCA+ y bonos de tasa fija siguen siendo manuales, con acceso a la fuente oficial por título y vencimiento; consulta directa del Tesoro no disponible."],["Fim do período mensal de referência","End of the reference monthly period","Fin del período mensual de referencia"],["Ajuste manual preservado.", "Manual adjustment preserved.", "Ajuste manual conservado."], ["Sem referência disponível. Preencha manualmente ou tente atualizar.", "No reference available. Enter a value manually or try refreshing.", "Sin referencia disponible. Introduzca un valor manualmente o intente actualizar."], ["Referência oficial aplicada como hipótese.", "Official reference applied as a simulation assumption.", "Referencia oficial aplicada como hipótesis."], ["Referência anterior mantida; confira a data.", "Previous reference retained; check its date.", "Referencia anterior conservada; compruebe la fecha."], ["Fonte", "Source", "Fuente"], ["Referência", "Reference", "Referencia"], ["Consulta", "Retrieved", "Consulta"], ["Restaurar taxa oficial", "Restore official rate", "Restaurar tasa oficial"], ["Atualizar referências", "Refresh references", "Actualizar referencias"], ["Consultando referências oficiais…", "Retrieving official references…", "Consultando referencias oficiales…"], ["Referências consultadas. Confira as datas e confirme as premissas.", "References retrieved. Check the dates and confirm the assumptions.", "Referencias consultadas. Compruebe las fechas y confirme las hipótesis."], ["Consulta incompleta. Últimos valores válidos foram mantidos; ajustes manuais preservados.", "Incomplete retrieval. Last valid values retained; manual adjustments preserved.", "Consulta incompleta. Se conservaron los últimos valores válidos y los ajustes manuales."], ["As taxas serão consultadas ao abrir este simulador.", "Rates will be retrieved when this simulator opens.", "Las tasas se consultarán al abrir este simulador."], ["Percentual mensal publicado", "Published monthly rate", "Tasa mensual publicada"], ["Equivalente anual", "Annual equivalent", "Equivalente anual"], ["Origem das taxas confirmadas", "Source of confirmed rates", "Origen de las tasas confirmadas"], ["BCB/SGS 4389 · CDI anualizado, base 252", "BCB/SGS 4389 · Annualized CDI, 252-day basis", "BCB/SGS 4389 · CDI anualizado, base 252"], ["BCB/SGS 1178 · Selic efetiva anualizada, base 252", "BCB/SGS 1178 · Annualized effective Selic, 252-day basis", "BCB/SGS 1178 · Selic efectiva anualizada, base 252"], ["BCB/SGS 13522 · IPCA acumulado em 12 meses", "BCB/SGS 13522 · Trailing 12-month IPCA", "BCB/SGS 13522 · IPCA acumulado en 12 meses"], ["BCB/SGS 195 · Poupança: mensal convertida em equivalente anual", "BCB/SGS 195 · Savings: monthly rate converted to annual equivalent", "BCB/SGS 195 · Ahorro: tasa mensual convertida a equivalente anual"], ["Atualização na primeira abertura do simulador a cada dia, com o aplicativo aberto e internet. As referências são públicas e não enviam seus dados financeiros. Alterações manuais só são substituídas ao restaurar a taxa.", "Updated on the first simulator opening each day, with the app open and online. References are public; no financial data is sent. Manual changes are replaced only when you restore the rate.", "Actualización al abrir el simulador por primera vez cada día, con la aplicación abierta y conexión. Las referencias son públicas; no se envían datos financieros. Los cambios manuales solo se sustituyen al restaurar la tasa."], ["Selic efetiva não é Selic Meta nem a taxa de compra de um título Tesouro Selic. IPCA é histórico de 12 meses, não previsão. Poupança usa o último percentual mensal publicado, anualizado por composição; não é retorno acumulado nem remuneração futura garantida.", "Effective Selic differs from the Selic target and the purchase yield of a Tesouro Selic bond. IPCA is a trailing 12-month figure, not a forecast. Savings uses the latest published monthly rate, compounded to an annual equivalent; it is neither a trailing return nor guaranteed future income.", "La Selic efectiva difiere de la Selic objetivo y de la tasa de compra de un bono Tesouro Selic. El IPCA es histórico de 12 meses, no una previsión. El ahorro utiliza la última tasa mensual publicada, anualizada por composición; no es rentabilidad acumulada ni remuneración futura garantizada."], ["IPCA+ e Prefixado: informe manualmente a taxa de compra do título e vencimento escolhidos, sem juros semestrais. A consulta automática do Tesouro está indisponível nesta integração.", "IPCA+ and fixed-rate bonds: manually enter the purchase yield for the chosen bond and maturity, without semiannual coupons. Automatic Treasury retrieval is unavailable in this integration.", "IPCA+ y bonos de tasa fija: introduzca manualmente la tasa de compra del título y vencimiento elegidos, sin cupones semestrales. La consulta automática del Tesoro no está disponible en esta integración."], ["Consultar taxas oficiais do Tesouro", "View official Treasury rates", "Consultar tasas oficiales del Tesoro"],["Sugestão local de rubrica e subitem", "Local category and subcategory suggestion", "Sugerencia local de categoría y subcategoría"], ["Usa o histórico carregado da conta atual e o mesmo tipo de lançamento, sem limitar aos filtros da página. Nada é salvo automaticamente.", "Uses loaded history from the current account and the same transaction type, without limiting it to page filters. Nothing is saved automatically.", "Utiliza el historial cargado de la cuenta actual y el mismo tipo de movimiento, sin limitarse a los filtros de la página. No se guarda nada automáticamente."], ["As sugestões ficam disponíveis após confirmar a conta e desbloquear a visualização dos dados. O preenchimento manual continua disponível.", "Suggestions become available after the account is confirmed and data viewing is unlocked. Manual entry remains available.", "Las sugerencias estarán disponibles tras confirmar la cuenta y desbloquear la visualización de datos. La entrada manual sigue disponible."], ["A conta mudou. Feche e reabra o formulário antes de consultar sugestões.", "The account changed. Close and reopen the form before requesting suggestions.", "La cuenta ha cambiado. Cierre y vuelva a abrir el formulario antes de consultar sugerencias."], ["Buscar sugestão", "Find suggestion", "Buscar sugerencia"], ["Corrigir manualmente", "Correct manually", "Corregir manualmente"], ["Ignorar sugestão", "Ignore suggestion", "Ignorar sugerencia"], ["Referências consideradas:", "References considered:", "Referencias consideradas:"], ["O histórico tem classificações divergentes. Nenhuma opção foi escolhida automaticamente; confira a origem antes de usar.", "History contains conflicting classifications. No option was chosen automatically; check its source before using it.", "El historial contiene clasificaciones divergentes. No se ha elegido ninguna opción automáticamente; revise su origen antes de usarla."], ["Sem sub-item", "No subcategory", "Sin subcategoría"], ["Ocorrências de apoio:", "Supporting occurrences:", "Ocurrencias de apoyo:"], ["Ver origem da sugestão", "View suggestion source", "Ver origen de la sugerencia"], ["Mostra até três descrições distintas por alternativa. Não usa valores, observações ou dados de outras contas.", "Shows up to three distinct descriptions per alternative. Does not use amounts, notes or data from other accounts.", "Muestra hasta tres descripciones distintas por alternativa. No utiliza importes, observaciones ni datos de otras cuentas."], ["Usar sugestão", "Use suggestion", "Usar sugerencia"], ["Outras combinações não exibidas:", "Other combinations not shown:", "Otras combinaciones no mostradas:"], ["Informe uma descrição mais específica ou classifique manualmente.", "Enter a more specific description or classify manually.", "Introduzca una descripción más específica o clasifique manualmente."], ["Referências ausentes ou ambíguas no cadastro atual, não sugeridas:", "Missing or ambiguous current references, not suggested:", "Referencias actuales ausentes o ambiguas, no sugeridas:"], ["Como a sugestão funciona", "How the suggestion works", "Cómo funciona la sugerencia"], ["Compara apenas descrições e classificações anteriores. Ignora acentos, maiúsculas e pontuação; na semelhança por palavras, ignora termos comuns e números isolados. Isso pode reunir descrições de contextos diferentes: sempre confira.", "Compares only previous descriptions and classifications. Ignores accents, letter case and punctuation; word similarity ignores common terms and standalone numbers. This may group descriptions from different contexts: always review.", "Compara solo descripciones y clasificaciones anteriores. Ignora acentos, mayúsculas y puntuación; la similitud por palabras ignora términos comunes y números aislados. Esto puede agrupar descripciones de contextos distintos: revise siempre."], ["Descrições iguais têm prioridade. Sem igualdade, exige coincidência de pelo menos dois termos e similaridade mínima de dois terços; uma palavra isolada só corresponde à mesma palavra isolada.", "Identical descriptions take priority. Otherwise, at least two terms must match with similarity of at least two thirds; a single word matches only the same single word.", "Las descripciones iguales tienen prioridad. En otro caso, deben coincidir al menos dos términos con una similitud mínima de dos tercios; una palabra aislada solo corresponde a la misma palabra aislada."], ["Não inventa rubricas ou subitens, não aprende com o rascunho e não altera lançamentos anteriores. O registro editado não serve como sua própria referência.", "Does not invent categories or subcategories, learn from drafts or change previous transactions. The record being edited is not used as its own reference.", "No inventa categorías ni subcategorías, no aprende del borrador ni modifica movimientos anteriores. El registro editado no se usa como su propia referencia."], ["Usar preenche o rascunho e mantém as regras originais dos campos, inclusive escolhas manuais de PF/PJ. Confira os dados e salve pelo botão original do formulário.", "Use fills the draft and preserves the original field rules, including manual PF/PJ choices. Review the data and save with the original form button.", "Usar rellena el borrador y conserva las reglas originales de los campos, incluidas las elecciones manuales de PF/PJ. Revise los datos y guarde con el botón original del formulario."], ["Os campos mudaram. Busque novamente antes de usar uma sugestão.", "The fields changed. Search again before using a suggestion.", "Los campos han cambiado. Busque de nuevo antes de usar una sugerencia."], ["Não foi possível consultar as sugestões. O formulário continua disponível para preenchimento manual.", "Suggestions could not be retrieved. The form remains available for manual entry.", "No se pudieron consultar las sugerencias. El formulario sigue disponible para la entrada manual."], ["O histórico ou as referências mudaram. Busque novamente antes de usar uma sugestão.", "History or references changed. Search again before using a suggestion.", "El historial o las referencias han cambiado. Busque de nuevo antes de usar una sugerencia."], ["Classificação preenchida no rascunho. Nada foi salvo; revise e use o botão original para salvar.", "Classification filled in the draft. Nothing was saved; review it and use the original save button.", "Clasificación rellenada en el borrador. No se ha guardado nada; revise y use el botón original para guardar."], ["Não foi possível aplicar a sugestão. Confira os campos e classifique manualmente.", "The suggestion could not be applied. Check the fields and classify manually.", "No se pudo aplicar la sugerencia. Revise los campos y clasifique manualmente."], ["Sugestão ignorada. Os campos e os registros não foram alterados.", "Suggestion ignored. Fields and records were not changed.", "Sugerencia ignorada. No se han modificado los campos ni los registros."], ["Escolha a rubrica e o subitem nos campos originais. Nada foi aplicado ou salvo.", "Choose the category and subcategory in the original fields. Nothing was applied or saved.", "Elija la categoría y subcategoría en los campos originales. No se ha aplicado ni guardado nada."], ["Descrição igual após normalização.", "Identical description after normalization.", "Descripción igual tras la normalización."], ["Descrições semelhantes por palavras em comum.", "Similar descriptions based on shared words.", "Descripciones similares por palabras en común."], ["Sem correspondência suficiente no histórico.", "No sufficient match in history.", "Sin correspondencia suficiente en el historial."], ["Apenas uma referência; evidência limitada.", "Only one reference; limited evidence.", "Solo una referencia; evidencia limitada."], ["Frequência observada, não probabilidade de acerto.", "Observed frequency, not probability of correctness.", "Frecuencia observada, no probabilidad de acierto."], ["Digite uma descrição e busque uma sugestão. Os campos atuais serão preservados até você escolher usar uma classificação.", "Enter a description and request a suggestion. Current fields are preserved until you choose to use a classification.", "Introduzca una descripción y busque una sugerencia. Los campos actuales se conservarán hasta que elija usar una clasificación."], ["Informe uma descrição de até 500 caracteres com palavras informativas.", "Enter a description of up to 500 characters with informative words.", "Introduzca una descripción de hasta 500 caracteres con palabras informativas."], ["Confira as alternativas e a origem. Usar apenas preenche o rascunho.", "Review the alternatives and their source. Use only fills the draft.", "Revise las alternativas y su origen. Usar solo rellena el borrador."], ["Nenhuma sugestão segura foi encontrada. Mantenha os campos atuais ou classifique manualmente.", "No reliable suggestion was found. Keep the current fields or classify manually.", "No se ha encontrado una sugerencia fiable. Mantenga los campos actuales o clasifique manualmente."], ["IA-04: sugestões locais de rubrica e subitem no formulário completo de lançamento, com origem e alternativas.", "IA-04: local category and subcategory suggestions in the full transaction form, with sources and alternatives.", "IA-04: sugerencias locales de categoría y subcategoría en el formulario completo de movimientos, con origen y alternativas."], ["Usar, corrigir ou ignorar sem gravação automática; histórico da conta atual, validações originais e formulário móvel preservados.", "Use, correct or ignore without automatic saving; current account history, original validation and mobile form preserved.", "Usar, corregir o ignorar sin guardado automático; historial de la cuenta actual, validaciones originales y formulario móvil conservados."],["Prazo da projeção", "Projection horizon", "Plazo de la proyección"], ["Conta:", "Account:", "Cuenta:"], ["Pessoa:", "Person type:", "Tipo de persona:"], ["Tipo:", "Type:", "Tipo:"], ["Rubrica:", "Category:", "Categoría:"], ["Sub-item:", "Subcategory:", "Subcategoría:"], ["Status:", "Status:", "Estado:"], ["Descrição / observação:", "Description / note:", "Descripción / observación:"],["Previsão financeira de 30, 60 e 90 dias", "30, 60 and 90-day financial forecast", "Previsión financiera de 30, 60 y 90 días"], ["Cenário local de consulta. Não cria lançamentos, não garante recebimentos e não equivale ao saldo bancário.", "Local consultation scenario. It creates no transactions, does not guarantee receipts and is not a bank balance.", "Escenario local de consulta. No crea movimientos, no garantiza cobros y no equivale al saldo bancario."], ["Data-base:", "Reference date:", "Fecha de referencia:"], ["Horizonte:", "Horizon:", "Horizonte:"], ["A data-base é o menor valor entre o fim do período selecionado e hoje. Os prazos começam no dia seguinte; mantêm os filtros de conteúdo, sem se limitar às datas do recorte anterior.", "The reference date is the earlier of the selected period end and today. Horizons start the next day and retain content filters without being limited to the previous date range.", "La fecha de referencia es la menor entre el final del período seleccionado y hoy. Los plazos comienzan al día siguiente y conservan los filtros de contenido, sin limitarse a las fechas del período anterior."], ["Estimativas históricas incluídas:", "Historical estimates included:", "Estimaciones históricas incluidas:"], ["Saldo inicial usado:", "Opening balance used:", "Saldo inicial utilizado:"], ["Ajustar cenário da previsão", "Adjust forecast scenario", "Ajustar escenario de la previsión"], ["Incluir estimativas por repetição mensal observada", "Include estimates from observed monthly repetition", "Incluir estimaciones por repetición mensual observada"], ["Origem do saldo inicial", "Opening balance source", "Origen del saldo inicial"], ["Não utilizar", "Do not use", "No utilizar"], ["Usar planejamento compatível", "Use compatible planning balance", "Usar saldo compatible del plan"], ["Informar nesta simulação", "Enter for this simulation", "Introducir para esta simulación"], ["Saldo disponível na data-base (R$)", "Available balance on reference date (R$)", "Saldo disponible en la fecha de referencia (R$)"], ["Aplicar cenário de consulta", "Apply consultation scenario", "Aplicar escenario de consulta"], ["Restaurar cenário", "Reset scenario", "Restablecer escenario"], ["Com filtros parciais de conteúdo ou transferências excluídas, o saldo inicial fica indisponível; consulte somente o movimento líquido do grupo.", "With partial content filters or excluded transfers, the opening balance is unavailable; review only the group's net movement.", "Con filtros parciales de contenido o transferencias excluidas, el saldo inicial no está disponible; consulte solo el movimiento neto del grupo."], ["dias", "days", "días"], ["Visão geral", "Overview", "Vista general"], ["Saúde financeira", "Financial health", "Salud financiera"], ["Custos e reserva", "Costs and reserve", "Costos y reserva"], ["Risco de saldo negativo", "Risk of a negative balance", "Riesgo de saldo negativo"], ["Movimento líquido projetado", "Projected net movement", "Movimiento neto proyectado"], ["Cadastros:", "Registered:", "Registrado:"], ["Estimativas:", "Estimates:", "Estimaciones:"], ["Sem saldo inicial: não é possível apresentar saldo de fechamento.", "No opening balance: a closing balance cannot be shown.", "Sin saldo inicial: no se puede mostrar un saldo de cierre."], ["Saldo projetado do cenário:", "Scenario projected balance:", "Saldo proyectado del escenario:"], ["Projeção acumulada por prazo; valores detalhados na tabela abaixo.", "Cumulative projection by horizon; detailed amounts in the table below.", "Proyección acumulada por plazo; importes detallados en la tabla inferior."], ["Consulte os valores na tabela abaixo.", "Review amounts in the table below.", "Consulte los importes en la tabla inferior."], ["Entradas, saídas e movimento são acumulados desde a data-base; os valores de 30, 60 e 90 dias não devem ser somados entre si.", "Inflows, outflows and movement accumulate from the reference date; do not add the 30, 60 and 90-day amounts together.", "Las entradas, salidas y el movimiento se acumulan desde la fecha de referencia; no sume entre sí los importes de 30, 60 y 90 días."], ["Composição por origem", "Breakdown by source", "Composición por origen"], ["Cadastro existente", "Existing record", "Registro existente"], ["Estimativa histórica", "Historical estimate", "Estimación histórica"], ["Total do cenário", "Scenario total", "Total del escenario"], ["Fluxo semanal projetado", "Projected weekly cash flow", "Flujo semanal proyectado"], ["Pendências até a data-base, sem nova data prevista", "Outstanding through reference date, without a new expected date", "Pendientes hasta la fecha de referencia, sin nueva fecha prevista"], ["Estas pendências não foram deslocadas para amanhã nem incluídas nos prazos futuros. Confira a data esperada de recebimento ou pagamento no cadastro.", "These outstanding items were not moved to tomorrow or included in future horizons. Review the expected receipt or payment date in the record.", "Estos pendientes no se han trasladado a mañana ni incluido en los plazos futuros. Revise la fecha esperada de cobro o pago en el registro."], ["Nenhum movimento cadastrado nos próximos 90 dias sob estes filtros. Isso não comprova ausência de compromissos.", "No registered movements in the next 90 days under these filters. This does not prove there are no commitments.", "No hay movimientos registrados en los próximos 90 días con estos filtros. Esto no demuestra que no haya compromisos."], ["Histórico insuficiente ou irregular para gerar estimativas mensais pelos critérios conservadores.", "Insufficient or irregular history for monthly estimates under the conservative criteria.", "Historial insuficiente o irregular para generar estimaciones mensuales según los criterios conservadores."], ["Base histórica e grupos não estimados", "Historical basis and groups not estimated", "Base histórica y grupos no estimados"], ["Usa até seis meses encerrados, presença nos três últimos meses fechados consecutivos. Exige uma ocorrência por mês, intervalo de dias de até sete e MAD de até 25% da mediana. Meses ausentes não são zero.", "Uses up to six completed months and requires presence in the three latest consecutive completed months. Requires one occurrence per month, a day range up to seven and MAD up to 25% of the median. Missing months are not zero.", "Utiliza hasta seis meses finalizados y exige presencia en los tres últimos meses cerrados consecutivos. Exige una ocurrencia por mes, un intervalo de días de hasta siete y MAD de hasta el 25% de la mediana. Los meses ausentes no son cero."], ["Estimativas substituídas por cadastros", "Estimates replaced by registered records", "Estimaciones sustituidas por registros"], ["Correspondências ambíguas: estimativa não somada", "Ambiguous matches: estimate not added", "Correspondencias ambiguas: estimación no sumada"], ["Cadastros semelhantes ou múltiplos impedem uma associação segura. Mantêm-se os cadastros e omite-se a estimativa desse grupo e mês; o cenário pode ficar incompleto.", "Similar or multiple records prevent a reliable match. Records are retained and the estimate for that group and month is omitted; the scenario may be incomplete.", "Los registros similares o múltiples impiden una asociación fiable. Se mantienen los registros y se omite la estimación de ese grupo y mes; el escenario puede quedar incompleto."], ["Premissas da previsão", "Forecast assumptions", "Supuestos de la previsión"], ["Estimativas são opcionais, têm baixa confiança e não comprovam contratos. Usam a mediana dos valores e o dia mediano dos pagamentos; em meses curtos, o dia é limitado ao último dia do mês. Não presumem inflação, juros ou rentabilidade.", "Estimates are optional, have low confidence and do not prove contracts. They use median amounts and the median payment day; in short months the day is capped at month end. They assume no inflation, interest or return.", "Las estimaciones son opcionales, tienen baja confianza y no demuestran contratos. Utilizan la mediana de los importes y del día de pago; en meses cortos el día se limita al último del mes. No presuponen inflación, intereses ni rentabilidad."], ["Um cadastro com mesma identidade, mês de vencimento, data próxima em até sete dias e valor dentro de 25% substitui a estimativa. Pagamentos antecipados já feitos não são somados de novo. Pagamentos atrasados seguem sua data efetiva.", "A record with the same identity, due month, date within seven days and amount within 25% replaces the estimate. Advance payments already made are not added again. Late payments follow their effective date.", "Un registro con la misma identidad, mes de vencimiento, fecha dentro de siete días e importe dentro del 25% sustituye la estimación. Los pagos anticipados ya realizados no se suman de nuevo. Los pagos atrasados siguen su fecha efectiva."], ["Despesas e aportes são saídas distintas. Valores negativos cadastrados ajustam o movimento; não são usados para inferir repetição. Registros inválidos ou cancelados ficam fora deste cenário, sem alterar o banco.", "Expenses and contributions are distinct outflows. Registered negative amounts adjust movement and are not used to infer repetition. Invalid or cancelled records are excluded from this scenario without changing the database.", "Los gastos y aportaciones son salidas distintas. Los importes negativos registrados ajustan el movimiento y no se usan para inferir repetición. Los registros inválidos o cancelados quedan fuera de este escenario, sin modificar la base de datos."], ["Saldos informados dependem da completude e conciliação dos registros. Consultas com data-base passada usam os cadastros atuais e não constituem teste de acerto de previsões antigas.", "Entered balances depend on complete and reconciled records. Queries with a past reference date use current records and do not test the accuracy of old forecasts.", "Los saldos introducidos dependen de que los registros estén completos y conciliados. Las consultas con una fecha de referencia pasada usan los registros actuales y no prueban la precisión de previsiones antiguas."], ["Registros inválidos excluídos:", "Invalid records excluded:", "Registros inválidos excluidos:"], ["Cancelados excluídos:", "Cancelled records excluded:", "Cancelados excluidos:"], ["Ajustes negativos cadastrados:", "Registered negative adjustments:", "Ajustes negativos registrados:"], ["Tabelas detalhadas exibem até 100 itens por grupo; os totais consideram todos os itens elegíveis.", "Detailed tables show up to 100 items per group; totals include all eligible items.", "Las tablas detalladas muestran hasta 100 elementos por grupo; los totales incluyen todos los elementos elegibles."], ["Não foi possível calcular este cenário. Confira datas e limites dos valores; os demais indicadores permanecem disponíveis.", "This scenario could not be calculated. Check dates and amount limits; the other indicators remain available.", "No se pudo calcular este escenario. Revise las fechas y límites de los importes; los demás indicadores siguen disponibles."], ["Informado somente para esta simulação", "Entered only for this simulation", "Introducido solo para esta simulación"], ["Planejamento transportado até a data-base", "Planning balance carried through the reference date", "Saldo del plan trasladado hasta la fecha de referencia"], ["Não utilizado", "Not used", "No utilizado"], ["Poucos meses observados", "Too few observed months", "Pocos meses observados"], ["Sem ocorrência no último mês fechado", "No occurrence in the latest completed month", "Sin ocurrencia en el último mes cerrado"], ["Repetição recente não mensal", "Recent repetition is not monthly", "La repetición reciente no es mensual"], ["Frequência mensal ambígua", "Ambiguous monthly frequency", "Frecuencia mensual ambigua"], ["Datas ou valores variáveis", "Variable dates or amounts", "Fechas o importes variables"], ["Já liquidado até a data-base", "Already settled by reference date", "Ya liquidado hasta la fecha de referencia"], ["Movimento cadastrado no período correspondente", "Movement registered in the corresponding period", "Movimiento registrado en el período correspondiente"], ["Confira o saldo e as opções do cenário.", "Check the balance and scenario options.", "Revise el saldo y las opciones del escenario."], ["Entradas projetadas", "Projected inflows", "Entradas proyectadas"], ["Saídas projetadas (despesas + aportes)", "Projected outflows (expenses + contributions)", "Salidas proyectadas (gastos + aportaciones)"], ["Origem", "Source", "Origen"], ["Saldo projetado do cenário", "Scenario projected balance", "Saldo proyectado del escenario"], ["Prazo", "Horizon", "Plazo"], ["Entradas cadastradas", "Registered inflows", "Entradas registradas"], ["Saídas cadastradas", "Registered outflows", "Salidas registradas"], ["Movimento cadastrado", "Registered movement", "Movimiento registrado"], ["Movimento estimado", "Estimated movement", "Movimiento estimado"], ["Movimento total", "Total movement", "Movimiento total"], ["Data projetada", "Projected date", "Fecha proyectada"], ["Intervalo", "Interval", "Intervalo"], ["Movimento líquido", "Net movement", "Movimiento neto"], ["Aportes", "Contributions", "Aportaciones"], ["Data estimada", "Estimated date", "Fecha estimada"], ["Valor de referência", "Reference amount", "Importe de referencia"], ["Data cadastrada", "Registered date", "Fecha registrada"], ["Valor cadastrado", "Registered amount", "Importe registrado"], ["Valor não estimado", "Amount not estimated", "Importe no estimado"], ["Cadastros relacionados", "Related records", "Registros relacionados"], ["Valor mensal de referência", "Monthly reference amount", "Importe mensual de referencia"], ["Dia observado", "Observed day", "Día observado"], ["Compromissos e movimentos cadastrados no horizonte", "Commitments and movements registered in the horizon", "Compromisos y movimientos registrados en el horizonte"], ["Estimativas adicionadas ao cenário", "Estimates added to the scenario", "Estimaciones añadidas al escenario"], ["Ver pendências até a data-base", "View outstanding items through reference date", "Ver pendientes hasta la fecha de referencia"], ["Ver cadastros relacionados", "View related records", "Ver registros relacionados"], ["IA-03: previsão local de 30, 60 e 90 dias, com cadastros e estimativas históricas opcionais separados.", "IA-03: local 30, 60 and 90-day forecast, separating registered records from optional historical estimates.", "IA-03: previsión local de 30, 60 y 90 días, separando registros y estimaciones históricas opcionales."], ["Saldo inicial compatível ou movimento líquido; conciliação de ocorrências para evitar dupla contagem, sem criar lançamentos.", "Compatible opening balance or net movement; matching occurrences to avoid double counting, without creating transactions.", "Saldo inicial compatible o movimiento neto; correspondencia de ocurrencias para evitar doble conteo, sin crear movimientos."],["Critérios em uso:", "Active criteria:", "Criterios en uso:"], ["Histórico utilizado na comparação", "History used for comparison", "Historial utilizado en la comparación"],["Detector local de despesas fora do padrão", "Local unusual expense detector", "Detector local de gastos fuera de lo habitual"], ["Calculado neste dispositivo, com os filtros da página. Nenhum lançamento é alterado.", "Calculated on this device using the page filters. No transactions are changed.", "Calculado en este dispositivo con los filtros de la página. No se modifica ningún movimiento."], ["Base atual:", "Current basis:", "Base actual:"], ["Despesas realizadas e pendências selecionadas", "Paid expenses and selected outstanding expenses", "Gastos pagados y pendientes seleccionados"], ["Despesas pagas, até hoje", "Expenses paid through today", "Gastos pagados hasta hoy"], ["Histórico:", "History:", "Historial:"], ["Despesas pagas de até 36 meses anteriores, fechados no calendário e com registros disponíveis.", "Paid expenses from up to 36 previous calendar months that have ended and have available records.", "Gastos pagados de hasta 36 meses anteriores, finalizados en el calendario y con registros disponibles."], ["Ajustar critérios do detector", "Adjust detector criteria", "Ajustar criterios del detector"], ["Meses mínimos de histórico", "Minimum months of history", "Meses mínimos de historial"], ["Limiar do desvio robusto", "Robust deviation threshold", "Umbral de desviación robusta"], ["Aumento mínimo (%)", "Minimum increase (%)", "Aumento mínimo (%)"], ["Diferença mínima (R$)", "Minimum difference (R$)", "Diferencia mínima (R$)"], ["Janela de duplicidade (dias)", "Duplicate window (days)", "Ventana de duplicados (días)"], ["Aplicar critérios locais", "Apply local criteria", "Aplicar criterios locales"], ["Restaurar critérios", "Reset criteria", "Restablecer criterios"], ["Meses ausentes não são tratados como zero. A completude dos registros não foi confirmada.", "Missing months are not treated as zero. Record completeness has not been confirmed.", "Los meses ausentes no se tratan como cero. No se ha confirmado que los registros estén completos."], ["Aumento mensal e valor individual podem sinalizar o mesmo gasto; não some seus valores ou contagens como perdas.", "Monthly increases and individual values may flag the same expense; do not add their amounts or counts as losses.", "Los aumentos mensuales y valores individuales pueden señalar el mismo gasto; no sume sus importes o cantidades como pérdidas."], ["Sem despesas elegíveis no recorte selecionado.", "No eligible expenses in the selected scope.", "No hay gastos elegibles en la selección."], ["Sem sinalizações pelos critérios escolhidos; isso não comprova ausência de problemas.", "No flags under the selected criteria; this does not prove there are no issues.", "Sin alertas según los criterios elegidos; esto no demuestra que no haya problemas."], ["Aumentos por rubrica no mês", "Monthly increases by category", "Aumentos mensuales por categoría"], ["Valor do recorte", "Selected amount", "Importe seleccionado"], ["Mediana histórica", "Historical median", "Mediana histórica"], ["Média histórica", "Historical mean", "Media histórica"], ["MAD", "MAD", "MAD"], ["Meses observados", "Observed months", "Meses observados"], ["Variação relativa à mediana", "Change relative to the median", "Variación respecto a la mediana"], ["Não calculável: base zero", "Cannot be calculated: zero baseline", "No se puede calcular: base cero"], ["Confiança indicativa baixa", "Low indicative confidence", "Confianza indicativa baja"], ["Confiança indicativa moderada", "Moderate indicative confidence", "Confianza indicativa moderada"], ["Recorrência marcada no cadastro", "Recurrence marked in the record", "Recurrencia marcada en el registro"], ["Repetição observada; não comprova contrato fixo", "Observed repetition; does not prove a fixed contract", "Repetición observada; no demuestra un contrato fijo"], ["Ocorrência isolada no histórico disponível", "Isolated occurrence in the available history", "Ocurrencia aislada en el historial disponible"], ["Recorte parcial: compara apenas o valor já selecionado com meses anteriores; não projeta o fechamento.", "Partial selection: compares only the selected amount with previous months; does not project the month-end total.", "Selección parcial: compara solo el importe seleccionado con meses anteriores; no proyecta el cierre del mes."], ["Mês histórico", "Historical month", "Mes histórico"], ["Total da rubrica", "Category total", "Total de la categoría"], ["Ver lançamentos considerados", "View considered transactions", "Ver movimientos considerados"], ["Data usada", "Date used", "Fecha utilizada"], ["Vencimento", "Due date", "Vencimiento"], ["Descrição", "Description", "Descripción"], ["Rubrica", "Category", "Categoría"], ["Sub-item", "Subcategory", "Subcategoría"], ["Pessoa", "Person type", "Tipo de persona"], ["Conta", "Account", "Cuenta"], ["Valor", "Amount", "Importe"], ["Status", "Status", "Estado"], ["Exibição limitada a 100 lançamentos.", "Display limited to 100 transactions.", "Visualización limitada a 100 movimientos."], ["Nenhum aumento mensal sinalizado.", "No monthly increases flagged.", "No se han señalado aumentos mensuales."], ["Valores individuais atípicos", "Unusual individual amounts", "Importes individuales atípicos"], ["Observações anteriores", "Previous observations", "Observaciones anteriores"], ["Nenhum valor individual sinalizado.", "No individual amounts flagged.", "No se han señalado importes individuales."], ["Lançamentos sem histórico individual suficiente:", "Transactions without enough individual history:", "Movimientos sin suficiente historial individual:"], ["Possíveis duplicidades para conferir", "Possible duplicates to review", "Posibles duplicados para revisar"], ["Mesmo valor, descrição normalizada, rubrica, subitem, conta e pessoa, dentro da janela escolhida. Ao menos um registro pertence ao recorte; o outro pode estar na janela vizinha. Isto não confirma duplicidade.", "Same amount, normalized description, category, subcategory, account and person type within the selected window. At least one record belongs to the selection; the other may be in the adjacent window. This does not confirm a duplicate.", "Mismo importe, descripción normalizada, categoría, subcategoría, cuenta y tipo de persona dentro de la ventana elegida. Al menos un registro pertenece a la selección; el otro puede estar en la ventana adyacente. Esto no confirma un duplicado."], ["Distância em dias:", "Distance in days:", "Distancia en días:"], ["Nenhum par sinalizado.", "No pairs flagged.", "No se han señalado pares."], ["Rubricas com histórico insuficiente", "Categories with insufficient history", "Categorías con historial insuficiente"], ["Mês", "Month", "Mes"], ["Mínimo necessário", "Minimum required", "Mínimo necesario"], ["Padrão anual semelhante observado; alerta suprimido", "Similar annual pattern observed; alert suppressed", "Patrón anual similar observado; alerta suprimida"], ["Valores semelhantes no mesmo mês dos dois anos anteriores, dentro de 20%. Isso não comprova a causa da sazonalidade.", "Similar amounts in the same month of the two previous years, within 20%. This does not prove the cause of seasonality.", "Importes similares en el mismo mes de los dos años anteriores, dentro del 20%. Esto no demuestra la causa de la estacionalidad."], ["Exibição limitada a 100 resultados por grupo; refine os filtros.", "Display limited to 100 results per group; refine the filters.", "Visualización limitada a 100 resultados por grupo; refine los filtros."], ["Fora das estatísticas: valores inválidos, negativos ou futuros no realizado.", "Excluded from statistics: invalid, negative or future amounts in actuals.", "Excluidos de las estadísticas: importes inválidos, negativos o futuros en los gastos realizados."], ["Como os sinais são calculados", "How flags are calculated", "Cómo se calculan las alertas"], ["Mediana e MAD usam somente registros históricos comparáveis. MAD é a mediana das distâncias absolutas à mediana.", "Median and MAD use only comparable historical records. MAD is the median of absolute distances from the median.", "La mediana y MAD utilizan solo registros históricos comparables. MAD es la mediana de las distancias absolutas respecto a la mediana."], ["Com MAD positivo, o desvio robusto é 0,67448975 × (valor − mediana) ÷ MAD. Também são exigidos os mínimos de diferença e percentual.", "With positive MAD, robust deviation is 0.67448975 × (amount − median) ÷ MAD. Minimum absolute and percentage differences are also required.", "Con MAD positivo, la desviación robusta es 0,67448975 × (importe − mediana) ÷ MAD. También se exigen las diferencias mínima absoluta y porcentual."], ["Com MAD zero, aplicam-se somente os mínimos de diferença e percentual; com mediana zero, o percentual não é calculável. Apenas aumentos são sinalizados.", "With zero MAD, only minimum absolute and percentage differences apply; with a zero median, percentage change cannot be calculated. Only increases are flagged.", "Con MAD cero, solo se aplican las diferencias mínima absoluta y porcentual; con mediana cero, el porcentaje no se puede calcular. Solo se señalan aumentos."], ["Repetição observada não comprova despesa fixa. Uma amostra curta não permite concluir sazonalidade. Valores negativos, inválidos e não informados ficam fora destas estatísticas.", "Observed repetition does not prove a fixed expense. A short sample cannot establish seasonality. Negative, invalid and missing amounts are excluded from these statistics.", "La repetición observada no demuestra un gasto fijo. Una muestra corta no permite concluir estacionalidad. Los importes negativos, inválidos y no informados se excluyen de estas estadísticas."], ["As hipóteses não são certeza estatística, recomendação de corte ou previsão de saldo.", "These hypotheses are not statistical certainty, spending-cut recommendations or balance forecasts.", "Estas hipótesis no son certeza estadística, recomendaciones de recorte ni previsiones de saldo."], ["Confira os limites dos critérios informados.", "Check the limits of the entered criteria.", "Revise los límites de los criterios introducidos."], ["Não foi possível calcular os sinais neste recorte. Confira o período e os valores dos lançamentos. Os demais indicadores permanecem disponíveis.", "Flags could not be calculated for this selection. Check the period and transaction amounts. The other indicators remain available.", "No se pudieron calcular las alertas para esta selección. Revise el período y los importes de los movimientos. Los demás indicadores siguen disponibles."],["Seções do Dashboard Pessoal", "Personal Dashboard sections", "Secciones del panel personal"], ["Receitas × Despesas", "Income × Expenses", "Ingresos × Gastos"], ["Receitas previstas e recebidas, despesas, resultado e poupança.", "Planned and received income, expenses, result and savings.", "Ingresos previstos y recibidos, gastos, resultado y ahorro."], ["Compromissos, recebíveis, investimentos e conferência dos dados.", "Commitments, receivables, investments and data checks.", "Compromisos, cuentas por cobrar, inversiones y revisión de datos."], ["Compare receitas, despesas e resultado ao longo dos meses.", "Compare income, expenses and results across months.", "Compara ingresos, gastos y resultados a lo largo de los meses."], ["Veja categorias, participações mensais e lançamentos.", "View categories, monthly shares and transactions.", "Consulta categorías, participaciones mensuales y movimientos."], ["Consulte fontes de renda, recebíveis e seus detalhes.", "Review income sources, receivables and their details.", "Consulta fuentes de ingresos, cuentas por cobrar y sus detalles."], ["Acompanhe o resultado acumulado e suas variações mensais.", "Track cumulative results and monthly changes.", "Consulta el resultado acumulado y sus variaciones mensuales."], ["Confira juros, encargos e condições informadas das dívidas.", "Review interest, charges and reported debt terms.", "Revisa intereses, cargos y condiciones informadas de las deudas."], ["Simule a cobertura da reserva e acesse o simulador compartilhado.", "Simulate reserve coverage and open the shared simulator.", "Simula la cobertura de la reserva y abre el simulador compartido."], ["Essenciais, custos, fontes de renda e economia simulada.", "Essentials, costs, income sources and simulated savings.", "Gastos esenciales, costes, fuentes de ingresos y ahorro simulado."],["Receitas, despesas, saldo e indicadores do período.", "Income, expenses, balance and period indicators.", "Ingresos, gastos, saldo e indicadores del período."], ["Acompanhe entradas, saídas e saldo nas diferentes escalas de tempo.", "Track inflows, outflows and balance across time scales.", "Consulta entradas, salidas y saldo en distintas escalas de tiempo."], ["Compare os limites planejados com os gastos efetivos.", "Compare planned limits with actual expenses.", "Compara los límites previstos con los gastos reales."], ["Consulte rubricas, participações e evolução das despesas.", "Review categories, shares and expense trends.", "Consulta categorías, participaciones y evolución de gastos."], ["Veja observações e ações explicadas pelos dados do recorte.", "Review observations and actions explained by the selected data.", "Consulta observaciones y acciones explicadas por los datos seleccionados."], ["Confira a qualidade dos dados e os critérios de cálculo.", "Check data quality and calculation criteria.", "Comprueba la calidad de los datos y los criterios de cálculo."], ["Cadastre e consulte suas fichas locais por conta e pessoa.", "Create and review local planning records by account and person.", "Crea y consulta fichas locales por cuenta y persona."], ["Patrimônio, dívidas, objetivos, reserva e orientação guiada.", "Assets, debts, goals, reserve and guided planning.", "Patrimonio, deudas, objetivos, reserva y orientación guiada."], ["Economias, aportes e prioridades no simulador compartilhado.", "Savings, contributions and priorities in the shared simulator.", "Ahorros, aportaciones y prioridades en el simulador compartido."], ["Voltar à visão geral", "Back to overview", "Volver a la vista general"], ["Fechar seção", "Close section", "Cerrar sección"], ["Seções da Análise Financeira", "Financial Analysis sections", "Secciones del análisis financiero"],["Painel Financeiro", "Financial Panel", "Panel financiero"], ["Dashboard Pessoal", "Personal Dashboard", "Panel personal"], ["Análise Financeira", "Financial Analysis", "Análisis financiero"], ["Escolha uma área para começar.", "Choose an area to get started.", "Elige un área para comenzar."], ["Voltar Página Inicial", "Back to Home", "Volver al inicio"], ["Ir para Painel de Lançamentos", "Go to Transactions", "Ir al panel de movimientos"], ["Ir para Cadastro", "Go to Registration", "Ir a registros"], ["Painel de Lançamentos", "Transactions Panel", "Panel de movimientos"], ["Ações e Ferramentas", "Actions and Tools", "Acciones y herramientas"], ["Ajuda e Informações", "Help and Information", "Ayuda e información"], ["Relatórios", "Reports", "Informes"], ["Resumo executivo do período", "Executive summary for the period", "Resumen ejecutivo del período"], ["Receita recebida", "Income received", "Ingresos recibidos"], ["Despesa paga", "Expenses paid", "Gastos pagados"], ["Resultado do período", "Period result", "Resultado del período"], ["Taxa de poupança", "Savings rate", "Tasa de ahorro"], ["Concentração de renda", "Income concentration", "Concentración de ingresos"], ["Reserva de emergência", "Emergency reserve", "Reserva de emergencia"], ["Patrimônio líquido", "Net worth", "Patrimonio neto"], ["Filtros avançados", "Advanced filters", "Filtros avanzados"], ["Expandir / recolher filtros", "Expand / collapse filters", "Expandir / contraer filtros"], ["Ano completo", "Full year", "Año completo"], ["Como está sua vida financeira, o que mudou e qual é o próximo passo?", "How are your finances, what changed and what is the next step?", "¿Cómo están tus finanzas, qué cambió y cuál es el próximo paso?"],["Resultado, composição e caixa • filtros independentes; pessoa inicial herdada do painel", "Results, composition and cash flow • independent filters; initial person type inherited from the dashboard", "Resultado, composición y caja • filtros independientes; tipo de persona inicial heredado del panel"], ["Resumo atualizado com os dados atuais do aplicativo.", "Summary updated with the current app data.", "Resumen actualizado con los datos actuales de la aplicación."], ["Atenção: o saldo previsto do período está negativo.", "Warning: the planned balance for the period is negative.", "Atención: el saldo previsto del período es negativo."], ["Saldos acumulados N/D para filtros de conteúdo. Limpe os filtros para avaliar o caixa.", "Cumulative balances are N/A with content filters. Clear the filters to assess cash flow.", "Saldos acumulados N/D con filtros de contenido. Borra los filtros para evaluar la caja."], ["Verde: receitas · Rosa: saídas (despesas e investimentos). Percentual = (mês atual − anterior) ÷ |anterior| × 100. N/D para base zero, mês parcial ou histórico insuficiente; não há linha ligando intervalos sem base.", "Green: income · Pink: outflows (expenses and investments). Percentage = (current month − previous month) ÷ |previous month| × 100. N/A for a zero baseline, partial month or insufficient history; intervals without a baseline are not connected by a line.", "Verde: ingresos · Rosa: salidas (gastos e inversiones). Porcentaje = (mes actual − anterior) ÷ |anterior| × 100. N/D para base cero, mes parcial o historial insuficiente; no se conectan intervalos sin base."],
[
"Idioma",
"Language",
"Idioma"
],
[
"Português (Brasil)",
"Português (Brasil)",
"Português (Brasil)"
],
[
"Menu principal",
"Main menu",
"Menú principal"
],
[
"Ações e ferramentas",
"Actions and tools",
"Acciones y herramientas"
],
[
"Segurança",
"Security",
"Seguridad"
],
[
"Ajuda e informações",
"Help and information",
"Ayuda e información"
],
[
"Ajuda",
"Help",
"Ayuda"
],
[
"Menu",
"Menu",
"Menú"
],
[
"Navegação",
"Navigation",
"Navegación"
],
[
"Navegação principal",
"Main navigation",
"Navegación principal"
],
[
"Navegação do aplicativo",
"App navigation",
"Navegación de la aplicación"
],
[
"Gestão financeira",
"Financial management",
"Gestión financiera"
],
[
"Financeiro",
"Finance",
"Finanzas"
],
[
"Planejamento",
"Planning",
"Planificación"
],
[
"Painel Gerencial",
"Management dashboard",
"Panel de gestión"
],
[
"Painel executivo",
"Executive dashboard",
"Panel ejecutivo"
],
[
"Resumo Financeiro",
"Financial summary",
"Resumen financiero"
],
[
"Resumo do período.",
"Period summary.",
"Resumen del período."
],
[
"Aqui está o resumo das suas finanças.",
"Here is your financial summary.",
"Este es tu resumen financiero."
],
[
"Novo lançamento",
"New transaction",
"Nuevo movimiento"
],
[
"Novo Lançamento",
"New transaction",
"Nuevo movimiento"
],
[
"Lançamento rápido",
"Quick transaction",
"Movimiento rápido"
],
[
"Lançamento Rápido",
"Quick transaction",
"Movimiento rápido"
],
[
"Novo",
"New",
"Nuevo"
],
[
"Lançamentos",
"Transactions",
"Movimientos"
],
[
"Lançamentos, Rúbricas e Sub-Itens",
"Transactions, categories and subitems",
"Movimientos, categorías y subcategorías"
],
[
"Lançamentos do recorte (detalhamento)",
"Transactions in this selection (details)",
"Movimientos de esta selección (detalle)"
],
[
"Lançamentos em cartões no celular",
"Transaction cards on mobile",
"Tarjetas de movimientos en el móvil"
],
[
"Cadastros",
"Reference data",
"Datos de referencia"
],
[
"Cadastros e rubricas",
"Reference data and categories",
"Datos de referencia y categorías"
],
[
"Gerenciar cadastros",
"Manage reference data",
"Gestionar datos de referencia"
],
[
"Cadastro",
"Record",
"Registro"
],
[
"Nova rubrica",
"New category",
"Nueva categoría"
],
[
"Novo subitem",
"New subitem",
"Nueva subcategoría"
],
[
"NOVA RUBRICA",
"NEW CATEGORY",
"NUEVA CATEGORÍA"
],
[
"NOVO SUB-ITEM",
"NEW SUBITEM",
"NUEVA SUBCATEGORÍA"
],
[
"Rubrica",
"Category",
"Categoría"
],
[
"Rúbrica",
"Category",
"Categoría"
],
[
"Rubricas",
"Categories",
"Categorías"
],
[
"Rubrica (opcional)",
"Category (optional)",
"Categoría (opcional)"
],
[
"Sub-Item",
"Subitem",
"Subcategoría"
],
[
"Subitem",
"Subitem",
"Subcategoría"
],
[
"Subitens",
"Subitems",
"Subcategorías"
],
[
"Sub-Item (opcional)",
"Subitem (optional)",
"Subcategoría (opcional)"
],
[
"Descrição",
"Description",
"Descripción"
],
[
"Observação",
"Notes",
"Observaciones"
],
[
"Observações",
"Notes",
"Observaciones"
],
[
"Observações...",
"Notes…",
"Observaciones…"
],
[
"Obs...",
"Notes…",
"Observaciones…"
],
[
"Opcional — Sem descrição",
"Optional — No description",
"Opcional — Sin descripción"
],
[
"Ex: Aluguel, Luz...",
"E.g. Rent, electricity…",
"Ej.: Alquiler, electricidad…"
],
[
"Sem descrição",
"No description",
"Sin descripción"
],
[
"Sem rubrica",
"No category",
"Sin categoría"
],
[
"Sem categoria",
"No category",
"Sin categoría"
],
[
"Sem subitem",
"No subitem",
"Sin subcategoría"
],
[
"Nome atual",
"Current name",
"Nombre actual"
],
[
"Unificar com",
"Merge with",
"Unificar con"
],
[
"Unificar",
"Merge",
"Unificar"
],
[
"Renomear",
"Rename",
"Renombrar"
],
[
"Excluir",
"Delete",
"Eliminar"
],
[
"Corrija nomes sem apagar os lançamentos. Excluir é permitido apenas quando o cadastro não estiver em uso.",
"Correct names without deleting transactions. A reference item can only be deleted when it is not in use.",
"Corrige los nombres sin borrar movimientos. Solo se puede eliminar un registro de referencia cuando no esté en uso."
],
[
"Os lançamentos do nome atual passarão a usar o nome escolhido acima.",
"Transactions with the current name will use the name selected above.",
"Los movimientos con el nombre actual pasarán a usar el nombre elegido arriba."
],
[
"Tipo",
"Type",
"Tipo"
],
[
"Tipo de pessoa",
"Person type",
"Tipo de persona"
],
[
"Pessoa física",
"Individual",
"Persona física"
],
[
"Pessoa jurídica",
"Business",
"Persona jurídica"
],
[
"Receita",
"Income",
"Ingreso"
],
[
"Receitas",
"Income",
"Ingresos"
],
[
"Despesa",
"Expense",
"Gasto"
],
[
"Despesas",
"Expenses",
"Gastos"
],
[
"Investimento",
"Investment",
"Inversión"
],
[
"Investimentos",
"Investments",
"Inversiones"
],
[
"Recebido",
"Received",
"Recibido"
],
[
"Recebidas",
"Received",
"Recibidos"
],
[
"Pago",
"Paid",
"Pagado"
],
[
"Pagas",
"Paid",
"Pagados"
],
[
"Não Recebido",
"Not received",
"No recibido"
],
[
"Pendente",
"Pending",
"Pendiente"
],
[
"A Vencer",
"Due",
"Por vencer"
],
[
"Vencido",
"Overdue",
"Vencido"
],
[
"Atrasados",
"Overdue",
"Atrasados"
],
[
"Situação",
"Situation",
"Situación"
],
[
"Status",
"Status",
"Estado"
],
[
"Valor",
"Amount",
"Importe"
],
[
"Valor (R$)",
"Amount (BRL)",
"Importe (BRL)"
],
[
"Valor mínimo (R$)",
"Minimum amount (BRL)",
"Importe mínimo (BRL)"
],
[
"Valor máximo (R$)",
"Maximum amount (BRL)",
"Importe máximo (BRL)"
],
[
"Sem mínimo",
"No minimum",
"Sin mínimo"
],
[
"Sem máximo",
"No maximum",
"Sin máximo"
],
[
"Data",
"Date",
"Fecha"
],
[
"DT VCTO",
"DUE DATE",
"VENCIMIENTO"
],
[
"Dt Pg",
"Payment date",
"Fecha de pago"
],
[
"Data do Vencimento",
"Due date",
"Fecha de vencimiento"
],
[
"Data do Pg / Recebimento",
"Payment / receipt date",
"Fecha de pago / cobro"
],
[
"Vencimento",
"Due date",
"Vencimiento"
],
[
"Pagamento",
"Payment",
"Pago"
],
[
"Vencimento Início",
"First due date",
"Vencimiento inicial"
],
[
"Vencimento Fim",
"Last due date",
"Vencimiento final"
],
[
"Ano",
"Year",
"Año"
],
[
"Mês",
"Month",
"Mes"
],
[
"Hoje",
"Today",
"Hoy"
],
[
"Este mês",
"This month",
"Este mes"
],
[
"Mês anterior",
"Previous month",
"Mes anterior"
],
[
"Mês Anterior",
"Previous month",
"Mes anterior"
],
[
"Mês posterior",
"Next month",
"Mes siguiente"
],
[
"Próximo mês",
"Next month",
"Próximo mes"
],
[
"Últimos 7 dias",
"Last 7 days",
"Últimos 7 días"
],
[
"7 dias",
"7 days",
"7 días"
],
[
"Trimestre",
"Quarter",
"Trimestre"
],
[
"Semestre",
"Half year",
"Semestre"
],
[
"Mesmo período do ano passado",
"Same period last year",
"Mismo período del año pasado"
],
[
"Período início",
"Period start",
"Inicio del período"
],
[
"Período fim",
"Period end",
"Fin del período"
],
[
"Período anterior",
"Previous period",
"Período anterior"
],
[
"Período atual",
"Current period",
"Período actual"
],
[
"Período rápido",
"Quick period",
"Período rápido"
],
[
"Período: conforme filtros selecionados",
"Period: according to the selected filters",
"Período: según los filtros seleccionados"
],
[
"Defina o período e os critérios",
"Set the period and criteria",
"Define el período y los criterios"
],
[
"Dom",
"Sun",
"Dom"
],
[
"Seg",
"Mon",
"Lun"
],
[
"Ter",
"Tue",
"Mar"
],
[
"Qua",
"Wed",
"Mié"
],
[
"Qui",
"Thu",
"Jue"
],
[
"Sex",
"Fri",
"Vie"
],
[
"Sáb",
"Sat",
"Sáb"
],
[
"Janeiro",
"January",
"Enero"
],
[
"Fevereiro",
"February",
"Febrero"
],
[
"Março",
"March",
"Marzo"
],
[
"Abril",
"April",
"Abril"
],
[
"Maio",
"May",
"Mayo"
],
[
"Junho",
"June",
"Junio"
],
[
"Julho",
"July",
"Julio"
],
[
"Agosto",
"August",
"Agosto"
],
[
"Setembro",
"September",
"Septiembre"
],
[
"Outubro",
"October",
"Octubre"
],
[
"Novembro",
"November",
"Noviembre"
],
[
"Dezembro",
"December",
"Diciembre"
],
[
"Filtros",
"Filters",
"Filtros"
],
[
"Filtrar",
"Filter",
"Filtrar"
],
[
"Filtrar por Tipo",
"Filter by type",
"Filtrar por tipo"
],
[
"Filtrar por tipo",
"Filter by type",
"Filtrar por tipo"
],
[
"Filtrar Descrição",
"Filter description",
"Filtrar descripción"
],
[
"Filtrar descrição...",
"Filter description…",
"Filtrar descripción…"
],
[
"Filtros dos gráficos",
"Chart filters",
"Filtros de gráficos"
],
[
"Filtros da análise",
"Analysis filters",
"Filtros del análisis"
],
[
"Filtros de lançamentos",
"Transaction filters",
"Filtros de movimientos"
],
[
"Filtros rápidos",
"Quick filters",
"Filtros rápidos"
],
[
"Pesquisar Rubrica",
"Search categories",
"Buscar categorías"
],
[
"Pesquisar Sub-Item",
"Search subitems",
"Buscar subcategorías"
],
[
"Pesquisar rubrica...",
"Search categories…",
"Buscar categorías…"
],
[
"Pesquisar sub-item...",
"Search subitems…",
"Buscar subcategorías…"
],
[
"Todos",
"All",
"Todos"
],
[
"Todas",
"All",
"Todas"
],
[
"Todos os Tipos",
"All types",
"Todos los tipos"
],
[
"Todos os tipos",
"All types",
"Todos los tipos"
],
[
"Todos os status",
"All statuses",
"Todos los estados"
],
[
"Todas as Rubricas",
"All categories",
"Todas las categorías"
],
[
"Todos os Sub-Itens",
"All subitems",
"Todas las subcategorías"
],
[
"Todas as ações",
"All actions",
"Todas las acciones"
],
[
"Somente receitas",
"Income only",
"Solo ingresos"
],
[
"Somente despesas",
"Expenses only",
"Solo gastos"
],
[
"Aplicar",
"Apply",
"Aplicar"
],
[
"Aplicar filtros",
"Apply filters",
"Aplicar filtros"
],
[
"Limpar",
"Clear",
"Limpiar"
],
[
"Limpar filtros",
"Clear filters",
"Limpiar filtros"
],
[
"Limpar filtro",
"Clear filter",
"Limpiar filtro"
],
[
"Refine os lançamentos por tipo, rubrica, sub-item, descrição ou período.",
"Refine transactions by type, category, subitem, description or period.",
"Filtra movimientos por tipo, categoría, subcategoría, descripción o período."
],
[
"Valores conforme os filtros selecionados",
"Amounts according to the selected filters",
"Importes según los filtros seleccionados"
],
[
"Deslize a tabela para ver todas as colunas",
"Scroll the table to see every column",
"Desliza la tabla para ver todas las columnas"
],
[
"Visões salvas…",
"Saved views…",
"Vistas guardadas…"
],
[
"Salvar visão",
"Save view",
"Guardar vista"
],
[
"Excluir visão",
"Delete view",
"Eliminar vista"
],
[
"Excluir a visão selecionada",
"Delete the selected view",
"Eliminar la vista seleccionada"
],
[
"Salvar",
"Save",
"Guardar"
],
[
"Salvar alterações",
"Save changes",
"Guardar cambios"
],
[
"Salvar Alterações",
"Save changes",
"Guardar cambios"
],
[
"Cancelar",
"Cancel",
"Cancelar"
],
[
"Fechar",
"Close",
"Cerrar"
],
[
"Voltar",
"Back",
"Volver"
],
[
"Atualizar",
"Refresh",
"Actualizar"
],
[
"Continuar",
"Continue",
"Continuar"
],
[
"Sim",
"Yes",
"Sí"
],
[
"Não",
"No",
"No"
],
[
"Ações",
"Actions",
"Acciones"
],
[
"Ações rápidas",
"Quick actions",
"Acciones rápidas"
],
[
"Ação principal",
"Main action",
"Acción principal"
],
[
"Mais",
"More",
"Más"
],
[
"Mais ações",
"More actions",
"Más acciones"
],
[
"Mais opções",
"More options",
"Más opciones"
],
[
"Ferramentas",
"Tools",
"Herramientas"
],
[
"Análises",
"Analysis",
"Análisis"
],
[
"Gráficos",
"Charts",
"Gráficos"
],
[
"Gráficos evolutivos",
"Trend charts",
"Gráficos de evolución"
],
[
"Gráficos Evolutivos",
"Trend charts",
"Gráficos de evolución"
],
[
"Gráficos e Evoluções",
"Charts and trends",
"Gráficos y evolución"
],
[
"Gráficos do período",
"Period charts",
"Gráficos del período"
],
[
"Gráficos e análises",
"Charts and analysis",
"Gráficos y análisis"
],
[
"Gráficos Evolutivos e Análise Comparativa Individual",
"Trend charts and individual comparative analysis",
"Gráficos de evolución y análisis comparativo individual"
],
[
"Tipo de gráfico",
"Chart type",
"Tipo de gráfico"
],
[
"Padrão (original)",
"Default (original)",
"Predeterminado (original)"
],
[
"Linhas",
"Lines",
"Líneas"
],
[
"Áreas",
"Areas",
"Áreas"
],
[
"Colunas",
"Columns",
"Columnas"
],
[
"Barras horizontais",
"Horizontal bars",
"Barras horizontales"
],
[
"Pizza (circular)",
"Pie chart",
"Gráfico circular"
],
[
"Rosca",
"Doughnut",
"Anillo"
],
[
"Dispersão",
"Scatter",
"Dispersión"
],
[
"Série",
"Series",
"Serie"
],
[
"Eixo X",
"X axis",
"Eje X"
],
[
"Eixo Y",
"Y axis",
"Eje Y"
],
[
"Ver pontos e lançamentos",
"View points and transactions",
"Ver puntos y movimientos"
],
[
"Recolher detalhes",
"Collapse details",
"Ocultar detalles"
],
[
"Clique em uma barra, ponto ou fatia para abrir os lançamentos.",
"Click a bar, point or slice to view the transactions.",
"Pulsa una barra, un punto o un sector para ver los movimientos."
],
[
"Clique em uma rubrica para abrir as descrições e os lançamentos.",
"Click a category to view descriptions and transactions.",
"Pulsa una categoría para ver las descripciones y movimientos."
],
[
"Evolução das Receitas",
"Income trend",
"Evolución de ingresos"
],
[
"Evolução das Despesas",
"Expense trend",
"Evolución de gastos"
],
[
"Receitas por Rubrica",
"Income by category",
"Ingresos por categoría"
],
[
"Despesas por Rubricas",
"Expenses by category",
"Gastos por categoría"
],
[
"Despesas por Descrição",
"Expenses by description",
"Gastos por descripción"
],
[
"Distribuição por Rubrica",
"Distribution by category",
"Distribución por categoría"
],
[
"Evolução Temporal",
"Trend over time",
"Evolución temporal"
],
[
"Comparar receitas x despesas",
"Compare income and expenses",
"Comparar ingresos y gastos"
],
[
"Comparação",
"Comparison",
"Comparación"
],
[
"Comparativo Mês Anterior X Mês Atual",
"Previous month vs current month",
"Mes anterior frente al actual"
],
[
"Comparação entre o mês anterior e o mês atual",
"Comparison of the previous and current month",
"Comparación del mes anterior con el actual"
],
[
"Sem comparação",
"No comparison",
"Sin comparación"
],
[
"Gerar gráfico",
"Generate chart",
"Generar gráfico"
],
[
"Gerar análise",
"Generate analysis",
"Generar análisis"
],
[
"Mostrar gráficos",
"Show charts",
"Mostrar gráficos"
],
[
"Ocultar",
"Hide",
"Ocultar"
],
[
"Mostrar",
"Show",
"Mostrar"
],
[
"Mostrar valores",
"Show amounts",
"Mostrar importes"
],
[
"Ocultar valores",
"Hide amounts",
"Ocultar importes"
],
[
"Total de receitas de cada mês. Seis meses até o fim do período selecionado, incluindo meses sem registros.",
"Monthly income totals. Six months through the end of the selected period, including months with no records.",
"Ingresos totales por mes. Seis meses hasta el final del período seleccionado, incluidos meses sin registros."
],
[
"Total de despesas de cada mês. Seis meses até o fim do período selecionado, incluindo meses sem registros.",
"Monthly expense totals. Six months through the end of the selected period, including months with no records.",
"Gastos totales por mes. Seis meses hasta el final del período seleccionado, incluidos meses sin registros."
],
[
"Receitas previstas nos lançamentos filtrados.",
"Planned income in the filtered transactions.",
"Ingresos previstos en los movimientos filtrados."
],
[
"Despesas previstas nos lançamentos filtrados.",
"Planned expenses in the filtered transactions.",
"Gastos previstos en los movimientos filtrados."
],
[
"Análise do mês de receitas e despesas por rubrica e evolução",
"Monthly analysis of income and expenses by category and trend",
"Análisis mensual de ingresos y gastos por categoría y evolución"
],
[
"Receitas por Rubrica (clique na barra para abrir lançamentos)",
"Income by category (click a bar to view transactions)",
"Ingresos por categoría (pulsa una barra para ver movimientos)"
],
[
"Despesas por Rubricas (clique na barra para abrir lançamentos)",
"Expenses by category (click a bar to view transactions)",
"Gastos por categoría (pulsa una barra para ver movimientos)"
],
[
"Cascata financeira",
"Financial waterfall",
"Cascada financiera"
],
[
"Ranking de rubricas — despesas",
"Expense category ranking",
"Clasificación de categorías de gastos"
],
[
"Mapa de calor — despesas por dia do mês",
"Heatmap — expenses by day of month",
"Mapa de calor — gastos por día del mes"
],
[
"Vencidos por faixa de atraso",
"Overdue amounts by age",
"Importes vencidos por antigüedad"
],
[
"Últimos 12 meses — receitas, despesas e saldo",
"Last 12 months — income, expenses and balance",
"Últimos 12 meses — ingresos, gastos y saldo"
],
[
"Maiores despesas",
"Largest expenses",
"Mayores gastos"
],
[
"Menores despesas",
"Smallest expenses",
"Menores gastos"
],
[
"Acumulado",
"Cumulative",
"Acumulado"
],
[
"Saldo",
"Balance",
"Saldo"
],
[
"Saldo Líquido",
"Net balance",
"Saldo neto"
],
[
"Saldo previsto",
"Planned balance",
"Saldo previsto"
],
[
"Resultado do período",
"Period result",
"Resultado del período"
],
[
"Resultado previsto do período",
"Planned period result",
"Resultado previsto del período"
],
[
"Resultado líquido previsto",
"Planned net result",
"Resultado neto previsto"
],
[
"Receitas previstas",
"Planned income",
"Ingresos previstos"
],
[
"Receitas recebidas",
"Received income",
"Ingresos recibidos"
],
[
"Receitas não recebidas",
"Unreceived income",
"Ingresos no recibidos"
],
[
"Receitas cadastradas",
"Registered income",
"Ingresos registrados"
],
[
"Despesas cadastradas",
"Registered expenses",
"Gastos registrados"
],
[
"Despesas pagas",
"Paid expenses",
"Gastos pagados"
],
[
"Despesas a vencer",
"Expenses due",
"Gastos por vencer"
],
[
"Despesas vencidas",
"Overdue expenses",
"Gastos vencidos"
],
[
"Total Pendente",
"Pending total",
"Total pendiente"
],
[
"Total de Receitas",
"Total income",
"Ingresos totales"
],
[
"Total de Despesas",
"Total expenses",
"Gastos totales"
],
[
"Receitas e despesas",
"Income and expenses",
"Ingresos y gastos"
],
[
"Prev de Receita",
"Planned income",
"Ingresos previstos"
],
[
"Rec Recebidas",
"Received income",
"Ingresos recibidos"
],
[
"Investimento mês",
"Monthly investment",
"Inversión del mes"
],
[
"Comprometimento previsto",
"Planned commitment ratio",
"Compromiso previsto"
],
[
"Margem prevista do período",
"Planned period margin",
"Margen previsto del período"
],
[
"Situação financeira controlada.",
"Financial situation under control.",
"Situación financiera controlada."
],
[
"Controlada",
"Under control",
"Controlada"
],
[
"Atenção",
"Attention",
"Atención"
],
[
"Atenção: há valores a vencer",
"Attention: amounts are coming due",
"Atención: hay importes por vencer"
],
[
"Atenção dcto vencendo hoje",
"Attention: payment due today",
"Atención: pago con vencimiento hoy"
],
[
"Atenção dcto vencido",
"Attention: overdue payment",
"Atención: pago vencido"
],
[
"Mostrar Painel Gerencial",
"Show management dashboard",
"Mostrar panel de gestión"
],
[
"Mostrar painel",
"Show dashboard",
"Mostrar panel"
],
[
"Ocultar painel",
"Hide dashboard",
"Ocultar panel"
],
[
"Mostrar resumo",
"Show summary",
"Mostrar resumen"
],
[
"Valores ocultos. Confirme sua senha em Mostrar resumo para visualizar.",
"Amounts hidden. Confirm your password under Show summary to view them.",
"Importes ocultos. Confirma tu contraseña en Mostrar resumen para verlos."
],
[
"Resumo financeiro do mês",
"Monthly financial summary",
"Resumen financiero del mes"
],
[
"Resumo financeiro no celular",
"Financial summary on mobile",
"Resumen financiero en el móvil"
],
[
"Resumo Executivo — Total de Receitas x Total de Despesas",
"Executive summary — total income vs total expenses",
"Resumen ejecutivo — ingresos totales frente a gastos totales"
],
[
"Calendário",
"Calendar",
"Calendario"
],
[
"Calendário Financeiro",
"Financial calendar",
"Calendario financiero"
],
[
"Calendário financeiro",
"Financial calendar",
"Calendario financiero"
],
[
"Selecione um dia.",
"Select a day.",
"Selecciona un día."
],
[
"Toque em um dia para ver os lançamentos",
"Tap a day to view transactions",
"Pulsa un día para ver los movimientos"
],
[
"Calculadora",
"Calculator",
"Calculadora"
],
[
"Calculadora financeira",
"Financial calculator",
"Calculadora financiera"
],
[
"Visor da calculadora",
"Calculator display",
"Pantalla de la calculadora"
],
[
"Operações financeiras e porcentagem",
"Financial operations and percentages",
"Operaciones financieras y porcentajes"
],
[
"calcula a porcentagem do valor em operação.",
"calculates the percentage of the current value.",
"calcula el porcentaje del valor en la operación."
],
[
"Relatórios",
"Reports",
"Informes"
],
[
"Relatório",
"Report",
"Informe"
],
[
"Relatório mensal",
"Monthly report",
"Informe mensual"
],
[
"Relatório Mensal",
"Monthly report",
"Informe mensual"
],
[
"Relatório completo",
"Full report",
"Informe completo"
],
[
"Relatório financeiro",
"Financial report",
"Informe financiero"
],
[
"Relatório Gerencial",
"Management report",
"Informe de gestión"
],
[
"de Planejamento Financeiro",
"of Planejamento Financeiro",
"de Planejamento Financeiro"
],
[
"Relatório Gerencial de Planejamento Financeiro",
"Planejamento Financeiro management report",
"Informe de gestión de Planejamento Financeiro"
],
[
"RELATÓRIO GRÁFICO FINANCEIRO",
"FINANCIAL CHART REPORT",
"INFORME GRÁFICO FINANCIERO"
],
[
"RELATÓRIO FINANCEIRO MES - DESPESAS E RECEITAS",
"MONTHLY FINANCIAL REPORT — EXPENSES AND INCOME",
"INFORME FINANCIERO MENSUAL — GASTOS E INGRESOS"
],
[
"Incluir no relatório",
"Include in report",
"Incluir en el informe"
],
[
"Selecionar tudo",
"Select all",
"Seleccionar todo"
],
[
"Desmarcar tudo",
"Clear selection",
"Desmarcar todo"
],
[
"Pré-visualizar",
"Preview",
"Vista previa"
],
[
"Gerar PDF",
"Generate PDF",
"Generar PDF"
],
[
"Imprimir",
"Print",
"Imprimir"
],
[
"Salvar em PDF",
"Save as PDF",
"Guardar como PDF"
],
[
"Imprimir / Salvar PDF",
"Print / Save PDF",
"Imprimir / Guardar PDF"
],
[
"Imprimir / salvar PDF",
"Print / Save PDF",
"Imprimir / Guardar PDF"
],
[
"Fechar relatório",
"Close report",
"Cerrar informe"
],
[
"Salvar estas preferências para os próximos relatórios",
"Save these preferences for future reports",
"Guardar estas preferencias para futuros informes"
],
[
"Escolha o conteúdo desta exportação. Os dados, cálculos e telas do sistema são preservados.",
"Choose the contents of this export. App data, calculations and screens are preserved.",
"Elige el contenido de esta exportación. Se conservan los datos, cálculos y pantallas del sistema."
],
[
"Selecione os itens e pré-visualize antes de exportar.",
"Select items and preview before exporting.",
"Selecciona los elementos y revisa la vista previa antes de exportar."
],
[
"Selecione ao menos um conteúdo para gerar o relatório.",
"Select at least one item to generate the report.",
"Selecciona al menos un elemento para generar el informe."
],
[
"Seleção alterada. Clique em Pré-visualizar para conferir.",
"Selection changed. Click Preview to review it.",
"Selección modificada. Pulsa Vista previa para revisarla."
],
[
"Prévia atualizada abaixo. Gerar PDF abre a impressão: escolha Salvar como PDF.",
"Preview updated below. Generate PDF opens printing: choose Save as PDF.",
"Vista previa actualizada abajo. Generar PDF abre la impresión: elige Guardar como PDF."
],
[
"Dados de emissão",
"Issue details",
"Datos de emisión"
],
[
"Rodapé",
"Footer",
"Pie de página"
],
[
"Conteúdo",
"Content",
"Contenido"
],
[
"Campo",
"Field",
"Campo"
],
[
"Tabela",
"Table",
"Tabla"
],
[
"Resumo executivo",
"Executive summary",
"Resumen ejecutivo"
],
[
"Composição financeira do período",
"Period financial breakdown",
"Composición financiera del período"
],
[
"Despesas pendentes (a vencer e vencidas)",
"Outstanding expenses (due and overdue)",
"Gastos pendientes (por vencer y vencidos)"
],
[
"Situação financeira do período",
"Period financial situation",
"Situación financiera del período"
],
[
"Indicador",
"Indicator",
"Indicador"
],
[
"Indicadores",
"Indicators",
"Indicadores"
],
[
"Confidencial",
"Confidential",
"Confidencial"
],
[
"Uso interno",
"Internal use",
"Uso interno"
],
[
"Fluxo de caixa",
"Cash flow",
"Flujo de caja"
],
[
"Fluxo de caixa por data",
"Cash flow by date",
"Flujo de caja por fecha"
],
[
"Fluxo de caixa — recorte filtrado",
"Cash flow — filtered selection",
"Flujo de caja — selección filtrada"
],
[
"Relatório de Fluxo de Caixa",
"Cash flow report",
"Informe de flujo de caja"
],
[
"Movimentação do período",
"Period movements",
"Movimientos del período"
],
[
"Saídas por rubrica",
"Outflows by category",
"Salidas por categoría"
],
[
"Fluxo por data",
"Flow by date",
"Flujo por fecha"
],
[
"Lançamentos do período",
"Period transactions",
"Movimientos del período"
],
[
"Resultado do dia",
"Daily result",
"Resultado del día"
],
[
"Previsão dos próximos 30 dias",
"Next 30 days forecast",
"Previsión de los próximos 30 días"
],
[
"Visão consolidada do banco e projeção dos próximos 30 dias.",
"Consolidated database view and next 30 days projection.",
"Vista consolidada de la base de datos y proyección de los próximos 30 días."
],
[
"Histórico",
"History",
"Historial"
],
[
"Histórico de alterações",
"Change history",
"Historial de cambios"
],
[
"Lixeira",
"Trash",
"Papelera"
],
[
"Lixeira e recuperação",
"Trash and recovery",
"Papelera y recuperación"
],
[
"Restaurar",
"Restore",
"Restaurar"
],
[
"Recuperar",
"Recover",
"Recuperar"
],
[
"Backup",
"Backup",
"Copia de seguridad"
],
[
"Fazer Backup dos Dados",
"Back up data",
"Crear copia de seguridad"
],
[
"Fazer backup agora",
"Back up now",
"Crear copia ahora"
],
[
"Backup concluído",
"Backup completed",
"Copia de seguridad completada"
],
[
"Restaurar Backup",
"Restore backup",
"Restaurar copia de seguridad"
],
[
"Continuar com a Restauração",
"Continue restoration",
"Continuar restauración"
],
[
"Importante: faça um backup",
"Important: make a backup",
"Importante: crea una copia de seguridad"
],
[
"ATENÇÃO: Para a segurança do sistema, faça um backup dos dados atuais.",
"WARNING: back up current data to protect the system.",
"ATENCIÓN: crea una copia de los datos actuales para proteger el sistema."
],
[
"O backup dos dados atuais foi concluído com sucesso. Deseja continuar com a restauração?",
"The current data was backed up successfully. Continue with restoration?",
"La copia de los datos actuales se completó. ¿Quieres continuar con la restauración?"
],
[
"Importar Excel",
"Import Excel",
"Importar Excel"
],
[
"Importar e Atualizar dados via Excel",
"Import and update data with Excel",
"Importar y actualizar datos con Excel"
],
[
"Exportar CSV",
"Export CSV",
"Exportar CSV"
],
[
"Exportar Excel (DB)",
"Export Excel (DB)",
"Exportar Excel (BD)"
],
[
"Exportar PDF",
"Export PDF",
"Exportar PDF"
],
[
"Exportar Banco de Dados Excel com IDs Relacionais",
"Export Excel database with relational IDs",
"Exportar base de datos Excel con identificadores relacionales"
],
[
"Exportar os lançamentos financeiros para um arquivo CSV.",
"Export financial transactions to a CSV file.",
"Exportar movimientos financieros a un archivo CSV."
],
[
"Exportar o banco de dados completo para Excel, incluindo IDs e tabelas de referência.",
"Export the full database to Excel, including IDs and reference tables.",
"Exportar la base de datos completa a Excel, incluidos identificadores y tablas de referencia."
],
[
"Importar e atualizar lançamentos a partir de uma planilha Excel. Faça um Backup antes da importação.",
"Import and update transactions from Excel. Make a backup before importing.",
"Importar y actualizar movimientos desde Excel. Crea una copia de seguridad antes de importar."
],
[
"Restaurar os dados a partir de um arquivo de Backup salvo anteriormente.",
"Restore data from a previously saved backup.",
"Restaurar datos desde una copia de seguridad guardada previamente."
],
[
"Criar uma cópia de segurança dos dados para preservação e recuperação futura.",
"Create a backup for preservation and future recovery.",
"Crear una copia de seguridad para conservar y recuperar los datos."
],
[
"Segurança e Acesso",
"Security and access",
"Seguridad y acceso"
],
[
"Segurança e acesso",
"Security and access",
"Seguridad y acceso"
],
[
"Segurança do Banco",
"Database security",
"Seguridad de la base de datos"
],
[
"Proteção e acesso",
"Protection and access",
"Protección y acceso"
],
[
"Acesso protegido",
"Protected access",
"Acceso protegido"
],
[
"Configuração inicial obrigatória",
"Required initial setup",
"Configuración inicial obligatoria"
],
[
"Configurar proteção por senha e recuperação",
"Configure password protection and recovery",
"Configurar protección con contraseña y recuperación"
],
[
"Cadastre o e-mail de recuperação e a senha que será exigida para abrir o sistema.",
"Set the recovery email and the password required to open the app.",
"Registra el correo de recuperación y la contraseña para abrir la aplicación."
],
[
"Salvar e ativar proteção",
"Save and enable protection",
"Guardar y activar protección"
],
[
"Digite sua senha",
"Enter your password",
"Introduce tu contraseña"
],
[
"Digite sua senha para abrir a aplicação.",
"Enter your password to open the app.",
"Introduce tu contraseña para abrir la aplicación."
],
[
"Digite a senha de abertura do projeto.",
"Enter the project access password.",
"Introduce la contraseña de acceso al proyecto."
],
[
"Digite a senha do Planejamento Financeiro",
"Enter your Planejamento Financeiro password",
"Introduce tu contraseña de Planejamento Financeiro"
],
[
"Senha do Planejamento Financeiro",
"Planejamento Financeiro password",
"Contraseña de Planejamento Financeiro"
],
[
"Senha do projeto",
"Project password",
"Contraseña del proyecto"
],
[
"Senha de acesso",
"Access password",
"Contraseña de acceso"
],
[
"Senha atual",
"Current password",
"Contraseña actual"
],
[
"Nova senha",
"New password",
"Nueva contraseña"
],
[
"Confirmar senha",
"Confirm password",
"Confirmar contraseña"
],
[
"Confirmar nova senha",
"Confirm new password",
"Confirmar nueva contraseña"
],
[
"Repita a nova senha",
"Repeat the new password",
"Repite la nueva contraseña"
],
[
"Mínimo de 6 caracteres",
"At least 6 characters",
"Mínimo de 6 caracteres"
],
[
"Esqueci minha senha",
"Forgot password",
"Olvidé mi contraseña"
],
[
"Recuperar senha",
"Recover password",
"Recuperar contraseña"
],
[
"Redefinir senha",
"Reset password",
"Restablecer contraseña"
],
[
"Salvar nova senha",
"Save new password",
"Guardar nueva contraseña"
],
[
"Senha incorreta. Tente novamente.",
"Incorrect password. Try again.",
"Contraseña incorrecta. Inténtalo de nuevo."
],
[
"Configure a senha em Segurança e Acesso.",
"Set a password under Security and access.",
"Configura una contraseña en Seguridad y acceso."
],
[
"Não foi possível validar.",
"Validation failed.",
"No se pudo validar."
],
[
"E-mail de recuperação",
"Recovery email",
"Correo de recuperación"
],
[
"Recuperação por e-mail:",
"Email recovery:",
"Recuperación por correo:"
],
[
"Enviar código",
"Send code",
"Enviar código"
],
[
"Código recebido",
"Received code",
"Código recibido"
],
[
"Informe o e-mail cadastrado. Um código de verificação será enviado para esse endereço.",
"Enter your registered email. A verification code will be sent to that address.",
"Introduce el correo registrado. Se enviará un código de verificación a esa dirección."
],
[
"Atualize senha, e-mail e recuperação.",
"Update your password, email and recovery options.",
"Actualiza la contraseña, el correo y la recuperación."
],
[
"Configurações avançadas de recuperação",
"Advanced recovery settings",
"Configuración avanzada de recuperación"
],
[
"Confirmação de Administrador",
"Administrator confirmation",
"Confirmación de administrador"
],
[
"Confirmar Administrador",
"Confirm administrator",
"Confirmar administrador"
],
[
"Administrador",
"Administrator",
"Administrador"
],
[
"Usuário",
"User",
"Usuario"
],
[
"Perfil atual",
"Current role",
"Perfil actual"
],
[
"Perfil de acesso",
"Access role",
"Perfil de acceso"
],
[
"Nome do usuário",
"User name",
"Nombre de usuario"
],
[
"Nome do usuário — Cadastrar nome",
"User name — Register name",
"Nombre de usuario — Registrar nombre"
],
[
"Como gostaria de ser chamado?",
"What would you like to be called?",
"¿Cómo quieres que te llamemos?"
],
[
"Digite seu nome",
"Enter your name",
"Introduce tu nombre"
],
[
"Salvar nome",
"Save name",
"Guardar nombre"
],
[
"Editar perfil",
"Edit profile",
"Editar perfil"
],
[
"Personalize a saudação do dashboard",
"Customize the dashboard greeting",
"Personaliza el saludo del panel"
],
[
"Personalizar a saudação do dashboard",
"Customize the dashboard greeting",
"Personalizar el saludo del panel"
],
[
"Sair",
"Sign out",
"Salir"
],
[
"Sair do aplicativo",
"Exit app",
"Salir de la aplicación"
],
[
"Sair e bloquear o aplicativo",
"Exit and lock the app",
"Salir y bloquear la aplicación"
],
[
"Aplicação encerrada",
"App closed",
"Aplicación cerrada"
],
[
"Abrir novamente",
"Open again",
"Abrir de nuevo"
],
[
"O acesso foi encerrado e o sistema está bloqueado.",
"Access has ended and the app is locked.",
"El acceso ha finalizado y la aplicación está bloqueada."
],
[
"Se o navegador não puder fechar esta janela automaticamente, você pode fechá-la normalmente.",
"If the browser cannot close this window automatically, you can close it yourself.",
"Si el navegador no puede cerrar esta ventana automáticamente, puedes cerrarla manualmente."
],
[
"Nuvem",
"Cloud",
"Nube"
],
[
"Nuvem Online",
"Cloud online",
"Nube en línea"
],
[
"Local",
"Local",
"Local"
],
[
"Conta Supabase Auth",
"Supabase Auth account",
"Cuenta Supabase Auth"
],
[
"E-mail da sincronização",
"Sync email",
"Correo de sincronización"
],
[
"Senha da sincronização",
"Sync password",
"Contraseña de sincronización"
],
[
"Senha da conta Supabase Auth",
"Supabase Auth password",
"Contraseña de Supabase Auth"
],
[
"Nova senha da sincronização",
"New sync password",
"Nueva contraseña de sincronización"
],
[
"Entrar",
"Sign in",
"Entrar"
],
[
"Criar conta",
"Create account",
"Crear cuenta"
],
[
"Entrar / Sincronizar",
"Sign in / Sync",
"Entrar / Sincronizar"
],
[
"Redefinir senha da nuvem",
"Reset cloud password",
"Restablecer contraseña de la nube"
],
[
"Sincronizar",
"Sync",
"Sincronizar"
],
[
"Sincronizar agora",
"Sync now",
"Sincronizar ahora"
],
[
"Sincronizar com a Nuvem",
"Sync with cloud",
"Sincronizar con la nube"
],
[
"Sincronização com a Nuvem",
"Cloud synchronization",
"Sincronización con la nube"
],
[
"Sincronização em Nuvem",
"Cloud synchronization",
"Sincronización en la nube"
],
[
"Computador ↔ celular",
"Computer ↔ mobile",
"Ordenador ↔ móvil"
],
[
"Sincronizar dados entre computador e celular",
"Sync data between computer and mobile",
"Sincronizar datos entre ordenador y móvil"
],
[
"Sincronizar os dados deste dispositivo com a nuvem",
"Sync this device with the cloud",
"Sincronizar este dispositivo con la nube"
],
[
"Desconectar este dispositivo da nuvem",
"Disconnect this device from cloud",
"Desconectar este dispositivo de la nube"
],
[
"Configure sua conta de sincronização do Supabase para usar o mesmo banco em seus dispositivos.",
"Set up your Supabase sync account to use the same database across your devices.",
"Configura tu cuenta de sincronización de Supabase para usar la misma base de datos en tus dispositivos."
],
[
"Testar conexão da nuvem",
"Test cloud connection",
"Probar conexión con la nube"
],
[
"Avisos",
"Notices",
"Avisos"
],
[
"AVISOS DO DIA",
"TODAY'S NOTICES",
"AVISOS DEL DÍA"
],
[
"Ocultar avisos",
"Hide notices",
"Ocultar avisos"
],
[
"Fechar aviso",
"Close notice",
"Cerrar aviso"
],
[
"Indicadores econômicos do Banco Central",
"Central Bank economic indicators",
"Indicadores económicos del Banco Central"
],
[
"Consultando indicadores econômicos…",
"Loading economic indicators…",
"Consultando indicadores económicos…"
],
[
"Pausar",
"Pause",
"Pausar"
],
[
"Mostrar indicadores",
"Show indicators",
"Mostrar indicadores"
],
[
"Ocultar indicadores",
"Hide indicators",
"Ocultar indicadores"
],
[
"Dois monitores",
"Two monitors",
"Dos monitores"
],
[
"Claro",
"Light",
"Claro"
],
[
"Escuro",
"Dark",
"Oscuro"
],
[
"Instalar aplicativo",
"Install app",
"Instalar aplicación"
],
[
"Instalar Planejamento Financeiro",
"Install Planejamento Financeiro",
"Instalar Planejamento Financeiro"
],
[
"Escolher onde instalar o Planejamento Financeiro",
"Choose where to install Planejamento Financeiro",
"Elegir dónde instalar Planejamento Financeiro"
],
[
"Onde você deseja instalar o Planejamento Financeiro?",
"Where would you like to install Planejamento Financeiro?",
"¿Dónde quieres instalar Planejamento Financeiro?"
],
[
"Neste computador",
"On this computer",
"En este ordenador"
],
[
"No celular",
"On mobile",
"En el móvil"
],
[
"Instalar neste celular",
"Install on this mobile",
"Instalar en este móvil"
],
[
"Link do aplicativo",
"App link",
"Enlace de la aplicación"
],
[
"Compartilhar link",
"Share link",
"Compartir enlace"
],
[
"Copiar link",
"Copy link",
"Copiar enlace"
],
[
"Manual de Operação",
"Operating manual",
"Manual de uso"
],
[
"Pesquisar dúvidas nos manuais",
"Search questions in manuals",
"Buscar dudas en los manuales"
],
[
"Versão atual do projeto",
"Current project version",
"Versión actual del proyecto"
],
[
"Verificar novas versões",
"Check for updates",
"Buscar actualizaciones"
],
[
"Sobre o Planejamento Financeiro",
"About Planejamento Financeiro",
"Acerca de Planejamento Financeiro"
],
[
"Nenhuma ferramenta encontrada.",
"No tools found.",
"No se encontraron herramientas."
],
[
"Fechar menu",
"Close menu",
"Cerrar menú"
],
[
"Fechar calculadora",
"Close calculator",
"Cerrar calculadora"
],
[
"Buscar ferramenta…",
"Search tools…",
"Buscar herramientas…"
],
[
"Buscar ferramenta",
"Search tools",
"Buscar herramientas"
],
[
"A senha será validada pela proteção do Planejamento Financeiro e não será armazenada pelo aplicativo.",
"The password is checked by Planejamento Financeiro protection and will not be stored by the app.",
"La contraseña se verifica con la protección de Planejamento Financeiro y no se almacena en la aplicación."
],
[
"Preencha os dados essenciais e salve.",
"Fill in the essential details and save.",
"Completa los datos esenciales y guarda."
],
[
"Simulações e recorrência",
"Simulations and recurring transactions",
"Simulaciones y movimientos recurrentes"
],
[
"Simular atraso de uma receita",
"Simulate delayed income",
"Simular retraso de un ingreso"
],
[
"Receita selecionada",
"Selected income",
"Ingreso seleccionado"
],
[
"Dias de atraso",
"Days late",
"Días de retraso"
],
[
"Visualizar cenário",
"Preview scenario",
"Ver escenario"
],
[
"Recorrência mensal",
"Monthly recurrence",
"Recurrencia mensual"
],
[
"Mês de destino",
"Target month",
"Mes de destino"
],
[
"Prévia das recorrências",
"Recurring transaction preview",
"Vista previa de recurrencias"
],
[
"Recorrente",
"Recurring",
"Recurrente"
],
[
"Baixar selecionados",
"Settle selected transactions",
"Liquidar movimientos seleccionados"
],
[
"Desfazer",
"Undo",
"Deshacer"
],
[
"Selecionar",
"Select",
"Seleccionar"
],
[
"Composição",
"Breakdown",
"Composición"
],
[
"Voltar à análise completa",
"Back to full analysis",
"Volver al análisis completo"
],
[
"Nenhum registro neste recorte de detalhamento.",
"No records in this detail selection.",
"No hay registros en esta selección de detalle."
],
[
"Informe um período válido: início não pode ser posterior ao fim.",
"Enter a valid period: start must not be after end.",
"Introduce un período válido: el inicio no puede ser posterior al final."
],
[
"Selecione até 367 dias por análise.",
"Select up to 367 days per analysis.",
"Selecciona hasta 367 días por análisis."
],
[
"Revise os valores mínimo e máximo.",
"Review the minimum and maximum amounts.",
"Revisa los importes mínimo y máximo."
],
[
"A data inicial deve ser anterior ou igual à data final. Corrija o período para consultar os gráficos.",
"The start date must be on or before the end date. Correct the period to view charts.",
"La fecha inicial debe ser anterior o igual a la final. Corrige el período para consultar los gráficos."
],
[
"O valor mínimo deve ser menor ou igual ao valor máximo. Corrija os valores para consultar os gráficos.",
"The minimum amount must not exceed the maximum. Correct the amounts to view charts.",
"El importe mínimo no puede superar el máximo. Corrige los importes para consultar los gráficos."
],
[
"Selecione os filtros e gere a análise para atualizar os indicadores.",
"Select filters and generate the analysis to refresh the indicators.",
"Selecciona los filtros y genera el análisis para actualizar los indicadores."
],
[
"Assistente financeiro",
"Financial assistant",
"Asistente financiero"
],
[
"Consulte seus números localmente ou peça uma análise à IA online.",
"Check your figures locally or request an online AI analysis.",
"Consulta tus cifras localmente o solicita un análisis a la IA en línea."
],
[
"Período de análise",
"Analysis period",
"Período de análisis"
],
[
"Por mês",
"By month",
"Por mes"
],
[
"Intervalo de datas",
"Date range",
"Intervalo de fechas"
],
[
"Mês e ano",
"Month and year",
"Mes y año"
],
[
"Data inicial",
"Start date",
"Fecha inicial"
],
[
"Data final",
"End date",
"Fecha final"
],
[
"Modo de resposta",
"Response mode",
"Modo de respuesta"
],
[
"Cálculo local · sem envio à IA",
"Local calculation · no AI submission",
"Cálculo local · sin envío a la IA"
],
[
"Gemini · IA online",
"Gemini · online AI",
"Gemini · IA en línea"
],
[
"Cálculo local",
"Local calculation",
"Cálculo local"
],
[
"Você",
"You",
"Tú"
],
[
"Aviso",
"Notice",
"Aviso"
],
[
"O que você quer consultar?",
"What would you like to check?",
"¿Qué quieres consultar?"
],
[
"O cálculo local responde às consultas abaixo usando os registros financeiros, sem enviar perguntas ou totais à IA.",
"Local calculations answer the queries below using financial records, without sending questions or totals to AI.",
"El cálculo local responde a las consultas siguientes con los registros financieros, sin enviar preguntas ni totales a la IA."
],
[
"Prepare uma pergunta. O envio à IA só ocorre ao consultar, com sua autorização marcada.",
"Prepare a question. Data is sent to AI only when you submit it with authorization checked.",
"Prepara una pregunta. Solo se envían datos a la IA al consultar con la autorización marcada."
],
[
"Cálculo local no navegador: esta consulta não envia perguntas ou totais à IA. A sincronização em nuvem do sistema continua independente deste modo.",
"Local browser calculation: this query does not send questions or totals to AI. Cloud synchronization remains independent of this mode.",
"Cálculo local en el navegador: esta consulta no envía preguntas ni totales a la IA. La sincronización en la nube sigue siendo independiente de este modo."
],
[
"Ver resumo do período",
"View period summary",
"Ver resumen del período"
],
[
"Consultar gastos",
"Check expenses",
"Consultar gastos"
],
[
"Comparar períodos",
"Compare periods",
"Comparar períodos"
],
[
"Ver categorias",
"View categories",
"Ver categorías"
],
[
"Consultar valores a pagar",
"Check unpaid amounts",
"Consultar importes pendientes"
],
[
"Quanto gastei?",
"How much did I spend?",
"¿Cuánto gasté?"
],
[
"Quais são as maiores categorias?",
"What are the largest categories?",
"¿Cuáles son las mayores categorías?"
],
[
"Quanto falta pagar?",
"How much is still unpaid?",
"¿Cuánto queda por pagar?"
],
[
"Tenho receitas a receber?",
"Do I have unreceived income?",
"¿Tengo ingresos por cobrar?"
],
[
"Comparar com o período anterior",
"Compare with the previous period",
"Comparar con el período anterior"
],
[
"Faça um resumo do período",
"Summarize this period",
"Resume este período"
],
[
"Faça um resumo do mês",
"Summarize this month",
"Resume este mes"
],
[
"Compare com o mês anterior",
"Compare with the previous month",
"Compara con el mes anterior"
],
[
"Compare com o período anterior",
"Compare with the previous period",
"Compara con el período anterior"
],
[
"Sua pergunta",
"Your question",
"Tu pregunta"
],
[
"Pergunte sobre seus gastos neste período…",
"Ask about your expenses in this period…",
"Pregunta sobre tus gastos en este período…"
],
[
"Pergunte sobre o período selecionado…",
"Ask about the selected period…",
"Pregunta sobre el período seleccionado…"
],
[
"Enviar",
"Send",
"Enviar"
],
[
"Limpar conversa",
"Clear conversation",
"Limpiar conversación"
],
[
"Limpar pesquisa e conversa para fazer uma nova pergunta",
"Clear the question and conversation to start a new query",
"Limpiar la pregunta y conversación para iniciar otra consulta"
],
[
"Escolha um exemplo ou escreva sua pergunta. Enter ou Enviar realiza a consulta.",
"Choose an example or write your question. Press Enter or Send to run it.",
"Elige un ejemplo o escribe tu pregunta. Pulsa Enter o Enviar para consultar."
],
[
"Somente leitura · Conversa apenas nesta aba",
"Read only · Conversation stays in this tab",
"Solo lectura · Conversación solo en esta pestaña"
],
[
"Pergunta pronta. Pressione Enter ou clique em Enviar para consultar.",
"Question ready. Press Enter or click Send.",
"Pregunta lista. Pulsa Enter o Enviar para consultar."
],
[
"Preenche a pergunta. Confira e clique em Enviar.",
"Fills in the question. Review it and click Send.",
"Completa la pregunta. Revísala y pulsa Enviar."
],
[
"Fonte: cadastro financeiro · cálculo por vencimento · nenhum registro alterado.",
"Source: financial records · calculated by due date · no records changed.",
"Fuente: registros financieros · cálculo por vencimiento · sin cambios en los registros."
],
[
"Resposta de IA baseada no resumo autorizado. Confira os valores nos registros financeiros.",
"AI response based on the authorized summary. Check amounts against the financial records.",
"Respuesta de IA basada en el resumen autorizado. Comprueba los importes en los registros financieros."
],
[
"Consultando Gemini…",
"Querying Gemini…",
"Consultando Gemini…"
],
[
"Marque a autorização de envio acima antes de consultar o Gemini.",
"Check the sending authorization above before querying Gemini.",
"Marca la autorización de envío antes de consultar Gemini."
],
[
"O tempo de consulta esgotou. Tente novamente ou use o modo local.",
"The query timed out. Try again or use local mode.",
"La consulta agotó el tiempo. Inténtalo de nuevo o usa el modo local."
],
[
"Não foi possível analisar os dados deste mês.",
"Unable to analyze this month's data.",
"No se pudieron analizar los datos de este mes."
],
[
"Mostrar mais lançamentos",
"Show more transactions",
"Mostrar más movimientos"
],
[
"Nenhum lançamento válido neste período.",
"No valid transactions in this period.",
"No hay movimientos válidos en este período."
],
[
"Preenche uma pergunta de resumo; clique em Enviar para consultar.",
"Fills in a summary question; click Send to run it.",
"Completa una pregunta de resumen; pulsa Enviar para consultar."
],
[
"Preenche uma pergunta sobre despesas previstas e pagas.",
"Fills in a question about planned and paid expenses.",
"Completa una pregunta sobre gastos previstos y pagados."
],
[
"Compara as despesas com o mês anterior.",
"Compares expenses with the previous month.",
"Compara los gastos con el mes anterior."
],
[
"Compara com o intervalo anterior de igual duração.",
"Compares with the previous range of the same length.",
"Compara con el intervalo anterior de igual duración."
],
[
"Compara com o mês anterior.",
"Compares with the previous month.",
"Compara con el mes anterior."
],
[
"Preenche uma consulta sobre as maiores categorias de despesas.",
"Fills in a query about the largest expense categories.",
"Completa una consulta sobre las mayores categorías de gastos."
],
[
"Consulta valores de despesas em aberto no período.",
"Queries unpaid expenses in the period.",
"Consulta los gastos pendientes del período."
],
[
"Apaga a pergunta e a conversa desta aba; não altera os registros financeiros.",
"Clears this tab's question and conversation without changing financial records.",
"Borra la pregunta y conversación de esta pestaña sin modificar los registros financieros."
],
[
"Fonte: receitas e despesas do cadastro financeiro. As consultas usam vencimento; o saldo não inclui saldo inicial de conta. No modo por mês, a consulta de vencimentos usa toda a base; no intervalo personalizado, respeita as datas selecionadas.",
"Source: income and expenses in the financial records. Queries use due dates; balance excludes the opening account balance. Monthly due-date queries use the full database; custom ranges respect the selected dates.",
"Fuente: ingresos y gastos de los registros financieros. Las consultas usan el vencimiento; el saldo no incluye saldo inicial. Las consultas mensuales de vencimientos usan toda la base; los intervalos personalizados respetan las fechas seleccionadas."
],
[
"Não foi possível salvar a preferência de idioma neste navegador.",
"Unable to save the language preference in this browser.",
"No se pudo guardar el idioma en este navegador."
],
[
"Reduza a pergunta para enviar no idioma selecionado.",
"Shorten the question to send it in the selected language.",
"Acorta la pregunta para enviarla en el idioma seleccionado."
],
[
"Sincronizado com os dados e filtros da janela principal.",
"Synced with the main window's data and filters.",
"Sincronizado con los datos y filtros de la ventana principal."
],
[
"Valores protegidos na janela principal.",
"Amounts protected in the main window.",
"Importes protegidos en la ventana principal."
],
[
"Janela principal fechada. Reabra os gráficos pelo aplicativo.",
"Main window closed. Reopen charts from the app.",
"Ventana principal cerrada. Abre los gráficos de nuevo desde la aplicación."
],
[
"A tecla",
"The key",
"La tecla"
],
[
"Abrir a Lixeira para consultar e recuperar lançamentos excluídos.",
"Open Trash to view and recover deleted transactions.",
"Abrir la papelera para consultar y recuperar movimientos eliminados."
],
[
"Abrir a calculadora financeira, incluindo operações com percentual.",
"Open the financial calculator, including percentage operations.",
"Abrir la calculadora financiera, incluidas operaciones con porcentajes."
],
[
"Abrir a impressão para salvar os gráficos em PDF",
"Open printing to save charts as PDF",
"Abrir la impresión para guardar los gráficos en PDF"
],
[
"Abrir os gráficos para acompanhar a evolução financeira.",
"Open charts to track financial trends.",
"Abrir los gráficos para seguir la evolución financiera."
],
[
"Abrir os recursos de segurança, backup, importação, exportação e sincronização.",
"Open security, backup, import, export and sync tools.",
"Abrir las herramientas de seguridad, copias de seguridad, importación, exportación y sincronización."
],
[
"Ajuda / Help",
"Help",
"Ayuda"
],
[
"Ajuda e informações do aplicativo",
"App help and information",
"Ayuda e información de la aplicación"
],
[
"Cadastrar uma nova receita, despesa ou investimento.",
"Add income, an expense or an investment.",
"Registrar un ingreso, gasto o inversión."
],
[
"Configurar a proteção por senha, autenticação e recuperação de acesso.",
"Configure password protection, authentication and access recovery.",
"Configurar protección con contraseña, autenticación y recuperación de acceso."
],
[
"Configuração do serviço de envio de códigos de recuperação por e-mail.",
"Configure the email service for recovery codes.",
"Configurar el servicio de envío de códigos de recuperación por correo."
],
[
"Consultar o histórico de alterações realizadas no banco de dados.",
"View the database change history.",
"Consultar el historial de cambios de la base de datos."
],
[
"Copie o link e abra no navegador do celular para instalar o Planejamento Financeiro e criar o ícone na tela inicial.",
"Copy the link and open it in your mobile browser to install Planejamento Financeiro and add its home-screen icon.",
"Copia el enlace y ábrelo en el navegador del móvil para instalar Planejamento Financeiro y añadir su icono a la pantalla de inicio."
],
[
"Criar um novo Sub-Item para detalhar os lançamentos.",
"Create a subitem to detail transactions.",
"Crear una subcategoría para detallar los movimientos."
],
[
"Criar uma nova Rubrica para organizar os lançamentos.",
"Create a category to organize transactions.",
"Crear una categoría para organizar los movimientos."
],
[
"Disciplina financeira hoje,",
"Financial discipline today,",
"Disciplina financiera hoy,"
],
[
"mais oportunidades amanhã.",
"more opportunities tomorrow.",
"más oportunidades mañana."
],
[
"“Disciplina financeira hoje, mais oportunidades amanhã.”",
"“Financial discipline today, more opportunities tomorrow.”",
"«Disciplina financiera hoy, más oportunidades mañana»."
],
[
"Fonte: Banco Central do Brasil, séries SGS 432, 195 e 1",
"Source: Banco Central do Brasil, SGS series 432, 195 and 1",
"Fuente: Banco Central do Brasil, series SGS 432, 195 y 1"
],
[
"Gerar um relatório financeiro em PDF.",
"Generate a financial report as PDF.",
"Generar un informe financiero en PDF."
],
[
"Imprimir os Gráficos Evolutivos",
"Print trend charts",
"Imprimir gráficos de evolución"
],
[
"Indicadores; passe o mouse ou use Pausar para parar o movimento",
"Indicators; hover or use Pause to stop scrolling",
"Indicadores; pasa el cursor o usa Pausar para detener el movimiento"
],
[
"Intensidade maior indica maior total de despesas naquele dia.",
"Higher intensity means higher total expenses that day.",
"Una mayor intensidad indica más gastos totales ese día."
],
[
"O link de recuperação foi validado. Defina agora uma nova senha para a conta usada na sincronização entre computador e celular.",
"The recovery link was validated. Set a new password for the account used to sync computer and mobile.",
"Se validó el enlace de recuperación. Define una nueva contraseña para la cuenta de sincronización entre ordenador y móvil."
],
[
"O nome será guardado neste navegador e aparecerá em “Olá, [nome]!”.",
"Your name will be saved in this browser and shown in the dashboard greeting.",
"Tu nombre se guardará en este navegador y aparecerá en el saludo del panel."
],
[
"Para mudar de Usuário para Administrador será solicitada a senha do Planejamento Financeiro.",
"Changing from User to Administrator requires the Planejamento Financeiro password.",
"Para cambiar de Usuario a Administrador se solicitará la contraseña de Planejamento Financeiro."
],
[
"Percentual de variação",
"Percentage change",
"Variación porcentual"
],
[
"Sincronizar os dados deste dispositivo com o banco de dados na nuvem.",
"Sync this device's data with the cloud database.",
"Sincronizar los datos de este dispositivo con la base de datos en la nube."
],
[
"Visualizar o resumo financeiro do mês.",
"View the monthly financial summary.",
"Ver el resumen financiero del mes."
],
[
"Visualizar os lançamentos financeiros organizados por data.",
"View financial transactions organized by date.",
"Ver los movimientos financieros organizados por fecha."
],
[
"abra no Chrome. Toque em “Instalar aplicativo” quando disponível ou no menu ⋮ → “Adicionar à tela inicial” → “Instalar”.",
"open in Chrome. Tap “Install app” when available, or use ⋮ → “Add to Home screen” → “Install”.",
"abre en Chrome. Pulsa «Instalar aplicación» cuando esté disponible, o usa ⋮ → «Añadir a pantalla de inicio» → «Instalar»."
],
[
"abra no Safari. Toque em Compartilhar → “Adicionar à Tela de Início”.",
"open in Safari. Tap Share → “Add to Home Screen”.",
"abre en Safari. Pulsa Compartir → «Añadir a pantalla de inicio»."
],
[
"03 · Receitas, saídas e distribuição dos gastos",
"03 · Income, outflows and expense breakdown",
"03 · Ingresos, salidas y distribución de gastos"
],
[
"04 · Detalhamento e situação dos lançamentos",
"04 · Transaction details and status",
"04 · Detalle y estado de los movimientos"
],
[
"05 · Previsão dos próximos 30 dias",
"05 · Next 30 days forecast",
"05 · Previsión de los próximos 30 días"
],
[
"A lixeira está vazia.",
"Trash is empty.",
"La papelera está vacía."
],
[
"Abertura por tipo de pessoa não informada. Os totais de movimentação continuam disponíveis.",
"Opening balance by person type is unavailable. Movement totals remain available.",
"No se informó el saldo inicial por tipo de persona. Los totales de movimientos siguen disponibles."
],
[
"Abrir esta página no manual",
"Open this page in the manual",
"Abrir esta página en el manual"
],
[
"Agora não",
"Not now",
"Ahora no"
],
[
"Alterações pendentes. Clique em Aplicar filtros para atualizar a análise.",
"Pending changes. Click Apply filters to refresh the analysis.",
"Cambios pendientes. Pulsa Aplicar filtros para actualizar el análisis."
],
[
"Análise aplicada:",
"Applied analysis:",
"Análisis aplicado:"
],
[
"Análise atualizada em",
"Analysis updated on",
"Análisis actualizado el"
],
[
"Atenção:",
"Attention:",
"Atención:"
],
[
"Atrasados no período",
"Overdue in the period",
"Vencidos en el período"
],
[
"Ação",
"Action",
"Acción"
],
[
"Baixar seleção",
"Settle selection",
"Liquidar selección"
],
[
"Carregando as páginas do manual…",
"Loading manual pages…",
"Cargando las páginas del manual…"
],
[
"Carregando página",
"Loading page",
"Cargando página"
],
[
"Como ler este relatório",
"How to read this report",
"Cómo leer este informe"
],
[
"Comparativo de barras independentes, não uma cascata encadeada. Não considera saldo inicial. Saídas incluem despesas e investimentos.",
"Independent bar comparison, not a chained waterfall. Opening balance is excluded. Outflows include expenses and investments.",
"Comparación de barras independientes, no una cascada encadenada. No incluye saldo inicial. Las salidas incluyen gastos e inversiones."
],
[
"Concentração por vencimento",
"Due-date concentration",
"Concentración por vencimiento"
],
[
"Conciliação das bases na data de corte",
"Reconciliation at the cutoff date",
"Conciliación en la fecha de corte"
],
[
"Conferir lançamentos",
"Review transactions",
"Revisar movimientos"
],
[
"Configure a senha de abertura em Segurança e Acesso.",
"Set an access password under Security and access.",
"Configura la contraseña de apertura en Seguridad y acceso."
],
[
"Consultando a versão publicada…",
"Checking the published version…",
"Consultando la versión publicada…"
],
[
"Corrigir datas/valores no cadastro original antes de interpretar os movimentos. Não foram excluídos registros automaticamente.",
"Correct dates and amounts in the original records before interpreting movements. No records were deleted automatically.",
"Corrige fechas e importes en los registros originales antes de interpretar los movimientos. No se eliminaron registros automáticamente."
],
[
"Cotações e referências",
"Rates and references",
"Cotizaciones y referencias"
],
[
"Critério: vencimento. Resultado não inclui abertura e não é saldo bancário conciliado.",
"Based on due dates. The result excludes opening balance and is not a reconciled bank balance.",
"Criterio: vencimiento. El resultado no incluye saldo inicial ni representa un saldo bancario conciliado."
],
[
"Critérios e conferências",
"Criteria and checks",
"Criterios y verificaciones"
],
[
"Cópia de segurança",
"Backup",
"Copia de seguridad"
],
[
"Despesas e investimentos cadastrados ÷ receitas cadastradas × 100. Não mede cobertura por dinheiro disponível em banco.",
"Registered expenses and investments ÷ registered income × 100. This does not measure coverage by available bank funds.",
"Gastos e inversiones registrados ÷ ingresos registrados × 100. No mide la cobertura con dinero disponible en el banco."
],
[
"Destaque: maior saída diária. Verde indica receitas na visão opcional.",
"Highlight: largest daily outflow. Green represents income in the optional view.",
"Destacado: mayor salida diaria. El verde indica ingresos en la vista opcional."
],
[
"Digite uma dúvida com palavras relacionadas ao aplicativo.",
"Enter a question using terms related to the app.",
"Escribe una duda con palabras relacionadas con la aplicación."
],
[
"Editar / lançar pagamento",
"Edit / record payment",
"Editar / registrar pago"
],
[
"Escolha séries diferentes para os eixos X e Y.",
"Choose different series for the X and Y axes.",
"Elige series diferentes para los ejes X e Y."
],
[
"Escolha uma visão",
"Choose a view",
"Elige una vista"
],
[
"Evolução do caixa por vencimento",
"Cash flow trend by due date",
"Evolución de caja por vencimiento"
],
[
"Evolução do saldo acumulado",
"Cumulative balance trend",
"Evolución del saldo acumulado"
],
[
"Evolução do saldo projetado",
"Projected balance trend",
"Evolución del saldo proyectado"
],
[
"Evolução mês a mês",
"Month-by-month trend",
"Evolución mes a mes"
],
[
"Excluir seleção",
"Delete selection",
"Eliminar selección"
],
[
"Excluído em",
"Deleted on",
"Eliminado el"
],
[
"Filtros avançados",
"Advanced filters",
"Filtros avanzados"
],
[
"Gerar relatório de fluxo de caixa",
"Generate cash flow report",
"Generar informe de flujo de caja"
],
[
"Gráficos do original e opções de visualização",
"Original charts and display options",
"Gráficos originales y opciones de visualización"
],
[
"Gráficos e Evoluções — análise aplicada",
"Charts and trends — applied analysis",
"Gráficos y evolución — análisis aplicado"
],
[
"Gráficos e opções selecionadas",
"Charts and selected options",
"Gráficos y opciones seleccionadas"
],
[
"Histórico N/D",
"History N/A",
"Historial N/D"
],
[
"Histórico de 12 meses",
"12-month history",
"Historial de 12 meses"
],
[
"Histórico não fornecido nesta análise. Comparação e variação: N/D.",
"History not provided in this analysis. Comparison and change: N/A.",
"No se proporcionó historial en este análisis. Comparación y variación: N/D."
],
[
"Impressão: A4 paisagem. Em Mais definições, desmarque Cabeçalhos e rodapés para retirar a URL e o título do navegador.",
"Printing: A4 landscape. Under More settings, turn off Headers and footers to remove the browser URL and title.",
"Impresión: A4 horizontal. En Más ajustes, desmarca Encabezados y pies de página para quitar la URL y el título del navegador."
],
[
"Indicadores e leitura do período",
"Period indicators and interpretation",
"Indicadores e interpretación del período"
],
[
"Início",
"Start",
"Inicio"
],
[
"Lançamento enviado à lixeira.",
"Transaction moved to Trash.",
"Movimiento enviado a la papelera."
],
[
"Lançamentos identificados como pagos",
"Transactions marked as paid",
"Movimientos identificados como pagados"
],
[
"Lixeira — recuperar lançamentos",
"Trash — recover transactions",
"Papelera — recuperar movimientos"
],
[
"Líquido:",
"Net:",
"Neto:"
],
[
"Marque Recorrente no cadastro. A geração exige prévia e confirmação e evita repetir a mesma origem no mês.",
"Mark Recurring in the record. Generation requires preview and confirmation and prevents repeating the same source in a month.",
"Marca Recurrente en el registro. La generación requiere vista previa y confirmación y evita repetir el mismo origen en el mes."
],
[
"Mês anterior × mês atual",
"Previous month × current month",
"Mes anterior × mes actual"
],
[
"Nenhum lançamento datado com valor no recorte.",
"No dated transactions with an amount in this selection.",
"No hay movimientos con fecha e importe en esta selección."
],
[
"Nenhum lançamento encontrado.",
"No transactions found.",
"No se encontraron movimientos."
],
[
"Nenhum lançamento neste dia.",
"No transactions on this day.",
"No hay movimientos en este día."
],
[
"Nenhum lançamento nos próximos 30 dias dentro do período/filtros selecionados.",
"No transactions in the next 30 days within the selected period and filters.",
"No hay movimientos en los próximos 30 días dentro del período y filtros seleccionados."
],
[
"Nenhum lançamento.",
"No transactions.",
"No hay movimientos."
],
[
"Nenhuma alteração registrada.",
"No changes recorded.",
"No hay cambios registrados."
],
[
"Nenhuma descrição de despesa nos filtros selecionados",
"No expense descriptions in the selected filters",
"No hay descripciones de gastos en los filtros seleccionados"
],
[
"Nenhuma pendência corresponde aos filtros.",
"No pending items match the filters.",
"Ningún pendiente coincide con los filtros."
],
[
"Nenhuma recorrência nova para esse mês.",
"No new recurring transactions for this month.",
"No hay nuevas recurrencias para este mes."
],
[
"Nenhuma saída no período.",
"No outflows in the period.",
"No hay salidas en el período."
],
[
"Nome da visão",
"View name",
"Nombre de la vista"
],
[
"Não classificado",
"Unclassified",
"Sin clasificar"
],
[
"Não foi possível compartilhar. Use Copiar link.",
"Unable to share. Use Copy link.",
"No se pudo compartir. Usa Copiar enlace."
],
[
"Não foi possível desenhar esta página. Você pode usar Baixar PDF para consultar o documento.",
"Unable to render this page. Use Download PDF to read the document.",
"No se pudo mostrar esta página. Usa Descargar PDF para consultar el documento."
],
[
"Não foi possível exibir as páginas:",
"Unable to display the pages:",
"No se pudieron mostrar las páginas:"
],
[
"Não há entrada futura em aberto identificada nos filtros atuais.",
"No outstanding future inflow was found with the current filters.",
"No se encontró ninguna entrada futura pendiente con los filtros actuales."
],
[
"Organização financeira hoje",
"Financial organization today",
"Organización financiera hoy"
],
[
"Os filtros da análise foram preservados.",
"Analysis filters were preserved.",
"Se conservaron los filtros del análisis."
],
[
"Pagos / recebidos no período",
"Paid / received in the period",
"Pagados / recibidos en el período"
],
[
"Para instalar neste computador, abra a versão publicada no Chrome. Esta cópia local serve para testes.",
"To install on this computer, open the published version in Chrome. This local copy is for testing.",
"Para instalar en este ordenador, abre la versión publicada en Chrome. Esta copia local es de prueba."
],
[
"Pendências de cadastro",
"Record issues",
"Datos pendientes de registro"
],
[
"Percentuais sobre os valores exibidos nesta série. Mais de oito partes são agrupadas em “Outros”.",
"Percentages of the values shown in this series. More than eight parts are grouped as “Other”.",
"Porcentajes de los valores de esta serie. Más de ocho partes se agrupan en «Otros»."
],
[
"Período inválido: revise as datas selecionadas.",
"Invalid period: review the selected dates.",
"Período no válido: revisa las fechas seleccionadas."
],
[
"Período:",
"Period:",
"Período:"
],
[
"Pizza indisponível para valores negativos ou resultado derivado. Selecione Barras, Linhas ou Áreas.",
"Pie charts are unavailable for negative values or derived results. Select Bars, Lines or Areas.",
"El gráfico circular no está disponible para valores negativos o resultados derivados. Selecciona Barras, Líneas o Áreas."
],
[
"Por rúbrica e sub-item",
"By category and subitem",
"Por categoría y subcategoría"
],
[
"Preparando atualização…",
"Preparing update…",
"Preparando actualización…"
],
[
"Previsão: hoje e os próximos 29 dias, com os filtros de conteúdo e independentemente do mês selecionado.",
"Forecast: today and the next 29 days, using content filters regardless of the selected month.",
"Previsión: hoy y los próximos 29 días, con los filtros de contenido e independientemente del mes seleccionado."
],
[
"Principais alertas e ações sugeridas",
"Main alerts and suggested actions",
"Alertas principales y acciones sugeridas"
],
[
"Próxima",
"Next",
"Siguiente"
],
[
"Qual é sua dúvida?",
"What is your question?",
"¿Cuál es tu duda?"
],
[
"Ranking de rubricas — saídas",
"Outflow category ranking",
"Clasificación de categorías de salidas"
],
[
"Receitas cadastradas no período filtrado",
"Income registered in the filtered period",
"Ingresos registrados en el período filtrado"
],
[
"Receitas e saídas lado a lado. Linhas tracejadas: variação mensal de receitas (azul) e saídas (amarelo), no eixo percentual à direita.",
"Income and outflows side by side. Dashed lines show monthly changes in income (blue) and outflows (yellow), on the percentage axis on the right.",
"Ingresos y salidas lado a lado. Las líneas discontinuas muestran la variación mensual de ingresos (azul) y salidas (amarillo), en el eje porcentual derecho."
],
[
"Receitas e saídas por semana",
"Weekly income and outflows",
"Ingresos y salidas por semana"
],
[
"Receitas marcadas como “Não Recebido” ainda dependem de confirmação.",
"Income marked as “Not received” still requires confirmation.",
"Los ingresos marcados como «No recibido» aún requieren confirmación."
],
[
"Receitas zeradas: margem N/D. Investimentos entram nas saídas e no resultado.",
"Zero income: margin N/A. Investments are included in outflows and results.",
"Ingresos cero: margen N/D. Las inversiones se incluyen en las salidas y el resultado."
],
[
"Receitas × saídas por semana",
"Weekly income × outflows",
"Ingresos × salidas por semana"
],
[
"Recorrente mensal (geração mediante prévia)",
"Monthly recurring (generation after preview)",
"Recurrente mensual (generación con vista previa)"
],
[
"Recorrências geradas. Nova geração do mesmo mês não repetirá esses registros.",
"Recurring transactions generated. Generating again for this month will not duplicate them.",
"Recurrencias generadas. Volver a generar el mismo mes no duplicará estos registros."
],
[
"Recorte de um único tipo de movimentação: os valores representam somente os lançamentos selecionados e não o saldo completo de caixa.",
"Single movement type selected: values represent only the selected transactions, not the full cash balance.",
"Selección de un solo tipo de movimiento: los valores representan solo los movimientos seleccionados, no el saldo completo de caja."
],
[
"Relatório de Planejamento Financeiro · Uso interno",
"Planejamento Financeiro report · Internal use",
"Informe de Planejamento Financeiro · Uso interno"
],
[
"Relatório de gráficos",
"Chart report",
"Informe de gráficos"
],
[
"Relatório gerado com os lançamentos atualmente filtrados no sistema.",
"Report generated from the transactions currently filtered in the app.",
"Informe generado con los movimientos actualmente filtrados en la aplicación."
],
[
"Resultado do período e saldo acumulado",
"Period result and cumulative balance",
"Resultado del período y saldo acumulado"
],
[
"Resultado previsto ÷ receitas cadastradas × 100. É uma proporção do resultado do período, não poupança já realizada.",
"Planned result ÷ registered income × 100. This is the period result ratio, not savings already realized.",
"Resultado previsto ÷ ingresos registrados × 100. Es una proporción del resultado del período, no ahorro ya realizado."
],
[
"Revise os compromissos próximos para apoiar o controle do fluxo de caixa.",
"Review upcoming commitments to support cash flow management.",
"Revisa los próximos compromisos para controlar el flujo de caja."
],
[
"Saldo previsto do período",
"Planned period balance",
"Saldo previsto del período"
],
[
"Salva a análise aplicada, não os campos ainda pendentes. A visão fica disponível nesta sessão de trabalho.",
"Saves the applied analysis, not pending fields. The view is available for this work session.",
"Guarda el análisis aplicado, no los campos pendientes. La vista queda disponible durante esta sesión de trabajo."
],
[
"Saídas",
"Outflows",
"Salidas"
],
[
"Saídas por rúbrica",
"Outflows by category",
"Salidas por categoría"
],
[
"Selecionar visíveis",
"Select visible",
"Seleccionar visibles"
],
[
"Selecione um documento. O acesso será verificado pelo Supabase.",
"Select a document. Supabase will verify access.",
"Selecciona un documento. Supabase verificará el acceso."
],
[
"Sem contas em aberto nos próximos 30 dias para os filtros de conteúdo.",
"No unpaid bills in the next 30 days for these content filters.",
"No hay cuentas pendientes en los próximos 30 días con estos filtros."
],
[
"Sem dados para esta visualização.",
"No data for this view.",
"No hay datos para esta vista."
],
[
"Sem dados para o gráfico.",
"No chart data.",
"No hay datos para el gráfico."
],
[
"Sem lançamentos",
"No transactions",
"Sin movimientos"
],
[
"Sem lançamentos neste recorte.",
"No transactions in this selection.",
"No hay movimientos en esta selección."
],
[
"Sem lançamentos no período selecionado",
"No transactions in the selected period",
"No hay movimientos en el período seleccionado"
],
[
"Sem lançamentos para este ponto.",
"No transactions for this point.",
"No hay movimientos para este punto."
],
[
"Sem movimentações para o período selecionado.",
"No movements in the selected period.",
"No hay movimientos en el período seleccionado."
],
[
"Sem movimentações.",
"No movements.",
"No hay movimientos."
],
[
"Sem saídas neste recorte.",
"No outflows in this selection.",
"No hay salidas en esta selección."
],
[
"Senha não autorizada. O perfil continuará como Usuário.",
"Password not authorized. The role will remain User.",
"Contraseña no autorizada. El perfil seguirá siendo Usuario."
],
[
"Subtotal dos lançamentos filtrados:",
"Filtered transaction subtotal:",
"Subtotal de movimientos filtrados:"
],
[
"Tipo de gráfico:",
"Chart type:",
"Tipo de gráfico:"
],
[
"Todas as descrições de despesas que atendem aos filtros, individualmente",
"Every expense description matching the filters, individually",
"Todas las descripciones de gastos que coinciden con los filtros, individualmente"
],
[
"Todos os lançamentos da análise aplicada",
"All transactions in the applied analysis",
"Todos los movimientos del análisis aplicado"
],
[
"Trajetória do saldo por vencimento",
"Balance trajectory by due date",
"Trayectoria del saldo por vencimiento"
],
[
"Use o menu do navegador para instalar conforme as instruções acima.",
"Use the browser menu to install as described above.",
"Usa el menú del navegador para instalar según las instrucciones anteriores."
],
[
"Valor e participação sobre o total de saídas",
"Amount and share of total outflows",
"Importe y proporción de las salidas totales"
],
[
"Variação (%)",
"Change (%)",
"Variación (%)"
],
[
"Ver lançamentos",
"View transactions",
"Ver movimientos"
],
[
"Ver valores e variações mês a mês",
"View monthly amounts and changes",
"Ver importes y variaciones mes a mes"
],
[
"Verde: receitas · Vermelho: saídas · Valores em reais",
"Green: income · Red: outflows · Amounts in BRL",
"Verde: ingresos · Rojo: salidas · Importes en reales"
],
[
"Versão desta cópia:",
"This copy's version:",
"Versión de esta copia:"
],
[
"Versão identificada no arquivo de distribuição carregado.",
"Version identified in the loaded distribution file.",
"Versión identificada en el archivo de distribución cargado."
],
[
"Total da despesa no período",
"Total expenses in the period",
"Gastos totales del período"
],
[
"Despesas já pagas",
"Expenses already paid",
"Gastos ya pagados"
],
[
"Análise do mês · desbloqueie o painel para consultar",
"Monthly analysis · unlock the dashboard to view",
"Análisis mensual · desbloquea el panel para consultar"
],
[
"Conversa com o assistente",
"Assistant conversation",
"Conversación con el asistente"
],
[
"Este resultado não inclui saldo inicial de conta.",
"This result does not include the opening account balance.",
"Este resultado no incluye el saldo inicial de la cuenta."
],
[
"Critério: período do vencimento; lista limitada aos primeiros 8 registros.",
"Based on the due-date period; list limited to the first 8 records.",
"Criterio: período de vencimiento; lista limitada a los primeros 8 registros."
],
[
"Critério: mês do vencimento; pagamentos de outros meses não entram neste total.",
"Based on the due-date month; payments from other months are excluded.",
"Criterio: mes de vencimiento; los pagos de otros meses no se incluyen en este total."
],
[
"Critério: intervalo do vencimento; pagamentos fora do intervalo não entram neste total.",
"Based on the due-date range; payments outside the range are excluded.",
"Criterio: intervalo de vencimiento; los pagos fuera del intervalo no se incluyen en este total."
],
[
"Autorizo enviar minha pergunta e totais financeiros ao Gemini via Supabase. Categorias vão como códigos, sem enviar automaticamente descrições, nomes ou observações. Na faixa gratuita, o Google pode usar o conteúdo para melhorar seus produtos. Não incluirei dados pessoais na pergunta.",
"I authorize sending my question and financial totals to Gemini via Supabase. Categories are coded; descriptions, names and notes are not sent automatically. On the free tier, Google may use content to improve its products. I will not include personal data in the question.",
"Autorizo enviar mi pregunta y los totales financieros a Gemini mediante Supabase. Las categorías se envían como códigos, sin enviar automáticamente descripciones, nombres ni observaciones. En el nivel gratuito, Google puede usar el contenido para mejorar sus productos. No incluiré datos personales en la pregunta."
],
[
"Gemini recebe sua pergunta e totais do período via Supabase; categorias são codificadas. Revise a autorização abaixo antes de enviar. Limite inicial: 10 consultas por conta e 30 no total por dia UTC, sujeito também à cota gratuita do Google. Nenhuma consulta é enviada sem sua autorização.",
"Gemini receives your question and period totals via Supabase; categories are coded. Review the authorization below before sending. Initial limit: 10 queries per account and 30 overall per UTC day, also subject to Google's free quota. No query is sent without your authorization.",
"Gemini recibe tu pregunta y los totales del período mediante Supabase; las categorías se codifican. Revisa la autorización antes de enviar. Límite inicial: 10 consultas por cuenta y 30 en total por día UTC, sujeto también a la cuota gratuita de Google. No se envía ninguna consulta sin tu autorización."
],
[
"Entre na sua conta em Nuvem para usar o Gemini. O modo local continua disponível.",
"Sign in to your cloud account to use Gemini. Local mode remains available.",
"Entra en tu cuenta de la nube para usar Gemini. El modo local sigue disponible."
],
[
"Para usar o Gemini, abra o endereço publicado do projeto. Arquivos locais continuam com o assistente local.",
"To use Gemini, open the project's published address. Local files still support the local assistant.",
"Para usar Gemini, abre la dirección publicada del proyecto. Los archivos locales siguen usando el asistente local."
],
[
"Prévia com dados fictícios: o Gemini real não pode ser consultado aqui.",
"Preview with sample data: real Gemini queries are unavailable here.",
"Vista previa con datos ficticios: aquí no se puede consultar Gemini real."
],
[
"Esta prévia usa dados fictícios e não chama a API. Use o endereço publicado e entre na sua conta da nuvem para consultar o Gemini.",
"This preview uses sample data and does not call the API. Open the published address and sign in to your cloud account to query Gemini.",
"Esta vista previa usa datos ficticios y no llama a la API. Abre la dirección publicada y entra en tu cuenta de la nube para consultar Gemini."
],
[
"Posso consultar resumo, gastos, receitas, saldo, categorias, comparação com o mês anterior, contas a vencer, valores a pagar e possíveis duplicados. Use os atalhos ou pergunte, por exemplo: “Quanto falta pagar?”. Perguntas fora dessas consultas ainda não são reconhecidas pelo assistente local.",
"I can check summaries, expenses, income, balances, categories, previous-month comparisons, bills due, unpaid amounts and possible duplicates. Use the shortcuts or ask, for example, “How much is still unpaid?”. Other queries are not yet recognized by the local assistant.",
"Puedo consultar resúmenes, gastos, ingresos, saldos, categorías, comparaciones con el mes anterior, vencimientos, importes pendientes y posibles duplicados. Usa los accesos directos o pregunta, por ejemplo, «¿Cuánto queda por pagar?». El asistente local aún no reconoce otras consultas."
],
[
"Somente leitura · Conversa apenas nesta aba",
"Read only · Conversation stays in this tab",
"Solo lectura · Conversación solo en esta pestaña"
],
[
"Fechar assistente",
"Close assistant",
"Cerrar asistente"
],
[
"Editar",
"Edit",
"Editar"
],
[
"Conversa apenas nesta aba",
"Conversation stays in this tab",
"Conversación solo en esta pestaña"
],
[
"Prévia do relatório",
"Report preview",
"Vista previa del informe"
],
[
"O registro será enviado para a Lixeira e poderá ser recuperado.",
"The record will be moved to Trash and can be recovered.",
"El registro se enviará a la papelera y se podrá recuperar."
],
[
"Há baixas anteriores ao vencimento. Confirmar?",
"Some settlement dates are before their due dates. Confirm?",
"Hay liquidaciones anteriores al vencimiento. ¿Confirmar?"
],
[
"Deseja sair e bloquear o Planejamento Financeiro?",
"Exit and lock Planejamento Financeiro?",
"¿Salir y bloquear Planejamento Financeiro?"
],
[
"Os dados permanecem neste dispositivo e a conta da nuvem não será desconectada.",
"Data stays on this device and the cloud account will not be disconnected.",
"Los datos permanecen en este dispositivo y no se desconectará la cuenta de la nube."
],
[
"Ocultar fluxo de caixa",
"Hide cash flow",
"Ocultar flujo de caja"
],
[
"Mostrar fluxo de caixa",
"Show cash flow",
"Mostrar flujo de caja"
],
[
"Agrupar por",
"Group by",
"Agrupar por"
],
[
"Dia",
"Day",
"Día"
],
[
"Semana",
"Week",
"Semana"
],
[
"Ocultar dias sem movimento",
"Hide days without activity",
"Ocultar días sin movimientos"
],
[
"Não conciliado com extrato bancário.",
"Not reconciled with a bank statement.",
"No conciliado con un extracto bancario."
],
[
"Todos os Sub-itens",
"All subitems",
"Todos los subelementos"
],
[
"Tipo de pessoa da análise",
"Person type for analysis",
"Tipo de persona del análisis"
],
[
"Modo de análise",
"Analysis mode",
"Modo de análisis"
],
[
"Análise do período",
"Period analysis",
"Análisis del período"
],
[
"Período",
"Period",
"Período"
],
[
"Respeitar filtros atuais",
"Respect current filters",
"Respetar filtros actuales"
],
[
"Resultado, composição e caixa · filtros independentes; pessoa inicial herdada do painel",
"Results, composition and cash flow · independent filters; initial person type inherited from the dashboard",
"Resultado, composición y caja · filtros independientes; tipo de persona inicial del panel"
],
[
"Critério: vencimento.",
"Based on due date.",
"Según fecha de vencimiento."
],
[
"Todos respeitam os filtros aplicados acima. Clique em uma barra, ponto ou fatia para consultar os lançamentos na composição encadeada.",
"All charts follow the filters applied above. Click a bar, point or slice to view the underlying transactions.",
"Todos respetan los filtros aplicados arriba. Haz clic en una barra, punto o segmento para ver los movimientos relacionados."
],
[
"Todos respeitam os filtros aplicados acima. Clique em uma barra, ponto ou fatia para consultar os lançamentos.",
"All charts follow the filters applied above. Click a bar, point or slice to view transactions.",
"Todos respetan los filtros aplicados arriba. Haz clic en una barra, punto o segmento para consultar movimientos."
],
[
"Receitas, saídas e resultado do período",
"Income, outflows and period result",
"Ingresos, salidas y resultado del período"
],
[
"Mapa de calor — saídas por dia",
"Heatmap — outflows by day",
"Mapa de calor — salidas por día"
],
[
"Receitas previstas por vencimento",
"Planned income by due date",
"Ingresos previstos por vencimiento"
],
[
"Receitas previstas por descrição",
"Planned income by description",
"Ingresos previstos por descripción"
],
[
"Movimentos do período",
"Period activity",
"Movimientos del período"
],
[
"Comprometimento",
"Income committed to outflows",
"Compromiso de ingresos"
],
[
"Saídas ÷ receitas",
"Outflows ÷ income",
"Salidas ÷ ingresos"
],
[
"Sem data ou com valor zero",
"Missing date or zero amount",
"Sin fecha o con importe cero"
],
[
"Pagamentos antes dos recebimentos",
"Payments before receipts",
"Pagos antes de los cobros"
],
[
"Saldo disponível conciliado não informado; não foi calculada uma necessidade real de crédito. O alerta respeita o período, tipo de pessoa e filtros selecionados.",
"Reconciled available balance was not provided; no actual borrowing need was calculated. This alert follows the selected period, person type and filters.",
"No se informó el saldo disponible conciliado; no se calculó una necesidad real de crédito. La alerta respeta el período, tipo de persona y filtros seleccionados."
],
[
"Dedução das saídas",
"Outflow deduction",
"Deducción de salidas"
],
[
"Resultado previsto",
"Projected result",
"Resultado previsto"
],
[
"Resultado = receitas − despesas − investimentos. Não inclui saldo inicial e não representa saldo bancário conciliado. Total cadastrado inclui o realizado. Datas da análise: vencimento.",
"Result = income − expenses − investments. Excludes opening balance and does not represent a reconciled bank balance. Registered totals include settled transactions. Analysis uses due dates.",
"Resultado = ingresos − gastos − inversiones. No incluye el saldo inicial ni representa un saldo bancario conciliado. El total registrado incluye lo liquidado. El análisis utiliza las fechas de vencimiento."
],
[
"Em aberto, a partir da referência",
"Outstanding, from the reference date",
"Pendiente, desde la fecha de referencia"
],
[
"Em aberto, anteriores à referência",
"Outstanding, before the reference date",
"Pendiente, anterior a la fecha de referencia"
],
[
"Inclui recebidas",
"Includes received income",
"Incluye ingresos cobrados"
],
[
"Investimentos são separados",
"Investments are shown separately",
"Las inversiones se muestran por separado"
],
[
"Incluídos nas saídas e no resultado",
"Included in outflows and result",
"Incluidas en las salidas y el resultado"
],
[
"Não é poupança realizada",
"Not actual savings",
"No es ahorro realizado"
],
[
"Receitas − despesas − investimentos",
"Income − expenses − investments",
"Ingresos − gastos − inversiones"
],
[
"Modo",
"Mode",
"Modo"
],
[
"Critério",
"Basis",
"Criterio"
],
[
"Resultado:",
"Result:",
"Resultado:"
],
[
"Receitas:",
"Income:",
"Ingresos:"
],
[
"Saídas:",
"Outflows:",
"Salidas:"
],
[
"Inclui investimentos",
"Includes investments",
"Incluye inversiones"
],
[
"Avisos do dia",
"Today's notices",
"Avisos del día"
],
[
"Ainda não há backup registrado neste dispositivo. É importante salvar uma cópia de segurança dos seus dados.",
"No backup has been recorded on this device. Save a backup copy of your data.",
"Todavía no hay una copia de seguridad registrada en este dispositivo. Guarda una copia de tus datos."
],
[
"Nenhum documento.",
"No documents.",
"Ningún documento."
],
[
"Nenhum aviso no momento",
"No notices at the moment",
"No hay avisos en este momento"
],
[
"Lembrete de backup",
"Backup reminder",
"Recordatorio de copia de seguridad"
],
[
"Faça um backup dos seus dados.",
"Back up your data.",
"Haz una copia de seguridad de tus datos."
],
[
"Vencendo hoje",
"Due today",
"Vence hoy"
],
[
"Vencidos",
"Overdue",
"Vencidos"
],
[
"Perfil",
"Profile",
"Perfil"
],
[
"Perfil:",
"Role:",
"Perfil:"
],
[
"Administrador (autorização do serviço)",
"Administrator (service authorization)",
"Administrador (autorización del servicio)"
],
[
"Saldo inicial calculado:",
"Calculated opening balance:",
"Saldo inicial calculado:"
],
[
"Saldo final projetado:",
"Projected closing balance:",
"Saldo final proyectado:"
],
[
"Valores de vencimento",
"Amounts by due date",
"Importes por vencimiento"
],
[
"Mostrar avisos",
"Show notices",
"Mostrar avisos"
],
[
"A receber",
"To receive",
"Por cobrar"
],
[
"Abrir cadastro",
"Open records",
"Abrir registros"
],
[
"Atenção, proporções e qualidade dos dados",
"Alerts, ratios and data quality",
"Alertas, proporciones y calidad de los datos"
],
[
"Baixa integral pelo valor cadastrado. Revise valores individuais em Editar.",
"Settle the full registered amount. Review individual amounts using Edit.",
"Liquidación completa por el importe registrado. Revisa los importes individuales en Editar."
],
[
"Cadastro original",
"Original record",
"Registro original"
],
[
"Conferir registros semelhantes",
"Review similar records",
"Revisar registros similares"
],
[
"Confirmar",
"Confirm",
"Confirmar"
],
[
"Consultar últimos 12 meses",
"Query the last 12 months",
"Consultar los últimos 12 meses"
],
[
"Corrigir cadastro",
"Correct record",
"Corregir registro"
],
[
"Data do pagamento/recebimento",
"Payment/receipt date",
"Fecha de pago/cobro"
],
[
"Data é vencimento, não pagamento efetivo. O destaque marca o maior total diário de saídas no recorte.",
"Dates indicate due dates, not actual payment dates. The highlight marks the largest daily outflow in the selection.",
"Las fechas indican vencimiento, no pago efectivo. Se destaca el mayor total diario de salidas del intervalo."
],
[
"Detalhamento da análise",
"Analysis details",
"Detalle del análisis"
],
[
"Evolução do caixa",
"Cash flow trend",
"Evolución de caja"
],
[
"Fechar ×",
"Close ×",
"Cerrar ×"
],
[
"Filtros avançados ▾",
"Advanced filters ▾",
"Filtros avanzados ▾"
],
[
"Fluxo de caixa filtrado",
"Filtered cash flow",
"Flujo de caja filtrado"
],
[
"Fora do recorte",
"Outside selection",
"Fuera del intervalo"
],
[
"Fora do recorte:",
"Outside selection:",
"Fuera del intervalo:"
],
[
"Histórico N/D:",
"History unavailable:",
"Historial no disponible:"
],
[
"Lançamentos que compõem os valores",
"Transactions behind the amounts",
"Movimientos que componen los importes"
],
[
"Movimento do período",
"Period activity",
"Movimiento del período"
],
[
"Mês anterior × atual",
"Previous × current month",
"Mes anterior × actual"
],
[
"N/D",
"N/A",
"N/D"
],
[
"N/D: histórico não fornecido; Fora do recorte: mês não consultado; Sem registros: nenhum registro corresponde aos filtros em mês com cobertura. Zero exige registros com soma zero.",
"N/A: history not provided; Outside selection: month not queried; No records: no records match the filters in a covered month. Zero requires records totaling zero.",
"N/D: historial no proporcionado; Fuera del intervalo: mes no consultado; Sin registros: ningún registro coincide con los filtros de un mes cubierto. Cero requiere registros cuya suma sea cero."
],
[
"Origem: cadastro financeiro do usuário. Margem prevista não comprova poupança realizada. Filtros e modo são os da análise aplicada; alterações ainda não aplicadas não entram neste relatório.",
"Source: the user's financial records. Projected margin does not prove actual savings. Filters and mode follow the applied analysis; unapplied changes are excluded from this report.",
"Origen: registros financieros del usuario. El margen previsto no demuestra ahorro realizado. Los filtros y el modo son los del análisis aplicado; los cambios sin aplicar se excluyen de este informe."
],
[
"Participação em %",
"Share in %",
"Participación en %"
],
[
"Por página",
"Per page",
"Por página"
],
[
"Problema a conferir",
"Issue to review",
"Problema por revisar"
],
[
"Próxima ›",
"Next ›",
"Siguiente ›"
],
[
"Receitas e saídas",
"Income and outflows",
"Ingresos y salidas"
],
[
"Receitas × saídas",
"Income × outflows",
"Ingresos × salidas"
],
[
"Respeitar período filtrado",
"Respect filtered period",
"Respetar período filtrado"
],
[
"Resultado, composição e caixa • filtros próprios desta análise; tipo de pessoa acompanha o painel",
"Results, composition and cash flow • filters specific to this analysis; person type follows the dashboard",
"Resultado, composición y caja • filtros propios de este análisis; el tipo de persona sigue el panel"
],
[
"Saldo inicial, final e mínimo: N/D. Os filtros de conteúdo selecionam movimentos e não definem disponibilidade de caixa. Valores por vencimento; não conciliados com extrato bancário.",
"Opening, closing and minimum balances: N/A. Content filters select transactions and do not define available cash. Amounts follow due dates and are not reconciled with a bank statement.",
"Saldos inicial, final y mínimo: N/D. Los filtros de contenido seleccionan movimientos y no definen el efectivo disponible. Importes por vencimiento, no conciliados con el extracto bancario."
],
[
"Salvar PDF",
"Save PDF",
"Guardar PDF"
],
[
"Sem registros",
"No records",
"Sin registros"
],
[
"Sem registros:",
"No records:",
"Sin registros:"
],
[
"Sem valores positivos para compor a pizza.",
"No positive values for a pie chart.",
"No hay valores positivos para el gráfico circular."
],
[
"Todos respeitam os filtros aplicados acima. Clique em uma barra, ponto ou fatia para consultar os lançamentos. Barras do resultado são independentes; não representam uma cascata encadeada.",
"All charts follow the filters applied above. Click a bar, point or slice to view transactions. Result bars are independent and do not represent a chained waterfall.",
"Todos respetan los filtros aplicados arriba. Haz clic en una barra, punto o segmento para consultar movimientos. Las barras del resultado son independientes y no representan una cascada encadenada."
],
[
"Total",
"Total",
"Total"
],
[
"Valor em R$",
"Amount in BRL",
"Importe en BRL"
],
[
"Visões salvas",
"Saved views",
"Vistas guardadas"
],
[
"Zero:",
"Zero:",
"Cero:"
],
[
"há cobertura do mês, mas nenhum lançamento corresponde aos filtros.",
"the month is covered, but no transactions match the filters.",
"el mes tiene cobertura, pero ningún movimiento coincide con los filtros."
],
[
"há registros de movimentação e a medida soma zero.",
"there are transaction records and the measure totals zero.",
"hay registros de movimientos y la medida suma cero."
],
[
"mês não consultado no modo atual.",
"month not queried in the current mode.",
"mes no consultado en el modo actual."
],
[
"nenhum histórico foi fornecido nesta análise.",
"no history was provided for this analysis.",
"no se proporcionó historial para este análisis."
],
[
"· Resultado:",
"· Result:",
"· Resultado:"
],
[
"· Saídas:",
"· Outflows:",
"· Salidas:"
],
[
"‹ Anterior",
"‹ Previous",
"‹ Anterior"
],
[
"‹ Voltar",
"‹ Back",
"‹ Volver"
],
[
"em",
"on",
"el"
],
[
"Nenhum aviso no momento.",
"No notices at the moment.",
"No hay avisos en este momento."
],
[
"Avisos ocultos. Clique em Mostrar avisos para consultar.",
"Notices are hidden. Click Show notices to view them.",
"Los avisos están ocultos. Haz clic en Mostrar avisos para consultarlos."
],
[
"EM BRANCO",
"BLANK",
"EN BLANCO"
],
[
"referência",
"reference",
"referencia"
],
[
"último dado salvo; consulta indisponível",
"last saved data; query unavailable",
"último dato guardado; consulta no disponible"
]
];
/* Etapa 35: textos completos dos módulos e mensagens recentes. */
catalogue.push(...[
 [
  "para o envio automático do código, informe também os dados do serviço EmailJS abaixo. Eles podem ser deixados em branco somente se a recuperação por e-mail for configurada posteriormente.",
  "To send the code automatically, enter the EmailJS service details below. Leave them blank only if email recovery will be configured later.",
  "Para enviar el código automáticamente, introduce los datos del servicio EmailJS. Déjalos en blanco solo si la recuperación por correo se configurará más adelante."
 ],
 [
  "O template OTP do EmailJS deve aceitar: email, passcode e time. O sistema também envia to_email, verification_code, app_name e expires_in para compatibilidade.",
  "The EmailJS OTP template must accept email, passcode and time. The app also sends to_email, verification_code, app_name and expires_in for compatibility.",
  "La plantilla OTP de EmailJS debe aceptar email, passcode y time. La aplicación también envía to_email, verification_code, app_name y expires_in por compatibilidad."
 ],
 [
  "A senha de acesso do aplicativo continua independente. A conta acima é usada somente para identificar seu banco na nuvem e permitir que computador e celular compartilhem os mesmos dados.",
  "The app access password remains independent. This account only identifies your cloud database and lets your computer and phone share the same data.",
  "La contraseña de acceso a la aplicación sigue siendo independiente. Esta cuenta solo identifica tu base en la nube y permite compartir los mismos datos entre ordenador y móvil."
 ],
 [
  "Variação mensal — valores e casos não calculáveis",
  "Monthly change — values and non-calculable cases",
  "Variación mensual: valores y casos no calculables"
 ],
 [
  "Variação",
  "Change",
  "Variación"
 ],
 [
  "Participação mensal de rubricas e subitens",
  "Monthly share by category and subcategory",
  "Participación mensual por categoría y subcategoría"
 ],
 [
  "Total mensal do tipo",
  "Monthly total for the type",
  "Total mensual del tipo"
 ],
 [
  "Total da despesa",
  "Total expenses",
  "Gasto total"
 ],
 [
  "Composição financeira do período mensal com nomes das séries",
  "Monthly financial breakdown with series names",
  "Composición financiera mensual con nombres de las series"
 ],
 [
  "Despesas detalhadas por Descrição filtrada",
  "Expenses detailed by filtered description",
  "Gastos detallados por descripción filtrada"
 ],
 [
  "▦ Data de emissão",
  "▦ Issue date",
  "▦ Fecha de emisión"
 ],
 [
  "para um futuro mais seguro.",
  "for a more secure future.",
  "para un futuro más seguro."
 ],
 [
  "Total de despesas pendentes",
  "Total unpaid expenses",
  "Total de gastos pendientes"
 ],
 [
  "Nenhuma receita prevista no mês selecionado.",
  "No planned income in the selected month.",
  "No hay ingresos previstos en el mes seleccionado."
 ],
 [
  "Total de despesas pagas",
  "Total paid expenses",
  "Total de gastos pagados"
 ],
 [
  "Não foi possível abrir o relatório. Tente novamente.",
  "Could not open the report. Try again.",
  "No se pudo abrir el informe. Inténtalo de nuevo."
 ],
 [
  "aplicação financeira",
  "financial investment",
  "inversión financiera"
 ],
 [
  "Seu último backup registrado neste dispositivo foi há",
  "Your last backup on this device was",
  "Tu última copia de seguridad en este dispositivo fue hace"
 ],
 [
  "dias. É importante fazer um novo backup e guardar o arquivo em local seguro.",
  "days ago. Create a new backup and keep the file in a safe place.",
  "días. Crea una nueva copia y guarda el archivo en un lugar seguro."
 ],
 [
  "início aberto",
  "open start date",
  "fecha inicial abierta"
 ],
 [
  "Verde: receitas · Vermelho: despesas. N/D: mês fora do recorte selecionado, não representa movimento zero. Sem lançamentos: nenhum registro no filtro. Totais respeitam o período, inclusive meses parciais.",
  "Green: income · Red: expenses. N/A: month outside the selected period, not zero activity. No transactions: no records match the filter. Totals respect the period, including partial months.",
  "Verde: ingresos · Rojo: gastos. N/D: mes fuera del período seleccionado; no significa movimiento cero. Sin movimientos: ningún registro coincide con el filtro. Los totales respetan el período, incluidos meses parciales."
 ],
 [
  "Saldo inicial disponível: não informado. Saldo bancário final e necessidade efetiva de caixa não são calculados sem conciliação. Alerta restrito aos filtros selecionados.",
  "Available opening balance: not provided. Final bank balance and actual cash needs cannot be calculated without reconciliation. Alert limited to the selected filters.",
  "Saldo inicial disponible: no informado. El saldo bancario final y las necesidades reales de caja no se calculan sin conciliación. Aviso limitado a los filtros seleccionados."
 ],
 [
  "Digite sua dúvida. A pesquisa apresenta trechos dos manuais V4.10.10, com a página de origem. Recursos adicionados depois dessa versão podem não estar documentados.",
  "Enter your question. Search returns excerpts from the V4.10.10 manuals with their source page. Features added later may not be documented.",
  "Escribe tu pregunta. La búsqueda presenta extractos de los manuales V4.10.10 con su página de origen. Las funciones posteriores pueden no estar documentadas."
 ],
 [
  "Olá,",
  "Hello,",
  "Hola,"
 ],
 [
  "Todos os períodos",
  "All periods",
  "Todos los períodos"
 ],
 [
  "Sem vencimento",
  "No due date",
  "Sin vencimiento"
 ],
 [
  "lançamento(s)",
  "transaction(s)",
  "movimiento(s)"
 ],
 [
  "Conexão e sincronização com a nuvem",
  "Cloud connection and synchronization",
  "Conexión y sincronización con la nube"
 ],
 [
  "documento(s) exigem atenção",
  "document(s) need attention",
  "documento(s) requieren atención"
 ],
 [
  "Acesso permitido somente para Administrador.",
  "Access restricted to administrators.",
  "Acceso permitido solo a administradores."
 ],
 [
  "A conta da nuvem mudou. Refaça a sincronização na conta atual.",
  "The cloud account changed. Synchronize again using the current account.",
  "La cuenta de la nube cambió. Sincroniza de nuevo con la cuenta actual."
 ],
 [
  "Sessão expirada. Entre novamente na conta da nuvem. Seus dados locais foram preservados.",
  "Session expired. Sign in to your cloud account again. Your local data was preserved.",
  "Sesión caducada. Vuelve a entrar en tu cuenta de la nube. Tus datos locales se conservaron."
 ],
 [
  "A conta da nuvem mudou. Refaça a sincronização.",
  "The cloud account changed. Synchronize again.",
  "La cuenta de la nube cambió. Sincroniza de nuevo."
 ],
 [
  "Sessão expirada",
  "Session expired",
  "Sesión caducada"
 ],
 [
  "A sessão renovada não está válida.",
  "The renewed session is not valid.",
  "La sesión renovada no es válida."
 ],
 [
  "A conta da nuvem mudou. A sincronização foi interrompida para preservar seus dados.",
  "The cloud account changed. Synchronization stopped to preserve your data.",
  "La cuenta de la nube cambió. Se detuvo la sincronización para conservar tus datos."
 ],
 [
  "A sessão não foi aceita. Entre novamente na conta da nuvem. Seus dados locais foram preservados.",
  "The session was rejected. Sign in to your cloud account again. Your local data was preserved.",
  "La sesión fue rechazada. Vuelve a entrar en tu cuenta de la nube. Tus datos locales se conservaron."
 ],
 [
  "Sem dados.",
  "No data.",
  "Sin datos."
 ],
 [
  "A ponte usa os registros atuais, sem presumir a origem de diferenças por coincidência de valores. O ajuste de datas contempla liquidações com data efetiva diferente do vencimento e registros sem vencimento. Atrasados não são reagendados automaticamente.",
  "The bridge uses current records without inferring the source of differences from matching amounts. Date adjustments include settlements dated differently from their due date and records without a due date. Overdue items are not automatically rescheduled.",
  "El puente usa los registros actuales sin deducir el origen de diferencias por coincidencia de importes. El ajuste de fechas incluye liquidaciones con fecha distinta al vencimiento y registros sin vencimiento. Los atrasados no se reprograman automáticamente."
 ],
 [
  "Orçamento, conciliação bancária, natureza fixa/variável e recorrência não são inferidos. Cenários alternativos dependem de premissas explícitas.",
  "Budgets, bank reconciliation, fixed/variable classifications and recurrence are not inferred. Alternative scenarios require explicit assumptions.",
  "No se deducen presupuestos, conciliación bancaria, naturaleza fija o variable ni recurrencia. Los escenarios alternativos requieren supuestos explícitos."
 ],
 [
  "A abertura soma lançamentos anteriores nos mesmos filtros. O resultado do período não inclui essa abertura. Os saldos não representam disponibilidade bancária conciliada.",
  "The opening balance sums earlier transactions with the same filters. The period result excludes this opening balance. Balances do not represent reconciled bank funds.",
  "El saldo inicial suma movimientos anteriores con los mismos filtros. El resultado del período excluye ese saldo inicial. Los saldos no representan fondos bancarios conciliados."
 ],
 [
  "Previsto, realizado e em aberto",
  "Planned, settled and outstanding",
  "Previsto, liquidado y pendiente"
 ],
 [
  "Semanas começam na segunda-feira. Valores positivos têm sinal + e negativos, sinal -. As projeções não incluem movimentações não cadastradas.",
  "Weeks start on Monday. Positive values show + and negative values show -. Projections exclude transactions that have not been entered.",
  "Las semanas empiezan el lunes. Los valores positivos muestran + y los negativos, -. Las proyecciones excluyen movimientos no registrados."
 ],
 [
  "A biblioteca de Excel ainda não carregou. Tente novamente com conexão ou exporte em CSV.",
  "The Excel library has not loaded yet. Retry with a connection or export as CSV.",
  "La biblioteca de Excel aún no se ha cargado. Reintenta con conexión o exporta en CSV."
 ],
 [
  "Desbloqueie o painel gerencial para gerar o relatório.",
  "Unlock the management panel to generate the report.",
  "Desbloquea el panel de gestión para generar el informe."
 ],
 [
  "Revise o período: a data inicial é posterior à final.",
  "Check the period: the start date is after the end date.",
  "Revisa el período: la fecha inicial es posterior a la final."
 ],
 [
  "Permita a abertura de uma nova aba para visualizar o relatório.",
  "Allow a new tab to view the report.",
  "Permite una nueva pestaña para ver el informe."
 ],
 [
  "Relatório de Fluxo de Caixa Período:",
  "Cash Flow Report — Period:",
  "Informe de flujo de caja — Período:"
 ],
 [
  "Salve o PDF ou exporte a planilha e anexe ao e-mail antes de enviar.",
  "Save the PDF or export the spreadsheet and attach it to the email before sending.",
  "Guarda el PDF o exporta la hoja y adjúntala al correo antes de enviarlo."
 ],
 [
  "Use Mostrar resumo e desbloqueie o painel para consultar o fluxo de caixa.",
  "Use Show summary and unlock the panel to view cash flow.",
  "Usa Mostrar resumen y desbloquea el panel para consultar el flujo de caja."
 ],
 [
  "saldo previsto do periodo",
  "planned period balance",
  "saldo previsto del período"
 ],
 [
  "receitas por rubrica (clique na barra para abrir lancamentos)",
  "income by category (click a bar to view transactions)",
  "ingresos por categoría (pulsa una barra para ver movimientos)"
 ],
 [
  "despesas por rubricas (clique na barra para abrir lancamentos)",
  "expenses by category (click a bar to view transactions)",
  "gastos por categoría (pulsa una barra para ver movimientos)"
 ],
 [
  "total de receitas previstas",
  "total planned income",
  "total de ingresos previstos"
 ],
 [
  "total de saidas",
  "total outflows",
  "total de salidas"
 ],
 [
  "saldo do periodo",
  "period balance",
  "saldo del período"
 ],
 [
  "total da despesa no periodo",
  "total expenses in the period",
  "gasto total del período"
 ],
 [
  "taxa de poupanca prevista",
  "planned savings rate",
  "tasa de ahorro prevista"
 ],
 [
  "mapa de calor — despesas por dia do mes",
  "heat map — expenses by day of the month",
  "mapa de calor — gastos por día del mes"
 ],
 [
  "lancamentos do recorte (detalhamento)",
  "transactions in this selection (details)",
  "movimientos de esta selección (detalle)"
 ],
 [
  "distribuicao por rubrica",
  "breakdown by category",
  "distribución por categoría"
 ],
 [
  "receitas por rubrica e descricoes",
  "income by category and description",
  "ingresos por categoría y descripción"
 ],
 [
  "evolucao do saldo acumulado",
  "cumulative balance over time",
  "evolución del saldo acumulado"
 ],
 [
  "evolucao do saldo projetado",
  "projected balance over time",
  "evolución del saldo proyectado"
 ],
 [
  "Filtrar por",
  "Filter by",
  "Filtrar por"
 ],
 [
  "CLASSIFICAÇÃO",
  "CLASSIFICATION",
  "CLASIFICACIÓN"
 ],
 [
  "lançamento(s): EMPRESA como PJ e demais rubricas como PF, preservando classificações escolhidas.",
  "transaction(s): EMPRESA as PJ and other categories as PF, preserving manual classifications.",
  "movimiento(s): EMPRESA como PJ y las demás categorías como PF, conservando las clasificaciones manuales."
 ],
 [
  "Não foi possível gravar a classificação inicial. Tente novamente após conferir o armazenamento.",
  "Could not save the initial classification. Check storage and try again.",
  "No se pudo guardar la clasificación inicial. Revisa el almacenamiento e inténtalo de nuevo."
 ],
 [
  "Confirme a senha de acesso",
  "Confirm the access password",
  "Confirma la contraseña de acceso"
 ],
 [
  "Mostrar painel e análise",
  "Show panel and analysis",
  "Mostrar panel y análisis"
 ],
 [
  "Saldo acumulado por vencimento",
  "Cumulative balance by due date",
  "Saldo acumulado por vencimiento"
 ],
 [
  "Valor mínimo",
  "Minimum amount",
  "Importe mínimo"
 ],
 [
  "Valor máximo",
  "Maximum amount",
  "Importe máximo"
 ],
 [
  "Saídas (valor absoluto)",
  "Outflows (absolute amount)",
  "Salidas (importe absoluto)"
 ],
 [
  "Compara meses completos e mantém os filtros de conteúdo. Não transforma ausência de histórico em zero. Variação percentual só pode ser calculada com bases comparáveis e base anterior diferente de zero.",
  "Compares full months and keeps content filters. Missing history is not treated as zero. Percentage change requires comparable periods and a nonzero previous baseline.",
  "Compara meses completos y conserva los filtros de contenido. La ausencia de historial no se trata como cero. La variación porcentual requiere períodos comparables y una base anterior distinta de cero."
 ],
 [
  "Receitas × saídas cadastradas",
  "Income × recorded outflows",
  "Ingresos × salidas registradas"
 ],
 [
  "Saídas cadastradas",
  "Recorded outflows",
  "Salidas registradas"
 ],
 [
  "registros de",
  "records out of",
  "registros de"
 ],
 [
  "· Página",
  "· Page",
  "· Página"
 ],
 [
  "Sem vencimento.",
  "No due date.",
  "Sin vencimiento."
 ],
 [
  "· Tipo de pessoa:",
  "· Person type:",
  "· Tipo de persona:"
 ],
 [
  "Consulta dos últimos 12 meses até o mês final, ignorando somente o intervalo de datas.",
  "Shows the last 12 months through the final month, ignoring only the date range.",
  "Consulta los últimos 12 meses hasta el mes final, ignorando solo el intervalo de fechas."
 ],
 [
  "Histórico limitado ao período aplicado.",
  "History limited to the applied period.",
  "Historial limitado al período aplicado."
 ],
 [
  "Salvar visão de Gráficos e Evoluções",
  "Save Charts and Trends view",
  "Guardar vista de gráficos y evolución"
 ],
 [
  "Ex.: despesas de novembro",
  "E.g. November expenses",
  "Ej.: gastos de noviembre"
 ],
 [
  "Visão salva nesta sessão.",
  "View saved for this session.",
  "Vista guardada en esta sesión."
 ],
 [
  "Emitido em",
  "Issued on",
  "Emitido el"
 ],
 [
  "Comprometimento (saídas ÷ receitas)",
  "Commitment (outflows ÷ income)",
  "Compromiso (salidas ÷ ingresos)"
 ],
 [
  "Permita nova aba para imprimir/salvar a análise.",
  "Allow a new tab to print/save the analysis.",
  "Permite una nueva pestaña para imprimir o guardar el análisis."
 ],
 [
  "Conferência de registros semelhantes",
  "Review similar records",
  "Revisar registros similares"
 ],
 [
  "Pagamentos antes da próxima entrada",
  "Payments before the next income",
  "Pagos antes del próximo ingreso"
 ],
 [
  "Mais de 30 dias",
  "More than 30 days",
  "Más de 30 días"
 ],
 [
  "Gráfico de pizza",
  "Pie chart",
  "Gráfico circular"
 ],
 [
  "não informado",
  "not provided",
  "no informado"
 ],
 [
  "Selecionar lançamento",
  "Select transaction",
  "Seleccionar movimiento"
 ],
 [
  "Relatório resumido",
  "Summary report",
  "Informe resumido"
 ],
 [
  "· Emissão:",
  "· Issued:",
  "· Emisión:"
 ],
 [
  "· Critério do período: vencimento",
  "· Period basis: due date",
  "· Criterio del período: vencimiento"
 ],
 [
  "Visão geral do período",
  "Period overview",
  "Visión general del período"
 ],
 [
  "A receber — total em aberto",
  "Receivables — total outstanding",
  "Por cobrar — total pendiente"
 ],
 [
  "Despesas vencidas no período",
  "Expenses overdue in the period",
  "Gastos vencidos en el período"
 ],
 [
  "Saldos e bases de cálculo",
  "Balances and calculation bases",
  "Saldos y bases de cálculo"
 ],
 [
  "Por vencimento, no período:",
  "By due date, in the period:",
  "Por vencimiento, en el período:"
 ],
 [
  "Menor saldo por vencimento:",
  "Lowest balance by due date:",
  "Saldo mínimo por vencimiento:"
 ],
 [
  "Próximos 30 dias, a partir do realizado:",
  "Next 30 days, starting from settled transactions:",
  "Próximos 30 días, a partir de lo liquidado:"
 ],
 [
  "Bases diferentes, não conciliadas com extrato. A projeção parte dos movimentos liquidados cadastrados até a referência e acrescenta os compromissos em aberto dos próximos 30 dias. Atrasados não são recebimentos presumidos.",
  "Different bases, not reconciled with bank statements. Projection starts with recorded settlements through the reference date and adds commitments outstanding in the next 30 days. Overdue items are not presumed received.",
  "Bases diferentes, sin conciliar con extractos bancarios. La proyección parte de las liquidaciones registradas hasta la referencia y añade compromisos pendientes de los próximos 30 días. Los atrasados no se presumen cobrados."
 ],
 [
  "Saldos inicial, final e trajetória: N/D. Este recorte de conteúdo não determina o caixa disponível. Os totais acima se referem somente aos filtros informados.",
  "Opening, closing and balance history: N/A. These content filters do not determine available cash. Totals above apply only to the specified filters.",
  "Saldo inicial, final y trayectoria: N/D. Estos filtros de contenido no determinan la caja disponible. Los totales anteriores se refieren solo a los filtros indicados."
 ],
 [
  "lançamentos na data",
  "transactions on the date",
  "movimientos en la fecha"
 ],
 [
  "data(s) de vencimento: consulte o modo completo.",
  "due date(s): see full mode.",
  "fecha(s) de vencimiento: consulta el modo completo."
 ],
 [
  "Próximas contas a pagar",
  "Next bills to pay",
  "Próximas cuentas por pagar"
 ],
 [
  "Receitas vencidas no período:",
  "Income overdue in the period:",
  "Ingresos vencidos en el período:"
 ],
 [
  "Receitas atrasadas de períodos anteriores:",
  "Income overdue from previous periods:",
  "Ingresos atrasados de períodos anteriores:"
 ],
 [
  "Saídas atrasadas de períodos anteriores:",
  "Outflows overdue from previous periods:",
  "Salidas atrasadas de períodos anteriores:"
 ],
 [
  "Déficit projetado, pela base realizada cadastrada:",
  "Projected shortfall based on recorded settlements:",
  "Déficit proyectado según las liquidaciones registradas:"
 ],
 [
  "Os próximos recebimentos cadastrados estão concentrados em",
  "The next recorded receipts are concentrated in",
  "Los próximos cobros registrados se concentran en"
 ],
 [
  "N/D — lançamentos não fornecidos.",
  "N/A — transactions not provided.",
  "N/D — movimientos no proporcionados."
 ],
 [
  "Receitas e despesas: liquidado, em aberto no prazo e vencido. Valores detalhados na tabela acessível.",
  "Income and expenses: settled, outstanding within term and overdue. Details appear in the accessible table.",
  "Ingresos y gastos: liquidados, pendientes en plazo y vencidos. Valores detallados en la tabla accesible."
 ],
 [
  "Verde: liquidado · Âmbar: em aberto no prazo · Vermelho: vencido",
  "Green: settled · Amber: outstanding within term · Red: overdue",
  "Verde: liquidado · Ámbar: pendiente en plazo · Rojo: vencido"
 ],
 [
  "Tabela dos dados do gráfico",
  "Chart data table",
  "Tabla de datos del gráfico"
 ],
 [
  "N/D — o recorte não permite calcular disponibilidade de caixa.",
  "N/A — the selection does not determine available cash.",
  "N/D — la selección no permite calcular la caja disponible."
 ],
 [
  "Gráficos do resumo",
  "Summary charts",
  "Gráficos del resumen"
 ],
 [
  "Trajetória dos próximos 30 dias",
  "Next 30 days' balance path",
  "Trayectoria de los próximos 30 días"
 ],
 [
  "Os cinco maiores lançamentos de despesa",
  "Five largest expense transactions",
  "Los cinco mayores movimientos de gasto"
 ],
 [
  "Valores e gráficos usam a mesma fotografia dos dados. Conteúdo detalhado disponível no modo completo.",
  "Values and charts use the same data snapshot. Detailed content is available in full mode.",
  "Los valores y gráficos usan la misma instantánea de datos. El contenido detallado está disponible en modo completo."
 ],
 [
  "Conteúdo do relatório",
  "Report contents",
  "Contenido del informe"
 ],
 [
  "Como deseja gerar o relatório?",
  "How would you like to generate the report?",
  "¿Cómo quieres generar el informe?"
 ],
 [
  "Escolha o modo antes de personalizar o conteúdo. Os dois modos usam os mesmos dados e filtros desta exportação.",
  "Choose the mode before customizing content. Both modes use the same data and filters for this export.",
  "Elige el modo antes de personalizar el contenido. Ambos usan los mismos datos y filtros de esta exportación."
 ],
 [
  "Modo do relatório",
  "Report mode",
  "Modo del informe"
 ],
 [
  "Incluir no relatório completo",
  "Include in full report",
  "Incluir en el informe completo"
 ],
 [
  "Orientação",
  "Orientation",
  "Orientación"
 ],
 [
  "Salvar preferências deste modo para este relatório",
  "Save this mode's preferences for this report",
  "Guardar las preferencias de este modo para este informe"
 ],
 [
  "Visão Geral",
  "Overview",
  "Visión general"
 ],
 [
  "Gráfico Receitas × despesas",
  "Income × expenses chart",
  "Gráfico de ingresos × gastos"
 ],
 [
  "Gráfico de saldo projetado",
  "Projected balance chart",
  "Gráfico del saldo proyectado"
 ],
 [
  "Preferências não puderam ser salvas.",
  "Could not save preferences.",
  "No se pudieron guardar las preferencias."
 ],
 [
  "Selecione ao menos um conteúdo.",
  "Select at least one content item.",
  "Selecciona al menos un contenido."
 ],
 [
  "Relatório completo preparado com as seleções atuais.",
  "Full report prepared with the current selections.",
  "Informe completo preparado con la selección actual."
 ],
 [
  "Gerar PDF abre a impressão do Chrome: escolha Salvar como PDF. Confira papel, orientação e margens na janela do navegador.",
  "Generate PDF opens Chrome's print dialog: choose Save as PDF. Check paper size, orientation and margins in the browser dialog.",
  "Generar PDF abre el diálogo de impresión de Chrome: elige Guardar como PDF. Revisa papel, orientación y márgenes en el diálogo del navegador."
 ],
 [
  "Clique em Pré-visualizar para conferir o modo escolhido.",
  "Click Preview to check the selected mode.",
  "Pulsa Vista previa para comprobar el modo elegido."
 ],
 [
  "Gráfico do relatório",
  "Report chart",
  "Gráfico del informe"
 ],
 [
  "Um gráfico não pôde ser convertido. Confira sua prévia antes de salvar.",
  "A chart could not be converted. Check its preview before saving.",
  "No se pudo convertir un gráfico. Revisa su vista previa antes de guardar."
 ],
 [
  "Permita uma nova aba para visualizar o relatório.",
  "Allow a new tab to view the report.",
  "Permite una nueva pestaña para ver el informe."
 ],
 [
  "Filtros aplicados na janela de gráficos",
  "Filters applied in the charts window",
  "Filtros aplicados en la ventana de gráficos"
 ],
 [
  "Cotação indisponível.",
  "Exchange rate unavailable.",
  "Cotización no disponible."
 ],
 [
  "Moeda-base: BRL (R$). Valores originais, sem conversão.",
  "Base currency: BRL (R$). Original amounts, without conversion.",
  "Moneda base: BRL (R$). Importes originales, sin conversión."
 ],
 [
  "Cotação indisponível: valores exibidos em BRL (R$).",
  "Exchange rate unavailable: amounts shown in BRL (R$).",
  "Cotización no disponible: importes en BRL (R$)."
 ],
 [
  "Consulta em",
  "Display currency:",
  "Consulta en"
 ],
 [
  "(Brasília) · Consulta:",
  "(Brasília) · Viewed:",
  "(Brasilia) · Consulta:"
 ],
 [
  "Atualizar cotação / Refresh / Actualizar",
  "Refresh exchange rate",
  "Actualizar cotización"
 ],
 [
  "Sem fechamento PTAX.",
  "No PTAX closing rate.",
  "Sin cierre PTAX."
 ],
 [
  "Sem atualização.",
  "Not updated.",
  "Sin actualizar."
 ],
 [
  "Usando a cotação salva, confira a data.",
  "Using the saved exchange rate; check its date.",
  "Se usa la cotización guardada; revisa su fecha."
 ],
 [
  "Exibição em R$.",
  "Amounts shown in R$.",
  "Importes en R$."
 ],
 [
  "Aguarde uma cotação válida ou selecione BRL antes de gerar o relatório.",
  "Wait for a valid exchange rate or select BRL before generating the report.",
  "Espera una cotización válida o selecciona BRL antes de generar el informe."
 ],
 [
  "Painel e lançamentos com rolagem independente",
  "Panel and transactions scroll independently",
  "Panel y movimientos con desplazamiento independiente"
 ],
 [
  "Sem título",
  "Untitled",
  "Sin título"
 ],
 [
  "(cópia de conflito)",
  "(conflict copy)",
  "(copia en conflicto)"
 ],
 [
  "gravação",
  "saving",
  "guardado"
 ],
 [
  "autenticação",
  "authentication",
  "autenticación"
 ],
 [
  "Não foi possível concluir a operação. As notas pendentes continuam neste dispositivo.",
  "Could not complete the operation. Pending notes remain on this device.",
  "No se pudo completar la operación. Las notas pendientes siguen en este dispositivo."
 ],
 [
  "A sessão da nuvem não foi aceita. Entre novamente na mesma conta para sincronizar as notas pendentes.",
  "The cloud session was rejected. Sign in to the same account again to synchronize pending notes.",
  "La sesión de la nube fue rechazada. Vuelve a entrar en la misma cuenta para sincronizar las notas pendientes."
 ],
 [
  "A API não encontrou a função das notas. Confira o projeto Supabase conectado e a atualização do cache da API.",
  "The API could not find the notes function. Check the connected Supabase project and refresh the API cache.",
  "La API no encontró la función de notas. Revisa el proyecto Supabase conectado y actualiza la caché de la API."
 ],
 [
  "A API não encontrou a tabela das notas neste projeto. Confira se o aplicativo usa o mesmo Supabase em que o SQL foi executado.",
  "The API could not find the notes table in this project. Check that the app uses the same Supabase where the SQL was run.",
  "La API no encontró la tabla de notas en este proyecto. Comprueba que la aplicación usa el mismo Supabase donde se ejecutó el SQL."
 ],
 [
  "A estrutura da tabela de notas não corresponde à versão do aplicativo. Confira as colunas da tabela no mesmo projeto Supabase.",
  "The notes table structure does not match this app version. Check its columns in the same Supabase project.",
  "La estructura de la tabla de notas no coincide con esta versión. Revisa sus columnas en el mismo proyecto Supabase."
 ],
 [
  "O servidor recusou o formato de uma nota. A alteração local foi mantida para correção e reenvio.",
  "The server rejected a note's format. Your local change was kept for correction and resending.",
  "El servidor rechazó el formato de una nota. El cambio local se conservó para corregirlo y reenviarlo."
 ],
 [
  "Não foi possível confirmar o salvamento neste dispositivo. Mantenha o editor aberto e exporte o rascunho.",
  "Could not confirm saving on this device. Keep the editor open and export your draft.",
  "No se pudo confirmar el guardado en este dispositivo. Mantén el editor abierto y exporta el borrador."
 ],
 [
  "não identificado",
  "unidentified",
  "no identificado"
 ],
 [
  "Fechar bloco de notas",
  "Close notes",
  "Cerrar notas"
 ],
 [
  "Cor da nota",
  "Note color",
  "Color de la nota"
 ],
 [
  "Título da nota",
  "Note title",
  "Título de la nota"
 ],
 [
  "somente recebimentos identificados. Contas a receber não entram no caixa realizado.",
  "only identified receipts. Receivables do not count toward settled cash flow.",
  "solo cobros identificados. Las cuentas por cobrar no forman parte de la caja liquidada."
 ],
 [
  "os realizados usam a data de pagamento. Quando falta, o painel aprovado usa o vencimento e registra a lacuna na conferência abaixo. Pendências usam vencimento.",
  "settled items use the payment date. If it is missing, the approved panel uses the due date and flags the gap below. Pending items use the due date.",
  "los liquidados usan la fecha de pago. Si falta, el panel aprobado usa el vencimiento y señala la ausencia abajo. Los pendientes usan el vencimiento."
 ],
 [
  "Classificação:",
  "Classification:",
  "Clasificación:"
 ],
 [
  "Informações ausentes:",
  "Missing information:",
  "Información ausente:"
 ],
 [
  "renda fixa garantida, saldo bancário, reserva disponível e saldo/taxa/prazo de dívidas não são presumidos. Não informado é diferente de zero.",
  "guaranteed fixed income, bank balance, available reserves and debt balances/rates/terms are not assumed. Not provided differs from zero.",
  "No se presumen renta fija garantizada, saldo bancario, reserva disponible ni saldos, tasas y plazos de deudas. No informado es distinto de cero."
 ],
 [
  "Simulações:",
  "Simulations:",
  "Simulaciones:"
 ],
 [
  "taxa e aportes são hipóteses editáveis, sem garantia de rendimento. Não gravam nem alteram lançamentos.",
  "rates and contributions are editable assumptions with no guaranteed return. They do not save or change transactions.",
  "las tasas y aportaciones son supuestos editables sin rentabilidad garantizada. No guardan ni modifican movimientos."
 ],
 [
  "Receitas a receber — detalhamento",
  "Unreceived income — details",
  "Ingresos por cobrar — detalle"
 ],
 [
  "Valores previstos, ainda não recebidos",
  "Planned amounts, not yet received",
  "Importes previstos, aún no cobrados"
 ],
 [
  "dos recebíveis em aberto estão vencidos. Total previsto no recorte:",
  "of outstanding receivables are overdue. Planned total in this selection:",
  "de las cuentas por cobrar pendientes están vencidas. Total previsto de la selección:"
 ],
 [
  "Fonte / descrição",
  "Source / description",
  "Fuente / descripción"
 ],
 [
  "Situação pela data",
  "Status based on date",
  "Situación según la fecha"
 ],
 [
  "Sem identificação",
  "Unidentified",
  "Sin identificación"
 ],
 [
  "Sem status",
  "No status",
  "Sin estado"
 ],
 [
  "Nenhum recebível em aberto nos filtros atuais.",
  "No outstanding receivables match the current filters.",
  "No hay cuentas por cobrar pendientes con los filtros actuales."
 ],
 [
  "Próxima conferência: registrar a data efetiva do recebimento e revisar o status após conciliação. Este bloco é somente leitura.",
  "Next review: enter actual receipt dates and check status after reconciliation. This block is read-only.",
  "Próxima revisión: registra las fechas reales de cobro y revisa el estado tras conciliar. Este bloque es de solo lectura."
 ],
 [
  "Sem data efetiva de pagamento",
  "Missing actual payment date",
  "Sin fecha real de pago"
 ],
 [
  "O cálculo atual usa o vencimento quando a data do pagamento está ausente.",
  "The current calculation uses the due date when the payment date is missing.",
  "El cálculo actual usa el vencimiento cuando falta la fecha de pago."
 ],
 [
  "Identifica datas de pagamento com status ainda pendente.",
  "Identifies payment dates with a still-pending status.",
  "Identifica fechas de pago con un estado aún pendiente."
 ],
 [
  "Datas inválidas / sem datas válidas",
  "Invalid dates / no valid dates",
  "Fechas inválidas / sin fechas válidas"
 ],
 [
  "Registros sem data válida não podem ser atribuídos com segurança ao período.",
  "Records without a valid date cannot be reliably assigned to the period.",
  "Los registros sin fecha válida no pueden asignarse con seguridad al período."
 ],
 [
  "Status fora do padrão lido",
  "Status outside the recognized standard",
  "Estado fuera del estándar reconocido"
 ],
 [
  "Revisar nomenclaturas antes de consolidar o realizado.",
  "Review status names before consolidating settled totals.",
  "Revisa los nombres de estado antes de consolidar lo liquidado."
 ],
 [
  "Possíveis transferências internas",
  "Possible internal transfers",
  "Posibles transferencias internas"
 ],
 [
  "Identificadas pelo texto. Conferir antes de tratar como receita ou despesa de consumo.",
  "Identified from text. Review before treating them as income or consumption expenses.",
  "Identificadas por el texto. Revísalas antes de tratarlas como ingresos o gastos de consumo."
 ],
 [
  "Conferência de PF/PJ e qualidade dos dados",
  "PF/PJ and data quality review",
  "Revisión de PF/PJ y calidad de los datos"
 ],
 [
  "lançamento(s), conforme o campo de pessoa no cadastro",
  "transaction(s), according to the registered person type",
  "movimiento(s), según el tipo de persona registrado"
 ],
 [
  "PF/PJ não é inferido como natureza tributária. Despesas sem classificação de consumo reconhecida:",
  "PF/PJ is not inferred as tax classification. Expenses without a recognized consumption classification:",
  "PF/PJ no se deduce como clasificación fiscal. Gastos sin clasificación de consumo reconocida:"
 ],
 [
  "A conferência não corrige nem exclui registros. A ausência de sinalizações não equivale a uma auditoria completa.",
  "This review does not correct or delete records. No flags does not imply a complete audit.",
  "Esta revisión no corrige ni elimina registros. La ausencia de avisos no equivale a una auditoría completa."
 ],
 [
  "% da receita média recebida",
  "% of average income received",
  "% de los ingresos medios cobrados"
 ],
 [
  "Oportunidades de economia e simulador de poupança",
  "Savings opportunities and savings simulator",
  "Oportunidades de ahorro y simulador de ahorro"
 ],
 [
  "Economias potenciais informadas por você",
  "Potential savings you provide",
  "Ahorros potenciales indicados por ti"
 ],
 [
  "Revisão de juros / contratos",
  "Interest / contract review",
  "Revisión de intereses / contratos"
 ],
 [
  "Condomínio / serviços recorrentes",
  "Condominium fees / recurring services",
  "Comunidad / servicios recurrentes"
 ],
 [
  "Atualizar cenário de economia",
  "Update savings scenario",
  "Actualizar escenario de ahorro"
 ],
 [
  "· Projeção em 12 meses:",
  "· 12-month projection:",
  "· Proyección a 12 meses:"
 ],
 [
  "Simulação de aportes mensais",
  "Monthly contribution simulation",
  "Simulación de aportaciones mensuales"
 ],
 [
  "Base dos percentuais: média da receita efetivamente recebida nos meses do recorte (",
  "Percentage baseline: average income actually received in the selected months (",
  "Base de los porcentajes: ingresos medios realmente cobrados en los meses seleccionados ("
 ],
 [
  "). Essa média não representa renda fixa garantida. Taxa hipotética editável:",
  "). This average is not guaranteed fixed income. Editable hypothetical rate:",
  "). Esta media no es una renta fija garantizada. Tasa hipotética editable:"
 ],
 [
  "% ao mês. Aportes no fim de cada mês, sem saldo inicial.",
  "% per month. Contributions at each month-end, with no opening balance.",
  "% al mes. Aportaciones al final de cada mes, sin saldo inicial."
 ],
 [
  "Cenário",
  "Scenario",
  "Escenario"
 ],
 [
  "Prazo em meses",
  "Term in months",
  "Plazo en meses"
 ],
 [
  "Taxa hipotética (% ao mês)",
  "Hypothetical rate (% per month)",
  "Tasa hipotética (% mensual)"
 ],
 [
  "Informe um aporte para calcular",
  "Enter a contribution to calculate",
  "Introduce una aportación para calcular"
 ],
 [
  "· Rendimento hipotético:",
  "· Hypothetical return:",
  "· Rendimiento hipotético:"
 ],
 [
  "Comparação com a reserva: faltam",
  "Reserve target comparison: still needed",
  "Comparación con la reserva: faltan"
 ],
 [
  "alcança",
  "reaches",
  "alcanza"
 ],
 [
  "não alcança",
  "does not reach",
  "no alcanza"
 ],
 [
  "esse valor no prazo escolhido, sob a hipótese acima.",
  "that amount within the selected term, under the assumption above.",
  "ese importe en el plazo elegido, con el supuesto anterior."
 ],
 [
  "A comparação com a meta de reserva exige reserva atual informada e gastos essenciais identificados.",
  "Comparing against the reserve target requires the current reserve and identified essential expenses.",
  "La comparación con la meta de reserva requiere la reserva actual y gastos esenciales identificados."
 ],
 [
  "Todos os cenários são ilustrativos e permanecem apenas nesta sessão.",
  "All scenarios are illustrative and remain only in this session.",
  "Todos los escenarios son ilustrativos y permanecen solo en esta sesión."
 ],
 [
  "Conciliar recebíveis vencidos",
  "Reconcile overdue receivables",
  "Conciliar cobros vencidos"
 ],
 [
  "em aberto: confirmar recebimentos e suas datas efetivas.",
  "outstanding: confirm receipts and their actual dates.",
  "pendientes: confirma los cobros y sus fechas reales."
 ],
 [
  "realizados sem data válida de pagamento e",
  "settled items without a valid payment date and",
  "liquidados sin fecha válida de pago y"
 ],
 [
  "situações de pagamento/status a conferir.",
  "payment/status discrepancies to review.",
  "discrepancias de pago y estado que revisar."
 ],
 [
  "Validar PF/PJ e classificação",
  "Validate PF/PJ and classification",
  "Validar PF/PJ y clasificación"
 ],
 [
  "Conferir itens não classificados e possíveis transferências antes de adotar totais como orçamento essencial.",
  "Review unclassified items and possible transfers before using totals as an essential budget.",
  "Revisa partidas sin clasificar y posibles transferencias antes de usar los totales como presupuesto esencial."
 ],
 [
  "Informar a reserva disponível",
  "Provide the available reserve",
  "Informar la reserva disponible"
 ],
 [
  "Use a seção 08 para simular a cobertura com o valor reservado que você confirmar.",
  "Use section 08 to simulate coverage with the reserve amount you confirm.",
  "Usa la sección 08 para simular la cobertura con el importe de reserva que confirmes."
 ],
 [
  "Detalhar dívidas antes de estimar economia",
  "Detail debts before estimating savings",
  "Detallar las deudas antes de estimar ahorros"
 ],
 [
  "Parcelas pagas não comprovam juros. Saldo devedor, credor, taxa e prazo precisam ser informados para comparar renegociações.",
  "Paid installments do not prove interest costs. Provide the debt balance, lender, rate and term to compare renegotiations.",
  "Las cuotas pagadas no acreditan intereses. Indica saldo deudor, acreedor, tasa y plazo para comparar renegociaciones."
 ],
 [
  "Prioridades e plano de conferência",
  "Priorities and review plan",
  "Prioridades y plan de revisión"
 ],
 [
  "Renda fixa mensal: não identificada de forma verificável neste cadastro. Investimentos registrados não demonstram o patrimônio total fora do sistema.",
  "Fixed monthly income: not verifiably identified in these records. Recorded investments do not show total wealth outside this system.",
  "Renta fija mensual: no identificada de forma verificable en estos registros. Las inversiones registradas no muestran el patrimonio total fuera del sistema."
 ],
 [
  "CSV com aspas não fechadas.",
  "CSV contains an unclosed quotation mark.",
  "El CSV contiene comillas sin cerrar."
 ],
 [
  "Arquivo sem lançamentos.",
  "File has no transactions.",
  "El archivo no contiene movimientos."
 ],
 [
  "Cabeçalhos não reconhecidos. Use o CSV ou XLSX de lançamentos do projeto.",
  "Unrecognized headers. Use the project's transactions CSV or XLSX.",
  "Encabezados no reconocidos. Usa el CSV o XLSX de movimientos del proyecto."
 ],
 [
  "Tipo não reconhecido na linha",
  "Unrecognized type on row",
  "Tipo no reconocido en la fila"
 ],
 [
  "Valor inválido na linha",
  "Invalid amount on row",
  "Importe inválido en la fila"
 ],
 [
  "O leitor de Excel não está disponível. Utilize o CSV equivalente ou aguarde o carregamento do leitor.",
  "The Excel reader is unavailable. Use the equivalent CSV or wait for the reader to load.",
  "El lector de Excel no está disponible. Usa el CSV equivalente o espera a que se cargue el lector."
 ],
 [
  "Sem registros para o período e os filtros selecionados.",
  "No records match the selected period and filters.",
  "No hay registros para el período y los filtros seleccionados."
 ],
 [
  "Gráfico circular indisponível sem valores positivos. Use linhas ou barras para valores negativos.",
  "A pie chart requires positive values. Use lines or bars for negative values.",
  "El gráfico circular requiere valores positivos. Usa líneas o barras para valores negativos."
 ],
 [
  "Entre no aplicativo para consultar o Dashboard Pessoal.",
  "Sign in to view the Personal Dashboard.",
  "Entra en la aplicación para consultar el panel personal."
 ],
 [
  "Até",
  "To",
  "Hasta"
 ],
 [
  "Os indicadores e gráficos mostram apenas recebidos e pagos, pela data efetiva. A tabela abaixo inclui todos os cadastros com vencimento no período, inclusive pendentes. Um lançamento em aberto não equivale a valor realizado.",
  "Indicators and charts show only received and paid amounts, by actual date. The table below includes all records due in the period, including pending items. An outstanding transaction is not a settled amount.",
  "Los indicadores y gráficos muestran solo importes cobrados y pagados, por fecha real. La tabla incluye todos los registros con vencimiento en el período, también pendientes. Un movimiento pendiente no equivale a un importe liquidado."
 ],
 [
  "Acumulação iniciada em zero no começo do recorte. Não representa saldo bancário conciliado nem inclui saldo anterior.",
  "Accumulation starts at zero at the beginning of the selection. It is not a reconciled bank balance and excludes any opening balance.",
  "La acumulación empieza en cero al inicio de la selección. No representa un saldo bancario conciliado ni incluye saldo anterior."
 ],
 [
  "Esta seção apresenta custo financeiro, separado dos aportes em investimentos da seção 02. Não pressupõe que todo investimento seja uma despesa ou um custo de juros.",
  "This section shows financial costs, separately from the investment contributions in section 02. Investments are not assumed to be expenses or interest costs.",
  "Esta sección presenta costes financieros, separados de las aportaciones de inversión de la sección 02. No se presupone que una inversión sea un gasto o coste de intereses."
 ],
 [
  "Reserva disponível (R$)",
  "Available reserve (R$)",
  "Reserva disponible (R$)"
 ],
 [
  "Meta em meses",
  "Target in months",
  "Meta en meses"
 ],
 [
  "Planejamento Financeiro · Dados da conta atual · Simulações ilustrativas · Nenhum lançamento é alterado por este painel.",
  "Financial Planning · Current account data · Illustrative simulations · This panel does not change transactions.",
  "Planificación financiera · Datos de la cuenta actual · Simulaciones ilustrativas · Este panel no modifica movimientos."
 ],
 [
  "Pontos e lançamentos",
  "Points and transactions",
  "Puntos y movimientos"
 ],
 [
  "Use Salvar como PDF na janela de impressão.",
  "Use Save as PDF in the print dialog.",
  "Usa Guardar como PDF en el diálogo de impresión."
 ],
 [
  "Buscar opções",
  "Search options",
  "Buscar opciones"
 ],
 [
  "Rosca indisponível sem composição positiva. Valores exibidos em barras.",
  "A doughnut chart requires a positive breakdown. Values are shown as bars.",
  "La gráfica de anillo requiere una composición positiva. Los valores se muestran en barras."
 ],
 [
  "Análises comparativas",
  "Comparative analysis",
  "Análisis comparativos"
 ],
 [
  "Selecione a comparação",
  "Select comparison",
  "Selecciona la comparación"
 ],
 [
  "Mês atual da comparação",
  "Current comparison month",
  "Mes actual de comparación"
 ],
 [
  "Escolha uma análise para gerar o gráfico comparativo.",
  "Choose an analysis to generate the comparison chart.",
  "Elige un análisis para generar el gráfico comparativo."
 ],
 [
  "Mês atual da comparação em andamento: os valores podem estar incompletos em relação ao mês anterior.",
  "The current comparison month is still in progress: values may be incomplete compared with the previous month.",
  "El mes actual de comparación sigue en curso: los valores pueden estar incompletos frente al mes anterior."
 ],
 [
  "Sem lançamentos para a comparação e os filtros selecionados. Zero exibido significa ausência de registros neste recorte, não garantia de mês completo.",
  "No transactions match the comparison and selected filters. Displayed zero means no records in this selection, not a guaranteed complete month.",
  "No hay movimientos para la comparación y los filtros seleccionados. El cero indica ausencia de registros en esta selección, no garantiza un mes completo."
 ],
 [
  "Este quadro compara meses completos, substituindo apenas as datas do período e o autofiltro Mês. Pessoa, tipo, rubrica, sub-item, status, busca, valores e outros autofiltros permanecem ativos e podem deixar uma série sem registros. Investimentos ficam fora das despesas. Variação percentual: N/D quando o total anterior é zero ou negativo. Clique em uma barra para conferir seus lançamentos.",
  "This compares full months, changing only the date range and Month autofilter. Person, type, category, subcategory, status, search, amounts and other autofilters remain active and may leave a series empty. Investments are excluded from expenses. Percentage change: N/A when the previous total is zero or negative. Click a bar to view its transactions.",
  "Este cuadro compara meses completos y solo sustituye las fechas y el autofiltro Mes. Persona, tipo, categoría, subcategoría, estado, búsqueda, importes y demás autofiltros siguen activos y pueden dejar una serie sin registros. Las inversiones se excluyen de los gastos. Variación porcentual: N/D si el total anterior es cero o negativo. Pulsa una barra para ver sus movimientos."
 ],
 [
  "Rosca indisponível sem composição positiva. Consulte os valores em barras.",
  "A doughnut chart requires a positive breakdown. See the amounts in bars.",
  "La gráfica de anillo requiere una composición positiva. Consulta los importes en barras."
 ],
 [
  "total do período",
  "period total",
  "total del período"
 ],
 [
  "Sem registros para o período, base e filtros selecionados.",
  "No records match the selected period, basis and filters.",
  "No hay registros para el período, la base y los filtros seleccionados."
 ],
 [
  "Pesquisar descrição ou observação",
  "Search description or notes",
  "Buscar descripción u observaciones"
 ],
 [
  "Gráfico interativo",
  "Interactive chart",
  "Gráfico interactivo"
 ],
 [
  "Despesas por categoria",
  "Expenses by category",
  "Gastos por categoría"
 ],
 [
  "Não informada",
  "Not provided",
  "No informada"
 ],
 [
  "Não foi possível identificar a conta do planejamento.",
  "Could not identify the planning account.",
  "No se pudo identificar la cuenta de planificación."
 ],
 [
  "Planejamento não pôde ser lido. Nenhum dado existente foi substituído.",
  "Could not read the plan. No existing data was replaced.",
  "No se pudo leer la planificación. No se sustituyeron datos existentes."
 ],
 [
  "Planejamento salvo neste navegador, separado dos lançamentos.",
  "Plan saved in this browser, separately from transactions.",
  "Planificación guardada en este navegador, separada de los movimientos."
 ],
 [
  "Não foi salvo:",
  "Not saved:",
  "No se guardó:"
 ],
 [
  "Comparação não disponível",
  "Comparison unavailable",
  "Comparación no disponible"
 ],
 [
  "Realizado + pendências (previsão)",
  "Settled + pending (forecast)",
  "Liquidado + pendiente (previsión)"
 ],
 [
  "Realizado até",
  "Settled through",
  "Liquidado hasta"
 ],
 [
  "Mês atual",
  "Current month",
  "Mes actual"
 ],
 [
  "Conta bancária",
  "Bank account",
  "Cuenta bancaria"
 ],
 [
  "Descrição / observação",
  "Description / notes",
  "Descripción / observaciones"
 ],
 [
  "Base do fluxo",
  "Cash flow basis",
  "Base del flujo"
 ],
 [
  "Excluir transferências internas marcadas explicitamente",
  "Exclude explicitly marked internal transfers",
  "Excluir transferencias internas marcadas explícitamente"
 ],
 [
  "Entradas da base selecionada",
  "Inflows on the selected basis",
  "Entradas según la base seleccionada"
 ],
 [
  "Saldo do período",
  "Period balance",
  "Saldo del período"
 ],
 [
  "Taxa de poupança antes de aportes",
  "Savings rate before contributions",
  "Tasa de ahorro antes de aportaciones"
 ],
 [
  "Posição informada em",
  "Position provided as of",
  "Posición informada al"
 ],
 [
  "Ativos e dívidas não informados",
  "Assets and debts not provided",
  "Activos y deudas no informados"
 ],
 [
  "(mesma quantidade de dias decorridos)",
  "(same number of elapsed days)",
  "(misma cantidad de días transcurridos)"
 ],
 [
  "Clique em um ponto ou barra para conferir os dados.",
  "Click a point or bar to check the data.",
  "Pulsa un punto o barra para comprobar los datos."
 ],
 [
  "Lançamentos do recorte",
  "Transactions in the selection",
  "Movimientos de la selección"
 ],
 [
  "Diário",
  "Daily",
  "Diario"
 ],
 [
  "Saldo estimado com abertura informada",
  "Estimated balance with provided opening balance",
  "Saldo estimado con saldo inicial informado"
 ],
 [
  "Movimento acumulado (início em zero)",
  "Cumulative movement (starting at zero)",
  "Movimiento acumulado (inicio en cero)"
 ],
 [
  "Saídas: despesas + aportes",
  "Outflows: expenses + contributions",
  "Salidas: gastos + aportaciones"
 ],
 [
  "💸 Fluxo de caixa: entradas, saídas e momento",
  "💸 Cash flow: inflows, outflows and timing",
  "💸 Flujo de caja: entradas, salidas y momento"
 ],
 [
  "Visualização",
  "View",
  "Visualización"
 ],
 [
  "Gráfico",
  "Chart",
  "Gráfico"
 ],
 [
  "Linha de saldo",
  "Balance line",
  "Línea de saldo"
 ],
 [
  "Movimento acumulado do recorte",
  "Cumulative movement in the selection",
  "Movimiento acumulado de la selección"
 ],
 [
  "Saldo com abertura informada",
  "Balance with provided opening amount",
  "Saldo con saldo inicial informado"
 ],
 [
  "↓ Saídas (despesas + aportes)",
  "↓ Outflows (expenses + contributions)",
  "↓ Salidas (gastos + aportaciones)"
 ],
 [
  "Não há movimentos até a data de referência para este período.",
  "No movements through the reference date for this period.",
  "No hay movimientos hasta la fecha de referencia para este período."
 ],
 [
  "Movimento líquido",
  "Net movement",
  "Movimiento neto"
 ],
 [
  "Ver tabela do fluxo (alternativa textual ao gráfico)",
  "View cash flow table (text alternative to chart)",
  "Ver tabla del flujo (alternativa textual al gráfico)"
 ],
 [
  "Acumulado do recorte",
  "Selection cumulative total",
  "Acumulado de la selección"
 ],
 [
  "Saldo com abertura",
  "Balance including opening amount",
  "Saldo con saldo inicial"
 ],
 [
  "Ver recebíveis vencidos",
  "View overdue receivables",
  "Ver cobros vencidos"
 ],
 [
  "Recebíveis vencidos",
  "Overdue receivables",
  "Cobros vencidos"
 ],
 [
  "Contas a pagar no período",
  "Bills to pay in the period",
  "Cuentas por pagar en el período"
 ],
 [
  "📂 Para onde o dinheiro está indo",
  "📂 Where the money is going",
  "📂 A dónde va el dinero"
 ],
 [
  "Sem despesas neste recorte.",
  "No expenses in this selection.",
  "No hay gastos en esta selección."
 ],
 [
  "Evolução mensal das categorias",
  "Monthly category trends",
  "Evolución mensual por categoría"
 ],
 [
  "Evolução mensal das despesas por categoria",
  "Monthly expense trends by category",
  "Evolución mensual de gastos por categoría"
 ],
 [
  "🎯 Orçamento planejado × realizado",
  "🎯 Planned vs actual budget",
  "🎯 Presupuesto previsto frente al real"
 ],
 [
  "+ Definir orçamento",
  "+ Set budget",
  "+ Definir presupuesto"
 ],
 [
  "Não há limites informados neste escopo e período. Gasto realizado não é limite de orçamento.",
  "No limits provided for this scope and period. Actual spending is not a budget limit.",
  "No hay límites informados para este ámbito y período. El gasto real no es un límite presupuestario."
 ],
 [
  "Filtrar orçamento",
  "Filter budget",
  "Filtrar presupuesto"
 ],
 [
  "Acima do limite:",
  "Over budget:",
  "Por encima del límite:"
 ],
 [
  "Dívidas",
  "Debts",
  "Deudas"
 ],
 [
  "Líquido",
  "Net",
  "Neto"
 ],
 [
  "🏠 Patrimônio: posições informadas",
  "🏠 Wealth: reported positions",
  "🏠 Patrimonio: posiciones informadas"
 ],
 [
  "Ativos, dívidas e líquido",
  "Assets, debts and net worth",
  "Activos, deudas y patrimonio neto"
 ],
 [
  "+ Informar posição patrimonial",
  "+ Provide wealth position",
  "+ Informar posición patrimonial"
 ],
 [
  "Dívidas da posição",
  "Debts in the position",
  "Deudas de la posición"
 ],
 [
  "Histórico das posições patrimoniais informadas",
  "History of reported wealth positions",
  "Historial de posiciones patrimoniales informadas"
 ],
 [
  "Patrimônio não informado. Aportes e pagamentos no cadastro não comprovam o valor de bens, investimentos ou saldo devedor.",
  "Wealth not provided. Recorded contributions and payments do not prove asset values, investments or debt balances.",
  "Patrimonio no informado. Las aportaciones y pagos registrados no acreditan el valor de bienes, inversiones ni saldos de deuda."
 ],
 [
  "Histórico das posições até",
  "Position history through",
  "Historial de posiciones hasta"
 ],
 [
  "📋 Dívidas e compromissos",
  "📋 Debts and commitments",
  "📋 Deudas y compromisos"
 ],
 [
  "+ Cadastrar dívida",
  "+ Add debt",
  "+ Registrar deuda"
 ],
 [
  "Dívida / posição",
  "Debt / position",
  "Deuda / posición"
 ],
 [
  "Juros/mês",
  "Interest/month",
  "Intereses/mes"
 ],
 [
  "Quitação",
  "Repayment",
  "Liquidación"
 ],
 [
  "Estimativa de término",
  "Estimated end date",
  "Fecha estimada de finalización"
 ],
 [
  "não calculável",
  "not calculable",
  "no calculable"
 ],
 [
  "Posição inicial",
  "Opening position",
  "Posición inicial"
 ],
 [
  "Cronograma de amortização estimado",
  "Estimated amortization schedule",
  "Calendario estimado de amortización"
 ],
 [
  "Ver cronograma em tabela",
  "View schedule as table",
  "Ver calendario en tabla"
 ],
 [
  "🏁 Objetivos e reserva de emergência",
  "🏁 Goals and emergency reserve",
  "🏁 Objetivos y reserva de emergencia"
 ],
 [
  "Aporte mensal necessário:",
  "Required monthly contribution:",
  "Aportación mensual necesaria:"
 ],
 [
  "Acumulado informado em",
  "Accumulated amount reported as of",
  "Importe acumulado informado al"
 ],
 [
  "Gasto essencial médio/mês",
  "Average essential expenses/month",
  "Gasto esencial medio/mes"
 ],
 [
  "🔎 O que merece atenção e próximo passo",
  "🔎 What needs attention and the next step",
  "🔎 Qué merece atención y próximo paso"
 ],
 [
  "OBSERVAÇÃO DO RECORTE",
  "OBSERVATION FOR THIS SELECTION",
  "OBSERVACIÓN DE LA SELECCIÓN"
 ],
 [
  "Revisar orçamento",
  "Review budget",
  "Revisar presupuesto"
 ],
 [
  "Não há um alerta quantitativo específico neste recorte. Confira a qualidade dos dados e complete os campos não informados.",
  "No specific quantitative alert in this selection. Check data quality and fill in missing information.",
  "No hay un aviso cuantitativo específico en esta selección. Revisa la calidad de los datos y completa la información ausente."
 ],
 [
  "Ações com economia estimada pelo usuário",
  "Actions with user-estimated savings",
  "Acciones con ahorro estimado por el usuario"
 ],
 [
  "+ Registrar ação e estimativa",
  "+ Record action and estimate",
  "+ Registrar acción y estimación"
 ],
 [
  "/mês ·",
  "/month ·",
  "/mes ·"
 ],
 [
  "Estimativas informadas, não economia já realizada. Não se presume que parcelas de impostos ou cartões sejam integralmente juros.",
  "These are estimates, not savings already achieved. Tax or card installments are not assumed to consist entirely of interest.",
  "Son estimaciones, no ahorros ya realizados. No se presupone que las cuotas de impuestos o tarjetas sean íntegramente intereses."
 ],
 [
  "% da renda média",
  "% of average income",
  "% de los ingresos medios"
 ],
 [
  "Economia estimada nas ações",
  "Estimated savings from actions",
  "Ahorro estimado de las acciones"
 ],
 [
  "📈 Simulador de poupança",
  "📈 Savings simulator",
  "📈 Simulador de ahorro"
 ],
 [
  "Saldo inicial hipotético (R$)",
  "Hypothetical opening balance (R$)",
  "Saldo inicial hipotético (R$)"
 ],
 [
  "Aporte livre/mês (R$)",
  "Custom contribution/month (R$)",
  "Aportación libre/mes (R$)"
 ],
 [
  "Taxa líquida hipotética (% a.m.)",
  "Hypothetical net rate (%/month)",
  "Tasa neta hipotética (% mensual)"
 ],
 [
  "Calcular cenários",
  "Calculate scenarios",
  "Calcular escenarios"
 ],
 [
  "Projeções de poupança, em meses",
  "Savings projections, in months",
  "Proyecciones de ahorro, en meses"
 ],
 [
  "Selecione um período com renda registrada ou informe um aporte livre. As ações sem estimativa não são tratadas como zero.",
  "Choose a period with recorded income or enter a custom contribution. Actions without estimates are not treated as zero.",
  "Elige un período con ingresos registrados o indica una aportación libre. Las acciones sin estimación no se tratan como cero."
 ],
 [
  "Hipótese editável de",
  "Editable assumption of",
  "Supuesto editable de"
 ],
 [
  "Data de pagamento e status em conflito",
  "Payment date and status conflict",
  "Conflicto entre fecha de pago y estado"
 ],
 [
  "Pagamentos datados no futuro (fora do realizado até hoje)",
  "Payments dated in the future (outside settlements through today)",
  "Pagos con fecha futura (fuera de lo liquidado hasta hoy)"
 ],
 [
  "Conta bancária não informada",
  "Bank account not provided",
  "Cuenta bancaria no informada"
 ],
 [
  "Transferências internas explicitamente marcadas",
  "Explicitly marked internal transfers",
  "Transferencias internas marcadas explícitamente"
 ],
 [
  "Leitura dos lançamentos nesta página:",
  "Transactions read on this page:",
  "Lectura de movimientos en esta página:"
 ],
 [
  "· somente neste navegador e conta. Use Exportar planejamento para resguardar as fichas.",
  "· only in this browser and account. Use Export plan to back up the records.",
  "· solo en este navegador y cuenta. Usa Exportar planificación para resguardar las fichas."
 ],
 [
  "Conferência",
  "Review",
  "Revisión"
 ],
 [
  "Recebido/pago é reconhecido por DT PG válida ou status de quitação. Sem DT PG válida, usa vencimento e sinaliza a lacuna. Pendências usam vencimento. Patrimônio, principal das dívidas e reserva não são inferidos dos lançamentos. Conta/PF/PJ seguem campos do cadastro, sem inferência tributária por rubrica. Transferências só são excluídas quando marcadas explicitamente e a opção estiver ativa. Os alertas são relativos ao recorte e não comprovam dados fora da base carregada.",
  "Received/paid is recognized by a valid payment date or settled status. Without a valid payment date, the due date is used and the gap is flagged. Pending items use the due date. Wealth, debt principal and reserves are not inferred from transactions. Account and PF/PJ follow registered fields, without tax inferences from categories. Transfers are excluded only when explicitly marked and the option is enabled. Alerts concern this selection and do not prove data beyond the loaded database.",
  "Se reconoce el cobro o pago por fecha de pago válida o estado liquidado. Sin fecha válida, se usa el vencimiento y se señala la ausencia. Los pendientes usan el vencimiento. Patrimonio, principal de deudas y reservas no se deducen de los movimientos. Cuenta y PF/PJ siguen los campos registrados, sin inferencia fiscal por categoría. Las transferencias se excluyen solo si están marcadas explícitamente y la opción está activa. Los avisos corresponden a la selección y no acreditan datos fuera de la base cargada."
 ],
 [
  "Saldo de abertura",
  "Opening balance",
  "Saldo inicial"
 ],
 [
  "Data da abertura",
  "Opening balance date",
  "Fecha del saldo inicial"
 ],
 [
  "Saldo da abertura (R$)",
  "Opening balance (R$)",
  "Saldo inicial (R$)"
 ],
 [
  "Orçamento por categoria",
  "Budget by category",
  "Presupuesto por categoría"
 ],
 [
  "Posição patrimonial",
  "Wealth position",
  "Posición patrimonial"
 ],
 [
  "Data da posição",
  "Position date",
  "Fecha de la posición"
 ],
 [
  "Dívidas totais incluídas (R$)",
  "Total included debts (R$)",
  "Deudas totales incluidas (R$)"
 ],
 [
  "Investimentos já incluídos nos ativos (R$)",
  "Investments already included in assets (R$)",
  "Inversiones ya incluidas en activos (R$)"
 ],
 [
  "O que mudou? (informação do usuário)",
  "What changed? (user-provided)",
  "¿Qué cambió? (información del usuario)"
 ],
 [
  "Ficha de dívida",
  "Debt record",
  "Ficha de deuda"
 ],
 [
  "Credor / dívida",
  "Lender / debt",
  "Acreedor / deuda"
 ],
 [
  "Data do saldo informado",
  "Date of reported balance",
  "Fecha del saldo informado"
 ],
 [
  "Saldo inicial para medir quitação (R$)",
  "Initial balance to measure repayment (R$)",
  "Saldo inicial para medir la liquidación (R$)"
 ],
 [
  "Próxima parcela",
  "Next installment",
  "Próxima cuota"
 ],
 [
  "Tipo de objetivo",
  "Goal type",
  "Tipo de objetivo"
 ],
 [
  "Data do valor acumulado",
  "Date of accumulated amount",
  "Fecha del importe acumulado"
 ],
 [
  "Valor já acumulado (R$)",
  "Amount already accumulated (R$)",
  "Importe ya acumulado (R$)"
 ],
 [
  "Ação e economia estimada",
  "Action and estimated savings",
  "Acción y ahorro estimado"
 ],
 [
  "Ação proposta",
  "Proposed action",
  "Acción propuesta"
 ],
 [
  "📝 Fichas do planejamento pessoal",
  "📝 Personal planning records",
  "📝 Fichas de planificación personal"
 ],
 [
  "Meta de poupança (%)",
  "Savings target (%)",
  "Meta de ahorro (%)"
 ],
 [
  "Reserva: meta em meses",
  "Reserve: target in months",
  "Reserva: meta en meses"
 ],
 [
  "Categorias essenciais (escolha explícita)",
  "Essential categories (explicit choice)",
  "Categorías esenciales (elección explícita)"
 ],
 [
  "Salvar critérios",
  "Save criteria",
  "Guardar criterios"
 ],
 [
  "Desfazer última remoção",
  "Undo last removal",
  "Deshacer la última eliminación"
 ],
 [
  "Identificando a conta do planejamento…",
  "Identifying the planning account…",
  "Identificando la cuenta de planificación…"
 ],
 [
  "Valor monetário inválido.",
  "Invalid monetary amount.",
  "Importe monetario inválido."
 ],
 [
  "A data do valor confirmado não pode estar no futuro.",
  "The confirmed amount's date cannot be in the future.",
  "La fecha del importe confirmado no puede estar en el futuro."
 ],
 [
  "O próximo vencimento não pode ser anterior à data do saldo.",
  "The next due date cannot precede the balance date.",
  "El próximo vencimiento no puede ser anterior a la fecha del saldo."
 ],
 [
  "Permita a janela de impressão para salvar em PDF.",
  "Allow the print window to save as PDF.",
  "Permite la ventana de impresión para guardar en PDF."
 ],
 [
  "Planejamento Financeiro — Análise Financeira",
  "Financial Planning — Financial Analysis",
  "Planificación financiera — Análisis financiero"
 ],
 [
  "Identificador ausente ou repetido. Confira no Painel de Lançamentos.",
  "Missing or repeated identifier. Check the Transactions Panel.",
  "Identificador ausente o repetido. Revisa el panel de movimientos."
 ],
 [
  "Valor de filtro inválido.",
  "Invalid filter amount.",
  "Importe de filtro inválido."
 ],
 [
  "O valor mínimo deve ser menor que o máximo.",
  "The minimum amount must be lower than the maximum.",
  "El importe mínimo debe ser menor que el máximo."
 ],
 [
  "Confira aporte, prazo e taxa do cenário.",
  "Check the scenario's contribution, term and rate.",
  "Revisa aportación, plazo y tasa del escenario."
 ],
 [
  "A conta ou pessoa mudou. Reabra o formulário antes de salvar.",
  "The account or person type changed. Reopen the form before saving.",
  "La cuenta o el tipo de persona cambió. Vuelve a abrir el formulario antes de guardar."
 ],
 [
  "Banco carregado no aplicativo e planejamento da conta atual",
  "Loaded application database and current account's plan",
  "Base cargada en la aplicación y planificación de la cuenta actual"
 ],
 [
  "Nenhum lançamento encontrado para estes filtros.",
  "No transactions match these filters.",
  "No hay movimientos para estos filtros."
 ],
 [
  "Movimentação:",
  "Movement:",
  "Movimiento:"
 ],
 [
  "Resumo do período",
  "Period summary",
  "Resumen del período"
 ],
 [
  "Os pendentes não integram os totais realizados. Datas e liquidação seguem os critérios da página de origem. Investimentos são apresentados separadamente das despesas.",
  "Pending items are excluded from settled totals. Dates and settlement follow the originating page's criteria. Investments are presented separately from expenses.",
  "Los pendientes no forman parte de los totales liquidados. Fechas y liquidación siguen los criterios de la página de origen. Las inversiones se presentan separadas de los gastos."
 ],
 [
  "Movimentação por conta",
  "Movement by account",
  "Movimientos por cuenta"
 ],
 [
  "Os valores por conta representam movimentos do recorte, não saldos bancários conciliados.",
  "Amounts by account represent movements in this selection, not reconciled bank balances.",
  "Los importes por cuenta representan movimientos de la selección, no saldos bancarios conciliados."
 ],
 [
  "Fluxo de caixa detalhado",
  "Detailed cash flow",
  "Flujo de caja detallado"
 ],
 [
  "Saldos só são exibidos quando há saldo inicial cadastrado e compatível com o recorte. Movimento líquido não equivale a saldo bancário. Intervalos sem movimento são omitidos.",
  "Balances are shown only when a registered opening balance is compatible with the selection. Net movement is not a bank balance. Intervals without movement are omitted.",
  "Los saldos se muestran solo si hay un saldo inicial registrado compatible con la selección. El movimiento neto no equivale a saldo bancario. Se omiten intervalos sin movimiento."
 ],
 [
  "Receitas por categoria",
  "Income by category",
  "Ingresos por categoría"
 ],
 [
  "Comparação e planejamento",
  "Comparison and planning",
  "Comparación y planificación"
 ],
 [
  "O que merece atenção",
  "What needs attention",
  "Qué merece atención"
 ],
 [
  "Confira as pendências e a classificação das categorias.",
  "Check pending items and category classifications.",
  "Revisa los pendientes y la clasificación de categorías."
 ],
 [
  "Evolução mensal realizada",
  "Monthly settled trends",
  "Evolución mensual de lo liquidado"
 ],
 [
  "Orçamento e objetivos cadastrados",
  "Registered budgets and goals",
  "Presupuestos y objetivos registrados"
 ],
 [
  "Gráficos do recorte",
  "Charts for the selection",
  "Gráficos de la selección"
 ],
 [
  "Pendências e vencimentos",
  "Pending items and due dates",
  "Pendientes y vencimientos"
 ],
 [
  "Lançamentos realizados",
  "Settled transactions",
  "Movimientos liquidados"
 ],
 [
  "Critérios e confiabilidade",
  "Criteria and reliability",
  "Criterios y fiabilidad"
 ],
 [
  "Escolha o relatório para configurar o período e conferir a prévia.",
  "Choose a report to set its period and check the preview.",
  "Elige un informe para configurar el período y revisar la vista previa."
 ],
 [
  "Recolher relatórios",
  "Collapse reports",
  "Contraer informes"
 ],
 [
  "Desbloqueie os valores para acessar este relatório.",
  "Unlock values to access this report.",
  "Desbloquea los valores para acceder a este informe."
 ],
 [
  "Período da página",
  "Page period",
  "Período de la página"
 ],
 [
  "Movimentação",
  "Movement",
  "Movimiento"
 ],
 [
  "Agrupamento do fluxo",
  "Cash flow grouping",
  "Agrupación del flujo"
 ],
 [
  "Contas / carteiras — nenhuma marcada inclui todas do recorte",
  "Accounts / portfolios — no selection includes all in the period",
  "Cuentas / carteras — si no marcas ninguna, se incluyen todas las del período"
 ],
 [
  "Os filtros de pessoa, rubrica, subitem e busca da página são preservados. Este formulário configura somente o relatório.",
  "Person, category, subcategory and search filters from the page are preserved. This form configures only the report.",
  "Se conservan los filtros de persona, categoría, subcategoría y búsqueda de la página. Este formulario configura solo el informe."
 ],
 [
  "Visualizar relatório",
  "View report",
  "Ver informe"
 ],
 [
  "Para PDF, escolha “Salvar como PDF” no diálogo de impressão.",
  "For PDF, choose Save as PDF in the print dialog.",
  "Para PDF, elige Guardar como PDF en el diálogo de impresión."
 ],
 [
  "Escolha a área que deseja abrir em outra janela. Depois, arraste a janela para o segundo monitor.",
  "Choose an area to open in another window. Then drag that window to your second monitor.",
  "Elige el área que quieres abrir en otra ventana. Después arrástrala al segundo monitor."
 ],
 [
  "Entre com seu e-mail e sua senha. Uma conta nova começa sem lançamentos e sem dados de outras pessoas.",
  "Sign in with your email and password. A new account starts without transactions or anyone else's data.",
  "Entra con tu correo y contraseña. Una cuenta nueva empieza sin movimientos ni datos de otras personas."
 ],
 [
  "Para alterar sua senha, envie um link de recuperação ao seu e-mail.",
  "To change your password, send a recovery link to your email.",
  "Para cambiar la contraseña, envía un enlace de recuperación a tu correo."
 ],
 [
  "Enviar link de recuperação",
  "Send recovery link",
  "Enviar enlace de recuperación"
 ],
 [
  "Use o mesmo link no PC e no celular. Cada pessoa entra com sua própria conta.",
  "Use the same link on your computer and phone. Each person signs in to their own account.",
  "Usa el mismo enlace en ordenador y móvil. Cada persona entra con su propia cuenta."
 ],
 [
  "Link para instalar",
  "Installation link",
  "Enlace de instalación"
 ],
 [
  "Texto inválido no planejamento.",
  "Invalid planning text.",
  "Texto de planificación inválido."
 ],
 [
  "Valor inválido no planejamento.",
  "Invalid planning amount.",
  "Importe de planificación inválido."
 ],
 [
  "Data inválida no planejamento.",
  "Invalid planning date.",
  "Fecha de planificación inválida."
 ],
 [
  "Lista inválida ou grande demais no planejamento.",
  "Invalid or oversized planning list.",
  "Lista de planificación inválida o demasiado grande."
 ],
 [
  "Registro de planejamento inválido.",
  "Invalid planning record.",
  "Registro de planificación inválido."
 ],
 [
  "Tipo de pessoa inválido.",
  "Invalid person type.",
  "Tipo de persona inválido."
 ],
 [
  "Categorias essenciais inválidas.",
  "Invalid essential categories.",
  "Categorías esenciales inválidas."
 ],
 [
  "Mês de orçamento inválido.",
  "Invalid budget month.",
  "Mes de presupuesto inválido."
 ],
 [
  "Há registros de planejamento duplicados para o mesmo escopo/data.",
  "Duplicate planning records for the same scope/date.",
  "Hay fichas de planificación duplicadas para el mismo ámbito y fecha."
 ],
 [
  "Histórico de remoções inválido.",
  "Invalid removal history.",
  "Historial de eliminaciones inválido."
 ],
 [
  "Item removido inválido.",
  "Invalid removed item.",
  "Elemento eliminado inválido."
 ],
 [
  "Período inválido.",
  "Invalid period.",
  "Período inválido."
 ],
 [
  "Informe taxa mensal e parcela para estimar a quitação.",
  "Enter the monthly rate and installment to estimate repayment.",
  "Indica la tasa mensual y la cuota para estimar la liquidación."
 ],
 [
  "A parcela não supera os juros iniciais sob essa hipótese.",
  "The installment does not exceed initial interest under this assumption.",
  "La cuota no supera los intereses iniciales con este supuesto."
 ],
 [
  "Não houve quitação dentro do limite de 600 meses simulado.",
  "The debt was not repaid within the simulated limit of 600 months.",
  "La deuda no se liquidó dentro del límite simulado de 600 meses."
 ],
 [
  "Use um período válido de até dez anos.",
  "Use a valid period of up to ten years.",
  "Usa un período válido de hasta diez años."
 ],
 [
  "O autofiltro não pertence ao período selecionado.",
  "The autofilter is outside the selected period.",
  "El autofiltro no pertenece al período seleccionado."
 ],
 [
  "Saídas superaram as entradas no recorte",
  "Outflows exceeded inflows in this selection",
  "Las salidas superaron las entradas en la selección"
 ],
 [
  "Resultado de caixa negativo, incluindo os aportes pagos.",
  "Negative cash flow result, including paid contributions.",
  "Resultado de caja negativo, incluidas las aportaciones pagadas."
 ],
 [
  "Recebíveis vencidos precisam de conferência",
  "Overdue receivables need review",
  "Los cobros vencidos necesitan revisión"
 ],
 [
  "Despesas aumentaram frente ao período anterior",
  "Expenses increased compared with the previous period",
  "Los gastos aumentaron frente al período anterior"
 ],
 [
  "Variação de",
  "Change of",
  "Variación de"
 ],
 [
  "% no mesmo recorte de filtros.",
  "% with the same filters.",
  "% con los mismos filtros."
 ],
 [
  "Caixa negativo em",
  "Negative cash flow in",
  "Caja negativa en"
 ],
 [
  "dos últimos três meses",
  "of the last three months",
  "de los últimos tres meses"
 ],
 [
  "Taxa de poupança abaixo da meta informada",
  "Savings rate below the specified target",
  "Tasa de ahorro por debajo de la meta indicada"
 ],
 [
  "Realizado antes de aportes:",
  "Actual before contributions:",
  "Realizado antes de aportaciones:"
 ],
 [
  "ultrapassou o orçamento",
  "exceeded the budget",
  "superó el presupuesto"
 ],
 [
  "está próxima do limite",
  "is near the limit",
  "está cerca del límite"
 ],
 [
  "Maior participação nas despesas:",
  "Largest share of expenses:",
  "Mayor participación en los gastos:"
 ],
 [
  "% dos gastos filtrados. Revise os itens antes de definir cortes.",
  "% of filtered expenses. Review the items before deciding cuts.",
  "% de los gastos filtrados. Revisa las partidas antes de decidir recortes."
 ],
 [
  "Escolha uma ferramenta para continuar.",
  "Choose a tool to continue.",
  "Elige una herramienta para continuar."
 ],
 [
  "Consultar os compromissos no calendário financeiro.",
  "View commitments in the financial calendar.",
  "Consultar compromisos en el calendario financiero."
 ],
 [
  "Abrir a calculadora do projeto.",
  "Open the project's calculator.",
  "Abrir la calculadora del proyecto."
 ],
 [
  "Consultar os itens enviados para a lixeira.",
  "View items sent to Trash.",
  "Consultar los elementos enviados a la papelera."
 ],
 [
  "Consultar o histórico disponível no aplicativo.",
  "View the history available in the app.",
  "Consultar el historial disponible en la aplicación."
 ],
 [
  "Personalizar a saudação do projeto.",
  "Personalize the project's greeting.",
  "Personalizar el saludo del proyecto."
 ],
 [
  "Recursos de proteção, cópia de segurança e acesso.",
  "Protection, backup and access tools.",
  "Herramientas de protección, copia de seguridad y acceso."
 ],
 [
  "Exportar o banco completo para uma planilha Excel.",
  "Export the full database to an Excel spreadsheet.",
  "Exportar la base completa a una hoja de Excel."
 ],
 [
  "Selecionar uma planilha para a importação existente.",
  "Select a spreadsheet for the existing import process.",
  "Seleccionar una hoja para el proceso de importación existente."
 ],
 [
  "Exportar os lançamentos para um arquivo CSV.",
  "Export transactions to a CSV file.",
  "Exportar movimientos a un archivo CSV."
 ],
 [
  "Criar uma cópia de segurança dos dados.",
  "Create a backup of the data.",
  "Crear una copia de seguridad de los datos."
 ],
 [
  "Abrir a restauração de uma cópia de segurança.",
  "Open backup restoration.",
  "Abrir la restauración de una copia de seguridad."
 ],
 [
  "Abrir a sincronização existente com a nuvem.",
  "Open the existing cloud synchronization tools.",
  "Abrir las herramientas existentes de sincronización con la nube."
 ],
 [
  "Configurar a proteção e a recuperação de acesso.",
  "Configure access protection and recovery.",
  "Configurar la protección y recuperación de acceso."
 ],
 [
  "Consulte os manuais e as informações do projeto.",
  "Consult the project's manuals and information.",
  "Consulta los manuales y la información del proyecto."
 ],
 [
  "Pesquisar orientações nos manuais do projeto.",
  "Search guidance in the project's manuals.",
  "Buscar orientaciones en los manuales del proyecto."
 ],
 [
  "Consultar o manual de operação.",
  "View the operating manual.",
  "Consultar el manual de uso."
 ],
 [
  "Consultar a versão instalada do projeto.",
  "Check the installed project version.",
  "Consultar la versión instalada del proyecto."
 ],
 [
  "Verificar as versões disponíveis pelo recurso existente.",
  "Check available versions using the existing tool.",
  "Comprobar las versiones disponibles mediante la herramienta existente."
 ],
 [
  "Conhecer as informações do Planejamento Financeiro.",
  "Learn about Financial Planning.",
  "Consultar la información de Planificación financiera."
 ],
 [
  "Abrir este recurso do projeto.",
  "Open this project feature.",
  "Abrir esta función del proyecto."
 ],
 [
  "Navegação da área",
  "Area navigation",
  "Navegación del área"
 ],
 [
  "Nenhum recurso disponível nesta área.",
  "No features available in this area.",
  "No hay funciones disponibles en esta área."
 ],
 [
  "Acesso permitido somente para usuários com perfil de Administrador.",
  "Access restricted to users with the Administrator role.",
  "Acceso permitido solo a usuarios con perfil de administrador."
 ],
 [
  "Filtro de coluna",
  "Column filter",
  "Filtro de columna"
 ],
 [
  "O que foi atualizado nesta versão:",
  "What's new in this version:",
  "Novedades de esta versión:"
 ],
 [
  "Os detalhes desta publicação não foram informados.",
  "No release details were provided.",
  "No se proporcionaron detalles de esta publicación."
 ],
 [
  "Não foi possível baixar a atualização. Tente novamente.",
  "Could not download the update. Try again.",
  "No se pudo descargar la actualización. Inténtalo de nuevo."
 ],
 [
  "O download da atualização demorou. Tente novamente.",
  "The update download timed out. Try again.",
  "La descarga de la actualización tardó demasiado. Inténtalo de nuevo."
 ],
 [
  "Feche as janelas do aplicativo e abra novamente para concluir a atualização.",
  "Close the app windows and reopen them to finish the update.",
  "Cierra las ventanas de la aplicación y vuelve a abrirlas para completar la actualización."
 ],
 [
  "Salve qualquer edição em andamento antes de atualizar. Deseja carregar a nova versão agora?",
  "Save any work in progress before updating. Load the new version now?",
  "Guarda los cambios pendientes antes de actualizar. ¿Cargar la nueva versión ahora?"
 ],
 [
  "Verificar atualizações",
  "Check for updates",
  "Buscar actualizaciones"
 ],
 [
  "Não foi possível consultar a versão publicada.",
  "Could not check the published version.",
  "No se pudo consultar la versión publicada."
 ],
 [
  "O arquivo de versão publicado está inválido.",
  "The published version file is invalid.",
  "El archivo de versión publicado no es válido."
 ],
 [
  "Nova versão disponível",
  "New version available",
  "Nueva versión disponible"
 ],
 [
  "Você está na",
  "You are using",
  "Estás usando"
 ],
 [
  "já pode ser instalada. Seus dados serão mantidos.",
  "is ready to install. Your data will be kept.",
  "ya puede instalarse. Tus datos se conservarán."
 ],
 [
  "Versão atual do aplicativo",
  "Current app version",
  "Versión actual de la aplicación"
 ],
 [
  "A versão",
  "Version",
  "La versión"
 ],
 [
  "Verificação de versão",
  "Version check",
  "Comprobación de versión"
 ],
 [
  "Esta cópia local ou de teste não será substituída.",
  "This local or test copy will not be replaced.",
  "Esta copia local o de prueba no se sustituirá."
 ],
 [
  "Salve qualquer edição em andamento antes de atualizar.",
  "Save any work in progress before updating.",
  "Guarda los cambios pendientes antes de actualizar."
 ],
 [
  "Você está usando a versão publicada mais recente.",
  "You are using the latest published version.",
  "Estás usando la versión publicada más reciente."
 ],
 [
  "Esta cópia tem uma versão superior à publicada.",
  "This copy has a newer version than the published release.",
  "Esta copia tiene una versión superior a la publicada."
 ],
 [
  "Não foi possível verificar",
  "Could not check",
  "No se pudo comprobar"
 ],
 [
  "Tente novamente quando a conexão estiver disponível.",
  "Try again when a connection is available.",
  "Inténtalo de nuevo cuando haya conexión."
 ],
 [
  "Local original do formulário de Cadastro",
  "Original location of the registration form",
  "Ubicación original del formulario de registro"
 ],
 [
  "Nome do sub-item",
  "Subcategory name",
  "Nombre de la subcategoría"
 ],
 [
  "Nome da rubrica",
  "Category name",
  "Nombre de la categoría"
 ],
 [
  "Cancelar renomeação",
  "Cancel rename",
  "Cancelar cambio de nombre"
 ],
 [
  "Período anual e meses",
  "Annual period and months",
  "Período anual y meses"
 ],
 [
  "Ano do período",
  "Period year",
  "Año del período"
 ],
 [
  "KPIs, receitas vs despesas e resultado por período em uma única tela.",
  "KPIs, income vs expenses and period results on one screen.",
  "Indicadores, ingresos frente a gastos y resultado del período en una sola pantalla."
 ],
 [
  "Visualizar, editar e excluir os lançamentos já cadastrados.",
  "View, edit and delete existing transactions.",
  "Ver, editar y eliminar los movimientos registrados."
 ],
 [
  "Novo lançamento, rubricas e sub-itens.",
  "New transactions, categories and subcategories.",
  "Nuevos movimientos, categorías y subcategorías."
 ],
 [
  "Evolução mensal de receitas, despesas e saldo.",
  "Monthly income, expense and balance trends.",
  "Evolución mensual de ingresos, gastos y saldo."
 ],
 [
  "Situação financeira, alertas e projeção do período.",
  "Financial position, alerts and period projections.",
  "Situación financiera, avisos y proyecciones del período."
 ],
 [
  "Calendário, calculadora, lixeira, instalação do app e histórico.",
  "Calendar, calculator, trash, app installation and history.",
  "Calendario, calculadora, papelera, instalación de la aplicación e historial."
 ],
 [
  "Exportar/importar, backup, restauração e controle de acesso.",
  "Export/import, backup, restoration and access control.",
  "Exportar e importar, copias de seguridad, restauración y control de acceso."
 ],
 [
  "Manuais, versão do sistema e informações do projeto.",
  "Manuals, system version and project information.",
  "Manuales, versión del sistema e información del proyecto."
 ],
 [
  "Base financeira · Período selecionado no painel",
  "Financial data · Period selected in the panel",
  "Base financiera · Período seleccionado en el panel"
 ],
 [
  "Áreas do painel financeiro",
  "Financial panel areas",
  "Áreas del panel financiero"
 ],
 [
  "· Período selecionado no painel",
  "· Period selected in the panel",
  "· Período seleccionado en el panel"
 ],
 [
  "Assistente financeiro — cálculos locais e Gemini online",
  "Financial assistant — local calculations and Gemini online",
  "Asistente financiero — cálculos locales y Gemini en línea"
 ],
 [
  "Taxa de poupança prevista",
  "Planned savings rate",
  "Tasa de ahorro prevista"
 ],
 [
  "Filtro rápido:",
  "Quick filter:",
  "Filtro rápido:"
 ],
 [
  "todos os lançamentos",
  "all transactions",
  "todos los movimientos"
 ],
 [
  "Despesas: mês anterior × mês atual",
  "Expenses: previous month × current month",
  "Gastos: mes anterior × mes actual"
 ],
 [
  "Receitas: mês anterior × mês atual",
  "Income: previous month × current month",
  "Ingresos: mes anterior × mes actual"
 ],
 [
  "Selecione um mês válido para a comparação.",
  "Select a valid month for comparison.",
  "Selecciona un mes válido para comparar."
 ],
 [
  "Total acima do limite seguro de cálculo. Refine os filtros.",
  "Total exceeds the safe calculation limit. Refine the filters.",
  "El total supera el límite seguro de cálculo. Ajusta los filtros."
 ],
 [
  "Diferença acima do limite seguro de cálculo. Refine os filtros.",
  "Difference exceeds the safe calculation limit. Refine the filters.",
  "La diferencia supera el límite seguro de cálculo. Ajusta los filtros."
 ],
 [
  "Participação dos valores comparados",
  "Share of compared amounts",
  "Participación de los importes comparados"
 ],
 [
  "(mês anterior) ×",
  "(previous month) ×",
  "(mes anterior) ×"
 ],
 [
  "(mês atual da comparação). Base:",
  "(current comparison month). Basis:",
  "(mes actual de comparación). Base:"
 ],
 [
  "todos os cadastrados — previsão",
  "all registered items — forecast",
  "todos los registrados — previsión"
 ],
 [
  "Diferença (R$)",
  "Difference (R$)",
  "Diferencia (R$)"
 ],
 [
  "Lançamentos dos dois meses comparados",
  "Transactions in the two compared months",
  "Movimientos de los dos meses comparados"
 ],
 [
  "Composição por rubrica",
  "Breakdown by category",
  "Composición por categoría"
 ],
 [
  "Evolução das receitas (mensal)",
  "Monthly income trend",
  "Evolución mensual de ingresos"
 ],
 [
  "Evolução das despesas (mensal)",
  "Monthly expense trend",
  "Evolución mensual de gastos"
 ],
 [
  "Receitas por rubrica (",
  "Income by category (",
  "Ingresos por categoría ("
 ],
 [
  "acumulado do ano",
  "year to date",
  "acumulado del año"
 ],
 [
  "acumulado no período",
  "cumulative in the period",
  "acumulado del período"
 ],
 [
  "Despesas por rubrica (",
  "Expenses by category (",
  "Gastos por categoría ("
 ],
 [
  "· Sem registros para esta base e filtros.",
  "· No records match this basis and filters.",
  "· No hay registros para esta base y filtros."
 ],
 [
  "Saldos acumulados e indicadores derivados não representam partes de um total. O gráfico padrão foi mantido.",
  "Cumulative balances and derived indicators are not parts of a whole. The default chart was kept.",
  "Los saldos acumulados e indicadores derivados no son partes de un total. Se mantuvo el gráfico predeterminado."
 ],
 [
  "Selecione uma série válida.",
  "Select a valid series.",
  "Selecciona una serie válida."
 ],
 [
  "Pizza e rosca não representam valores negativos. O gráfico padrão foi mantido.",
  "Pie and doughnut charts cannot represent negative values. The default chart was kept.",
  "Los gráficos circular y de anillo no representan valores negativos. Se mantuvo el gráfico predeterminado."
 ],
 [
  "Não há um total positivo para compor as fatias. O gráfico padrão foi mantido.",
  "There is no positive total for the slices. The default chart was kept.",
  "No hay un total positivo para las porciones. Se mantuvo el gráfico predeterminado."
 ],
 [
  "Permita a abertura de uma nova aba para visualizar e exportar os gráficos.",
  "Allow a new tab to view and export charts.",
  "Permite una nueva pestaña para ver y exportar gráficos."
 ],
 [
  "Análise mensal — gráficos",
  "Monthly analysis — charts",
  "Análisis mensual — gráficos"
 ],
 [
  "Logotipo do Planejamento Financeiro",
  "Financial Planning logo",
  "Logotipo de Planificación financiera"
 ],
 [
  "Período de referência:",
  "Reference period:",
  "Período de referencia:"
 ],
 [
  "Filtros atuais da análise mensal",
  "Current monthly analysis filters",
  "Filtros actuales del análisis mensual"
 ],
 [
  "· Série:",
  "· Series:",
  "· Serie:"
 ],
 [
  "Totais dos lançamentos representados nos gráficos exportados, sem repetição por ID. Cada gráfico completo conserva seu intervalo original.",
  "Totals of transactions shown in the exported charts, without duplicate IDs. Each full chart retains its original interval.",
  "Totales de movimientos de los gráficos exportados, sin repetir identificadores. Cada gráfico completo conserva su intervalo original."
 ],
 [
  "Não foi possível preparar o relatório de gráficos. Tente novamente.",
  "Could not prepare the chart report. Try again.",
  "No se pudo preparar el informe de gráficos. Inténtalo de nuevo."
 ],
 [
  "Indicador derivado: os lançamentos abaixo compõem o cálculo e não devem ser somados como saldos independentes.",
  "Derived indicator: the transactions below make up the calculation and must not be summed as separate balances.",
  "Indicador derivado: los movimientos siguientes forman parte del cálculo y no deben sumarse como saldos independientes."
 ],
 [
  "Sem lançamentos correspondentes a este ponto no recorte disponível.",
  "No transactions match this point in the available selection.",
  "No hay movimientos correspondientes a este punto en la selección disponible."
 ],
 [
  "lançamento(s) vinculados. Valores das descrições agrupados dentro de cada tipo e rubrica.",
  "linked transaction(s). Description amounts are grouped within each type and category.",
  "movimiento(s) vinculados. Los importes por descripción se agrupan dentro de cada tipo y categoría."
 ],
 [
  "— abrir lançamentos",
  "— open transactions",
  "— abrir movimientos"
 ],
 [
  "— composição percentual",
  "— percentage breakdown",
  "— composición porcentual"
 ],
 [
  "por rubrica",
  "by category",
  "por categoría"
 ],
 [
  "Histórico no recorte — meses com lançamentos",
  "History in selection — months with transactions",
  "Historial de la selección — meses con movimientos"
 ],
 [
  "Receitas agrupadas por descrição, conforme os filtros selecionados.",
  "Income grouped by description, according to selected filters.",
  "Ingresos agrupados por descripción, según los filtros seleccionados."
 ],
 [
  "Sem rúbrica",
  "No category",
  "Sin categoría"
 ],
 [
  "Descrição / busca",
  "Description / search",
  "Descripción / búsqueda"
 ],
 [
  "Critério de data",
  "Date basis",
  "Criterio de fecha"
 ],
 [
  "Sem composição positiva para rosca. Consulte os valores na tabela ou em barras.",
  "No positive breakdown for a doughnut chart. See the amounts in the table or bars.",
  "Sin composición positiva para una gráfica de anillo. Consulta los importes en la tabla o en barras."
 ],
 [
  "Lançamentos do recorte selecionado",
  "Transactions in the selected period",
  "Movimientos de la selección"
 ],
 [
  "Participação e média mensal",
  "Share and monthly average",
  "Participación y media mensual"
 ],
 [
  "Top 3 que mais diminuíram",
  "Top 3 decreases",
  "Las 3 mayores disminuciones"
 ],
 [
  "Categoria com maior participação nas despesas",
  "Category with the largest expense share",
  "Categoría con mayor participación en gastos"
 ],
 [
  "Maior variação mensal observada",
  "Largest observed monthly change",
  "Mayor variación mensual observada"
 ],
 [
  "Gasto médio por dia da semana",
  "Average spending by weekday",
  "Gasto medio por día de la semana"
 ],
 [
  "Categorias, ranking, evolução por categoria, padrão semanal e recorrentes.",
  "Categories, ranking, category trends, weekly pattern and recurring commitments.",
  "Categorías, clasificación, evolución por categoría, patrón semanal y compromisos recurrentes."
 ],
 [
  "Sem despesas para o período, base e filtros selecionados. Limpe os filtros ou consulte as pendências na base de previsão.",
  "No expenses match the selected period, basis and filters. Clear filters or review pending items using the forecast basis.",
  "No hay gastos para el período, la base y los filtros seleccionados. Borra los filtros o consulta pendientes con la base de previsión."
 ],
 [
  "Evolução de receitas e despesas e acumulados por rubrica.",
  "Income and expense trends and cumulative amounts by category.",
  "Evolución de ingresos y gastos y acumulados por categoría."
 ],
 [
  "Análise detalhada",
  "Detailed analysis",
  "Análisis detallado"
 ],
 [
  "Evolução mensal das receitas e despesas e acumulados por rubrica.",
  "Monthly income and expense trends and cumulative amounts by category.",
  "Evolución mensual de ingresos y gastos y acumulados por categoría."
 ],
 [
  "Abrir os gráficos em uma janela para o segundo monitor",
  "Open charts in a window for the second monitor",
  "Abrir gráficos en una ventana para el segundo monitor"
 ],
 [
  "O navegador bloqueou a janela dos gráficos. Permita pop-ups deste aplicativo e tente novamente.",
  "The browser blocked the charts window. Allow pop-ups for this app and retry.",
  "El navegador bloqueó la ventana de gráficos. Permite ventanas emergentes para esta aplicación y reintenta."
 ],
 [
  "Reunir dados e gráficos em um único monitor",
  "Combine data and charts on one monitor",
  "Reunir datos y gráficos en un solo monitor"
 ],
 [
  "Os gráficos acompanham a proteção dos valores. Toque em Mostrar para visualizar.",
  "Charts follow value protection. Tap Show to view.",
  "Los gráficos siguen la protección de valores. Pulsa Mostrar para verlos."
 ],
 [
  "Receitas e despesas por evolução e rubrica, conforme os filtros selecionados.",
  "Income and expenses by trend and category, according to selected filters.",
  "Ingresos y gastos por evolución y categoría, según los filtros seleccionados."
 ],
 [
  "Despesas por Rubrica",
  "Expenses by category",
  "Gastos por categoría"
 ],
 [
  "Gráficos financeiros com rolagem independente",
  "Financial charts with independent scrolling",
  "Gráficos financieros con desplazamiento independiente"
 ],
 [
  "Arquivo de notas inválido.",
  "Invalid notes file.",
  "Archivo de notas inválido."
 ],
 [
  "Identificadores de notas duplicados.",
  "Duplicate note identifiers.",
  "Identificadores de notas duplicados."
 ],
 [
  "Limite de notas atingido. Exporte suas notas antes de continuar.",
  "Note limit reached. Export your notes before continuing.",
  "Se alcanzó el límite de notas. Exporta tus notas antes de continuar."
 ],
 [
  "Limite de armazenamento de notas atingido. Exporte suas notas antes de continuar.",
  "Notes storage limit reached. Export your notes before continuing.",
  "Se alcanzó el límite de almacenamiento de notas. Exporta tus notas antes de continuar."
 ],
 [
  "Esta nota foi alterada em outra aba. Reabra a nota antes de editar.",
  "This note changed in another tab. Reopen it before editing.",
  "Esta nota cambió en otra pestaña. Vuelve a abrirla antes de editar."
 ],
 [
  "Notas do período",
  "Period notes",
  "Notas del período"
 ],
 [
  "Suas notas ficam neste navegador e não são enviadas à IA.",
  "Your notes stay in this browser and are not sent to AI.",
  "Tus notas permanecen en este navegador y no se envían a la IA."
 ],
 [
  "Mês da nota",
  "Note month",
  "Mes de la nota"
 ],
 [
  "Título",
  "Title",
  "Título"
 ],
 [
  "Etiquetas separadas por vírgula",
  "Comma-separated tags",
  "Etiquetas separadas por comas"
 ],
 [
  "Nenhuma nota neste mês.",
  "No notes this month.",
  "No hay notas en este mes."
 ],
 [
  "Descartar alterações não salvas?",
  "Discard unsaved changes?",
  "¿Descartar los cambios sin guardar?"
 ],
 [
  "Excluir esta nota? Esta ação não pode ser desfeita.",
  "Delete this note? This cannot be undone.",
  "¿Eliminar esta nota? No se puede deshacer."
 ],
 [
  "Não foi possível abrir as notas.",
  "Could not open notes.",
  "No se pudieron abrir las notas."
 ],
 [
  "Não foi possível importar o arquivo.",
  "Could not import the file.",
  "No se pudo importar el archivo."
 ],
 [
  "Detalhes da sincronização",
  "Synchronization details",
  "Detalles de sincronización"
 ],
 [
  "Planejamento Financeiro — Lançamentos",
  "Financial Planning — Transactions",
  "Planificación financiera — Movimientos"
 ],
 [
  "Armazenamento de planejamento indisponível neste navegador.",
  "Planning storage is unavailable in this browser.",
  "El almacenamiento de planificación no está disponible en este navegador."
 ],
 [
  "Não foi possível abrir o planejamento.",
  "Could not open the plan.",
  "No se pudo abrir la planificación."
 ],
 [
  "Feche outras versões do planejamento e tente novamente.",
  "Close other plan versions and retry.",
  "Cierra otras versiones de la planificación e inténtalo de nuevo."
 ],
 [
  "Não foi possível salvar o planejamento.",
  "Could not save the plan.",
  "No se pudo guardar la planificación."
 ],
 [
  "O planejamento não foi salvo.",
  "The plan was not saved.",
  "La planificación no se guardó."
 ],
 [
  "Ficha de planejamento inválida.",
  "Invalid planning record.",
  "Ficha de planificación inválida."
 ],
 [
  "Esta ficha foi alterada em outra aba. Reabra antes de salvar.",
  "This record changed in another tab. Reopen it before saving.",
  "Esta ficha cambió en otra pestaña. Vuelve a abrirla antes de guardar."
 ],
 [
  "O identificador já está em uso. Reabra a ficha para editar.",
  "This identifier is already in use. Reopen the record to edit it.",
  "El identificador ya está en uso. Vuelve a abrir la ficha para editarla."
 ],
 [
  "A ficha mudou. Atualize antes de remover.",
  "The record changed. Refresh before removing it.",
  "La ficha cambió. Actualiza antes de eliminarla."
 ],
 [
  "Já existe uma ficha com esse identificador.",
  "A record with this identifier already exists.",
  "Ya existe una ficha con este identificador."
 ],
 [
  "A nuvem recusou esta tentativa de login (invalid_credentials). A sessão já salva não foi encerrada. A senha da conta de sincronização é independente da senha de abertura do aplicativo. Use Testar conexão da nuvem para verificar a sessão atual. Seus dados locais foram mantidos.",
  "The cloud rejected this login attempt (invalid_credentials). The saved session was not closed. The synchronization password is independent of the app's opening password. Use Test cloud connection to check the current session. Your local data was kept.",
  "La nube rechazó este intento de acceso (invalid_credentials). No se cerró la sesión guardada. La contraseña de sincronización es independiente de la de apertura. Usa Probar conexión con la nube para comprobar la sesión actual. Tus datos locales se conservaron."
 ],
 [
  "Biblioteca Supabase não carregada.",
  "Supabase library not loaded.",
  "La biblioteca Supabase no se ha cargado."
 ],
 [
  "Diagnóstico: não há sessão válida neste dispositivo. A sincronização financeira ainda não foi confirmada.",
  "Diagnostic: there is no valid session on this device. Financial synchronization has not been confirmed.",
  "Diagnóstico: no hay sesión válida en este dispositivo. La sincronización financiera no se ha confirmado."
 ],
 [
  "A conta mudou durante o diagnóstico. Abra novamente a sincronização.",
  "The account changed during diagnostics. Open synchronization again.",
  "La cuenta cambió durante el diagnóstico. Abre de nuevo la sincronización."
 ],
 [
  "Conexão OK: conta e sessão acessíveis. Ainda não há banco salvo para esta conta na nuvem. Testar conexão não envia os dados.",
  "Connection OK: account and session accessible. No database has been saved for this cloud account yet. Testing the connection does not send data.",
  "Conexión correcta: cuenta y sesión accesibles. Aún no hay una base guardada para esta cuenta en la nube. Probar la conexión no envía datos."
 ],
 [
  "A nuvem não devolveu um banco financeiro válido.",
  "The cloud did not return a valid financial database.",
  "La nube no devolvió una base financiera válida."
 ],
 [
  "Conexão OK, mas existe conflito entre as cópias financeiras.",
  "Connection OK, but financial copies conflict.",
  "Conexión correcta, pero hay conflicto entre las copias financieras."
 ],
 [
  "Há alterações locais e a versão atual da nuvem ainda não foi confirmada neste dispositivo. O envio automático é bloqueado para evitar sobrescrever dados. Se a cópia do PC/nuvem for a correta, use Receber dados do PC/nuvem (com backup) e confira as duas cópias antes de confirmar.",
  "There are local changes and the current cloud version has not been confirmed on this device. Automatic sending is blocked to prevent overwrites. If the PC/cloud copy is correct, use Receive PC/cloud data (with backup) and compare both copies before confirming.",
  "Hay cambios locales y la versión actual de la nube no se ha confirmado en este dispositivo. El envío automático se bloquea para evitar sobrescrituras. Si la copia del ordenador o la nube es la correcta, usa Recibir datos del ordenador o la nube (con copia de seguridad) y compara ambas antes de confirmar."
 ],
 [
  "Conexão OK: conta, sessão e tabela acessíveis. A movimentação financeira comparada coincide.",
  "Connection OK: account, session and table accessible. Compared financial activity matches.",
  "Conexión correcta: cuenta, sesión y tabla accesibles. La actividad financiera comparada coincide."
 ],
 [
  "Este teste não envia nem recebe dados e não muda o indicador de sincronização. Para confirmar a operação, use Sincronizar agora.",
  "This test neither sends nor receives data and does not change synchronization status. Use Synchronize now to confirm the operation.",
  "Esta prueba no envía ni recibe datos ni cambia el indicador de sincronización. Usa Sincronizar ahora para confirmar la operación."
 ],
 [
  "Conexão OK: conta, sessão e tabela acessíveis.",
  "Connection OK: account, session and table accessible.",
  "Conexión correcta: cuenta, sesión y tabla accesibles."
 ],
 [
  "Há alterações locais aguardando confirmação de envio.",
  "Local changes are awaiting sending confirmation.",
  "Hay cambios locales pendientes de confirmación de envío."
 ],
 [
  "Há dados diferentes na nuvem que podem ser recebidos.",
  "Different cloud data is available to receive.",
  "Hay datos diferentes en la nube que pueden recibirse."
 ],
 [
  "Falha no diagnóstico:",
  "Diagnostic failed:",
  "Fallo del diagnóstico:"
 ],
 [
  "Entre na conta de sincronização com o mesmo e-mail e senha usados no computador.",
  "Sign in to synchronization with the same email and password used on the computer.",
  "Entra en la sincronización con el mismo correo y contraseña usados en el ordenador."
 ],
 [
  "A conta mudou. Abra novamente a sincronização.",
  "The account changed. Open synchronization again.",
  "La cuenta cambió. Abre de nuevo la sincronización."
 ],
 [
  "A nuvem não devolveu um banco válido. Nenhum dado foi substituído.",
  "The cloud did not return a valid database. No data was replaced.",
  "La nube no devolvió una base válida. No se sustituyeron datos."
 ],
 [
  "Receber neste dispositivo os dados atuais da sua conta na nuvem? Neste dispositivo:",
  "Receive your account's current cloud data on this device? On this device:",
  "¿Recibir los datos actuales de tu cuenta en la nube en este dispositivo? En este dispositivo:"
 ],
 [
  "lançamento(s). Na nuvem:",
  "transaction(s). In the cloud:",
  "movimiento(s). En la nube:"
 ],
 [
  "lançamento(s). Primeiro será salvo um backup das DUAS cópias. Depois da sua confirmação, somente os dados deste dispositivo serão substituídos.",
  "transaction(s). A backup of BOTH copies will be saved first. After confirmation, only this device's data will be replaced.",
  "movimiento(s). Primero se guardará una copia de seguridad de AMBAS versiones. Tras confirmar, solo se sustituirán los datos de este dispositivo."
 ],
 [
  "Backup antes de receber dados da nuvem",
  "Backup before receiving cloud data",
  "Copia de seguridad antes de recibir datos de la nube"
 ],
 [
  "Confira se o arquivo backup_celular_e_nuvem foi baixado. Com o backup salvo, confirme para receber os dados da nuvem neste dispositivo. Se o download não terminou, cancele.",
  "Check that backup_celular_e_nuvem downloaded. With the backup saved, confirm receipt of cloud data on this device. Cancel if the download is incomplete.",
  "Comprueba que se descargó backup_celular_e_nuvem. Con la copia guardada, confirma la recepción de datos de la nube en este dispositivo. Cancela si la descarga no terminó."
 ],
 [
  "A conta mudou durante a comparação. Nenhum dado foi substituído.",
  "The account changed during comparison. No data was replaced.",
  "La cuenta cambió durante la comparación. No se sustituyeron datos."
 ],
 [
  "A nuvem mudou durante a comparação. Compare novamente para receber a cópia mais recente.",
  "The cloud changed during comparison. Compare again to receive the latest copy.",
  "La nube cambió durante la comparación. Compara de nuevo para recibir la copia más reciente."
 ],
 [
  "O conteúdo da nuvem mudou durante a comparação. Nenhum dado foi substituído.",
  "Cloud content changed during comparison. No data was replaced.",
  "El contenido de la nube cambió durante la comparación. No se sustituyeron datos."
 ],
 [
  "Os dados locais mudaram durante a comparação. Nenhum dado foi substituído.",
  "Local data changed during comparison. No data was replaced.",
  "Los datos locales cambiaron durante la comparación. No se sustituyeron datos."
 ],
 [
  "Dados da nuvem recebidos neste dispositivo. A cópia anterior foi preservada no backup.",
  "Cloud data received on this device. The previous copy was preserved in the backup.",
  "Datos de la nube recibidos en este dispositivo. La copia anterior se conservó en la copia de seguridad."
 ],
 [
  "Dados recebidos com sucesso. A nuvem permaneceu intacta e a cópia anterior deste dispositivo está no backup.",
  "Data received successfully. The cloud was unchanged and the previous device copy is in the backup.",
  "Datos recibidos correctamente. La nube no cambió y la copia anterior del dispositivo está en la copia de seguridad."
 ],
 [
  "Não foi possível concluir o recebimento. Preserve o backup e os dados deste dispositivo.",
  "Could not finish receiving data. Preserve the backup and this device's data.",
  "No se pudo completar la recepción. Conserva la copia de seguridad y los datos de este dispositivo."
 ],
 [
  "Não foi possível obter uma cópia válida da nuvem. Nenhum dado foi substituído.",
  "Could not obtain a valid cloud copy. No data was replaced.",
  "No se pudo obtener una copia válida de la nube. No se sustituyeron datos."
 ],
 [
  "lançamento(s).",
  "transaction(s).",
  "movimiento(s)."
 ],
 [
  "Versão da nuvem:",
  "Cloud version:",
  "Versión de la nube:"
 ],
 [
  "Será baixado um arquivo com as duas cópias antes da substituição.",
  "A file containing both copies will download before replacement.",
  "Se descargará un archivo con ambas copias antes de sustituir los datos."
 ],
 [
  "Cópias antes da recuperação da nuvem",
  "Copies before cloud recovery",
  "Copias previas a la recuperación de la nube"
 ],
 [
  "Confira se o arquivo backup_conflito_nuvem foi baixado. Clique em OK somente com o arquivo salvo, para substituir a nuvem pela cópia deste dispositivo. Se o download não terminou, clique em Cancelar.",
  "Check that backup_conflito_nuvem downloaded. Click OK only after saving the file to replace cloud data with this device's copy. If the download is incomplete, click Cancel.",
  "Comprueba que se descargó backup_conflito_nuvem. Pulsa Aceptar solo cuando el archivo esté guardado para sustituir la nube por la copia del dispositivo. Si la descarga no terminó, pulsa Cancelar."
 ],
 [
  "A nuvem mudou durante a recuperação. Nenhum dado foi substituído. Tente comparar novamente.",
  "The cloud changed during recovery. No data was replaced. Compare again.",
  "La nube cambió durante la recuperación. No se sustituyeron datos. Compara de nuevo."
 ],
 [
  "Os dados locais mudaram durante a recuperação. Faça uma nova comparação antes de continuar.",
  "Local data changed during recovery. Compare again before continuing.",
  "Los datos locales cambiaron durante la recuperación. Vuelve a comparar antes de continuar."
 ],
 [
  "Recuperação concluída. Os dados deste dispositivo foram confirmados na nuvem.",
  "Recovery completed. This device's data was confirmed in the cloud.",
  "Recuperación completada. Los datos del dispositivo se confirmaron en la nube."
 ],
 [
  "Falha na recuperação:",
  "Recovery failed:",
  "Fallo de recuperación:"
 ],
 [
  "Não foi possível concluir a recuperação:",
  "Could not complete recovery:",
  "No se pudo completar la recuperación:"
 ],
 [
  "Período inválido para o relatório.",
  "Invalid report period.",
  "Período de informe inválido."
 ],
 [
  "Valor inválido no relatório.",
  "Invalid report amount.",
  "Importe de informe inválido."
 ],
 [
  "Período muito extenso para a trajetória diária.",
  "Period too long for a daily balance path.",
  "Período demasiado extenso para la trayectoria diaria."
 ],
 [
  "Filtros da exportação atual",
  "Current export filters",
  "Filtros de la exportación actual"
 ],
 [
  "Indicadores econômicos. Use Pausar para interromper o movimento e ler os valores e as datas de referência.",
  "Economic indicators. Use Pause to stop movement and read values and reference dates.",
  "Indicadores económicos. Usa Pausar para detener el movimiento y leer los valores y las fechas de referencia."
 ],
 [
  "Área inválida.",
  "Invalid area.",
  "Área inválida."
 ],
 [
  "Fechar escolha da segunda tela",
  "Close second-screen selection",
  "Cerrar selección de segunda pantalla"
 ],
 [
  "Escolher uma área para abrir no segundo monitor",
  "Choose an area to open on the second monitor",
  "Elige un área para abrir en el segundo monitor"
 ],
 [
  "Falha na sincronização automática:",
  "Automatic synchronization failed:",
  "Fallo de sincronización automática:"
 ]
]);

catalogue.push(...[
 [
  "Primeiro mês: sem comparação",
  "First month: no comparison",
  "Primer mes: sin comparación"
 ],
 [
  "Valor não informado",
  "Amount not provided",
  "Importe no informado"
 ],
 [
  "Mês anterior fora do recorte",
  "Previous month outside the selection",
  "Mes anterior fuera de la selección"
 ],
 [
  "Percentual não calculável — mês anterior igual a zero",
  "Percentage unavailable — previous month equals zero",
  "Porcentaje no calculable — mes anterior igual a cero"
 ],
 [
  "Percentual fora do limite numérico",
  "Percentage exceeds the numeric limit",
  "Porcentaje fuera del límite numérico"
 ],
 [
  "Diminuição",
  "Decrease",
  "Disminución"
 ],
 [
  "· variação mensal",
  "· monthly change",
  "· variación mensual"
 ],
 [
  "Variação percentual mensal — escala própria",
  "Monthly percentage change — separate scale",
  "Variación porcentual mensual — escala independiente"
 ],
 [
  "APLICATIVO JÁ ABERTO COMO INSTALADO Você já está usando o Planejamento Financeiro na janela do aplicativo. Não é necessário instalar novamente. Para instalar em outro PC ou celular, abra o link do aplicativo no navegador daquele aparelho.",
  "APP ALREADY OPEN AS INSTALLED You are already using Financial Planning in the app window. No need to install it again. To install on another computer or phone, open the app link in that device's browser.",
  "APLICACIÓN YA ABIERTA COMO INSTALADA Ya estás usando Planificación financiera en la ventana de la aplicación. No es necesario instalarla de nuevo. Para instalarla en otro ordenador o móvil, abre el enlace en el navegador de ese dispositivo."
 ],
 [
  "Abra a versão publicada em https://ricardodavila.github.io/planejamento-financeiro/ no Chrome para instalar.",
  "Open the published version at https://ricardodavila.github.io/planejamento-financeiro/ in Chrome to install.",
  "Abre la versión publicada en https://ricardodavila.github.io/planejamento-financeiro/ con Chrome para instalarla."
 ],
 [
  "1. Abra o Planejamento Financeiro pelo Google Chrome, usando a versão publicada no GitHub Pages.",
  "1. Open Financial Planning in Google Chrome using the published GitHub Pages version.",
  "1. Abre Planificación financiera en Google Chrome usando la versión publicada en GitHub Pages."
 ],
 [
  "2. Toque no menu ⋮ do Chrome.",
  "2. Tap Chrome's ⋮ menu.",
  "2. Pulsa el menú ⋮ de Chrome."
 ],
 [
  "4. Confirme em “Instalar” ou “Adicionar”.",
  "4. Confirm with Install or Add.",
  "4. Confirma con Instalar o Añadir."
 ],
 [
  "Se “Instalar aplicativo” aparecer diretamente, use essa opção.",
  "If Install app appears directly, use that option.",
  "Si aparece Instalar aplicación directamente, usa esa opción."
 ],
 [
  "Depois disso, o ícone do Planejamento Financeiro ficará disponível na tela inicial do celular.",
  "The Financial Planning icon will then appear on your phone's home screen.",
  "Después, el icono de Planificación financiera aparecerá en la pantalla de inicio del móvil."
 ],
 [
  "A instalação automática não está disponível nesta aba. Isso também pode acontecer se o aplicativo já estiver instalado neste perfil do Chrome.",
  "Automatic installation is unavailable in this tab. The app may already be installed in this Chrome profile.",
  "La instalación automática no está disponible en esta pestaña. Puede que la aplicación ya esté instalada en este perfil de Chrome."
 ],
 [
  "1. Abra o Planejamento Financeiro pelo Google Chrome na versão publicada no GitHub Pages.",
  "1. Open Financial Planning in Google Chrome using the version published on GitHub Pages.",
  "1. Abre Planificación financiera en Google Chrome usando la versión publicada en GitHub Pages."
 ],
 [
  "2. Abra o menu ⋮ do Chrome e procure Transmitir, salvar e compartilhar > Instalar página como app (o nome pode variar).",
  "2. Open Chrome's ⋮ menu and look for Cast, save and share > Install page as app (wording may vary).",
  "2. Abre el menú ⋮ de Chrome y busca Transmitir, guardar y compartir > Instalar página como aplicación (el nombre puede variar)."
 ],
 [
  "3. Se houver a opção, confirme em Instalar. O ícone de instalação na barra de endereço também pode ser usado.",
  "3. If available, confirm with Install. You can also use the install icon in the address bar.",
  "3. Si está disponible, confirma con Instalar. También puedes usar el icono de instalación de la barra de direcciones."
 ],
 [
  "Se aparecer Abrir no aplicativo, ele já está instalado. Para conferir os aplicativos deste perfil, digite chrome://apps na barra de endereço. Não é necessário desinstalar nem apagar dados.",
  "If Open in app appears, it is already installed. To check this profile's apps, enter chrome://apps in the address bar. No need to uninstall or delete data.",
  "Si aparece Abrir en la aplicación, ya está instalada. Para ver las aplicaciones del perfil, escribe chrome://apps en la barra de direcciones. No es necesario desinstalar ni borrar datos."
 ],
 [
  "PWA: Service Worker não registrado:",
  "PWA: Service Worker not registered:",
  "PWA: Service Worker no registrado:"
 ],
 [
  "Informe um e-mail válido.",
  "Enter a valid email address.",
  "Introduce un correo electrónico válido."
 ],
 [
  "A confirmação da senha não confere.",
  "Password confirmation does not match.",
  "La confirmación de la contraseña no coincide."
 ],
 [
  "Proteção ativada com sucesso. A partir da próxima abertura, a senha será solicitada.",
  "Protection enabled. A password will be required the next time you open the app.",
  "Protección activada. Se pedirá la contraseña en la próxima apertura."
 ],
 [
  "Deseja sair e bloquear o Planejamento Financeiro? Os dados permanecem neste dispositivo e a conta da nuvem não será desconectada.",
  "Sign out and lock Financial Planning? Data stays on this device and the cloud account will not be disconnected.",
  "¿Salir y bloquear Planificación financiera? Los datos permanecen en el dispositivo y la cuenta de la nube no se desconectará."
 ],
 [
  "A proteção ainda não foi configurada.",
  "Protection has not been configured yet.",
  "La protección aún no se ha configurado."
 ],
 [
  "O e-mail informado não corresponde ao e-mail de recuperação cadastrado.",
  "The email does not match the registered recovery email.",
  "El correo no coincide con el correo de recuperación registrado."
 ],
 [
  "O envio automático ainda não está configurado. Abra “Segurança e Acesso” após entrar no sistema e informe os dados do EmailJS.",
  "Automatic sending is not configured yet. After signing in, open Security and Access and provide the EmailJS details.",
  "El envío automático aún no está configurado. Tras entrar, abre Seguridad y acceso e introduce los datos de EmailJS."
 ],
 [
  "Serviço de e-mail indisponível.",
  "Email service unavailable.",
  "Servicio de correo no disponible."
 ],
 [
  "O e-mail de recuperação está vazio. Abra Segurança e Acesso e cadastre um e-mail válido.",
  "The recovery email is empty. Open Security and Access and enter a valid email.",
  "El correo de recuperación está vacío. Abre Seguridad y acceso e introduce un correo válido."
 ],
 [
  "Código enviado para o e-mail cadastrado. Ele expira em 10 minutos.",
  "Code sent to the registered email. It expires in 10 minutes.",
  "Código enviado al correo registrado. Caduca en 10 minutos."
 ],
 [
  "Não foi possível enviar o código. EmailJS:",
  "Could not send the code. EmailJS:",
  "No se pudo enviar el código. EmailJS:"
 ],
 [
  "Verifique o serviço Gmail e o template.",
  "Check the Gmail service and template.",
  "Revisa el servicio Gmail y la plantilla."
 ],
 [
  "Código expirado. Solicite um novo código.",
  "Code expired. Request a new code.",
  "Código caducado. Solicita uno nuevo."
 ],
 [
  "Código de verificação inválido.",
  "Invalid verification code.",
  "Código de verificación inválido."
 ],
 [
  "A confirmação da nova senha não confere.",
  "New password confirmation does not match.",
  "La confirmación de la nueva contraseña no coincide."
 ],
 [
  "Senha redefinida. Digite a nova senha para entrar.",
  "Password reset. Enter the new password to sign in.",
  "Contraseña restablecida. Introduce la nueva contraseña para entrar."
 ],
 [
  "Configurações de segurança salvas.",
  "Security settings saved.",
  "Configuración de seguridad guardada."
 ],
 [
  "Sem rubrica (opcional)",
  "No category (optional)",
  "Sin categoría (opcional)"
 ],
 [
  "Sem sub-item (opcional)",
  "No subcategory (optional)",
  "Sin subcategoría (opcional)"
 ],
 [
  "Digite o nome da Nova Rubrica:",
  "Enter the new category name:",
  "Introduce el nombre de la nueva categoría:"
 ],
 [
  "Preencha o nome da rubrica.",
  "Enter a category name.",
  "Introduce un nombre de categoría."
 ],
 [
  "\" adicionada com sucesso!",
  "\" added successfully!",
  "» añadida correctamente."
 ],
 [
  "Esta rubrica já existe.",
  "This category already exists.",
  "Esta categoría ya existe."
 ],
 [
  "Digite o nome do Novo Sub-Item:",
  "Enter the new subcategory name:",
  "Introduce el nombre de la nueva subcategoría:"
 ],
 [
  "Preencha o nome do subitem.",
  "Enter a subcategory name.",
  "Introduce un nombre de subcategoría."
 ],
 [
  "\" adicionado com sucesso!",
  "\" added successfully!",
  "» añadida correctamente."
 ],
 [
  "Este sub-item já existe.",
  "This subcategory already exists.",
  "Esta subcategoría ya existe."
 ],
 [
  "Catálogo de referências inválido.",
  "Invalid reference catalogue.",
  "Catálogo de referencias inválido."
 ],
 [
  "ID_Item inválido na linha",
  "Invalid ID_Item on row",
  "ID_Item inválido en la fila"
 ],
 [
  "Referência ausente ou ambígua:",
  "Missing or ambiguous reference:",
  "Referencia ausente o ambigua:"
 ],
 [
  "A biblioteca de Excel não foi carregada. Use o Backup JSON, que funciona sem essa biblioteca.",
  "The Excel library has not loaded. Use JSON Backup, which works without it.",
  "La biblioteca de Excel no se ha cargado. Usa la copia JSON, que funciona sin ella."
 ],
 [
  "Biblioteca XLSX indisponível.",
  "XLSX library unavailable.",
  "Biblioteca XLSX no disponible."
 ],
 [
  "A planilha de lançamentos está vazia.",
  "The transactions spreadsheet is empty.",
  "La hoja de movimientos está vacía."
 ],
 [
  "Importação Excel concluída.",
  "Excel import completed.",
  "Importación de Excel completada."
 ],
 [
  "lançamento(s) processado(s), sem duplicação de IDs.",
  "transaction(s) processed, without duplicate IDs.",
  "movimiento(s) procesados, sin duplicar identificadores."
 ],
 [
  "ainda não realizado",
  "not yet settled",
  "aún no liquidado"
 ],
 [
  "lançamento(s) | Último backup:",
  "transaction(s) · Last backup:",
  "movimiento(s) · Última copia de seguridad:"
 ],
 [
  "Não foi possível recuperar: o ID já existe no banco.",
  "Could not restore: the ID already exists in the database.",
  "No se pudo recuperar: el identificador ya existe en la base."
 ],
 [
  "RECUPERAÇÃO",
  "RECOVERY",
  "RECUPERACIÓN"
 ],
 [
  "Lançamento recuperado:",
  "Transaction restored:",
  "Movimiento recuperado:"
 ],
 [
  "Estrutura JSON inválida.",
  "Invalid JSON structure.",
  "Estructura JSON inválida."
 ],
 [
  "Este arquivo não pertence ao Planejamento Financeiro.",
  "This file does not belong to Financial Planning.",
  "Este archivo no pertenece a Planificación financiera."
 ],
 [
  "O backup não contém a tabela de transações.",
  "The backup has no transactions table.",
  "La copia no contiene la tabla de movimientos."
 ],
 [
  "Lançamento na posição",
  "Transaction at position",
  "Movimiento en la posición"
 ],
 [
  "Backup de segurança criado antes da restauração.",
  "Safety backup created before restoration.",
  "Copia de seguridad creada antes de restaurar."
 ],
 [
  "Não foi possível concluir o backup de segurança. A restauração foi cancelada.",
  "Could not complete the safety backup. Restoration was cancelled.",
  "No se pudo completar la copia de seguridad. Se canceló la restauración."
 ],
 [
  "Banco restaurado com sucesso:",
  "Database restored successfully:",
  "Base restaurada correctamente:"
 ],
 [
  "lançamento(s), IDs preservados e sem duplicação.",
  "transaction(s), preserving IDs without duplicates.",
  "movimiento(s), con identificadores conservados y sin duplicados."
 ],
 [
  "Biblioteca Supabase JS não foi carregada.",
  "Supabase JS library has not loaded.",
  "La biblioteca Supabase JS no se ha cargado."
 ],
 [
  "Supabase não pôde ser inicializado:",
  "Could not initialize Supabase:",
  "No se pudo iniciar Supabase:"
 ],
 [
  "Sessão Supabase sem access_token:",
  "Supabase session has no access_token:",
  "Sesión Supabase sin access_token:"
 ],
 [
  "localStorage não devolveu a sessão recém-gravada.",
  "localStorage did not return the session just saved.",
  "localStorage no devolvió la sesión recién guardada."
 ],
 [
  "Sessão gravada, mas sem access_token.",
  "Session saved, but without access_token.",
  "Sesión guardada, pero sin access_token."
 ],
 [
  "Falha real ao gravar sessão manual:",
  "Actual failure saving the manual session:",
  "Fallo real al guardar la sesión manual:"
 ],
 [
  "Não foi possível restaurar a sessão no cliente Supabase:",
  "Could not restore the session in the Supabase client:",
  "No se pudo restaurar la sesión en el cliente Supabase:"
 ],
 [
  "Renovação da sessão Supabase:",
  "Supabase session refresh:",
  "Renovación de sesión Supabase:"
 ],
 [
  "Sessão da nuvem inválida ou expirada. Entre novamente na conta de sincronização.",
  "Invalid or expired cloud session. Sign in to synchronization again.",
  "Sesión de la nube inválida o caducada. Vuelve a entrar en la sincronización."
 ],
 [
  "Serviço de nuvem não foi carregado. Verifique a conexão com a internet.",
  "Cloud service not loaded. Check your internet connection.",
  "El servicio de nube no se ha cargado. Revisa tu conexión a Internet."
 ],
 [
  "Senha da conta Supabase Auth alterada com sucesso. Você já pode usar essa senha em “Nuvem → Entrar / Sincronizar”.",
  "Supabase Auth password changed successfully. You can use it in Cloud → Sign in / Synchronize.",
  "Contraseña de Supabase Auth cambiada correctamente. Puedes usarla en Nube → Entrar / Sincronizar."
 ],
 [
  "Não foi possível alterar a senha:",
  "Could not change the password:",
  "No se pudo cambiar la contraseña:"
 ],
 [
  "O link foi validado. Escolha uma nova senha para a conta de sincronização.",
  "Link validated. Choose a new synchronization password.",
  "Enlace validado. Elige una nueva contraseña de sincronización."
 ],
 [
  "Recuperação Supabase:",
  "Supabase recovery:",
  "Recuperación Supabase:"
 ],
 [
  "Falha na sincronização",
  "Synchronization failed",
  "Fallo de sincronización"
 ],
 [
  "Sincronização em andamento",
  "Synchronization in progress",
  "Sincronización en curso"
 ],
 [
  "Sem conta de nuvem conectada neste dispositivo",
  "No cloud account connected on this device",
  "No hay cuenta de la nube conectada en este dispositivo"
 ],
 [
  "Banco da nuvem inválido.",
  "Invalid cloud database.",
  "Base de la nube inválida."
 ],
 [
  "Data de sincronização inválida.",
  "Invalid synchronization date.",
  "Fecha de sincronización inválida."
 ],
 [
  "Conflito de sincronização: a nuvem foi alterada desde a última confirmação. Os dados locais foram preservados.",
  "Synchronization conflict: cloud data changed since the last confirmation. Local data was preserved.",
  "Conflicto de sincronización: la nube cambió desde la última confirmación. Se conservaron los datos locales."
 ],
 [
  "Não foi possível confirmar o envio: Supabase",
  "Could not confirm sending: Supabase",
  "No se pudo confirmar el envío: Supabase"
 ],
 [
  "O banco remoto mudou durante o envio. Nenhuma confirmação foi registrada. Seus dados locais foram preservados.",
  "The remote database changed during sending. No confirmation was recorded. Local data was preserved.",
  "La base remota cambió durante el envío. No se registró confirmación. Se conservaron los datos locales."
 ],
 [
  "Dados enviados para a nuvem com sucesso.",
  "Data sent to the cloud successfully.",
  "Datos enviados a la nube correctamente."
 ],
 [
  "Entre na conta da nuvem.",
  "Sign in to your cloud account.",
  "Entra en tu cuenta de la nube."
 ],
 [
  "Banco da sua conta carregado neste dispositivo.",
  "Your account's database loaded on this device.",
  "Base de tu cuenta cargada en este dispositivo."
 ],
 [
  "Falha na sincronização:",
  "Synchronization failed:",
  "Fallo de sincronización:"
 ],
 [
  "Sincronização concluída. Os dados desta conta foram enviados para a nuvem.",
  "Synchronization completed. This account's data was sent to the cloud.",
  "Sincronización completada. Los datos de esta cuenta se enviaron a la nube."
 ],
 [
  "Sincronização concluída. Os dados desta conta foram carregados neste dispositivo.",
  "Synchronization completed. This account's data was loaded on this device.",
  "Sincronización completada. Los datos de esta cuenta se cargaron en este dispositivo."
 ],
 [
  "Não foi possível sincronizar com a nuvem:",
  "Could not synchronize with the cloud:",
  "No se pudo sincronizar con la nube:"
 ],
 [
  "Biblioteca Supabase não foi carregada. Atualize a página e tente novamente.",
  "Supabase library has not loaded. Refresh the page and retry.",
  "La biblioteca Supabase no se ha cargado. Actualiza la página e inténtalo de nuevo."
 ],
 [
  "Informe o e-mail e a senha da conta de sincronização.",
  "Enter your synchronization email and password.",
  "Introduce el correo y la contraseña de sincronización."
 ],
 [
  "O Supabase aceitou o login, mas não devolveu uma sessão. Verifique se a conta está confirmada.",
  "Supabase accepted the login but returned no session. Check that the account is confirmed.",
  "Supabase aceptó el acceso, pero no devolvió sesión. Comprueba que la cuenta esté confirmada."
 ],
 [
  "O Supabase aceitou o login, mas a sessão não pôde ser confirmada no armazenamento local deste site.",
  "Supabase accepted the login but the session could not be confirmed in this site's local storage.",
  "Supabase aceptó el acceso, pero no se pudo confirmar la sesión en el almacenamiento local del sitio."
 ],
 [
  "Conta conectada. Verificando a sincronização financeira.",
  "Account connected. Checking financial synchronization.",
  "Cuenta conectada. Comprobando la sincronización financiera."
 ],
 [
  "Conta conectada e sincronização financeira concluída.",
  "Account connected and financial synchronization completed.",
  "Cuenta conectada y sincronización financiera completada."
 ],
 [
  "A conta foi conectada com sucesso neste PC, mas a sincronização encontrou um erro:",
  "The account connected successfully on this PC, but synchronization failed:",
  "La cuenta se conectó correctamente en este ordenador, pero falló la sincronización:"
 ],
 [
  "Falha no login da nuvem:",
  "Cloud login failed:",
  "Fallo de acceso a la nube:"
 ],
 [
  "Não foi possível conectar à nuvem neste PC:",
  "Could not connect to the cloud on this PC:",
  "No se pudo conectar a la nube en este ordenador:"
 ],
 [
  "A senha da conta de nuvem deve ter pelo menos 6 caracteres.",
  "The cloud password must have at least 6 characters.",
  "La contraseña de la nube debe tener al menos 6 caracteres."
 ],
 [
  "Não foi possível criar a conta:",
  "Could not create the account:",
  "No se pudo crear la cuenta:"
 ],
 [
  "Conta criada. Verifique o e-mail de confirmação da Supabase e depois entre por este botão.",
  "Account created. Check Supabase's confirmation email, then sign in using this button.",
  "Cuenta creada. Revisa el correo de confirmación de Supabase y entra con este botón."
 ],
 [
  "Conta de nuvem criada e banco sincronizado.",
  "Cloud account created and database synchronized.",
  "Cuenta de la nube creada y base sincronizada."
 ],
 [
  "Desconectado da nuvem. Os dados locais permanecem neste dispositivo.",
  "Disconnected from the cloud. Local data stays on this device.",
  "Desconectado de la nube. Los datos locales permanecen en el dispositivo."
 ],
 [
  "Dispositivo conectado à nuvem. Use “Sincronizar agora” para confirmar o estado atual.",
  "Device connected to the cloud. Use Synchronize now to confirm the current status.",
  "Dispositivo conectado a la nube. Usa Sincronizar ahora para confirmar el estado actual."
 ],
 [
  "Nenhuma conta de nuvem conectada neste dispositivo.",
  "No cloud account connected on this device.",
  "No hay cuenta de la nube conectada en este dispositivo."
 ],
 [
  "Diagnóstico: este PC ainda não possui uma sessão Supabase gravada. Armazenamento:",
  "Diagnostic: this PC has no saved Supabase session yet. Storage:",
  "Diagnóstico: este ordenador aún no tiene una sesión Supabase guardada. Almacenamiento:"
 ],
 [
  "Diagnóstico OK: conta, sessão e tabela acessíveis neste PC.",
  "Diagnostic OK: account, session and table accessible on this PC.",
  "Diagnóstico correcto: cuenta, sesión y tabla accesibles en este ordenador."
 ],
 [
  "Diagnóstico:",
  "Diagnostic:",
  "Diagnóstico:"
 ],
 [
  "Diagnóstico da nuvem:",
  "Cloud diagnostic:",
  "Diagnóstico de la nube:"
 ],
 [
  "SINCRONIZAÇÃO",
  "SYNCHRONIZATION",
  "SINCRONIZACIÓN"
 ],
 [
  "Não foi possível sincronizar o banco de dados. Os dados atuais foram mantidos.",
  "Could not synchronize the database. Current data was kept.",
  "No se pudo sincronizar la base. Se conservaron los datos actuales."
 ],
 [
  "MÊS VIGENTE:",
  "CURRENT MONTH:",
  "MES ACTUAL:"
 ],
 [
  "Atenção: há vencidos",
  "Warning: overdue items",
  "Atención: hay vencidos"
 ],
 [
  "em valores vencidos.",
  "in overdue amounts.",
  "en importes vencidos."
 ],
 [
  "em valores a vencer.",
  "in upcoming amounts.",
  "en importes por vencer."
 ],
 [
  "Permita janelas pop-up para gerar o relatório.",
  "Allow pop-up windows to generate the report.",
  "Permite ventanas emergentes para generar el informe."
 ],
 [
  "o período de",
  "the period from",
  "el período de"
 ],
 [
  ", há",
  ", there is",
  ", hay"
 ],
 [
  "em despesas a vencer e",
  "in upcoming expenses and",
  "en gastos por vencer y"
 ],
 [
  "em valores vencidos. Os indicadores consideram somente os lançamentos de despesas selecionados.",
  "in overdue amounts. Indicators include only the selected expense transactions.",
  "en importes vencidos. Los indicadores incluyen solo los gastos seleccionados."
 ],
 [
  "e há",
  "and there is",
  "y hay"
 ],
 [
  "em despesas a vencer. Os valores vencidos identificados somam",
  "in upcoming expenses. Identified overdue amounts total",
  "en gastos por vencer. Los importes vencidos identificados suman"
 ],
 [
  "Não há lançamentos marcados como vencidos nos dados considerados.",
  "No transactions are marked overdue in the data considered.",
  "No hay movimientos marcados como vencidos en los datos considerados."
 ],
 [
  "Composição mensal: despesas pagas x a vencer",
  "Monthly breakdown: paid vs upcoming expenses",
  "Composición mensual: gastos pagados frente a gastos por vencer"
 ],
 [
  "Composição mensal: receitas previstas x recebidas",
  "Monthly breakdown: planned vs received income",
  "Composición mensual: ingresos previstos frente a cobrados"
 ],
 [
  "Nenhuma despesa pendente no mês selecionado.",
  "No pending expenses in the selected month.",
  "No hay gastos pendientes en el mes seleccionado."
 ],
 [
  "Nenhum registro de despesa paga identificado no mês selecionado.",
  "No paid expense record found in the selected month.",
  "No se identificó ningún gasto pagado en el mes seleccionado."
 ],
 [
  "Visão consolidada do fluxo financeiro •",
  "Consolidated cash flow view •",
  "Visión consolidada del flujo financiero •"
 ],
 [
  "Relatório Gerencial de Planejamento Financeiro |",
  "Financial Planning Management Report",
  "Informe de gestión de planificación financiera"
 ],
 [
  "documento(s) com vencimento em",
  "document(s) due on",
  "documento(s) con vencimiento el"
 ],
 [
  "documento(s) com vencimento anterior a",
  "document(s) due before",
  "documento(s) con vencimiento anterior al"
 ],
 [
  "Editar lançamento",
  "Edit transaction",
  "Editar movimiento"
 ],
 [
  "O valor do lançamento não pode ser negativo. Informe zero ou um valor maior que zero.",
  "The transaction amount cannot be negative. Enter zero or a positive amount.",
  "El importe del movimiento no puede ser negativo. Introduce cero o un importe positivo."
 ],
 [
  "ALTERAÇÃO",
  "CHANGE",
  "CAMBIO"
 ],
 [
  "INCLUSÃO",
  "ADDITION",
  "ALTA"
 ],
 [
  "Lançamento alterado",
  "Transaction changed",
  "Movimiento modificado"
 ],
 [
  "Excluir o lançamento ID",
  "Delete transaction ID",
  "Eliminar movimiento con identificador"
 ],
 [
  "EXCLUSÃO",
  "DELETION",
  "ELIMINACIÓN"
 ],
 [
  "Enviado para a lixeira:",
  "Sent to Trash:",
  "Enviado a la papelera:"
 ],
 [
  "Período: todos os lançamentos",
  "Period: all transactions",
  "Período: todos los movimientos"
 ],
 [
  "Período: a partir de",
  "Period: from",
  "Período: desde"
 ],
 [
  "Período: até",
  "Period: through",
  "Período: hasta"
 ],
 [
  "· Descrição:",
  "· Description:",
  "· Descripción:"
 ],
 [
  "· Valor mínimo:",
  "· Minimum amount:",
  "· Importe mínimo:"
 ],
 [
  "· Valor máximo:",
  "· Maximum amount:",
  "· Importe máximo:"
 ],
 [
  "Relatório de",
  "Report of",
  "Informe de"
 ],
 [
  "A data inicial não pode ser posterior à data final.",
  "The start date cannot be after the end date.",
  "La fecha inicial no puede ser posterior a la final."
 ],
 [
  "Não foi possível carregar os gráficos.",
  "Could not load charts.",
  "No se pudieron cargar los gráficos."
 ],
 [
  "Valor total no período",
  "Total amount in the period",
  "Importe total del período"
 ],
 [
  "(todo o período)",
  "(entire period)",
  "(todo el período)"
 ],
 [
  "Total de Receitas X Total de Despesas",
  "Total income vs total expenses",
  "Total de ingresos frente al total de gastos"
 ],
 [
  "Participação dos totais — Receitas e Despesas",
  "Share of totals — income and expenses",
  "Participación de los totales — ingresos y gastos"
 ],
 [
  "Variação em valor:",
  "Change in amount:",
  "Variación en importe:"
 ],
 [
  "Atenção: base anterior próxima de zero (",
  "Warning: previous baseline close to zero (",
  "Atención: base anterior cercana a cero ("
 ],
 [
  "para",
  "to",
  "a"
 ],
 [
  "· Variação em valor:",
  "· Change in amount:",
  "· Variación en importe:"
 ],
 [
  "n/d (selecione dois meses para comparar)",
  "N/A (select two months to compare)",
  "N/D (selecciona dos meses para comparar)"
 ],
 [
  "Comparativo Mês Anterior X Mês Atual — Receitas e Despesas",
  "Previous vs current month — Income and expenses",
  "Mes anterior frente al actual — Ingresos y gastos"
 ],
 [
  "Comparativo Mês Anterior X Mês Atual —",
  "Previous vs current month —",
  "Mes anterior frente al actual —"
 ],
 [
  "Dia do mês",
  "Day of month",
  "Día del mes"
 ],
 [
  "Despesas X Receitas — Balanço Mensal",
  "Expenses vs income — Monthly balance",
  "Gastos frente a ingresos — Balance mensual"
 ],
 [
  "(mês anterior)",
  "(previous month)",
  "(mes anterior)"
 ],
 [
  "(mês atual)",
  "(current month)",
  "(mes actual)"
 ],
 [
  "Total de Despesas —",
  "Total expenses —",
  "Total de gastos —"
 ],
 [
  "Variação absoluta:",
  "Absolute change:",
  "Variación absoluta:"
 ],
 [
  "· Não há valor no mês anterior para calcular o percentual.",
  "· No previous-month amount to calculate the percentage.",
  "· No hay importe del mes anterior para calcular el porcentaje."
 ],
 [
  "· Atenção: percentual calculado sobre base anterior próxima de zero.",
  "· Warning: percentage calculated from a previous baseline close to zero.",
  "· Atención: porcentaje calculado sobre una base anterior cercana a cero."
 ],
 [
  "todo o período",
  "entire period",
  "todo el período"
 ],
 [
  "Nenhum lançamento corresponde aos filtros selecionados.",
  "No transactions match the selected filters.",
  "Ningún movimiento coincide con los filtros seleccionados."
 ],
 [
  "O resultado previsto do período é zero (",
  "The planned period result is zero (",
  "El resultado previsto del período es cero ("
 ],
 [
  "O resultado previsto do período é positivo em",
  "The planned period result is positive by",
  "El resultado previsto del período es positivo en"
 ],
 [
  "O resultado previsto do período é negativo em",
  "The planned period result is negative by",
  "El resultado previsto del período es negativo en"
 ],
 [
  "em despesas marcadas como vencidas.",
  "in expenses marked overdue.",
  "en gastos marcados como vencidos."
 ],
 [
  "Data não identificada",
  "Unidentified date",
  "Fecha no identificada"
 ],
 [
  "Últimos 12 meses — despesas",
  "Last 12 months — expenses",
  "Últimos 12 meses — gastos"
 ],
 [
  "Últimos 12 meses — receitas",
  "Last 12 months — income",
  "Últimos 12 meses — ingresos"
 ],
 [
  "lançamentos datados.",
  "dated transactions.",
  "movimientos con fecha."
 ],
 [
  "Pendências de cadastro (",
  "Registration issues (",
  "Pendientes de registro ("
 ],
 [
  "em despesas pendentes antes da próxima entrada de",
  "in pending expenses before the next income of",
  "en gastos pendientes antes del próximo ingreso de"
 ],
 [
  "Não há receita futura em aberto identificada no recorte. Despesas pendentes com vencimento a partir do corte:",
  "No future outstanding income found in the selection. Pending expenses due on or after the reference date:",
  "No se identificaron ingresos futuros pendientes en la selección. Gastos pendientes con vencimiento desde la fecha de referencia:"
 ],
 [
  "datados com valor e",
  "dated with an amount and",
  "con fecha e importe y"
 ],
 [
  "cada, em",
  "each, in",
  "cada uno, en"
 ],
 [
  "Nome para esta visão:",
  "Name for this view:",
  "Nombre de esta vista:"
 ],
 [
  "O nome da visão está vazio. Preencha um nome para salvar.",
  "The view name is empty. Enter a name to save.",
  "El nombre de la vista está vacío. Introduce un nombre para guardar."
 ],
 [
  "Não foi possível salvar a visão neste navegador.",
  "Could not save the view in this browser.",
  "No se pudo guardar la vista en este navegador."
 ],
 [
  "Selecione uma visão salva para excluir.",
  "Select a saved view to delete.",
  "Selecciona una vista guardada para eliminarla."
 ],
 [
  "Essa visão não está mais disponível.",
  "This view is no longer available.",
  "Esta vista ya no está disponible."
 ],
 [
  "Excluir a visão “",
  "Delete view “",
  "Eliminar la vista «"
 ],
 [
  "”? Apenas os filtros salvos serão removidos. Os lançamentos serão preservados.",
  "”? Only saved filters will be removed. Transactions will be kept.",
  "»? Solo se eliminarán los filtros guardados. Los movimientos se conservarán."
 ],
 [
  "Visão excluída. Os filtros atuais foram mantidos.",
  "View deleted. Current filters were kept.",
  "Vista eliminada. Se conservaron los filtros actuales."
 ],
 [
  "Não foi possível excluir a visão neste navegador.",
  "Could not delete the view in this browser.",
  "No se pudo eliminar la vista en este navegador."
 ],
 [
  "Prev de Receita (R$)",
  "Planned income (R$)",
  "Ingresos previstos (R$)"
 ],
 [
  "Receitas recebidas por data de recebimento",
  "Income by receipt date",
  "Ingresos por fecha de cobro"
 ],
 [
  "Receitas recebidas por rubrica",
  "Income received by category",
  "Ingresos cobrados por categoría"
 ],
 [
  "Despesas cadastradas por vencimento",
  "Recorded expenses by due date",
  "Gastos registrados por vencimiento"
 ],
 [
  "Despesas cadastradas por rubrica",
  "Recorded expenses by category",
  "Gastos registrados por categoría"
 ],
 [
  "Total de Despesas (R$)",
  "Total expenses (R$)",
  "Total de gastos (R$)"
 ],
 [
  "Evolução Diária: Prev. de Receita vs Despesas",
  "Daily trend: planned income vs expenses",
  "Evolución diaria: ingresos previstos frente a gastos"
 ],
 [
  "Resumo Consolidado: Prev. de Receita vs Despesas",
  "Consolidated summary: planned income vs expenses",
  "Resumen consolidado: ingresos previstos frente a gastos"
 ],
 [
  "Distribuição Geral por Rubricas",
  "Overall category breakdown",
  "Distribución general por categorías"
 ],
 [
  "Sem dados",
  "No data",
  "Sin datos"
 ],
 [
  "Sincronização automática:",
  "Automatic synchronization:",
  "Sincronización automática:"
 ],
 [
  "A proteção do Planejamento Financeiro ainda não foi configurada.",
  "Financial Planning protection has not been configured yet.",
  "La protección de Planificación financiera aún no se ha configurado."
 ],
 [
  "Perfil alterado para Administrador com sucesso.",
  "Role changed to Administrator successfully.",
  "Perfil cambiado a administrador correctamente."
 ],
 [
  "Senha incorreta ou não foi possível validar a senha do Planejamento Financeiro.",
  "Incorrect password or unable to validate the Financial Planning password.",
  "Contraseña incorrecta o no se pudo validar la contraseña de Planificación financiera."
 ],
 [
  "Para salvar o perfil Administrador, primeiro confirme a senha do Planejamento Financeiro.",
  "Confirm the Financial Planning password before saving the Administrator role.",
  "Confirma la contraseña de Planificación financiera antes de guardar el perfil de administrador."
 ],
 [
  "Não foi possível guardar as configurações neste navegador.",
  "Could not save settings in this browser.",
  "No se pudo guardar la configuración en este navegador."
 ],
 [
  "Notificações",
  "Notifications",
  "Notificaciones"
 ],
 [
  "Fechar notificação",
  "Close notification",
  "Cerrar notificación"
 ],
 [
  "Modo de teste local: a sincronização Supabase pode exigir HTTPS e sessão autenticada.",
  "Local test mode: Supabase synchronization may require HTTPS and an authenticated session.",
  "Modo de prueba local: la sincronización Supabase puede requerir HTTPS y sesión autenticada."
 ],
 [
  "segundos antes de solicitar outro código.",
  "seconds before requesting another code.",
  "segundos antes de solicitar otro código."
 ],
 [
  "Manual do Usuário",
  "User Manual",
  "Manual del usuario"
 ],
 [
  "Manual do Administrador",
  "Administrator Manual",
  "Manual del administrador"
 ],
 [
  "Guia de Instalação dos Serviços Online",
  "Online Services Installation Guide",
  "Guía de instalación de servicios en línea"
 ],
 [
  "Manuais e documentação",
  "Manuals and documentation",
  "Manuales y documentación"
 ],
 [
  "O serviço de autenticação não está disponível.",
  "Authentication service unavailable.",
  "El servicio de autenticación no está disponible."
 ],
 [
  "Entre na conta de sincronização do Supabase antes de abrir os manuais.",
  "Sign in to the Supabase synchronization account before opening manuals.",
  "Entra en la cuenta de sincronización Supabase antes de abrir los manuales."
 ],
 [
  "A sessão não foi validada pelo Supabase. Entre novamente em Nuvem.",
  "Supabase did not validate the session. Sign in to Cloud again.",
  "Supabase no validó la sesión. Vuelve a entrar en Nube."
 ],
 [
  "A conta da sessão não corresponde à conta validada. Entre novamente.",
  "The session account does not match the validated account. Sign in again.",
  "La cuenta de la sesión no coincide con la cuenta validada. Vuelve a entrar."
 ],
 [
  "Não foi possível verificar a autorização administrativa.",
  "Could not check administrator authorization.",
  "No se pudo comprobar la autorización administrativa."
 ],
 [
  "Documento não reconhecido.",
  "Unrecognized document.",
  "Documento no reconocido."
 ],
 [
  "Acesso restrito: esta conta não está autorizada como administradora.",
  "Restricted access: this account is not authorized as administrator.",
  "Acceso restringido: esta cuenta no está autorizada como administradora."
 ],
 [
  "O Supabase não autorizou o acesso ao documento (",
  "Supabase did not authorize document access (",
  "Supabase no autorizó el acceso al documento ("
 ],
 [
  "O Supabase não retornou o link seguro do documento.",
  "Supabase did not return a secure document link.",
  "Supabase no devolvió el enlace seguro del documento."
 ],
 [
  "O link retornado não pertence ao serviço de documentos.",
  "The returned link does not belong to the document service.",
  "El enlace devuelto no pertenece al servicio de documentos."
 ],
 [
  "Não foi possível carregar o leitor dos manuais. Verifique a conexão e tente novamente.",
  "Could not load the manuals reader. Check the connection and retry.",
  "No se pudo cargar el lector de manuales. Revisa la conexión y reintenta."
 ],
 [
  "A conta ou o perfil mudou. Faça uma nova pesquisa.",
  "The account or role changed. Run a new search.",
  "La cuenta o el perfil cambió. Realiza una nueva búsqueda."
 ],
 [
  "Trechos encontrados. Confira o contexto no manual antes de seguir a orientação.",
  "Excerpts found. Check the manual's context before following the guidance.",
  "Se encontraron extractos. Revisa el contexto del manual antes de seguir las indicaciones."
 ],
 [
  "Não encontrei uma orientação suficientemente relacionada nos manuais disponíveis para sua conta. Tente outras palavras ou consulte o manual.",
  "No sufficiently relevant guidance found in the manuals available for your account. Try other words or consult the manual.",
  "No se encontró orientación suficientemente relacionada en los manuales disponibles para tu cuenta. Prueba otras palabras o consulta el manual."
 ],
 [
  "— página",
  "— page",
  "— página"
 ],
 [
  "Não foi possível pesquisar os manuais. Tente novamente.",
  "Could not search manuals. Try again.",
  "No se pudieron buscar los manuales. Inténtalo de nuevo."
 ],
 [
  "Use Baixar PDF para abrir no leitor do aparelho.",
  "Use Download PDF to open it in the device's reader.",
  "Usa Descargar PDF para abrirlo en el lector del dispositivo."
 ],
 [
  "Acesso restrito: este documento está disponível somente no perfil Administrador.",
  "Restricted access: this document is available only to the Administrator role.",
  "Acceso restringido: este documento está disponible solo para el perfil de administrador."
 ],
 [
  "Não foi possível abrir o visualizador de documentos.",
  "Could not open the document viewer.",
  "No se pudo abrir el visor de documentos."
 ],
 [
  "Não foi possível abrir o documento. Verifique a sessão e as permissões no Supabase.",
  "Could not open the document. Check the Supabase session and permissions.",
  "No se pudo abrir el documento. Revisa la sesión y los permisos de Supabase."
 ],
 [
  "Versão:",
  "Version:",
  "Versión:"
 ],
 [
  "A consulta de versões ainda não foi publicada no site.",
  "Version checking has not been published on the website yet.",
  "La consulta de versiones aún no se ha publicado en el sitio."
 ],
 [
  "Esta é uma cópia de teste ou local. Ela não será substituída pelo aplicativo publicado.",
  "This is a local or test copy. The published app will not replace it.",
  "Esta es una copia local o de prueba. La aplicación publicada no la sustituirá."
 ],
 [
  "Há uma nova versão disponível. Salve qualquer edição em andamento antes de atualizar.",
  "A new version is available. Save any work in progress before updating.",
  "Hay una nueva versión disponible. Guarda los cambios pendientes antes de actualizar."
 ],
 [
  "A atualização demorou. Tente novamente.",
  "The update timed out. Try again.",
  "La actualización tardó demasiado. Inténtalo de nuevo."
 ],
 [
  "Não foi possível baixar a atualização.",
  "Could not download the update.",
  "No se pudo descargar la actualización."
 ],
 [
  "A versão instalada ainda não permite atualização imediata. Feche todas as janelas do aplicativo e abra novamente.",
  "This installed version does not support immediate updates yet. Close all app windows and reopen.",
  "Esta versión instalada aún no permite actualizar de inmediato. Cierra todas las ventanas de la aplicación y vuelve a abrirlas."
 ],
 [
  "Nenhuma alteração foi feita no aplicativo.",
  "No changes were made to the app.",
  "No se realizaron cambios en la aplicación."
 ],
 [
  "lançamento(s) usam este nome.",
  "transaction(s) use this name.",
  "movimiento(s) usan este nombre."
 ],
 [
  "Este cadastro está em uso em lançamentos ou na Lixeira. Use Renomear ou Unificar.",
  "This reference item is used in transactions or Trash. Use Rename or Merge.",
  "Este registro de referencia se usa en movimientos o en la papelera. Usa Renombrar o Unificar."
 ],
 [
  "Escolha um nome diferente do atual.",
  "Choose a name different from the current one.",
  "Elige un nombre distinto del actual."
 ],
 [
  "Esse nome já existe. Use Unificar.",
  "That name already exists. Use Merge.",
  "Ese nombre ya existe. Usa Unificar."
 ],
 [
  "lançamento(s) atualizado(s).",
  "transaction(s) updated.",
  "movimiento(s) actualizados."
 ],
 [
  "Cadastro excluído.",
  "Reference item deleted.",
  "Registro de referencia eliminado."
 ],
 [
  "Selecione o cadastro de destino.",
  "Select the destination reference item.",
  "Selecciona el registro de referencia de destino."
 ],
 [
  "” com “",
  "” with “",
  "» con «"
 ],
 [
  "”, preservando os lançamentos?",
  "”, preserving transactions?",
  "», conservando los movimientos?"
 ],
 [
  "Cópia manual",
  "Manual copy",
  "Copia manual"
 ],
 [
  "Link copiado. Abra-o no navegador do celular.",
  "Link copied. Open it in your phone's browser.",
  "Enlace copiado. Ábrelo en el navegador del móvil."
 ],
 [
  "O link está selecionado. Use Ctrl+C no computador ou toque e segure para copiar no celular.",
  "The link is selected. Use Ctrl+C on your computer or touch and hold to copy on your phone.",
  "El enlace está seleccionado. Usa Ctrl+C en el ordenador o mantén pulsado para copiar en el móvil."
 ],
 [
  "Abra no navegador do celular para instalar.",
  "Open in your phone's browser to install.",
  "Abre en el navegador del móvil para instalar."
 ],
 [
  "Instalação aceita. Confira o ícone no celular.",
  "Installation accepted. Check the icon on your phone.",
  "Instalación aceptada. Comprueba el icono en el móvil."
 ],
 [
  "Instalação cancelada. Você pode tentar novamente pelo menu do navegador.",
  "Installation cancelled. You can retry from the browser menu.",
  "Instalación cancelada. Puedes reintentar desde el menú del navegador."
 ],
 [
  "Se o aplicativo já estiver instalado, abra pelo ícone. Caso contrário, use o menu do Chrome ou Compartilhar no Safari conforme as instruções acima.",
  "If already installed, open the app using its icon. Otherwise use Chrome's menu or Safari's Share option as instructed above.",
  "Si ya está instalada, abre la aplicación con su icono. Si no, usa el menú de Chrome o Compartir de Safari según las instrucciones anteriores."
 ],
 [
  "Poupança (depósitos desde 04/05/2012)",
  "Savings (deposits since 2012-05-04)",
  "Ahorro (depósitos desde 2012-05-04)"
 ],
 [
  "% no período mensal",
  "% for the monthly period",
  "% en el período mensual"
 ],
 [
  "Dólar comercial venda",
  "Commercial USD selling rate",
  "Dólar comercial venta"
 ],
 [
  "BCB indisponível",
  "BCB unavailable",
  "BCB no disponible"
 ],
 [
  "Resposta inválida",
  "Invalid response",
  "Respuesta inválida"
 ],
 [
  ": indisponível",
  ": unavailable",
  ": no disponible"
 ],
 [
  "Não foi possível validar a senha. Tente novamente.",
  "Could not validate the password. Try again.",
  "No se pudo validar la contraseña. Inténtalo de nuevo."
 ],
 [
  "Selecione um mês válido.",
  "Select a valid month.",
  "Selecciona un mes válido."
 ],
 [
  "Informe as datas inicial e final válidas.",
  "Enter valid start and end dates.",
  "Introduce fechas inicial y final válidas."
 ],
 [
  "em despesas previstas por vencimento. No mês anterior:",
  "in planned expenses by due date. Previous month:",
  "en gastos previstos por vencimiento. Mes anterior:"
 ],
 [
  "Considerando todos os lançamentos em aberto em",
  "Considering all outstanding transactions in",
  "Considerando todos los movimientos pendientes en"
 ],
 [
  "(sem base para percentual).",
  "(no baseline for percentage).",
  "(sin base para el porcentaje)."
 ],
 [
  ": aumento de",
  ": increase of",
  ": aumento de"
 ],
 [
  "Despesas previstas por vencimento: •",
  "Planned expenses by due date: •",
  "Gastos previstos por vencimiento: •"
 ],
 [
  "Nenhuma despesa no período.",
  "No expenses in the period.",
  "No hay gastos en el período."
 ],
 [
  "Maiores categorias de despesas previstas em",
  "Largest planned expense categories in",
  "Mayores categorías de gastos previstos en"
 ],
 [
  ": receitas previstas de",
  ": planned income of",
  ": ingresos previstos de"
 ],
 [
  "estão recebidas. Critério: período do vencimento.",
  "have been received. Based on due-date period.",
  "están cobrados. Según el período de vencimiento."
 ],
 [
  ": despesas previstas de",
  ": planned expenses of",
  ": gastos previstos de"
 ],
 [
  "estão pagas e",
  "are paid and",
  "están pagados y"
 ],
 [
  "Resumo de",
  "Summary of",
  "Resumen de"
 ],
 [
  "Não encontrei a categoria “",
  "Could not find category “",
  "No se encontró la categoría «"
 ],
 [
  "” nas despesas deste mês ou do mês anterior. Categorias disponíveis:",
  "” in this or the previous month's expenses. Available categories:",
  "» en los gastos de este mes ni del anterior. Categorías disponibles:"
 ],
 [
  "lançamentos semelhantes:",
  "similar transactions:",
  "movimientos similares:"
 ],
 [
  "Possíveis duplicados em",
  "Possible duplicates in",
  "Posibles duplicados en"
 ],
 [
  "Não encontrei possíveis duplicados em",
  "No possible duplicates found in",
  "No se encontraron posibles duplicados en"
 ],
 [
  "pelo critério de mesmo tipo, vencimento, valor, descrição, categoria e subitem. Registros sem descrição não foram comparados. Nenhum registro foi alterado.",
  "using the same type, due date, amount, description, category and subcategory. Records without a description were not compared. No record was changed.",
  "según el mismo tipo, vencimiento, importe, descripción, categoría y subcategoría. No se compararon registros sin descripción. No se modificó ningún registro."
 ],
 [
  "Receitas a receber em",
  "Unreceived income in",
  "Ingresos por cobrar en"
 ],
 [
  "Despesas em aberto em",
  "Unpaid expenses in",
  "Gastos pendientes en"
 ],
 [
  "lançamento(s). Critério: período do vencimento.",
  "transaction(s). Based on due-date period.",
  "movimiento(s). Según el período de vencimiento."
 ],
 [
  "No período anterior de igual duração",
  "In the previous period of equal duration",
  "En el período anterior de igual duración"
 ],
 [
  "Considerando os lançamentos em aberto no intervalo selecionado",
  "Considering outstanding transactions in the selected range",
  "Considerando los movimientos pendientes del intervalo seleccionado"
 ],
 [
  "intervalo do vencimento",
  "due-date range",
  "intervalo de vencimiento"
 ],
 [
  "pagamentos fora do intervalo",
  "payments outside the range",
  "pagos fuera del intervalo"
 ],
 [
  "Entre novamente na sua conta da nuvem.",
  "Sign in to your cloud account again.",
  "Vuelve a entrar en tu cuenta de la nube."
 ],
 [
  "Informe uma pergunta de até 600 caracteres.",
  "Enter a question of up to 600 characters.",
  "Introduce una pregunta de hasta 600 caracteres."
 ],
 [
  "Período de análise por vencimento (inclusive):",
  "Analysis period by due date (inclusive):",
  "Período de análisis por vencimiento (incluido):"
 ],
 [
  "Para consultar um intervalo no Gemini, reduza a pergunta para até 300 caracteres.",
  "To query a date range with Gemini, shorten your question to 300 characters.",
  "Para consultar un intervalo con Gemini, reduce tu pregunta a 300 caracteres."
 ],
 [
  "O servidor retornou uma resposta inválida. O assistente local continua disponível.",
  "The server returned an invalid response. The local assistant remains available.",
  "El servidor devolvió una respuesta inválida. El asistente local sigue disponible."
 ],
 [
  "Sua sessão expirou. Entre novamente na sua conta da nuvem.",
  "Your session expired. Sign in to your cloud account again.",
  "Tu sesión caducó. Vuelve a entrar en tu cuenta de la nube."
 ],
 [
  "Acesso não autorizado. Confira se está na conta da Luciane e no endereço de testes publicado.",
  "Unauthorized access. Check that you are using Luciane's account and the published test URL.",
  "Acceso no autorizado. Comprueba que usas la cuenta de Luciane y la dirección de pruebas publicada."
 ],
 [
  "A função assistente-financeiro não foi encontrada no Supabase.",
  "The assistente-financeiro function was not found in Supabase.",
  "No se encontró la función assistente-financeiro en Supabase."
 ],
 [
  "Limite de consultas atingido. Aguarde e use o assistente local.",
  "Query limit reached. Wait and use the local assistant.",
  "Se alcanzó el límite de consultas. Espera y usa el asistente local."
 ],
 [
  "O Gemini está desativado ou indisponível. O assistente local continua disponível.",
  "Gemini is disabled or unavailable. The local assistant remains available.",
  "Gemini está desactivado o no disponible. El asistente local sigue disponible."
 ],
 [
  "Não foi possível consultar o Gemini. Use o assistente local.",
  "Could not query Gemini. Use the local assistant.",
  "No se pudo consultar Gemini. Usa el asistente local."
 ],
 [
  "O Gemini não retornou uma resposta. Reformule a pergunta.",
  "Gemini returned no answer. Rephrase the question.",
  "Gemini no devolvió respuesta. Reformula la pregunta."
 ],
 [
  "Atualize a página para carregar a nova sessão do assistente.",
  "Refresh the page to load the assistant's new session.",
  "Actualiza la página para cargar la nueva sesión del asistente."
 ],
 [
  "Entre na sua conta em Nuvem para usar o Gemini.",
  "Sign in to Cloud to use Gemini.",
  "Entra en tu cuenta en Nube para usar Gemini."
 ],
 [
  "Ver lançamentos do período",
  "View period transactions",
  "Ver movimientos del período"
 ],
 [
  "Ver lançamentos do período anterior",
  "View previous-period transactions",
  "Ver movimientos del período anterior"
 ],
 [
  "· Critério: data de vencimento.",
  "· Based on due date.",
  "· Por fecha de vencimiento."
 ],
 [
  "A conta conectada mudou. Faça uma nova consulta.",
  "The connected account changed. Make a new query.",
  "La cuenta conectada cambió. Realiza una nueva consulta."
 ],
 [
  "Recolher filtros avançados",
  "Collapse advanced filters",
  "Contraer filtros avanzados"
 ],
 [
  "lançamento(s) exibido(s)",
  "transaction(s) displayed",
  "movimiento(s) mostrados"
 ],
 [
  "Sem receitas para os filtros selecionados.",
  "No income matches the selected filters.",
  "No hay ingresos para los filtros seleccionados."
 ],
 [
  "Sem despesas para os filtros selecionados.",
  "No expenses match the selected filters.",
  "No hay gastos para los filtros seleccionados."
 ],
 [
  "Período personalizado",
  "Custom period",
  "Período personalizado"
 ],
 [
  "Excluir lançamento",
  "Delete transaction",
  "Eliminar movimiento"
 ],
 [
  "Saudação e perfil",
  "Greeting and role",
  "Saludo y perfil"
 ],
 [
  "Buscar lançamento",
  "Search transactions",
  "Buscar movimientos"
 ],
 [
  "Buscar descrição, rubrica ou subitem",
  "Search description, category or subcategory",
  "Buscar descripción, categoría o subcategoría"
 ],
 [
  "Períodos rápidos",
  "Quick periods",
  "Períodos rápidos"
 ],
 [
  "Navegação do celular",
  "Mobile navigation",
  "Navegación del móvil"
 ],
 [
  "Sem sub-item",
  "No subcategory",
  "Sin subcategoría"
 ],
 [
  "Busca de rúbrica",
  "Category search",
  "Búsqueda de categoría"
 ],
 [
  "Busca de sub-item",
  "Subcategory search",
  "Búsqueda de subcategoría"
 ],
 [
  "Sem filtros",
  "No filters",
  "Sin filtros"
 ],
 [
  "Saídas¹",
  "Outflows¹",
  "Salidas¹"
 ],
 [
  "Saldo do grupo",
  "Group balance",
  "Saldo del grupo"
 ],
 [
  "Acumulado por vencimento até o corte",
  "Cumulative by due date through reference date",
  "Acumulado por vencimiento hasta la referencia"
 ],
 [
  "Retirada das receitas ainda não recebidas até o corte",
  "Remove income not yet received through reference date",
  "Retirada de ingresos aún no cobrados hasta la referencia"
 ],
 [
  "Reversão das saídas ainda não liquidadas até o corte",
  "Reverse outflows not yet settled through reference date",
  "Reversión de salidas aún no liquidadas hasta la referencia"
 ],
 [
  "Ajuste por datas efetivas e lançamentos liquidados fora da base de vencimentos",
  "Adjust actual dates and settlements outside the due-date basis",
  "Ajuste por fechas reales y liquidaciones fuera de la base de vencimientos"
 ],
 [
  "Base realizada cadastrada usada na projeção",
  "Recorded settled basis used for projection",
  "Base liquidada registrada usada en la proyección"
 ],
 [
  "Entradas em aberto na janela de 30 dias",
  "Outstanding inflows in the 30-day window",
  "Entradas pendientes en la ventana de 30 días"
 ],
 [
  "Saídas em aberto na janela de 30 dias",
  "Outstanding outflows in the 30-day window",
  "Salidas pendientes en la ventana de 30 días"
 ],
 [
  "Saldo final calculado em",
  "Calculated closing balance as of",
  "Saldo final calculado al"
 ],
 [
  "Menor saldo na projeção de 30 dias:",
  "Lowest balance in the 30-day projection:",
  "Saldo mínimo en la proyección de 30 días:"
 ],
 [
  ", primeira ocorrência em",
  ", first occurrence on",
  ", primera aparición el"
 ],
 [
  "A necessidade efetiva de recursos depende do caixa disponível conciliado.",
  "Actual funding needs depend on reconciled available cash.",
  "Las necesidades reales de fondos dependen de la caja disponible conciliada."
 ],
 [
  "Próxima entrada cadastrada:",
  "Next recorded income:",
  "Próximo ingreso registrado:"
 ],
 [
  "dia(s) após o corte). Confirmar os recebimentos e revisar os compromissos anteriores a essa entrada.",
  "day(s) after reference date). Confirm receipts and review commitments before that income.",
  "día(s) después de la referencia). Confirma los cobros y revisa los compromisos anteriores a ese ingreso."
 ],
 [
  "Não há entrada em aberto cadastrada na janela de 30 dias.",
  "No outstanding income recorded in the 30-day window.",
  "No hay ingresos pendientes registrados en la ventana de 30 días."
 ],
 [
  "Receitas ainda não recebidas no período:",
  "Income not yet received in the period:",
  "Ingresos aún no cobrados en el período:"
 ],
 [
  "% das receitas cadastradas). Atrasados em todo o histórico filtrado: a receber",
  "% of recorded income). Overdue across the filtered history: receivables",
  "% de los ingresos registrados). Atrasados de todo el historial filtrado: por cobrar"
 ],
 [
  "cada, com vencimento em",
  "each, due on",
  "cada uno, con vencimiento el"
 ],
 [
  "Sem receita",
  "No income",
  "Sin ingresos"
 ],
 [
  "Maior saída individual",
  "Largest individual outflow",
  "Mayor salida individual"
 ],
 [
  "Sem saída",
  "No outflow",
  "Sin salidas"
 ],
 [
  "Maior saída diária",
  "Largest daily outflow",
  "Mayor salida diaria"
 ],
 [
  "Corte de referência:",
  "Reference date:",
  "Fecha de referencia:"
 ],
 [
  "Saldo inicial por vencimento",
  "Opening balance by due date",
  "Saldo inicial por vencimiento"
 ],
 [
  "antes de",
  "before",
  "antes de"
 ],
 [
  "Resultado líquido previsto do período",
  "Planned net period result",
  "Resultado neto previsto del período"
 ],
 [
  "Primeira ocorrência do menor saldo:",
  "First occurrence of lowest balance:",
  "Primera aparición del saldo mínimo:"
 ],
 [
  "Total de saídas¹",
  "Total outflows¹",
  "Total de salidas¹"
 ],
 [
  "Maior lançamento de saída",
  "Largest outflow transaction",
  "Mayor movimiento de salida"
 ],
 [
  "Sem lançamento",
  "No transaction",
  "Sin movimientos"
 ],
 [
  "Dia mais crítico",
  "Most critical day",
  "Día más crítico"
 ],
 [
  "Sem movimentação",
  "No activity",
  "Sin movimientos"
 ],
 [
  "Total cadastrado inclui os liquidados. Resultado do período não inclui saldo inicial. Corte do realizado:",
  "Recorded totals include settled items. Period results exclude opening balance. Settlement reference date:",
  "El total registrado incluye lo liquidado. El resultado del período excluye el saldo inicial. Fecha de referencia de lo liquidado:"
 ],
 [
  "o saldo projetado fica negativo em",
  "the projected balance becomes negative on",
  "el saldo proyectado pasa a negativo el"
 ],
 [
  "Saldo acumulado negativo a partir de",
  "Cumulative balance negative starting on",
  "Saldo acumulado negativo desde"
 ],
 [
  "Sem saldo acumulado ou projetado negativo.",
  "No negative cumulative or projected balance.",
  "No hay saldo acumulado ni proyectado negativo."
 ],
 [
  "lançamento(s) sem vencimento entram nos totais, mas não no fluxo por data.",
  "transaction(s) without a due date count toward totals, but not dated cash flow.",
  "movimiento(s) sin vencimiento se incluyen en los totales, pero no en el flujo por fecha."
 ],
 [
  "Maior saída do período:",
  "Largest outflow in the period:",
  "Mayor salida del período:"
 ],
 [
  "% do tipo",
  "% of the type",
  "% del tipo"
 ],
 [
  "Sem saldo projetado negativo nesta janela.",
  "No negative projected balance in this window.",
  "No hay saldo proyectado negativo en esta ventana."
 ],
 [
  "Fechamento da semana / janela",
  "Week / window closing balance",
  "Saldo al cierre de la semana / ventana"
 ],
 [
  "Saldo projetado nos próximos 30 dias",
  "Projected balance for the next 30 days",
  "Saldo proyectado de los próximos 30 días"
 ],
 [
  "A previsão mantém os filtros de conteúdo, independentemente do mês selecionado. Parte das movimentações realizadas cadastradas até hoje e acrescenta os compromissos em aberto dos próximos 30 dias. Atrasados não são reagendados: em todos os períodos, a pagar",
  "The forecast keeps content filters, regardless of selected month. It starts from recorded settlements through today and adds outstanding commitments for the next 30 days. Overdue items are not rescheduled: across all periods, payable",
  "La previsión conserva los filtros de contenido, independientemente del mes seleccionado. Parte de las liquidaciones registradas hasta hoy y añade compromisos pendientes de los próximos 30 días. Los atrasados no se reprograman: en todos los períodos, por pagar"
 ],
 [
  "Emissão",
  "Issue date",
  "Emisión"
 ],
 [
  "Previsão 30 dias",
  "30-day forecast",
  "Previsión a 30 días"
 ],
 [
  "Conciliação das bases",
  "Basis reconciliation",
  "Conciliación de bases"
 ],
 [
  "Retirada de receitas não recebidas",
  "Remove unreceived income",
  "Retirada de ingresos no cobrados"
 ],
 [
  "Reversão de saídas não liquidadas",
  "Reverse unsettled outflows",
  "Reversión de salidas no liquidadas"
 ],
 [
  "Ajuste por datas efetivas",
  "Adjust actual dates",
  "Ajuste por fechas reales"
 ],
 [
  "Projeção diária",
  "Daily projection",
  "Proyección diaria"
 ],
 [
  "Abrir descrições e filtrar esta rubrica. Use Limpar filtro para retornar.",
  "Open descriptions and filter this category. Use Clear filter to return.",
  "Abre las descripciones y filtra esta categoría. Usa Borrar filtro para volver."
 ],
 [
  "cartão selecionado",
  "selected card",
  "tarjeta seleccionada"
 ],
 [
  "Unidade do ranking",
  "Ranking unit",
  "Unidad de clasificación"
 ],
 [
  "Movimentos do mapa",
  "Heat map activity",
  "Movimientos del mapa"
 ],
 [
  "Fechar composição",
  "Close breakdown",
  "Cerrar composición"
 ],
 [
  "Pago com",
  "Paid with",
  "Pagado con"
 ],
 [
  "dia(s) de atraso",
  "day(s) late",
  "día(s) de retraso"
 ],
 [
  "Próxima entrada prevista:",
  "Next expected income:",
  "Próximo ingreso previsto:"
 ],
 [
  "grupo(s) de possível duplicidade: conferir, sem excluir automaticamente.",
  "possible duplicate group(s): review, without automatic deletion.",
  "grupo(s) de posible duplicidad: revisar, sin eliminar automáticamente."
 ],
 [
  "Próximos 30 dias (",
  "Next 30 days (",
  "Próximos 30 días ("
 ],
 [
  "), com filtros de conteúdo, independentemente do mês selecionado.",
  "), with content filters, regardless of selected month.",
  "), con filtros de contenido, independientemente del mes seleccionado."
 ],
 [
  "O cadastro mudou. Refaça a operação.",
  "Records changed. Repeat the operation.",
  "Los registros cambiaron. Repite la operación."
 ],
 [
  "Selecione lançamentos em aberto.",
  "Select outstanding transactions.",
  "Selecciona movimientos pendientes."
 ],
 [
  "Informe uma data válida.",
  "Enter a valid date.",
  "Introduce una fecha válida."
 ],
 [
  "Baixa registrada. Desfazer disponível.",
  "Settlement recorded. Undo is available.",
  "Liquidación registrada. Se puede deshacer."
 ],
 [
  "Selecione os lançamentos.",
  "Select transactions.",
  "Selecciona movimientos."
 ],
 [
  "Selecione até 200 lançamentos para preservar a recuperação na Lixeira.",
  "Select up to 200 transactions to preserve recovery from Trash.",
  "Selecciona hasta 200 movimientos para conservar la recuperación desde la papelera."
 ],
 [
  "lançamento(s) para a Lixeira?",
  "transaction(s) to Trash?",
  "movimiento(s) a la papelera?"
 ],
 [
  "Exclusão múltipla:",
  "Bulk deletion:",
  "Eliminación múltiple:"
 ],
 [
  "Há IDs já restaurados. Use a Lixeira para conferir.",
  "Some IDs were already restored. Check Trash.",
  "Ya se restauraron algunos identificadores. Revisa la papelera."
 ],
 [
  "A lixeira mudou. Confira a restauração individual.",
  "Trash changed. Check individual restoration.",
  "La papelera cambió. Revisa la restauración individual."
 ],
 [
  "Os registros mudaram. Desfazer não sobrescreveu alterações posteriores.",
  "Records changed. Undo did not overwrite later changes.",
  "Los registros cambiaron. Deshacer no sobrescribió cambios posteriores."
 ],
 [
  "Reversão da baixa",
  "Undo settlement",
  "Reversión de liquidación"
 ],
 [
  "Informe de 0 a 365 dias.",
  "Enter 0 to 365 days.",
  "Introduce de 0 a 365 días."
 ],
 [
  "Simulação isolada · cadastros preservados. Saldo final:",
  "Isolated simulation · original records preserved. Closing balance:",
  "Simulación aislada · registros conservados. Saldo final:"
 ],
 [
  "Confirmar geração de",
  "Confirm generation of",
  "Confirmar generación de"
 ],
 [
  "Os cadastros mudaram. Atualize a prévia.",
  "Records changed. Refresh the preview.",
  "Los registros cambiaron. Actualiza la vista previa."
 ],
 [
  "lançamento(s) recorrente(s)?",
  "recurring transaction(s)?",
  "movimiento(s) recurrentes?"
 ],
 [
  "RECORRÊNCIA",
  "RECURRENCE",
  "RECURRENCIA"
 ],
 [
  "Descrição exata",
  "Exact description",
  "Descripción exacta"
 ],
 [
  "Permita a nova aba para o relatório.",
  "Allow a new tab for the report.",
  "Permite una nueva pestaña para el informe."
 ],
 [
  "Filtrar lançamentos",
  "Filter transactions",
  "Filtrar movimientos"
 ],
 [
  "Mais opções e visões salvas",
  "More options and saved views",
  "Más opciones y vistas guardadas"
 ],
 [
  "tabela de notas",
  "notes table",
  "tabla de notas"
 ],
 [
  "função de gravação das notas",
  "notes saving function",
  "función de guardado de notas"
 ],
 [
  "função de identificação da conta",
  "account identification function",
  "función de identificación de cuenta"
 ],
 [
  "política de isolamento",
  "isolation policy",
  "política de aislamiento"
 ],
 [
  "outra dependência do servidor",
  "another server dependency",
  "otra dependencia del servidor"
 ],
 [
  "Falha na sincronização das notas.",
  "Notes synchronization failed.",
  "Falló la sincronización de notas."
 ],
 [
  "A sessão das notas não corresponde à conta conectada.",
  "The notes session does not match the connected account.",
  "La sesión de notas no coincide con la cuenta conectada."
 ],
 [
  "Resposta inválida do serviço de notas.",
  "Invalid response from the notes service.",
  "Respuesta inválida del servicio de notas."
 ],
 [
  "Falha no serviço de notas.",
  "Notes service failed.",
  "Fallo del servicio de notas."
 ],
 [
  "Campos de notas inválidos.",
  "Invalid note fields.",
  "Campos de notas inválidos."
 ],
 [
  "Ordenação de notas inválida.",
  "Invalid note order.",
  "Orden de notas inválido."
 ],
 [
  "Página de notas inválida.",
  "Invalid notes page.",
  "Página de notas inválida."
 ],
 [
  "Título ou texto excedeu o limite da nota.",
  "The note title or text exceeds its limit.",
  "El título o texto de la nota supera el límite."
 ],
 [
  "Resposta inválida do servidor de notas.",
  "Invalid response from the notes server.",
  "Respuesta inválida del servidor de notas."
 ],
 [
  "Este navegador não disponibilizou o armazenamento de notas.",
  "This browser did not provide notes storage.",
  "Este navegador no proporcionó almacenamiento de notas."
 ],
 [
  "Feche outras abas antigas para atualizar o armazenamento de notas.",
  "Close older tabs to update notes storage.",
  "Cierra las pestañas antiguas para actualizar el almacenamiento de notas."
 ],
 [
  "Identidade inválida no armazenamento de notas.",
  "Invalid identity in notes storage.",
  "Identidad inválida en el almacenamiento de notas."
 ],
 [
  "Não foi possível gravar as notas neste dispositivo.",
  "Could not save notes on this device.",
  "No se pudieron guardar las notas en este dispositivo."
 ],
 [
  "A identificação da conta ainda não terminou.",
  "Account identification is not finished yet.",
  "La identificación de la cuenta aún no ha terminado."
 ],
 [
  "Conta inválida.",
  "Invalid account.",
  "Cuenta inválida."
 ],
 [
  "Identificador inválido da nota.",
  "Invalid note identifier.",
  "Identificador de nota inválido."
 ],
 [
  "O servidor não confirmou a versão enviada da nota.",
  "The server did not confirm the submitted note version.",
  "El servidor no confirmó la versión enviada de la nota."
 ],
 [
  "Lista de notas inválida.",
  "Invalid notes list.",
  "Lista de notas inválida."
 ],
 [
  "Confirmação inválida do servidor de notas.",
  "Invalid notes server confirmation.",
  "Confirmación inválida del servidor de notas."
 ],
 [
  "Formato de notas antigas inválido.",
  "Invalid legacy notes format.",
  "Formato de notas antiguas inválido."
 ],
 [
  "Migração não confirmada no dispositivo.",
  "Migration not confirmed on this device.",
  "Migración no confirmada en este dispositivo."
 ],
 [
  "Resumo do painel",
  "Panel summary",
  "Resumen del panel"
 ],
 [
  "domínio personalizado",
  "custom domain",
  "dominio personalizado"
 ],
 [
  "Código:",
  "Code:",
  "Código:"
 ],
 [
  "· Lembrete para conferir",
  "· Reminder to review",
  "· Recordatorio para revisar"
 ],
 [
  "· Não enviada à nuvem",
  "· Not sent to cloud",
  "· No enviada a la nube"
 ],
 [
  "Notas locais deste navegador. Não são transferidas automaticamente ao entrar.",
  "Local notes in this browser. Not automatically transferred when signing in.",
  "Notas locales de este navegador. No se transfieren automáticamente al entrar."
 ],
 [
  "Notas da conta conectada. Ao sair, pendências locais são mantidas para evitar perda.",
  "Notes for the connected account. Pending local changes are kept on sign-out to avoid loss.",
  "Notas de la cuenta conectada. Al salir, se conservan cambios locales pendientes para evitar pérdidas."
 ],
 [
  "Âmbar",
  "Amber",
  "Ámbar"
 ],
 [
  "Conflito preservado em uma nova cópia.",
  "Conflict preserved in a new copy.",
  "Conflicto conservado en una nueva copia."
 ],
 [
  "Não foi possível salvar. Mantenha esta janela aberta ou exporte o texto.",
  "Could not save. Keep this window open or export the text.",
  "No se pudo guardar. Mantén la ventana abierta o exporta el texto."
 ],
 [
  "Rascunho recuperado da memória desta aba. Exporte ou tente salvar novamente.",
  "Draft recovered from this tab's memory. Export it or try saving again.",
  "Borrador recuperado de la memoria de esta pestaña. Expórtalo o reintenta guardarlo."
 ],
 [
  "Salvamento local neste navegador. Entre na nuvem para sincronizar.",
  "Local saving in this browser. Sign in to Cloud to synchronize.",
  "Guardado local en este navegador. Entra en Nube para sincronizar."
 ],
 [
  "Offline. As alterações salvas serão enviadas quando houver conexão.",
  "Offline. Saved changes will be sent when a connection is available.",
  "Sin conexión. Los cambios guardados se enviarán cuando haya conexión."
 ],
 [
  "notas antigas. Importar para",
  "legacy notes. Import into",
  "notas antiguas. Importar a"
 ],
 [
  "? Cancelar mantém o original.",
  "? Cancel keeps the original.",
  "? Cancelar conserva el original."
 ],
 [
  "O texto excederia o limite da nota.",
  "The text would exceed the note limit.",
  "El texto superaría el límite de la nota."
 ],
 [
  "Excluir esta nota? A exclusão será sincronizada.",
  "Delete this note? Deletion will be synchronized.",
  "¿Eliminar esta nota? La eliminación se sincronizará."
 ],
 [
  "Mostre o painel gerencial para inserir um resumo dos valores visíveis.",
  "Show the management panel to insert a summary of visible values.",
  "Muestra el panel de gestión para insertar un resumen de los valores visibles."
 ],
 [
  "Resumo do painel —",
  "Panel summary —",
  "Resumen del panel —"
 ],
 [
  "Registrado em",
  "Recorded on",
  "Registrado el"
 ],
 [
  "Discricionárias",
  "Discretionary",
  "Discrecionales"
 ],
 [
  "Visão de planejamento financeiro pessoal ·",
  "Personal financial planning view ·",
  "Visión de planificación financiera personal ·"
 ],
 [
  "Ano do Dashboard",
  "Dashboard year",
  "Año del panel"
 ],
 [
  "Lançamentos cadastrados por vencimento:",
  "Transactions registered by due date:",
  "Movimientos registrados por vencimiento:"
 ],
 [
  "Sem lançamentos no período",
  "No transactions in the period",
  "No hay movimientos en el período"
 ],
 [
  "Há recebíveis vencidos no período",
  "Overdue receivables in the period",
  "Hay cobros vencidos en el período"
 ],
 [
  "Resultado positivo no período",
  "Positive period result",
  "Resultado positivo en el período"
 ],
 [
  "Valores recebidos no período",
  "Amounts received in the period",
  "Importes cobrados en el período"
 ],
 [
  "da renda recebida",
  "of income received",
  "de los ingresos cobrados"
 ],
 [
  "Sem renda recebida para comparação",
  "No income received for comparison",
  "Sin ingresos cobrados para comparar"
 ],
 [
  "Recebido − pago − aportes em investimentos",
  "Received − paid − investment contributions",
  "Cobrado − pagado − aportaciones de inversión"
 ],
 [
  "Saúde Financeira Pessoal — Indicadores",
  "Personal Financial Health — Indicators",
  "Salud financiera personal — Indicadores"
 ],
 [
  "Sem receitas recebidas",
  "No income received",
  "Sin ingresos cobrados"
 ],
 [
  "Informe a reserva disponível na seção 08",
  "Enter the available reserve in section 08",
  "Indica la reserva disponible en la sección 08"
 ],
 [
  "Composição da Despesa Paga",
  "Paid expense breakdown",
  "Composición del gasto pagado"
 ],
 [
  "Recebíveis pendentes:",
  "Outstanding receivables:",
  "Cobros pendientes:"
 ],
 [
  "Concentração de Renda por Cliente",
  "Income concentration by client",
  "Concentración de ingresos por cliente"
 ],
 [
  "Recebíveis pendentes por fonte",
  "Outstanding receivables by source",
  "Cobros pendientes por fuente"
 ],
 [
  "Resultado acumulado do recorte",
  "Cumulative selection result",
  "Resultado acumulado de la selección"
 ],
 [
  "Custo financeiro no período",
  "Financial cost in the period",
  "Coste financiero del período"
 ],
 [
  "Média mensal",
  "Monthly average",
  "Media mensual"
 ],
 [
  "meses entre o primeiro e o último registro",
  "months between the first and last record",
  "meses entre el primer y el último registro"
 ],
 [
  "Condições das dívidas",
  "Debt terms",
  "Condiciones de las deudas"
 ],
 [
  "Não informadas",
  "Not provided",
  "No informadas"
 ],
 [
  "Reserva de Emergência — Progresso",
  "Emergency reserve — Progress",
  "Reserva de emergencia — Progreso"
 ],
 [
  "Gastos essenciais/mês",
  "Essential expenses/month",
  "Gastos esenciales/mes"
 ],
 [
  "Média dos meses entre o primeiro e o último registro",
  "Average of months between the first and last record",
  "Media de los meses entre el primer y el último registro"
 ],
 [
  "Situação atual",
  "Current status",
  "Situación actual"
 ],
 [
  "Cobertura não calculada",
  "Coverage not calculated",
  "Cobertura no calculada"
 ],
 [
  "Reserva não informada.",
  "Reserve not provided.",
  "Reserva no informada."
 ],
 [
  "para a meta.",
  "toward the target.",
  "para la meta."
 ],
 [
  "Não há base de gastos essenciais para estimar a meta.",
  "No essential expense baseline to estimate the target.",
  "No hay base de gastos esenciales para estimar la meta."
 ],
 [
  "Gastos essenciais pagos no período",
  "Essential expenses paid in the period",
  "Gastos esenciales pagados en el período"
 ],
 [
  "Participação dos juros e encargos nas despesas",
  "Share of interest and charges in expenses",
  "Participación de intereses y cargos en los gastos"
 ],
 [
  "🎯 Fontes de renda",
  "🎯 Income sources",
  "🎯 Fuentes de ingresos"
 ],
 [
  "Maior concentração:",
  "Largest concentration:",
  "Mayor concentración:"
 ],
 [
  "Oportunidades informadas na seção 08",
  "Opportunities provided in section 08",
  "Oportunidades indicadas en la sección 08"
 ],
 [
  "Este indicador depende de informações ou cenários informados. Não corresponde a um conjunto de lançamentos confirmados. Consulte os campos e a metodologia desta seção.",
  "This indicator depends on provided information or scenarios. It is not a set of confirmed transactions. See this section's fields and methodology.",
  "Este indicador depende de información o escenarios indicados. No corresponde a un conjunto de movimientos confirmados. Consulta los campos y la metodología de esta sección."
 ],
 [
  "lançamento(s) correspondentes ao indicador, respeitando o período e os filtros desta página.",
  "transaction(s) contributing to this indicator, respecting this page's period and filters.",
  "movimiento(s) que componen este indicador, respetando el período y los filtros de esta página."
 ],
 [
  "lançamento(s) na composição. Valores exibidos em R$.",
  "transaction(s) in the breakdown. Amounts shown in R$.",
  "movimiento(s) en la composición. Importes en R$."
 ],
 [
  "Permita a janela de impressão para salvar o PDF ou imprimir.",
  "Allow the print window to save a PDF or print.",
  "Permite la ventana de impresión para guardar un PDF o imprimir."
 ],
 [
  "Selecione Salvar como PDF no diálogo de impressão.",
  "Select Save as PDF in the print dialog.",
  "Selecciona Guardar como PDF en el diálogo de impresión."
 ],
 [
  "Relatório para impressão.",
  "Report for printing.",
  "Informe para impresión."
 ],
 [
  "Permita a abertura da janela de impressão para salvar em PDF.",
  "Allow the print window to save as PDF.",
  "Permite abrir la ventana de impresión para guardar en PDF."
 ],
 [
  "Gráfico financeiro",
  "Financial chart",
  "Gráfico financiero"
 ],
 [
  "Informe valores de economia válidos e não negativos.",
  "Enter valid, nonnegative savings amounts.",
  "Introduce importes de ahorro válidos y no negativos."
 ],
 [
  "Informe um aporte não negativo, prazo inteiro de 1 a 600 meses e taxa entre 0% e 10% ao mês. Valores que ultrapassam a precisão monetária não são calculados.",
  "Enter a nonnegative contribution, an integer term from 1 to 600 months and a monthly rate between 0% and 10%. Values exceeding monetary precision are not calculated.",
  "Introduce una aportación no negativa, un plazo entero de 1 a 600 meses y una tasa mensual entre 0% y 10%. No se calculan valores que excedan la precisión monetaria."
 ],
 [
  "Informe um intervalo válido de até 10 anos.",
  "Enter a valid date range of up to 10 years.",
  "Introduce un intervalo válido de hasta 10 años."
 ],
 [
  "Limpar filtros da tabela",
  "Clear table filters",
  "Borrar filtros de la tabla"
 ],
 [
  "Data de pagamento / recebimento (DT PG)",
  "Payment / receipt date",
  "Fecha de pago / cobro"
 ],
 [
  "Autofiltrar por",
  "Autofilter by",
  "Autofiltrar por"
 ],
 [
  "Permita a abertura da impressão para salvar o PDF ou imprimir.",
  "Allow printing to save a PDF or print.",
  "Permite abrir la impresión para guardar el PDF o imprimir."
 ],
 [
  "Selecione Salvar como PDF no destino da impressão.",
  "Select Save as PDF as the print destination.",
  "Selecciona Guardar como PDF como destino de impresión."
 ],
 [
  "Relatório dos lançamentos do recorte atual.",
  "Report of transactions in the current selection.",
  "Informe de movimientos de la selección actual."
 ],
 [
  "lançamentos. Por vencimento em",
  "transactions. By due date in",
  "movimientos. Por vencimiento en"
 ],
 [
  "Todos os lançamentos do período e pessoa selecionados.",
  "All transactions for the selected period and person type.",
  "Todos los movimientos del período y tipo de persona seleccionados."
 ],
 [
  "Selecione um intervalo válido dentro do mesmo ano.",
  "Select a valid range within the same year.",
  "Selecciona un intervalo válido dentro del mismo año."
 ],
 [
  "Todos os cadastrados (previsão)",
  "All registered items (forecast)",
  "Todos los registrados (previsión)"
 ],
 [
  "Dia da semana",
  "Weekday",
  "Día de la semana"
 ],
 [
  "Previsão — inclui pendências",
  "Forecast — includes pending items",
  "Previsión — incluye pendientes"
 ],
 [
  "· Mínimo",
  "· Minimum",
  "· Mínimo"
 ],
 [
  "· Máximo",
  "· Maximum",
  "· Máximo"
 ],
 [
  "média/mês ·",
  "average/month ·",
  "media/mes ·"
 ],
 [
  "registros · Soma dos lançamentos:",
  "records · Sum of transactions:",
  "registros · Suma de movimientos:"
 ],
 [
  "Despesa média/mês",
  "Average expenses/month",
  "Gasto medio/mes"
 ],
 [
  "Ranking de categorias",
  "Category ranking",
  "Clasificación de categorías"
 ],
 [
  "Nenhum crescimento comparável neste recorte.",
  "No comparable growth in this selection.",
  "No hay crecimiento comparable en esta selección."
 ],
 [
  "Nenhuma redução comparável neste recorte.",
  "No comparable decrease in this selection.",
  "No hay reducción comparable en esta selección."
 ],
 [
  "Sem despesas no recorte.",
  "No expenses in the selection.",
  "No hay gastos en la selección."
 ],
 [
  "entre o maior e o menor mês",
  "between the highest and lowest month",
  "entre el mes mayor y el menor"
 ],
 [
  "Sem variação calculável.",
  "No calculable change.",
  "Sin variación calculable."
 ],
 [
  "Evolução mensal por categoria (% da renda)",
  "Monthly category trends (% of income)",
  "Evolución mensual por categoría (% de los ingresos)"
 ],
 [
  "Padrão semanal de gastos",
  "Weekly spending pattern",
  "Patrón semanal de gastos"
 ],
 [
  "Média diária",
  "Daily average",
  "Media diaria"
 ],
 [
  "do total. Na base realizada, gastos e dias futuros ficam fora desta média.",
  "of the total. On a settled basis, future days and expenses are excluded from this average.",
  "del total. En la base liquidada, los días y gastos futuros quedan fuera de esta media."
 ],
 [
  "/ano (projeção)",
  "/year (projection)",
  "/año (proyección)"
 ],
 [
  "Recorrência marcada no cadastro",
  "Recurrence marked in the record",
  "Recurrencia marcada en el registro"
 ],
 [
  "Repetição observada em",
  "Repetition observed over",
  "Repetición observada en"
 ],
 [
  "registros sem data válida não entram nos gráficos.",
  "records without a valid date are excluded from charts.",
  "registros sin fecha válida se excluyen de los gráficos."
 ],
 [
  "Permita a janela de impressão para salvar o PDF.",
  "Allow the print window to save the PDF.",
  "Permite la ventana de impresión para guardar el PDF."
 ],
 [
  "← Voltar aos Gráficos",
  "← Back to Charts",
  "← Volver a gráficos"
 ],
 [
  "Recolher filtros avançados ▴",
  "Collapse advanced filters ▴",
  "Contraer filtros avanzados ▴"
 ],
 [
  "Confira os limites de valor.",
  "Check the amount limits.",
  "Revisa los límites de importe."
 ],
 [
  "Relatório Analítico — Dashboard Pessoal",
  "Analytical Report — Personal Dashboard",
  "Informe analítico — Panel personal"
 ],
 [
  "Relatório Analítico — Análise Financeira",
  "Analytical Report — Financial Analysis",
  "Informe analítico — Análisis financiero"
 ],
 [
  "Saída",
  "Outflow",
  "Salida"
 ],
 [
  "Todas disponíveis",
  "All available",
  "Todas las disponibles"
 ],
 [
  "Transferências internas excluídas",
  "Internal transfers excluded",
  "Transferencias internas excluidas"
 ],
 [
  "Aportes pagos em investimentos",
  "Paid investment contributions",
  "Aportaciones de inversión pagadas"
 ],
 [
  "Resultado após aportes",
  "Result after contributions",
  "Resultado tras aportaciones"
 ],
 [
  "Taxa de poupança antes dos aportes",
  "Savings rate before contributions",
  "Tasa de ahorro antes de aportaciones"
 ],
 [
  "Lançamentos liquidados",
  "Settled transactions",
  "Movimientos liquidados"
 ],
 [
  "Recebíveis pendentes",
  "Outstanding receivables",
  "Cobros pendientes"
 ],
 [
  "Saídas e aportes",
  "Outflows and contributions",
  "Salidas y aportaciones"
 ],
 [
  "Início do intervalo",
  "Interval start",
  "Inicio del intervalo"
 ],
 [
  "Participação",
  "Share",
  "Participación"
 ],
 [
  "Informação",
  "Information",
  "Información"
 ],
 [
  "Resultado do período anterior",
  "Previous period result",
  "Resultado del período anterior"
 ],
 [
  "Comparação indisponível para este filtro",
  "Comparison unavailable for this filter",
  "Comparación no disponible para este filtro"
 ],
 [
  "Movimento líquido mensal",
  "Monthly net movement",
  "Movimiento neto mensual"
 ],
 [
  "Relatório de leitura: não altera lançamentos, categorias ou o banco. Registros explicitamente cancelados ou excluídos foram desconsiderados (",
  "Read-only report: does not change transactions, categories or the database. Explicitly cancelled or deleted records were excluded (",
  "Informe de solo lectura: no modifica movimientos, categorías ni la base. Se excluyeron los registros marcados explícitamente como cancelados o eliminados ("
 ],
 [
  "). Valores ausentes não são tratados como zero. Projeções não representam rendimentos garantidos. As contas não identificadas aparecem como “Não informada”.",
  "). Missing values are not treated as zero. Projections do not guarantee returns. Unidentified accounts appear as “Not provided”.",
  "). Los valores ausentes no se tratan como cero. Las proyecciones no garantizan rentabilidad. Las cuentas no identificadas aparecen como «No informada»."
 ],
 [
  "Incluir gráficos",
  "Include charts",
  "Incluir gráficos"
 ],
 [
  "Incluir lançamentos detalhados",
  "Include detailed transactions",
  "Incluir movimientos detallados"
 ],
 [
  "Voltar às opções",
  "Back to options",
  "Volver a las opciones"
 ],
 [
  "Permita a janela de impressão para continuar.",
  "Allow the print window to continue.",
  "Permite la ventana de impresión para continuar."
 ],
 [
  "Informe um período válido de até dez anos.",
  "Enter a valid period of up to ten years.",
  "Introduce un período válido de hasta diez años."
 ],
 [
  "Prévia gerada. Confira os valores antes de imprimir.",
  "Preview generated. Check amounts before printing.",
  "Vista previa generada. Revisa los importes antes de imprimir."
 ],
 [
  "Não foi possível gerar o relatório:",
  "Could not generate the report:",
  "No se pudo generar el informe:"
 ],
 [
  "Pendências",
  "Pending items",
  "Pendientes"
 ]
]);

catalogue.push(...[["dos quais", "of which", "de los cuales"], ["vencidos.", "overdue.", "vencidos."], ["fontes", "sources", "fuentes"], ["registros", "records", "registros"], ["registros em aberto por vencimento; não entram na receita realizada.", "outstanding records by due date; excluded from settled income.", "registros pendientes por vencimiento; no forman parte de los ingresos liquidados."], ["pendências; não entram no realizado.", "pending items; excluded from settled totals.", "pendientes; no forman parte de lo liquidado."], ["compromissos ainda abertos.", "commitments still outstanding.", "compromisos aún pendientes."], ["meses", "months", "meses"], ["mês", "month", "mes"], ["ano", "year", "año"], ["anos", "years", "años"], ["dia(s)", "day(s)", "día(s)"], ["dias", "days", "días"], ["por", "by", "por"], ["a", "to", "a"], ["De", "From", "Desde"], ["/mês", "/month", "/mes"], ["/ano", "/year", "/año"], ["prazo", "deadline", "plazo"], ["prazo vencido", "deadline passed", "plazo vencido"], ["tarefas", "tasks", "tareas"], ["média/mês", "average/month", "media/mes"], ["Real brasileiro (BRL — R$)", "Brazilian real (BRL — R$)", "Real brasileño (BRL — R$)"], ["US Dollar (USD — US$)", "US Dollar (USD — US$)", "Dólar estadounidense (USD — US$)"], ["Euro (EUR — €)", "Euro (EUR — €)", "Euro (EUR — €)"], ["All rights reserved.", "All rights reserved.", "Todos los derechos reservados."], ["Variação (%)", "Change (%)", "Variación (%)"], ["Aumento", "Increase", "Aumento"], ["Estabilidade", "No change", "Estabilidad"], ["Seg", "Mon", "Lun"], ["Ter", "Tue", "Mar"], ["Qua", "Wed", "Mié"], ["Qui", "Thu", "Jue"], ["Sex", "Fri", "Vie"], ["Sáb", "Sat", "Sáb"], ["Dom", "Sun", "Dom"], ["Não recebida", "Not received", "No recibida"], ["Não recebido", "Not received", "No recibido"], ["Preencha este campo.", "Fill out this field.", "Completa este campo."], ["Informe um valor válido para este campo.", "Enter a valid value for this field.", "Introduce un valor válido para este campo."], ["Confira o formato deste campo.", "Check this field’s format.", "Revisa el formato de este campo."], ["O valor está fora dos limites permitidos.", "The value is outside the allowed limits.", "El valor está fuera de los límites permitidos."]]);

catalogue.push(...[
 [
  "Dashboard · Pessoal",
  "Dashboard · Personal",
  "Panel · Personal"
 ],
 [
  "Pessoa",
  "Person",
  "Persona"
 ],
 [
  "Exibindo",
  "Showing",
  "Mostrando"
 ],
 [
  "ℹ️ Metodologia e leitura dos dados",
  "ℹ️ Methodology and data interpretation",
  "ℹ️ Metodología y lectura de los datos"
 ],
 [
  "Receita realizada:",
  "Settled income:",
  "Ingresos liquidados:"
 ],
 [
  "Datas:",
  "Dates:",
  "Fechas:"
 ],
 [
  "receitas recebidas menos despesas pagas e aportes pagos. O acumulado parte de zero no recorte; não equivale a saldo bancário conciliado.",
  "income received minus expenses paid and paid contributions. Accumulation starts at zero in the selection; it is not a reconciled bank balance.",
  "ingresos cobrados menos gastos pagados y aportaciones pagadas. El acumulado empieza en cero en la selección; no equivale a saldo bancario conciliado."
 ],
 [
  "PF/PJ segue o cadastro. A categoria de despesa é uma aproximação por descrição/rubrica/subitem; não comprova natureza tributária. Transferências candidatas são sinalizadas para revisão e não são removidas automaticamente dos totais.",
  "PF/PJ follows the registered person type. Expense classification is an approximation based on description/category/subcategory, not proof of tax status. Potential transfers are flagged for review, not automatically removed from totals.",
  "PF/PJ sigue el registro. La categoría de gasto es una aproximación por descripción, categoría y subcategoría, no acredita naturaleza fiscal. Las posibles transferencias se señalan para revisar y no se eliminan automáticamente de los totales."
 ],
 [
  "Resultado realizado ÷ receita recebida",
  "Settled result ÷ income received",
  "Resultado liquidado ÷ ingresos cobrados"
 ],
 [
  "Compromissos a vencer",
  "Upcoming commitments",
  "Compromisos por vencer"
 ],
 [
  "100% na maior fonte recebida",
  "100% in the largest received source",
  "100% en la mayor fuente cobrada"
 ],
 [
  "Aportes pagos no período; não é saldo da carteira",
  "Contributions paid in the period; not the portfolio balance",
  "Aportaciones pagadas en el período; no es el saldo de la cartera"
 ],
 [
  "Critério: recebidos e pagos por data de pagamento; quando ausente, usa vencimento. Pendências usam vencimento. Fontes usam o campo cliente quando disponível, ou a descrição do lançamento. O resultado inclui os aportes pagos em investimentos.",
  "Basis: receipts and payments by payment date; if missing, use due date. Pending items use due date. Sources use the client field when available, otherwise the transaction description. Results include paid investment contributions.",
  "Criterio: cobros y pagos por fecha de pago; si falta, se usa el vencimiento. Los pendientes usan el vencimiento. Las fuentes usan el campo cliente si está disponible o la descripción del movimiento. El resultado incluye aportaciones de inversión pagadas."
 ],
 [
  "Vencem hoje",
  "Due today",
  "Vencen hoy"
 ],
 [
  "Status cadastrado",
  "Registered status",
  "Estado registrado"
 ],
 [
  "Pagamento e status a conferir",
  "Payment and status to review",
  "Pago y estado por revisar"
 ],
 [
  "Identificadores repetidos / ausentes",
  "Repeated / missing identifiers",
  "Identificadores repetidos / ausentes"
 ],
 [
  "Repetições são conferidas no cadastro filtrado; IDs ausentes, nos registros do recorte ou sem data.",
  "Duplicates are checked in filtered records; missing IDs in records from this period or without a date.",
  "Las repeticiones se revisan en los registros filtrados; los identificadores ausentes, en registros del período o sin fecha."
 ],
 [
  "Receitas vs Despesas",
  "Income vs Expenses",
  "Ingresos frente a gastos"
 ],
 [
  "Resultado",
  "Result",
  "Resultado"
 ],
 [
  "Linha pontilhada: variação relativa ao mês anterior, na escala percentual à direita. Primeiro mês e base anterior zero não geram ponto; lacunas não são ligadas. Períodos parciais podem não ser equivalentes. Zeros seguem os valores exibidos, inclusive meses sem registros; não comprovam mês completo. Em séries percentuais, a variação é relativa, não em pontos percentuais.",
  "Dotted line: change relative to the previous month, on the right-hand percentage scale. The first month and a zero previous baseline generate no point; gaps are not connected. Partial periods may not be equivalent. Zeros follow displayed values, including months without records; they do not prove a complete month. For percentage series, change is relative, not in percentage points.",
  "Línea punteada: variación respecto al mes anterior, en la escala porcentual derecha. El primer mes y una base anterior cero no generan punto; no se unen intervalos sin base. Los períodos parciales pueden no ser equivalentes. Los ceros siguen los valores mostrados, incluidos meses sin registros; no acreditan un mes completo. En series porcentuales, la variación es relativa, no en puntos porcentuales."
 ],
 [
  "Leitura",
  "Interpretation",
  "Lectura"
 ],
 [
  "Essenciais",
  "Essential",
  "Esenciales"
 ],
 [
  "Rubrica ou subitem ÷ total do mesmo mês e tipo no recorte filtrado. Receitas e despesas têm totais separados; subitens também usam o total do tipo, não o da rubrica. Total mensal zero: percentual não exibido. Não some rubricas e seus subitens, pois representam os mesmos lançamentos.",
  "Category or subcategory ÷ total for the same month and type in the filtered selection. Income and expenses have separate totals; subcategories also use the type total, not the category total. If the monthly total is zero, no percentage is shown. Do not add categories to their subcategories, as they represent the same transactions.",
  "Categoría o subcategoría ÷ total del mismo mes y tipo de la selección filtrada. Ingresos y gastos tienen totales separados; las subcategorías también usan el total del tipo, no el de la categoría. Si el total mensual es cero, no se muestra porcentaje. No sumes categorías y subcategorías: representan los mismos movimientos."
 ],
 [
  "Rubrica / subitem",
  "Category / subcategory",
  "Categoría / subcategoría"
 ],
 [
  "Classificação indicativa por rubrica, subitem e descrição. Juros/encargos identificados separadamente; parcelamentos e cartões não são tratados integralmente como juros. Demais despesas permanecem como “Não classificado”.",
  "Indicative classification by category, subcategory and description. Interest and charges are identified separately; installments and card payments are not treated entirely as interest. Other expenses remain Unclassified.",
  "Clasificación indicativa por categoría, subcategoría y descripción. Los intereses y cargos se identifican por separado; las cuotas y tarjetas no se tratan íntegramente como intereses. Los demás gastos quedan como Sin clasificar."
 ],
 [
  "Custo Financeiro — Valores Identificados",
  "Financial Cost — Identified Amounts",
  "Coste financiero — Importes identificados"
 ],
 [
  "Custo financeiro: juros e encargos",
  "Financial cost: interest and charges",
  "Coste financiero: intereses y cargos"
 ],
 [
  "Juros e encargos identificados",
  "Identified interest and charges",
  "Intereses y cargos identificados"
 ],
 [
  "Saldo, taxa e prazo precisam ser detalhados",
  "Balance, rate and term need to be detailed",
  "Es necesario detallar saldo, tasa y plazo"
 ],
 [
  "Baseada nos gastos classificados como essenciais",
  "Based on expenses classified as essential",
  "Basada en gastos clasificados como esenciales"
 ],
 [
  "Simular reserva",
  "Simulate reserve",
  "Simular reserva"
 ],
 [
  "Preencha estimativas mensais para avaliar um cenário. Campos em branco são não informados; zero pode ser informado explicitamente. Não são economias já realizadas.",
  "Enter monthly estimates to assess a scenario. Blank fields mean not provided; zero can be entered explicitly. These are not savings already achieved.",
  "Introduce estimaciones mensuales para evaluar un escenario. Los campos vacíos son no informados; puedes indicar cero explícitamente. No son ahorros ya realizados."
 ],
 [
  "Revisão de juros / contratos (R$)",
  "Interest / contract review (R$)",
  "Revisión de intereses / contratos (R$)"
 ],
 [
  "Condomínio / serviços recorrentes (R$)",
  "Condominium fees / recurring services (R$)",
  "Comunidad / servicios recurrentes (R$)"
 ],
 [
  "Telefonia / outras despesas (R$)",
  "Phone / other expenses (R$)",
  "Telefonía / otros gastos (R$)"
 ],
 [
  "Total mensal:",
  "Monthly total:",
  "Total mensual:"
 ],
 [
  "Aporte mensal",
  "Monthly contribution",
  "Aportación mensual"
 ],
 [
  "Oportunidades informadas",
  "Provided opportunities",
  "Oportunidades informadas"
 ],
 [
  "Aporte mensal (R$)",
  "Monthly contribution (R$)",
  "Aportación mensual (R$)"
 ],
 [
  "Calcular",
  "Calculate",
  "Calcular"
 ],
 [
  "A taxa pode ser zero; nesse caso, o resultado corresponde à soma dos aportes.",
  "The rate can be zero; in that case, the result is the sum of contributions.",
  "La tasa puede ser cero; en ese caso, el resultado es la suma de aportaciones."
 ],
 [
  "Perspectiva Pessoal",
  "Personal Outlook",
  "Perspectiva personal"
 ],
 [
  "🏠 Essenciais",
  "🏠 Essential",
  "🏠 Esenciales"
 ],
 [
  "🍽️ Custo financeiro",
  "🍽️ Financial cost",
  "🍽️ Coste financiero"
 ],
 [
  "✈️ Economia anual simulada",
  "✈️ Simulated annual savings",
  "✈️ Ahorro anual simulado"
 ],
 [
  "Cadastrar uma nova receita ou despesa.",
  "Register a new income or expense transaction.",
  "Registrar un nuevo ingreso o gasto."
 ],
 [
  "Gerenciar Cadastro",
  "Manage reference data",
  "Gestionar datos de referencia"
 ],
 [
  "Consultar rubricas cadastradas.",
  "View registered categories.",
  "Consultar las categorías registradas."
 ],
 [
  "Cadastrar uma nova rubrica/categoria.",
  "Register a new category.",
  "Registrar una nueva categoría."
 ],
 [
  "Cadastrar um sub-item vinculado a uma rubrica.",
  "Register a subcategory linked to a category.",
  "Registrar una subcategoría vinculada a una categoría."
 ],
 [
  "Consumo; aportes aparecem separados",
  "Consumption; contributions shown separately",
  "Consumo; las aportaciones aparecen separadas"
 ],
 [
  "Receitas − despesas − aportes",
  "Income − expenses − contributions",
  "Ingresos − gastos − aportaciones"
 ],
 [
  "Investimentos / objetivos",
  "Investments / goals",
  "Inversiones / objetivos"
 ],
 [
  "Informar saldo inicial",
  "Enter opening balance",
  "Informar saldo inicial"
 ],
 [
  "↑ Entradas",
  "↑ Inflows",
  "↑ Entradas"
 ],
 [
  "Entradas",
  "Inflows",
  "Entradas"
 ],
 [
  "Abertura no recorte",
  "Opening amount in selection",
  "Saldo inicial de la selección"
 ],
 [
  "Fechamento estimado",
  "Estimated closing balance",
  "Saldo final estimado"
 ],
 [
  "Sem abertura confirmada para a conta/pessoa e sem filtros de conteúdo, o acumulado começa em zero e não representa saldo bancário. A abertura informada é transportada por movimentos realizados anteriores ao recorte; completude e conciliação da base precisam ser conferidas. A previsão inclui pendências por vencimento e não equivale a dinheiro recebido.",
  "Without a confirmed opening balance for the account/person type and without content filters, accumulation starts at zero and is not a bank balance. The opening amount is carried forward using settled movements before the selection; completeness and reconciliation must be checked. Forecast includes pending items by due date and is not money received.",
  "Sin saldo inicial confirmado para la cuenta y persona, y sin filtros de contenido, el acumulado empieza en cero y no representa saldo bancario. El saldo inicial se traslada mediante movimientos liquidados anteriores; hay que comprobar integridad y conciliación. La previsión incluye pendientes por vencimiento y no equivale a dinero cobrado."
 ],
 [
  "Intervalo",
  "Interval",
  "Intervalo"
 ],
 [
  "Aportes",
  "Contributions",
  "Aportaciones"
 ],
 [
  "Sempre despesas realizadas do recorte filtrado. A projeção linear do mês exige pelo menos sete dias decorridos, três datas distintas de gastos e início do mês no recorte; supõe ritmo diário constante. Sem dados suficientes, não é calculada.",
  "Always settled expenses from the filtered selection. The month's linear projection requires at least seven elapsed days, three distinct spending dates and the start of the month within the selection; it assumes a constant daily pace. It is not calculated without enough data.",
  "Siempre gastos liquidados de la selección filtrada. La proyección lineal mensual exige al menos siete días transcurridos, tres fechas de gasto distintas y el inicio del mes dentro de la selección; supone un ritmo diario constante. Sin datos suficientes, no se calcula."
 ],
 [
  "Exibir",
  "Show",
  "Mostrar"
 ],
 [
  "Ativos",
  "Assets",
  "Activos"
 ],
 [
  "Motivo informado",
  "Provided reason",
  "Motivo informado"
 ],
 [
  "Saldo devedor informado",
  "Reported outstanding debt",
  "Saldo deudor informado"
 ],
 [
  "Parcelas mensais informadas",
  "Reported monthly installments",
  "Cuotas mensuales informadas"
 ],
 [
  "Não há dívidas detalhadas neste escopo. Isso não significa saldo devedor igual a zero; parcelas no banco de lançamentos não comprovam o principal.",
  "No detailed debts in this scope. This does not mean zero debt; installments in the transactions database do not establish the principal.",
  "No hay deudas detalladas en este ámbito. Esto no significa deuda cero; las cuotas registradas no acreditan el principal."
 ],
 [
  "Taxa ausente é diferente de juros zero. A simulação assume taxa e parcela mensais constantes, sem encargos extras ou novas dívidas; o contrato pode ter outra regra. O prazo informado na ficha não garante quitação. Conferir taxa e custo total antes de definir prioridades.",
  "A missing rate differs from zero interest. Simulation assumes a constant monthly rate and installment, without extra fees or new debts; the contract may use different rules. The reported term does not guarantee repayment. Check the rate and total cost before setting priorities.",
  "Una tasa ausente no equivale a intereses cero. La simulación supone tasa y cuota mensuales constantes, sin cargos extra ni nuevas deudas; el contrato puede tener otras reglas. El plazo informado no garantiza la liquidación. Revisa la tasa y el coste total antes de fijar prioridades."
 ],
 [
  "+ Cadastrar objetivo",
  "+ Add goal",
  "+ Registrar objetivo"
 ],
 [
  "Definir categorias essenciais",
  "Define essential categories",
  "Definir categorías esenciales"
 ],
 [
  "Reserva informada / cobertura",
  "Reported reserve / coverage",
  "Reserva informada / cobertura"
 ],
 [
  "A meta usa somente categorias essenciais escolhidas e meses encerrados com registros. Sem base suficiente, permanece não informada. Reserva atual vem de objetivos do tipo Reserva; confirme recursos separados para não somar o mesmo dinheiro duas vezes. Valor acumulado e projeção são exibidos separadamente.",
  "The target uses only explicitly chosen essential categories and completed months with records. It remains unreported without enough data. The current reserve comes from Reserve-type goals; confirm separate funds to avoid double counting. Accumulated amounts and projections are shown separately.",
  "La meta usa solo las categorías esenciales elegidas y meses terminados con registros. Sin base suficiente, queda no informada. La reserva actual procede de objetivos de tipo Reserva; confirma fondos separados para no contar dos veces el mismo dinero. El acumulado y las proyecciones se muestran por separado."
 ],
 [
  "Conferir dados",
  "Check data",
  "Revisar datos"
 ],
 [
  "Prazo (meses)",
  "Term (months)",
  "Plazo (meses)"
 ],
 [
  "ℹ️ Confiabilidade e metodologia",
  "ℹ️ Reliability and methodology",
  "ℹ️ Fiabilidad y metodología"
 ],
 [
  "Quantidade",
  "Count",
  "Cantidad"
 ],
 [
  "Datas sem validade",
  "Invalid dates",
  "Fechas inválidas"
 ],
 [
  "Realizados sem DT PG (usam vencimento)",
  "Settled without payment date (uses due date)",
  "Liquidados sin fecha de pago (usan vencimiento)"
 ],
 [
  "IDs vazios ou repetidos",
  "Empty or repeated IDs",
  "Identificadores vacíos o repetidos"
 ],
 [
  "Corrigir categorias no Cadastro",
  "Correct categories in Registration",
  "Corregir categorías en Registros"
 ],
 [
  "Exportar planejamento",
  "Export plan",
  "Exportar planificación"
 ],
 [
  "Atualizar planejamento",
  "Refresh plan",
  "Actualizar planificación"
 ],
 [
  "⚙️ Metas e categorias essenciais",
  "⚙️ Targets and essential categories",
  "⚙️ Metas y categorías esenciales"
 ],
 [
  "Salvar ficha",
  "Save record",
  "Guardar ficha"
 ],
 [
  "Limpar ficha",
  "Clear record",
  "Limpiar ficha"
 ],
 [
  "Limite planejado (R$)",
  "Planned limit (R$)",
  "Límite previsto (R$)"
 ],
 [
  "Ativos totais (R$)",
  "Total assets (R$)",
  "Activos totales (R$)"
 ],
 [
  "Saldo devedor (R$)",
  "Outstanding balance (R$)",
  "Saldo deudor (R$)"
 ],
 [
  "Parcela mensal (R$)",
  "Monthly installment (R$)",
  "Cuota mensual (R$)"
 ],
 [
  "Juros mensais (%; vazio = não informado)",
  "Monthly interest (%; blank = not provided)",
  "Interés mensual (%; vacío = no informado)"
 ],
 [
  "Prazo restante informado (meses)",
  "Reported remaining term (months)",
  "Plazo restante informado (meses)"
 ],
 [
  "Objetivo financeiro",
  "Financial goal",
  "Objetivo financiero"
 ],
 [
  "Objetivo",
  "Goal",
  "Objetivo"
 ],
 [
  "Valor pretendido (R$)",
  "Target amount (R$)",
  "Importe objetivo (R$)"
 ],
 [
  "Prazo desejado",
  "Desired deadline",
  "Plazo deseado"
 ],
 [
  "Economia mensal estimada (R$)",
  "Estimated monthly savings (R$)",
  "Ahorro mensual estimado (R$)"
 ],
 [
  "Categoria",
  "Category",
  "Categoría"
 ],
 [
  "Top 3 que mais cresceram",
  "Top 3 increases",
  "Los 3 mayores aumentos"
 ],
 [
  "Comparação do primeiro ao último mês com despesas no recorte; base inicial zero ou apenas um mês: N/D. Variação observada não é economia garantida.",
  "Compares the first and last months with expenses in the selection; a zero starting baseline or a single month gives N/A. Observed change does not guarantee savings.",
  "Compara el primer y último mes con gastos en la selección; una base inicial cero o un solo mes dan N/D. La variación observada no garantiza ahorro."
 ],
 [
  "Despesa da categoria ÷ receita do mesmo mês e filtros. Sem receita positiva: N/D, sem linha até zero. Filtros manuais também se aplicam às receitas. O clique em categoria ou recorrente recorta a despesa e conserva a renda de referência; mês e dia filtram ambos.",
  "Category expenses ÷ income for the same month and filters. Without positive income: N/A, with no line to zero. Manual filters also apply to income. Clicking a category or recurring item filters expenses and keeps the reference income; month and weekday filter both.",
  "Gasto de la categoría ÷ ingresos del mismo mes y filtros. Sin ingresos positivos: N/D, sin línea hasta cero. Los filtros manuales también se aplican a ingresos. Pulsar una categoría o recurrente filtra el gasto y conserva los ingresos de referencia; mes y día filtran ambos."
 ],
 [
  "Compromissos fixos recorrentes",
  "Recurring fixed commitments",
  "Compromisos fijos recurrentes"
 ],
 [
  "Total mensal estimado dos recorrentes identificados",
  "Estimated monthly total of identified recurring items",
  "Total mensual estimado de los recurrentes identificados"
 ],
 [
  "Total:",
  "Total:",
  "Total:"
 ],
 [
  "Receitas por rubrica (acumulado no período)",
  "Income by category (cumulative in the period)",
  "Ingresos por categoría (acumulado del período)"
 ],
 [
  "Despesas por rubrica (acumulado no período)",
  "Expenses by category (cumulative in the period)",
  "Gastos por categoría (acumulado del período)"
 ],
 [
  "Os totais e os detalhes usam os mesmos lançamentos e filtros. Investimentos ficam fora das séries de despesas. Clique no mês para comparar receitas e despesas no mesmo recorte; clique na rubrica para filtrar os quatro gráficos. A base realizada considera recebidos e pagos; a previsão inclui pendências.",
  "Totals and details use the same transactions and filters. Investments are excluded from expense series. Click a month to compare income and expenses in the same selection; click a category to filter all four charts. The settled basis uses receipts and payments; forecast includes pending items.",
  "Los totales y detalles usan los mismos movimientos y filtros. Las inversiones se excluyen de las series de gastos. Pulsa un mes para comparar ingresos y gastos en la misma selección; pulsa una categoría para filtrar los cuatro gráficos. La base liquidada usa cobros y pagos; la previsión incluye pendientes."
 ],
 [
  "Notas",
  "Notes",
  "Notas"
 ],
 [
  "Base financeira",
  "Financial data",
  "Base financiera"
 ],
 [
  "Visão de planejamento financeiro pessoal",
  "Personal financial planning view",
  "Visión de planificación financiera personal"
 ],
 [
  "Metodologia e leitura dos dados",
  "Methodology and data interpretation",
  "Metodología y lectura de los datos"
 ],
 [
  "Resultado realizado",
  "Settled result",
  "Resultado liquidado"
 ],
 [
  "Em aberto",
  "Outstanding",
  "Pendiente"
 ],
 [
  "variação mensal",
  "monthly change",
  "variación mensual"
 ],
 [
  "Participação no mês",
  "Monthly share",
  "Participación en el mes"
 ],
 [
  "Custo financeiro",
  "Financial cost",
  "Coste financiero"
 ],
 [
  "Economia anual simulada",
  "Simulated annual savings",
  "Ahorro anual simulado"
 ],
 [
  "Essenciais",
  "Essential",
  "Esenciales"
 ],
 [
  "Não classificado",
  "Unclassified",
  "Sin clasificar"
 ],
 [
  "Cadastro",
  "Registration",
  "Registros"
 ],
 [
  "de",
  "of",
  "de"
 ],
 [
  "média/mês",
  "average/month",
  "media/mes"
 ],
 [
  "Cálculo sem rendimento, com meses calendários restantes (mínimo um).",
  "Calculation excludes returns and uses remaining calendar months (at least one).",
  "Cálculo sin rendimiento con meses naturales restantes (mínimo uno)."
 ],
 [
  "N/D dos recebíveis em aberto estão vencidos.",
  "Overdue share of outstanding receivables: N/A.",
  "Participación de cobros pendientes vencidos: N/D."
 ],
 [
  "Esses valores não são renda já recebida.",
  "These amounts are not income already received.",
  "Estos importes no son ingresos ya cobrados."
 ],
 [
  "Critério",
  "Basis",
  "Criterio"
 ],
 [
  "Pessoa",
  "Person",
  "Persona"
 ],
 [
  "Mês",
  "Month",
  "Mes"
 ],
 [
  "Base:",
  "Basis:",
  "Base:"
 ],
 [
  "Nome do usuário",
  "User name",
  "Nombre del usuario"
 ],
 [
  "Leitura:",
  "Read on:",
  "Lectura:"
 ],
 [
  "prazo vencido",
  "deadline passed",
  "plazo vencido"
 ],
 [
  "pontos percentuais",
  "percentage points",
  "puntos porcentuales"
 ],
 [
  "na maior fonte recebida",
  "in the largest received source",
  "en la mayor fuente cobrada"
 ],
 [
  "Total de receitas ainda não recebidas",
  "Total income not yet received",
  "Total de ingresos aún no cobrados"
 ],
 [
  "para a meta",
  "toward the target",
  "para la meta"
 ],
 [
  "nenhuma ficha salva",
  "no records saved",
  "ninguna ficha guardada"
 ],
 [
  "Total potencial",
  "Potential total",
  "Total potencial"
 ]
]);

catalogue.push(...[["Gráfico financeiro interativo", "Interactive financial chart", "Gráfico financiero interactivo"], ["Gráfico de barras", "Bar chart", "Gráfico de barras"], ["Gráfico interativo", "Interactive chart", "Gráfico interactivo"], ["Progresso da reserva", "Reserve progress", "Progreso de la reserva"], ["Total previsto no recorte", "Planned total in selection", "Total previsto de la selección"], ["Revisar rubricas antes de usar gastos essenciais como orçamento consolidado.", "Review categories before using essential expenses as a consolidated budget.", "Revisa las categorías antes de usar gastos esenciales como presupuesto consolidado."], ["Valores desta simulação permanecem apenas nesta sessão; não alteram os lançamentos ou o banco.", "These simulation values stay in this session only; they do not change transactions or the database.", "Los valores de esta simulación permanecen solo en esta sesión; no modifican movimientos ni la base."], ["na maior fonte recebida", "in the largest received source", "en la mayor fuente cobrada"], ["participação no mês", "monthly share", "participación en el mes"], ["variação mensal", "monthly change", "variación mensual"], ["base anterior zero; variação % N/D", "previous baseline zero; percentage change N/A", "base anterior cero; variación porcentual N/D"], ["nenhuma ficha salva", "no records saved", "ninguna ficha guardada"], ["Salvamento local, separado do banco de lançamentos.", "Saved locally, separately from the transactions database.", "Guardado local, separado de la base de movimientos."], ["Alterar conta/pessoa recarrega o escopo; exporte as fichas para resguardo.", "Changing account/person type reloads the scope; export records as a backup.", "Cambiar cuenta o persona recarga el ámbito; exporta las fichas para resguardarlas."], ["Remoções podem ser desfeitas.", "Removals can be undone.", "Las eliminaciones se pueden deshacer."], ["Semestre", "Half-year", "Semestre"], ["Trimestre", "Quarter", "Trimestre"], ["Colunas + linha", "Columns + line", "Columnas + línea"], ["De", "From", "Desde"], ["Aumento", "Increase", "Aumento"], ["Aportes no período; objetivos informados", "Contributions in the period; reported goals", "Aportaciones del período; objetivos informados"], ["carteira", "portfolio", "cartera"], ["metas", "targets", "metas"], ["Conta", "Account", "Cuenta"], ["Consultando Banco Central…", "Checking Central Bank…", "Consultando el Banco Central…"], ["BCB PTAX, venda/fechamento", "BCB PTAX, selling/closing rate", "BCB PTAX, venta/cierre"]]);

catalogue.push(...[["Mensal", "Monthly", "Mensual"], ["Semanal", "Weekly", "Semanal"], ["Trimestral", "Quarterly", "Trimestral"], ["Semestral", "Half-yearly", "Semestral"], ["Anual", "Yearly", "Anual"], ["Ativos totais", "Total assets", "Activos totales"], ["Detalhar", "Details for", "Detallar"], ["Ver contas a pagar", "View bills to pay", "Ver cuentas por pagar"], ["pendências", "pending items", "pendientes"], ["não entram no realizado.", "excluded from settled totals.", "no se incluyen en los importes realizados."], ["Aportes no período", "Contributions in the period", "Aportaciones del período"], ["objetivos informados", "reported goals", "objetivos informados"], ["Meta estimada", "Estimated target", "Meta estimada"], ["Economia estimada nas ações", "Estimated savings from actions", "Ahorro estimado en las acciones"], ["da renda média", "of average income", "de los ingresos medios"], ["somente neste navegador e conta.", "only in this browser and account.", "solo en este navegador y cuenta."], ["Não é confirmação de sincronização com a nuvem.", "This does not confirm cloud synchronization.", "No confirma la sincronización con la nube."], ["Use Exportar planejamento para resguardar as fichas.", "Use Export plan to back up records.", "Usa Exportar planificación para resguardar las fichas."], ["As posições são informadas manualmente por data.", "Positions are entered manually by date.", "Las posiciones se informan manualmente por fecha."], ["Investimentos informados já fazem parte dos ativos.", "Reported investments are already included in assets.", "Las inversiones informadas ya forman parte de los activos."], ["Dívidas detalhadas abaixo não são somadas novamente à posição patrimonial.", "Debts detailed below are not added again to the wealth position.", "Las deudas detalladas a continuación no se suman de nuevo a la posición patrimonial."], ["Taxa de poupança = (receita − consumo) ÷ receita; os aportes reduzem o caixa, mas não o consumo.", "Savings rate = (income − consumption) ÷ income; contributions reduce cash but not consumption.", "Tasa de ahorro = (ingresos − consumo) ÷ ingresos; las aportaciones reducen el efectivo, pero no el consumo."], ["Posições de patrimônio, dívidas e objetivos seguem conta/pessoa e datas próprias, sem recorte por rubrica.", "Wealth, debt and goal positions follow their own account/person scope and dates, without category filtering.", "Las posiciones de patrimonio, deudas y objetivos siguen su cuenta/persona y fechas propias, sin filtro por categoría."]]);
catalogue.push(...[["PF/PJ não é inferido como natureza tributária.", "PF/PJ does not establish tax classification.", "PF/PJ no determina la naturaleza tributaria."], ["Despesas sem classificação de consumo reconhecida", "Expenses without a recognized consumption classification", "Gastos sin clasificación de consumo reconocida"], ["Essa média não representa renda fixa garantida.", "This average does not represent guaranteed fixed income.", "Este promedio no representa ingresos fijos garantizados."], ["Taxa hipotética editável", "Editable hypothetical rate", "Tasa hipotética editable"], ["Aportes no fim de cada mês, sem saldo inicial.", "Contributions at each month-end, without an opening balance.", "Aportaciones al final de cada mes, sin saldo inicial."], ["Realizado — recebidos e pagos", "Settled — received and paid", "Realizado — cobrado y pagado"], ["Por DT PG; sem data, vencimento", "By payment date; due date when missing", "Por fecha de pago; vencimiento si no consta"]]);
catalogue.push(...[["Receitas × Despesas", "Income × Expenses", "Ingresos × Gastos"], ["Etapa 35: amplia as traduções da interface para inglês e espanhol, incluindo mensagens, gráficos, simuladores e relatórios.", "Stage 35: expands English and Spanish interface translations, including messages, charts, simulators and reports.", "Etapa 35: amplía las traducciones de la interfaz al inglés y español, incluidos mensajes, gráficos, simuladores e informes."], ["Preserva nomes e textos cadastrados, valores, filtros, cores e dados financeiros ao trocar o idioma.", "Preserves registered names and text, amounts, filters, colors and financial data when changing language.", "Conserva nombres y textos registrados, importes, filtros, colores y datos financieros al cambiar de idioma."]]);
catalogue.push(...[["Indicadores dos lançamentos filtrados", "Filtered transaction indicators", "Indicadores de movimientos filtrados"], ["Recebidas e a receber, sem dupla contagem.", "Received and receivable, without double counting.", "Cobrados y por cobrar, sin doble cómputo."], ["Receitas quitadas no recorte filtrado.", "Settled income in the filtered selection.", "Ingresos cobrados de la selección filtrada."], ["Despesas quitadas no recorte filtrado.", "Paid expenses in the filtered selection.", "Gastos pagados de la selección filtrada."], ["Despesas ainda não quitadas no recorte filtrado.", "Unpaid expenses in the filtered selection.", "Gastos pendientes de pago de la selección filtrada."], ["Mesmos filtros da tabela; período por vencimento. Quitação por data de pagamento informada ou status de quitação. Investimentos não compõem despesas.", "Same filters as the table; period based on due date. Settlement follows a recorded payment date or settled status. Investments are excluded from expenses.", "Mismos filtros de la tabla; período por vencimiento. Se considera liquidado por fecha de pago informada o estado de liquidación. Las inversiones no forman parte de los gastos."], ["Receitas Previstas", "Planned income", "Ingresos previstos"], ["Receita Recebida", "Received income", "Ingresos cobrados"], ["Despesas Pagas", "Paid expenses", "Gastos pagados"], ["Despesas a Pagar", "Unpaid expenses", "Gastos por pagar"], ["Etapa 36: adiciona Novo Lançamento e quatro indicadores filtrados ao Painel de Lançamentos.", "Stage 36: adds New transaction and four filtered indicators to the Transactions Panel.", "Etapa 36: añade Nuevo movimiento y cuatro indicadores filtrados al panel de movimientos."], ["Receitas Previstas inclui recebidas e a receber sem dupla contagem; os indicadores acompanham alterações e filtros.", "Planned income includes received and receivable amounts without double counting; indicators follow changes and filters.", "Los ingresos previstos incluyen cobrados y por cobrar sin duplicarlos; los indicadores siguen cambios y filtros."]]);
catalogue.push(...[["Total de Despesas", "Total expenses", "Gastos totales"], ["Pagas e a pagar, sem dupla contagem.", "Paid and unpaid, without double counting.", "Pagados y por pagar, sin doble cómputo."], ["Receitas Previstas e Total de Despesas: vencimentos no período selecionado, com os mesmos filtros. Os demais cards mantêm o critério de valores realizados; não some totais previstos aos realizados.", "Planned income and Total expenses: due dates in the selected period, with the same filters. Other cards retain their settled-value basis; do not add planned totals to settled amounts.", "Ingresos previstos y Gastos totales: vencimientos del período seleccionado, con los mismos filtros. Los demás indicadores mantienen su criterio de importes realizados; no sumes totales previstos y realizados."], ["Os indicadores realizados e gráficos mostram apenas recebidos e pagos, pela data efetiva. A tabela abaixo inclui todos os cadastros com vencimento no período, inclusive pendentes. Um lançamento em aberto não equivale a valor realizado.", "Settled indicators and charts show only received and paid amounts by effective date. The table below includes all records due in the period, including pending items. An open transaction is not a settled amount.", "Los indicadores realizados y gráficos muestran solo cobros y pagos por fecha efectiva. La tabla incluye todos los registros con vencimiento en el período, incluidos los pendientes. Un movimiento pendiente no equivale a un importe realizado."], ["Etapa 37: amplia o Resumo Executivo com Receitas Previstas e Total de Despesas, preservando os quatro cards existentes.", "Stage 37: adds Planned income and Total expenses to the Executive Summary, preserving its four existing cards.", "Etapa 37: amplía el resumen ejecutivo con Ingresos previstos y Gastos totales, conservando los cuatro indicadores existentes."], ["Novos totais por vencimento, com os filtros do resumo e composição sem dupla contagem.", "New totals by due date, with summary filters and no double counting.", "Nuevos totales por vencimiento, con los filtros del resumen y sin doble cómputo."]]);
catalogue.push(...[["Meu Planejamento Financeiro", "My Financial Plan", "Mi planificación financiera"], ["07 — Meu Planejamento Financeiro", "07 — My Financial Plan", "07 — Mi planificación financiera"], ["Patrimônio, dívidas, objetivos, reserva e simulador de poupanças.", "Wealth, debts, goals, reserves and savings simulator.", "Patrimonio, deudas, objetivos, reserva y simulador de ahorro."], ["Organize patrimônio, dívidas, objetivos e cenários de poupança.", "Organize wealth, debts, goals and savings scenarios.", "Organiza patrimonio, deudas, objetivos y escenarios de ahorro."], ["← Voltar à Análise Financeira", "← Back to Financial Analysis", "← Volver al análisis financiero"], ["Patrimônio e posições informadas", "Wealth and reported positions", "Patrimonio y posiciones informadas"], ["Simulador de Poupanças", "Savings Simulator", "Simulador de ahorro"], ["Etapa 38.1: separa Meu Planejamento Financeiro da Análise Financeira, preservando fichas e vínculos.", "Stage 38.1: separates My Financial Plan from Financial Analysis, preserving records and links.", "Etapa 38.1: separa Mi planificación financiera del análisis financiero, conservando fichas y vínculos."], ["Transfere patrimônio, dívidas, objetivos e simulador de poupanças para a nova página, com filtros e navegação.", "Moves wealth, debts, goals and the savings simulator to the new page, with filters and navigation.", "Traslada patrimonio, deudas, objetivos y simulador de ahorro a la nueva página, con filtros y navegación."]]);
catalogue.push(...[["Simulador de Investimentos", "Investment Simulator", "Simulador de inversiones"], ["08 — Simulador de Investimentos", "08 — Investment Simulator", "08 — Simulador de inversiones"], ["Economias, aportes mensais e prioridades em um único simulador.", "Savings, monthly contributions and priorities in one simulator.", "Ahorros, aportaciones mensuales y prioridades en un único simulador."], ["Economias, aportes e prioridades com um único cenário compartilhado.", "Savings, contributions and priorities with one shared scenario.", "Ahorros, aportaciones y prioridades con un único escenario compartido."], ["Abrir Simulador de Investimentos", "Open Investment Simulator", "Abrir simulador de inversiones"], ["Abrir simulador compartilhado", "Open shared simulator", "Abrir simulador compartido"], ["Os mesmos campos e cenários do Simulador de Investimentos.", "The same fields and scenarios as the Investment Simulator.", "Los mismos campos y escenarios del simulador de inversiones."], ["Cenário anterior adotado. Confira os campos e calcule para confirmar as premissas.", "Previous scenario adopted. Review the fields and calculate to confirm assumptions.", "Escenario anterior adoptado. Revisa los campos y calcula para confirmar los supuestos."], ["Economias da sessão (estimativas)", "Session savings (estimates)", "Ahorros de la sesión (estimaciones)"], ["Ações do planejamento (estimativas)", "Planning actions (estimates)", "Acciones de planificación (estimaciones)"], ["Estimativas da sessão e ações salvas no planejamento aparecem separadas para evitar dupla contagem.", "Session estimates and saved planning actions are shown separately to avoid double counting.", "Las estimaciones de la sesión y las acciones guardadas se muestran por separado para evitar duplicarlas."], ["Um único simulador, acessível pelo planejamento, pela Análise Financeira e pelo Dashboard. Os campos permanecem nesta sessão; não alteram lançamentos, objetivos ou patrimônio.", "One simulator, accessible from planning, Financial Analysis and the Dashboard. Fields remain in this session; they do not change transactions, goals or wealth.", "Un único simulador, accesible desde la planificación, el análisis financiero y el panel. Los campos permanecen en esta sesión; no modifican movimientos, objetivos ni patrimonio."], ["Filtro de atrasados do Dashboard ativo.", "Dashboard overdue filter active.", "Filtro de vencidos del panel activo."], ["Limpar filtro de atrasados", "Clear overdue filter", "Limpiar filtro de vencidos"], ["Cenário anterior do Dashboard", "Previous Dashboard scenario", "Escenario anterior del panel"], ["Usar cenário anterior do Dashboard", "Use previous Dashboard scenario", "Usar escenario anterior del panel"], ["Nada será substituído automaticamente. Após adotar, confira os campos antes de calcular.", "Nothing is replaced automatically. After adopting, review the fields before calculating.", "No se sustituye nada automáticamente. Después de adoptar, revisa los campos antes de calcular."], ["Base para percentuais de renda", "Income percentage basis", "Base para porcentajes de ingresos"], ["Meses completos com registros", "Completed months with records", "Meses completos con registros"], ["Meses observados no recorte (Dashboard)", "Observed months in selection (Dashboard)", "Meses observados en la selección (panel)"], ["por mês.", "per month.", "por mes."], ["Meses observados podem incluir períodos parciais; esta média não é renda fixa garantida.", "Observed months may include partial periods; this average is not guaranteed fixed income.", "Los meses observados pueden incluir períodos parciales; este promedio no es un ingreso fijo garantizado."], ["Último cálculo confirmado: saldo inicial", "Last confirmed calculation: opening amount", "Último cálculo confirmado: importe inicial"], ["aporte mensal", "monthly contribution", "aportación mensual"], ["taxa hipotética", "hypothetical rate", "tasa hipotética"], ["Projeções nominais pela taxa informada, constante ao mês, com aportes no fim de cada mês. Não há cálculo separado de impostos, custos ou inflação. Zero é uma entrada válida; campos vazios não geram uma simulação concluída. Não há garantia de rendimento nem taxa de mercado presumida.", "Nominal projections using the provided constant monthly rate, with contributions at each month-end. Taxes, costs and inflation are not calculated separately. Zero is valid; empty fields do not produce a completed simulation. No returns are guaranteed or market rates assumed.", "Proyecciones nominales con la tasa mensual constante informada y aportaciones al final de cada mes. No se calculan por separado impuestos, costes ni inflación. Cero es válido; los campos vacíos no generan una simulación concluida. No se garantiza rentabilidad ni se presupone una tasa de mercado."], ["Reserva informada no planejamento", "Reserve provided in planning", "Reserva informada en la planificación"], ["Meta de reserva do planejamento", "Planning reserve target", "Meta de reserva de la planificación"], ["Reserva informada no Dashboard (referência separada)", "Reserve provided in Dashboard (separate reference)", "Reserva informada en el panel (referencia separada)"], ["Conferir objetivos e reserva no planejamento", "Review planning goals and reserve", "Revisar objetivos y reserva de la planificación"], ["Confira recebíveis, datas, status, dívidas e reserva antes de usar uma projeção para decidir.", "Check receivables, dates, status, debts and reserve before using a projection to decide.", "Revisa cobros, fechas, estados, deudas y reserva antes de usar una proyección para decidir."], ["Confira Objetivos e reserva de emergência em Meu Planejamento Financeiro.", "Check Goals and emergency reserve in My Financial Plan.", "Consulta Objetivos y reserva de emergencia en Mi planificación financiera."], ["Oportunidades no Simulador de Investimentos", "Opportunities in the Investment Simulator", "Oportunidades en el simulador de inversiones"], ["Etapa 38.2: cria Simulador de Investimentos e unifica poupança, aportes e oportunidades em uma única ferramenta compartilhada.", "Stage 38.2: creates the Investment Simulator and unifies savings, contributions and opportunities in one shared tool.", "Etapa 38.2: crea el simulador de inversiones y unifica ahorro, aportaciones y oportunidades en una única herramienta compartida."], ["Transfere conteúdos do Dashboard, mantém filtros e retornos e não altera dados financeiros.", "Moves Dashboard content, preserves filters and return navigation, and does not change financial data.", "Traslada contenidos del panel, conserva filtros y retornos y no modifica datos financieros."]]);
catalogue.push(...[["Base dos percentuais", "Percentage basis", "Base de los porcentajes"], ["ao mês", "per month", "al mes"]]);
function bootFinancialLanguage(catalogue, options) {
 'use strict';
 options=options||{};
 if(window.PFI18n)return window.PFI18n;
 const locales={'pt-BR':'pt-BR',en:'en-US',es:'es-ES'},key='pf_ui_language_v1';
 const normalize=value=>String(value??'').replace(/\s+/g,' ').trim();
 const bySource=new Map(),reverse={en:new Map(),es:new Map()};
 for(const row of catalogue){bySource.set(normalize(row[0]).toLowerCase(),row);for(const [i,lang]of [[1,'en'],[2,'es']])if(!reverse[lang].has(normalize(row[i]).toLowerCase()))reverse[lang].set(normalize(row[i]).toLowerCase(),row[0]);}
 let language='pt-BR',store,saveFailed=false,observer,scheduled=false,started=false;
 try{const owner=window.opener?.PFI18n?window.opener:window;store=owner.pfdLocal||owner.localStorage;const saved=options.language||window.opener?.PFI18n?.getLanguage()||store?.getItem(key);if(Object.hasOwn(locales,saved))language=saved;}catch(_){if(Object.hasOwn(locales,options.language))language=options.language;}
 const textRecords=new WeakMap(),attributeRecords=new WeakMap(),chartLabels=new WeakMap();
 let trigger,menu;
 const patterns=[
  [/^ID repetido em (\d+) linhas da análise\.$/,'ID repeated in $1 analysis rows.','ID repetido en $1 filas del análisis.'],
  [/^Ocorrências filtradas: (\d+) de (\d+) · Página (\d+) de (\d+)$/,'Filtered findings: $1 of $2 · Page $3 of $4','Incidencias filtradas: $1 de $2 · Página $3 de $4'],
  [/^Exibindo (\d+) de (\d+) padrões \(Rubrica\/Sub-Item\)\.$/,'Showing $1 of $2 rules (Category/Sub-item).','Mostrando $1 de $2 patrones (Rubro/Subelemento).'],
  [/^Variação de (.+)% no mesmo recorte de filtros\.$/,'Change of $1% with the same filters.','Variación de $1% con los mismos filtros.'],
  [/^([\d.,]+)% dos gastos filtrados\. Revise os itens antes de definir cortes\.$/,'$1% of filtered expenses. Review items before deciding cuts.','$1% de los gastos filtrados. Revisa las partidas antes de decidir recortes.'],
  [/^([\d.,]+)% da receita média mensal da mesma base\. Último mês de cada grupo de rubrica, sub-item e descrição\. Repetições não comprovam contrato fixo\. Projeção anual = mensal × 12; não soma dos pagamentos do ano\. Nenhum cadastro é alterado\.$/,'$1% of average monthly income on the same basis. Last month of each category, subcategory and description group. Repetition does not prove a fixed contract. Annual projection = monthly × 12, not the sum of yearly payments. No records are changed.','$1% de los ingresos medios mensuales de la misma base. Último mes de cada grupo de categoría, subcategoría y descripción. Las repeticiones no acreditan contrato fijo. Proyección anual = mensual × 12, no la suma de pagos del año. No se modifica ningún registro.'],
  [/^Total: (.+)\. Média calculada em (\d+) meses entre o primeiro e o último registro do recorte; meses vazios dentro desse intervalo contam\. Categorias seguem as rubricas do cadastro\.$/,'Total: $1. Average over $2 months between the first and last record in the selection; empty months within that range count. Categories follow registered categories.','Total: $1. Media de $2 meses entre el primer y último registro de la selección; cuentan los meses vacíos del intervalo. Las categorías siguen los datos registrados.'],
  [/^Média = gastos ÷ ocorrências de cada dia, incluindo dias sem gastos\. Realizado: até hoje; previsão: período inteiro\. Fim de semana: (.+)% do total\. Na base realizada, gastos e dias futuros ficam fora desta média\.$/,'Average = expenses ÷ occurrences of each weekday, including days without spending. Settled: through today; forecast: full period. Weekend: $1% of total. Future days and expenses are excluded from settled averages.','Media = gastos ÷ apariciones de cada día, incluidos días sin gastos. Liquidado: hasta hoy; previsión: período completo. Fin de semana: $1% del total. Se excluyen días y gastos futuros de la media liquidada.'],
  [/^Hipótese editável de (.+)% ao mês; padrão sem rendimento\. Aportes ao final de cada mês\. Não há garantia de retorno, nem taxa de mercado presumida\. Renda média dos meses completos com registros no recorte; meses sem registros não comprovam ausência de renda\. Não é renda fixa garantida\. Projeções não alteram objetivos, patrimônio ou lançamentos\. Compare o aporte com o superávit efetivo antes de adotá-lo\.$/,'Editable assumption of $1% per month; default excludes returns. Contributions at each month-end. No guaranteed return or assumed market rate. Average income over completed months with records; missing months do not prove no income. This is not guaranteed fixed income. Projections do not change goals, wealth or transactions. Compare contributions with actual surplus before adopting them.','Supuesto editable del $1% mensual; el valor predeterminado no incluye rendimiento. Aportaciones al final de cada mes. No hay rentabilidad garantizada ni tasa de mercado supuesta. Ingresos medios de meses completos con registros; los meses sin registros no acreditan ausencia de ingresos. No es renta fija garantizada. Las proyecciones no modifican objetivos, patrimonio ni movimientos. Compara la aportación con el superávit real antes de adoptarla.'],

  [/^Meta \((\d+) meses\)$/,'Target ($1 months)','Meta ($1 meses)'],
  [/^([+−-]?[\d.,]+) pontos percentuais$/,'$1 percentage points','$1 puntos porcentuales'],
  [/^(\d+)º trimestre$/,'Quarter $1','Trimestre $1'],
  [/^(\d+)º semestre$/,'Half-year $1','Semestre $1'],
  [/^([\d.,]+)% da receita média recebida$/,'$1% of average income received','$1% de los ingresos medios cobrados'],
  [/^([\d.,]+)% da renda média$/,'$1% of average income','$1% de los ingresos medios'],
  [/^Meta informada: (.+)$/,'Provided target: $1','Meta informada: $1'],
  
  [/^Visão de planejamento financeiro pessoal · (.+)$/,'Personal financial planning view · $1','Visión de planificación financiera personal · $1'],
  [/^([\d.,]+)% dos recebíveis em aberto estão vencidos\.$/,'$1% of outstanding receivables are overdue.','$1% de los cobros pendientes están vencidos.'],
  [/^Repetição observada em (\d+) meses$/,'Repetition observed over $1 months','Repetición observada en $1 meses'],

  [/^(.+) ultrapassou o orçamento$/,'$1 exceeded the budget','$1 superó el presupuesto'],
  [/^(.+) está próxima do limite$/,'$1 is near the limit','$1 está cerca del límite'],
  [/^Maior participação nas despesas: (.+)$/,'Largest expense share: $1','Mayor participación en gastos: $1'],
  [/^Filtrar(?: por)? (.+)$/,'Filter by $1','Filtrar por $1'],
  [/^Autofiltro: (.+)$/,'Autofilter: $1','Autofiltro: $1'],
  [/^Rubrica "(.+)" adicionada com sucesso!$/,'Category "$1" added successfully!','Categoría «$1» añadida correctamente.'],
  [/^Sub-Item "(.+)" adicionado com sucesso!$/,'Subcategory "$1" added successfully!','Subcategoría «$1» añadida correctamente.'],
  [/^Maior fonte recebida: (.+)$/,'Largest income source received: $1','Mayor fuente de ingresos cobrados: $1'],
  [/^Consulta: (.+)$/,'Query: $1','Consulta: $1'],
  [/^Versão: (V[0-9.]+)$/,'Version: $1','Versión: $1'],
  [/^Versão desta cópia: (.+)\. Versão publicada: (.+)\.$/,'This copy: $1. Published version: $2.','Versión de esta copia: $1. Versión publicada: $2.'],
  [/^Versão de distribuição (V[0-9.]+) — acesso individual\.$/,'Distribution version $1 — individual access.','Versión de distribución $1 — acceso individual.'],

  [/^Próxima entrada prevista: (.+)\.$/,'Next expected income: $1.','Próximo ingreso previsto: $1.'],
  [/^Filtro rápido: (.+)\.$/,'Quick filter: $1.','Filtro rápido: $1.'],
  [/^referência (.+)$/,'reference $1','referencia $1'],
  [/^Meta Selic: (.+?) % a\.a\.$/,'Selic target: $1 % p.a.','Meta Selic: $1 % anual'],
  [/^Poupança \(depósitos desde 04\/05\/2012\): (.+?) % no período mensal$/,'Savings (deposits since 2012-05-04): $1 % for the monthly period','Ahorro (depósitos desde 2012-05-04): $1 % en el período mensual'],
  [/^Dólar comercial venda: (.+)$/,'Commercial USD selling rate: $1','Dólar comercial venta: $1'],
  [/^(Meta Selic|Poupança \(depósitos desde 04\/05\/2012\)|Dólar comercial venda): indisponível$/,'$1: unavailable','$1: no disponible'],
  [/^Olá, (.+)!$/,'Hello, $1!','¡Hola, $1!'],
  [/^Olá!$/,'Hello!','¡Hola!'],
  [/^Saldo inicial calculado: (.+?) · Saldo final projetado: (.+?)\. Não conciliado com extrato bancário\.$/,'Calculated opening balance: $1 · Projected closing balance: $2. Not reconciled with a bank statement.','Saldo inicial calculado: $1 · Saldo final proyectado: $2. No conciliado con un extracto bancario.'],
  [/^Próximos 30 dias \((.+?) a (.+?)\), com filtros de conteúdo, independentemente do mês selecionado\.$/,'Next 30 days ($1 to $2), with content filters, regardless of the selected month.','Próximos 30 días ($1 a $2), con filtros de contenido, independientemente del mes seleccionado.'],
  [/^(\d+) selecionado\(s\) · Receitas:$/,'$1 selected · Income:','$1 seleccionado(s) · Ingresos:'],
  [/^Análise atualizada em (.+)$/,'Analysis updated on $1','Análisis actualizado el $1'],
  [/^Data inicial: (.+)$/,'Start date: $1','Fecha inicial: $1'],
  [/^Data final: (.+)$/,'End date: $1','Fecha final: $1'],
  [/^(\d+) selecionado\(s\)$/,'$1 selected','$1 seleccionado(s)'],
  [/^(\d+) selecionado\(s\) · $/,'$1 selected · ','$1 seleccionado(s) · '],
  [/^(\d+) documento\(s\) exigem atenção$/,'$1 document(s) need attention','$1 documento(s) requieren atención'],
  [/^(\d+) documento\(s\) com vencimento em (.+)\.$/,'$1 document(s) due on $2.','$1 documento(s) con vencimiento el $2.'],
  [/^(\d+) documento\(s\) com vencimento anterior a (.+)\.$/,'$1 document(s) due before $2.','$1 documento(s) con vencimiento anterior al $2.'],
  [/^Seu último backup registrado neste dispositivo foi há (\d+) dias\. É importante fazer um novo backup e guardar o arquivo em local seguro\.$/,'Your last backup on this device was $1 days ago. Create a new backup and keep the file in a safe place.','Tu última copia de seguridad en este dispositivo fue hace $1 días. Crea una nueva copia y guarda el archivo en un lugar seguro.'],
  [/^Vencimento: (.+)$/,'Due date: $1','Vencimiento: $1'],
  [/^em saídas pendentes antes da entrada prevista de$/,'in pending outflows before the expected income of','en salidas pendientes antes del ingreso previsto de'],
  [/^, em$/i,', on',', el'],
  [/^(\d+[,.]?\d*)% das receitas$/,'$1% of income','$1% de los ingresos'],
  [/^(\d+[,.]?\d*)% das despesas$/,'$1% of expenses','$1% de los gastos'],

  [/^Enviar (\d+) lançamento\(s\) para a Lixeira\?$/,'Move $1 transaction(s) to Trash?','¿Enviar $1 movimiento(s) a la papelera?'],
  [/^Excluir o lançamento ID (\d+) — (.+)\?$/,'Delete transaction ID $1 — $2?','¿Eliminar el movimiento ID $1 — $2?'],
  [/^Excluir o cadastro “(.+)”\?$/,'Delete the reference item “$1”?','¿Eliminar el registro de referencia «$1»?'],
  [/^Unificar “(.+)” com “(.+)”, preservando os lançamentos\?$/,'Merge “$1” into “$2”, preserving transactions?','¿Unificar «$1» con «$2», conservando los movimientos?'],
  [/^Gerar (\d+) lançamento\(s\) recorrente\(s\)\?$/,'Generate $1 recurring transaction(s)?','¿Generar $1 movimiento(s) recurrente(s)?'],
  [/^Período: (.+) a (.+) · Critério: data de vencimento\.$/,'Period: $1 to $2 · Based on due date.','Período: del $1 al $2 · Por fecha de vencimiento.'],
  [/^Período de referência: (.+)$/,'Reference period: $1','Período de referencia: $1'],
  [/^Período: (.+) · Critério: data de vencimento\.$/,'Period: $1 · Based on due date.','Período: $1 · Por fecha de vencimiento.'],
  [/^Emitido em (.+)$/,'Issued on $1','Emitido el $1'],
  [/^Data de emissão:?\s*(.*)$/,'Issue date: $1','Fecha de emisión: $1'],
  [/^Ver lançamentos do período \((\d+)\)$/,'View period transactions ($1)','Ver movimientos del período ($1)'],
  [/^Ver lançamentos do período anterior \((\d+)\)$/,'View previous-period transactions ($1)','Ver movimientos del período anterior ($1)'],
  [/^Mostrando (\d+) de (\d+) registros\.$/,'Showing $1 of $2 records.','Mostrando $1 de $2 registros.'],
  [/^Tabela (\d+)$/,'Table $1','Tabla $1'],
  [/^Conteúdo: (.+)$/,'Content: $1','Contenido: $1'],
  [/^Tabela: (.+)$/,'Table: $1','Tabla: $1'],
  [/^Campo: (.+)$/,'Field: $1','Campo: $1'],
  [/^Nenhum (.+) encontrado\.$/,'No $1 found.','No se encontró $1.'],
  [/^Resumo de (.+) por vencimento:$/,'Summary of $1 by due date:','Resumen de $1 por vencimiento:'],
  [/^Despesas previstas por vencimento:$/,'Planned expenses by due date:','Gastos previstos por vencimiento:'],
  [/^Despesas em aberto em (.+): (.+) em (\d+) lançamento\(s\)\.$/,'Unpaid expenses in $1: $2 across $3 transaction(s).','Gastos pendientes en $1: $2 en $3 movimiento(s).'],
  [/^Receitas a receber em (.+): (.+) em (\d+) lançamento\(s\)\.$/,'Unreceived income in $1: $2 across $3 transaction(s).','Ingresos por cobrar en $1: $2 en $3 movimiento(s).'],
  [/^Em (.+): receitas previstas de (.+), das quais (.+) estão recebidas\. Critério: período do vencimento\.$/,'In $1: planned income of $2, with $3 received. Based on the due-date period.','En $1: ingresos previstos de $2, con $3 recibidos. Según el período de vencimiento.'],
  [/^Em (.+): despesas previstas de (.+), das quais (.+) estão pagas e (.+) em aberto\.(.*)$/,'In $1: planned expenses of $2, with $3 paid and $4 unpaid.$5','En $1: gastos previstos de $2, con $3 pagados y $4 pendientes.$5'],
  [/^Maiores categorias de despesas previstas em (.+):$/,'Largest planned expense categories in $1:','Mayores categorías de gastos previstos en $1:'],
  
  [/^Filtros \((\d+)\)$/,'Filters ($1)','Filtros ($1)'],
  [/^Tipo de gráfico: (.+)$/,'Chart type: $1','Tipo de gráfico: $1']
 ];
 function canonical(value){const raw=String(value??''),n=normalize(raw).toLowerCase();return reverse.en.get(n)||reverse.es.get(n)||raw;}
 // Canonical assistant response templates: translate UI prose, preserve captured user values.
 const quickTemplates=catalogue.filter(row=>/\{\w+\}/.test(row[0])).map(row=>{
  const keys=[],parts=row[0].split(/(\{\w+\})/g),escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return {row,keys,pattern:new RegExp('^'+parts.map(part=>/^\{\w+\}$/.test(part)?(keys.push(part.slice(1,-1)),'(.+?)'):escape(part)).join('')+'$')};
 });
 function translateBase(value,target=language){
  const raw=String(value??'');if(target==='pt-BR')return raw;
  const leading=raw.match(/^\s*/)[0],trailing=raw.match(/\s*$/)[0],n=normalize(raw);if(!n)return raw;
  const index=target==='en'?1:2;
  const dated=n.match(/^([^\p{L}\p{N}]*)(Dashboard Pessoal)(\s*—\s*\d{4})$/u);if(dated)return leading+dated[1]+(target==='en'?'Personal Dashboard':'Panel personal')+dated[3]+trailing;
  let row=bySource.get(n.toLowerCase());
  if(row){let result=row[index];if(n===n.toLocaleUpperCase('pt-BR')&&/[a-zà-ÿ]/i.test(n))result=result.toLocaleUpperCase(locales[target]);return leading+result+trailing;}
  const percentageNote=n.match(/^(Base dos percentuais: média da receita efetivamente recebida nos meses do recorte \(.+?\)\.) (.+)$/);if(percentageNote)return translateBase(percentageNote[1],target)+' '+translateBase(percentageNote[2],target);
  const punctuation=n.match(/^(.+?)([.!?;,]+)$/);if(punctuation&&bySource.has(punctuation[1].trim().toLowerCase()))return leading+translateBase(punctuation[1],target)+punctuation[2]+trailing;
  if(n.endsWith(':')){const label=bySource.get(n.slice(0,-1).trim().toLowerCase());if(label)return leading+label[index]+':'+trailing;}
  // Decorative toolbar arrows and icons are kept exactly where they already were.
  const decorated=n.match(/^([^\p{L}\p{N}]*)(.*?)(\s*[▾▼▸▹▴▲△▽]?)$/u);
  if(decorated&&(row=bySource.get(decorated[2].trim().toLowerCase())))return leading+decorated[1]+row[index]+decorated[3]+trailing;
  if(n.includes('\n')||raw.includes('\n'))return raw.split('\n').map(line=>translate(line,target)).join('\n');
  for(const {row,keys,pattern}of quickTemplates){const match=n.match(pattern);if(match)return leading+row[index].replace(/\{(\w+)\}/g,(_,key)=>{const value=match[keys.indexOf(key)+1];return key==='percentual'&&['N/D','N/D — base anterior zero'].includes(value)?translateBase(value,target):value;})+trailing;}
  const isoRange=n.match(/^(\d{4}-\d{2}-\d{2}) a (\d{4}-\d{2}-\d{2})$/);if(isoRange)return leading+isoRange[1]+(target==='en'?' to ':' a ')+isoRange[2]+trailing;

  for(const [pattern,en,es]of patterns)if(pattern.test(n))return leading+n.replace(pattern,target==='en'?en:es)+trailing;

  const details=n.match(/^(Detalhar|Fluxo de caixa) (.+)$/);if(details)return leading+translateBase(details[1],target)+' '+translateBase(details[2],target)+trailing;
  const field=n.match(/^(Rubrica|Categoria|Descrição|Sub-Item|Tipo|Status|Pessoa|Conta): (.*)$/);if(field&&!n.includes('. ')&&!n.includes(' · '))return leading+translateBase(field[1],target)+': '+((['Tipo','Status','Pessoa'].includes(field[1])||field[1]==='Conta'&&/^(Todas|Todos)$/.test(field[2]))?translateBase(canonical(field[2]),target):field[2])+trailing;
  const profile=n.match(/^(Perfil|Tipo de pessoa): (.+)$/);if(profile)return leading+(profile[1]==='Perfil'?(target==='en'?'Role: ':'Perfil: '):(target==='en'?'Person type: ':'Tipo de persona: '))+translateBase(canonical(profile[2]),target)+trailing;
  const analysis=n.match(/^Modo: (.+)\. Tipo de pessoa: (.+)\. Critério: vencimento\.$/);if(analysis)return leading+(target==='en'?'Mode: ':'Modo: ')+translateBase(canonical(analysis[1]),target)+(target==='en'?'. Person type: ':'. Tipo de persona: ')+translateBase(canonical(analysis[2]),target)+(target==='en'?'. Based on due date.':'. Según fecha de vencimiento.')+trailing;
  const risk=n.match(/^Menor saldo calculado: (.+?) em (.+?)\.(?: Próxima entrada prevista: (.+?)\.)?$/);if(risk)return leading+(target==='en'?'Lowest calculated balance: ':'Saldo mínimo calculado: ')+risk[1]+(target==='en'?' on ':' el ')+risk[2]+'.'+(risk[3]?' '+translateBase('Próxima entrada prevista: '+risk[3]+'.',target):'')+trailing;
  const current=n.match(/^Recorte atual: (.+?) a (.+?) · Pessoa: (.+?)\. Os complementos acompanham os mesmos filtros do Dashboard\.$/);if(current)return leading+(target==='en'?'Current selection: ':'Selección actual: ')+current[1]+(target==='en'?' to ':' a ')+current[2]+' · '+translateBase('Pessoa: '+current[3],target)+(target==='en'?'. Additional panels follow the same Dashboard filters.':'. Los complementos siguen los mismos filtros del panel.')+trailing;
  const plan=n.match(/^Planejamento: (.+)$/);if(plan)return leading+(target==='en'?'Plan: ':'Planificación: ')+translateBase(plan[1],target)+trailing;
  const scope=n.match(/^Escopo das fichas: (.+)$/);if(scope)return leading+(target==='en'?'Record scope: ':'Ámbito de las fichas: ')+translateBase(scope[1],target)+trailing;
  for(const [pattern,en,es]of patterns)if(pattern.test(n))return leading+n.replace(pattern,target==='en'?en:es)+trailing;
  if(n.includes(' • '))return leading+n.split(' • ').map(part=>translateBase(part,target)).join(' • ')+trailing;
  if(n.includes(' · ')&&!/^Saldo inicial calculado:/.test(n))return leading+n.split(' · ').map(part=>translateBase(part,target)).join(' · ')+trailing;
  const bullets=[['• Receitas previstas:','• Planned income:','• Ingresos previstos:'],['• Despesas previstas:','• Planned expenses:','• Gastos previstos:'],['• Saldo previsto:','• Planned balance:','• Saldo previsto:'],['• Recebido:','• Received:','• Recibido:'],['• Pago:','• Paid:','• Pagado:'],['• Diferença entre recebido e pago:','• Difference between received and paid:','• Diferencia entre lo recibido y pagado:'],['• Vencidos:','• Overdue:','• Vencidos:'],['• Vencendo hoje:','• Due today:','• Con vencimiento hoy:'],['• Próximos 30 dias (após hoje):','• Next 30 days (after today):','• Próximos 30 días (después de hoy):'],['• Diferença:','• Difference:','• Diferencia:']];
  for(const row of bullets)if(n.startsWith(row[0]))return leading+row[index]+n.slice(row[0].length)+trailing;
  if(n.includes('. ')){const sentences=n.split(/(?<=\.)\s+(?=[A-ZÀ-Ý])/);if(sentences.length>1)return leading+sentences.map(part=>translateBase(part,target)).join(' ')+trailing;}
  if(n.includes('; '))return leading+n.split('; ').map(part=>translateBase(part,target)).join('; ')+trailing;
  // E05.03/02: compor somente os fragmentos estruturados das taxas, sem traduzir texto livre.
  const fixedRate=n.match(/^([\d.,]+)% (ao ano(?: \(IPCA histórico\)| \(juro real\)| \(referência; não é taxa de compra\))?)$/);
  if(fixedRate)return leading+fixedRate[1]+'% '+translateBase(fixedRate[2],target)+trailing;
  if(n.includes(' + ')&&/IPCA (histórico|não informado)/.test(n))return leading+n.split(' + ').map(part=>translateBase(part,target)).join(' + ')+trailing;
  const unavailable=n.match(/^(.*?)([Nn]ão informado)(.*)$/);if(unavailable){const prefix=unavailable[1],suffix=unavailable[3];return leading+translateBase(prefix,target)+translateBase('Não informado',target)+translateBase(suffix,target)+trailing;}
  // Only structured UI fragments around amounts/dates/counts are composed.
  // Captured values keep their original bytes; unknown prose is never word-translated.
  const tokens=n.split(/((?:(?:R\$|US\$|[$€])\s*)?[-−]?\d{1,4}(?:[.,:/–-]\d+)*(?:\s*%)?)/g);
  if(tokens.length>1){let changed=false,valid=true;const rendered=tokens.map((part,i)=>{if(i%2||!/[\p{L}]/u.test(part))return part;const next=translateBase(part,target);if(next!==part)changed=true;else if(!bySource.has(normalize(part).toLowerCase()))valid=false;return next;});if(valid&&changed)return leading+rendered.join('')+trailing;}
  return raw;
 }
 function translate(value,target=language){
  let result=translateBase(value,target);if(/^Período de referência:/.test(String(value)))result=result.replace(/(\d{2}\/\d{2}\/\d{4}) a (?=\d{2}\/)/g,target==='en'?'$1 to ':'$1 a ');if(target==='pt-BR')return result;
  if(target==='en')result=result.replace(/\b1 months\b/g,'1 month').replace(/\b1 sources\b/g,'1 source');if(target==='es')result=result.replace(/\b1 meses\b/g,'1 mes').replace(/\b1 fuentes\b/g,'1 fuente');
  const months=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  let localized=result.replace(/(\d{1,2}) de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de (\d{4})/gi,(_,day,month,year)=>new Date(Number(year),months.indexOf(month.toLowerCase()),Number(day),12).toLocaleDateString(locales[target],{day:'numeric',month:'long',year:'numeric'}));
  localized=localized.replace(/\b(janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de (\d{4})\b/gi,(_,month,year)=>new Date(Number(year),months.indexOf(month.toLowerCase()),1,12).toLocaleDateString(locales[target],{month:'long',year:'numeric'}));
  const shortMonths=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  localized=localized.replace(/^(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)(\/\d{2,4})$/i,(_,month,year)=>new Date(2026,shortMonths.indexOf(month.toLowerCase()),1,12).toLocaleDateString(locales[target],{month:'short'}).replace(/\.$/,'')+year);
  localized=localized.replace(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\. de (\d{2}|\d{4})\b/gi,(_,month,year)=>new Date(Number(year.length===2?'20'+year:year),shortMonths.indexOf(month.toLowerCase()),1,12).toLocaleDateString(locales[target],{month:'short',year:year.length===2?'2-digit':'numeric'}));
  if(target==='en'&&/^-?[\d.,]+ mil$/.test(localized.trim()))localized=localized.replace(',','.').replace(' mil','k');
  if(localized.trim()==='N/D'&&target==='en')localized=localized.replace('N/D','N/A');
  return localized;
 }
 function originalText(element){
  if(!element)return '';
  if(element.nodeType===3){const saved=textRecords.get(element);return saved&&element.data===saved.last?saved.source:element.data;}
  return element.childNodes?[...element.childNodes].map(originalText).join(''):element.textContent||'';
 }
 function uiQuestion(question){
  const text=canonical(question);if(text!==question)return text;
  const n=String(question).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if(window.PFAssistantQueries?.recognizes?.(question))return question;
  let command;
  if(/compar|previous|anterior/.test(n))command='Compare com o período anterior';
  else if(/duplicat|duplicad|repetid/.test(n))command='Há lançamentos duplicados?';
  else if(/categories|categorias|ranking/.test(n))command='Quais são as maiores categorias?';
  else if(/unpaid|to pay|por pagar|pendiente/.test(n))command='Quanto falta pagar?';
  else if(/receiv|por cobrar|a recibir/.test(n))command='Tenho receitas a receber?';
  else if(/income|revenue|ingres/.test(n))command='Quais são as receitas?';
  else if(/spent|spend|expense|gasto/.test(n))command='Quanto gastei?';
  else if(/summar|balance|resumen|saldo/.test(n))command='Faça um resumo do período';
  else if(/help|ayuda/.test(n))command='Como usar?';
  if(!command)return question;
  const category=String(question).match(/(?:in (?:the )?category|en la categoria|en la categoría)\s+(.+?)\s*[?!.]*$/i);
  return command+(category?' na categoria '+category[1]:'');
 }
 const api={getLanguage:()=>language,translate,canonical,originalText,shouldSkip:excluded,caption:chartCaption,question:uiQuestion,setLanguage,
  decorate(html){const script='<script id="pf-global-language-report">('+bootFinancialLanguage.toString()+')('+JSON.stringify(catalogue).replace(/</g,'\\u003c')+','+JSON.stringify({language,noMenu:true})+');<'+'/script>';return html.includes('id="pf-global-language-report"')?html:(()=>{const at=html.toLowerCase().lastIndexOf('</body>');return at<0?html+script:html.slice(0,at)+script+html.slice(at)})();}
 };
 window.PFI18n=api;
 function excluded(element){
  if(!element)return true;
  if(element.closest('.g-rank-row .row>span,[data-restored-point^="incomeDescription:"] b:first-child,[data-restored-point^="ranking:"] b:first-child,#compositionBars .row>span,.clean-profile-card strong'))return true;
  if(element.closest('.user')&&element.tagName!=='SMALL')return true;
  if(element.closest('[data-pf-i18n-skip]'))return true;if(element.closest('[data-pf-i18n-ui]'))return false;
  const cell=element.closest('tbody,tfoot')?element.closest('td'):null;if(cell&&!element.closest('button')){const field=cell.dataset?.autoCell;if(field&&!['tipo','status'].includes(field))return true;const table=cell.closest('table'),heading=table?.tHead?.rows?.[0]?.cells?.[cell.cellIndex];const key=normalize(canonical(originalText(heading))).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(/rubrica|categoria|subitem|sub-item|descri|cliente|fonte|conta|nome|credor|motivo|acao proposta/.test(key))return true;}

  return !!element.closest('script,style,noscript,textarea,[contenteditable="true"],[data-pf-i18n-skip],#pfLanguageMenu,#pfLanguageButton,#pf493Actions,#pfHelpMenu .pf-help-dropdown,.analysis-rubric,.pa-bars>button>span:first-child,.pa-legend>button,.pfgo-rank>strong,.pfgo-legend>button,.pf-bar-row,.pf-heat-cell,.pfce-alt,.pfce-bars,.pfce-detail tbody,.pfce-points,#pfDozeMeses,.grafico-area,svg text,.lcm-value,.lcm-valor,[data-g-item-field],[data-pf-dynamic-value]');
 }
 function applyNode(node){
  // Etapa 19: status Pago não deve virar o substantivo Pagamento por colisão PT/ES.
  const statusParent=node.parentElement;
  if(statusParent?.closest('#tabelaCorpo td[data-auto-cell="status"],#pf-auto-popup[data-pf-filter-field="status"]')&&/^(?:pagamento|pago|paid|pagado|payment)$/i.test(normalize(node.data))){
   const next=translate('Pago');if(next!==node.data){statusParent.dataset.pfceUi='true';node.data=next;}textRecords.set(node,{source:'Pago',last:next});return;
  }
  const parent=node.parentElement;if(parent?.closest?.('svg title')&&node.data.includes(' · ')){const saved=textRecords.get(node),source=saved&&node.data===saved.last?saved.source:node.data,next=chartCaption(source,!!parent.closest('[data-pf-user-series]'));if(next!==node.data)node.data=next;textRecords.set(node,{source,last:next});return;}const chartText=parent?.closest('svg text,#pfDozeMeses,.grafico-area');const chartSource=textRecords.get(node);const original=chartSource&&node.data===chartSource.last?chartSource.source:node.data;if(chartText&&/^(?:N\/D|-?[\d.,]+ mil|(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)(?:\. de |\/)\d{2,4})$/.test(original.trim())){const next=translate(original);if(next!==node.data)node.data=next;textRecords.set(node,{source:original,last:next});return;}if(parent?.closest?.('svg text')&&parent.closest('.pfpct-axis,.pfgo-donut')){const next=translate(original);if(next!==node.data)node.data=next;textRecords.set(node,{source:original,last:next});return;}if(excluded(parent)||!normalize(node.data))return;
  const option=parent.closest('option');if(option){const select=option.parentElement;if(/rubric|categor|subitem|descri|conta|account|nome|debt-select/i.test((select?.id||'')+' '+(select?.name||''))&&!/^(?:Todos?|Todas?|Todas as Rubricas|Todos os Sub[- ]Itens)$/i.test(normalize(node.data)))return;if(!option.hasAttribute('value'))option.setAttribute('value',option.value);}
  const old=textRecords.get(node),source=old&&node.data===old.last?old.source:canonical(node.data),next=translate(source);
  if(next!==node.data){parent.dataset.pfceUi='true';node.data=next;}
  textRecords.set(node,{source,last:next});
 }
 function chartCaption(value,preserveFirst=false){if(language==='pt-BR')return value;const parts=String(value).split(' · ');if(/^Filtrar (?:Evolução|Despesas por rubrica|Receitas por rubrica)/.test(parts[0]))parts[0]=translate('Filtrar')+' '+translate(parts[0].slice(8));return parts.map((part,i)=>i===0?(preserveFirst?part:translate(part)):/^(?:\d{4}-\d{2}|(?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)(?:\. de |\/)\d{2,4})$/.test(part)?translate(part):/^(?:Aumento|Diminuição|Sem alteração|Primeiro mês|Base anterior zero|Variação|N\/D)/.test(part)?translate(part):part).join(' · ');}
 function applyAttribute(element,name){
  const chartLabel=!!element.closest?.('svg')&&['title','aria-label'].includes(name);
  const fieldAttribute=element.matches?.('input,textarea')&&['placeholder','title','aria-label'].includes(name)&&!element.closest('[data-pf-i18n-skip]');
  if(excluded(element)&&!chartLabel&&!fieldAttribute)return;const value=element.getAttribute(name);if(!value)return;
  let record=attributeRecords.get(element);if(!record){record={};attributeRecords.set(element,record);}
  const previous=record[name],source=previous&&value===previous.last?previous.source:canonical(value),next=chartLabel&&source.includes(' · ')?chartCaption(source,!!element.closest('[data-pf-user-series]')):chartLabel&&element.getAttribute('role')==='button'&&!/^Filtrar /.test(source)?source:translate(source);
  if(value!==next)element.setAttribute(name,next);record[name]={source,last:next};
 }
 function observe(){observer?.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class','open','title','placeholder','aria-label']});}
 function apply(){
  scheduled=false;if(!document.body)return;observer?.disconnect();
  try{ensureMenu();document.documentElement.lang=language;const question=document.getElementById('pfIaQuestion');if(question)question.lang=language;
   const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode())applyNode(node);
   for(const element of document.querySelectorAll('[placeholder],[title],[aria-label]'))for(const name of ['placeholder','title','aria-label'])applyAttribute(element,name);
   if(trigger){const label=translate('Idioma')+' ▾';if(trigger.textContent!==label)trigger.textContent=label;}
   if(menu)for(const item of menu.querySelectorAll('[data-pf-locale]'))item.setAttribute('aria-checked',String(item.dataset.pfLocale===language));
  }finally{observe();}
 }
 function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(apply);}
 function closeMenu(focus=false){if(!menu)return;menu.hidden=true;trigger?.setAttribute('aria-expanded','false');if(focus)trigger?.focus();}
 function openMenu(){
  const currency=document.getElementById('pfCurrencyMenu');if(currency)currency.hidden=true;document.getElementById('pfCurrencyButton')?.setAttribute('aria-expanded','false');
  const other=document.getElementById('desktop-dropdown');if(other)other.hidden=true;
  const r=trigger.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(r.left,window.innerWidth-240))+'px';menu.style.top=(r.bottom+5)+'px';
  const template=document.getElementById('desktop-dropdown');if(template){const style=getComputedStyle(template);for(const property of ['backgroundColor','color','borderColor','borderRadius','boxShadow','fontFamily'])menu.style[property]=style[property];}
  menu.hidden=false;trigger.setAttribute('aria-expanded','true');menu.querySelector('[aria-checked="true"]')?.focus();
 }
 function ensureMenu(){
  if(options.noMenu)return;
  const normal=document.getElementById('pfDashboardIdentity')||document.getElementById('pfMenuTopo'),mobile=document.querySelector('#pm-app .bar'),host=normal?.getClientRects().length?normal:mobile||normal;if(!host)return;
  if(!trigger){
   trigger=document.createElement('button');trigger.id='pfLanguageButton';trigger.type='button';trigger.className='pf-menu-categoria';trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-controls','pfLanguageMenu');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('data-pf-i18n-skip','');trigger.setAttribute('data-pfce-ui','true');
   menu=document.createElement('div');menu.id='pfLanguageMenu';menu.hidden=true;menu.setAttribute('role','menu');menu.setAttribute('data-pfce-ui','true');document.body.append(menu);
   for(const [value,label]of [['pt-BR','Português (Brasil)'],['en','English'],['es','Español']]){const item=document.createElement('button');item.type='button';item.textContent=label;item.lang=value;item.dataset.pfLocale=value;item.setAttribute('role','menuitemradio');item.setAttribute('aria-checked',String(value===language));item.tabIndex=-1;item.onclick=()=>{setLanguage(value);closeMenu(true);};menu.append(item);}
   trigger.onclick=event=>{event.stopPropagation();menu.hidden?openMenu():closeMenu(true);};
   trigger.onkeydown=event=>{if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();openMenu();}};
   menu.onkeydown=event=>{const items=[...menu.querySelectorAll('button')],index=items.indexOf(document.activeElement);if(event.key==='Escape'){event.preventDefault();closeMenu(true);}else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();items[event.key==='Home'?0:event.key==='End'?items.length-1:(index+(event.key==='ArrowDown'?1:-1)+items.length)%items.length].focus();}else if(event.key==='Tab')closeMenu();};
   document.addEventListener('pointerdown',event=>{if(!menu.contains(event.target)&&!trigger.contains(event.target))closeMenu();});window.addEventListener('resize',()=>{closeMenu();schedule();});window.addEventListener('scroll',()=>closeMenu(),true);
   const style=document.createElement('style');style.id='pf-global-language-style';style.textContent='#pfLanguageButton{display:inline-flex!important;align-items:center;justify-content:center;white-space:nowrap;flex-shrink:0}#pfLanguageMenu{position:fixed;z-index:2147483000;min-width:220px;max-width:calc(100vw - 16px);padding:5px;background:#243f85;color:white;border:1px solid #7083c0;border-radius:8px;box-shadow:0 12px 30px #0f172a40}#pfLanguageMenu[hidden]{display:none!important}#pfLanguageMenu button{width:100%;display:flex;justify-content:space-between;align-items:center;min-height:44px;text-align:left;border:0;border-radius:5px;padding:10px 12px;background:transparent;color:inherit;font-family:inherit;font-size:12px;font-weight:600;line-height:1.5;cursor:pointer}#pfLanguageMenu button:hover,#pfLanguageMenu button:focus-visible{background:#ffffff20;outline:2px solid #a5b4fc;outline-offset:-2px}#pfLanguageMenu button[aria-checked="true"]:after{content:"✓";margin-left:12px}@media print{#pfLanguageButton,#pfLanguageMenu{display:none!important}}';document.head.append(style);
  }
  if(trigger.parentElement!==host){const help=host.querySelector('[data-pf-categoria="ajuda"]');if(help)help.after(trigger);else host.append(trigger);}
 }
 function syncContainer(){try{if(window.parent!==window&&window.parent?.PFI18n)window.parent.PFI18n.setLanguage(language,false);}catch(_){}}
 function setLanguage(value,persist=true){
  if(!Object.hasOwn(locales,value))return;language=value;saveFailed=false;
  if(persist&&!options.noMenu)try{store?.setItem(key,value);if(!store)saveFailed=true;}catch(_){saveFailed=true;}
  apply();if(trigger)trigger.title=saveFailed?translate('Não foi possível salvar a preferência de idioma neste navegador.'):'Português (Brasil) / English / Español';
  syncContainer();window.PFChartExplorer?.refresh?.();
  if(typeof window.CustomEvent==='function')window.dispatchEvent(new CustomEvent('pf-language-change',{detail:{language}}));
  if(typeof Chart!=='undefined')for(const chart of Object.values(Chart.instances||{}))chart.update('none');
 }
 function install(){
  if(started)return;started=true;
  for(const name of ['alert','confirm','prompt'])if(typeof window[name]==='function'){const native=window[name].bind(window);window[name]=(message,...args)=>native(translate(message),...args);}
  const selection=window.PFReportSelection;
  if(selection&&!selection.pfLanguageWrapped){selection.pfLanguageWrapped=true;const decorate=selection.decorate.bind(selection),install=selection.install.bind(selection);selection.decorate=html=>api.decorate(decorate(html));selection.install=target=>{install(target);target.eval('('+bootFinancialLanguage.toString()+')('+JSON.stringify(catalogue)+','+JSON.stringify({language,noMenu:true})+')');};}
  const core=window.PFAssistenteCore;if(core&&!core.pfLanguageWrapped){core.pfLanguageWrapped=true;const answer=core.answer.bind(core);core.answer=(question,...args)=>answer(language==='pt-BR'?question:uiQuestion(question),...args);}
  const gemini=window.PFGemini;if(gemini&&!gemini.pfLanguageWrapped){gemini.pfLanguageWrapped=true;const query=gemini.query.bind(gemini);gemini.query=args=>{if(language==='pt-BR')return query(args);const prefix=language==='en'?'Respond in English. ':'Responde en español. ';if((prefix+args.question).length>600)throw Error(translate('Reduza a pergunta para enviar no idioma selecionado.'));return query({...args,question:prefix+args.question});};}
  if(typeof Chart!=='undefined'&&typeof Chart.register==='function')Chart.register({id:'pfGlobalLanguage',beforeUpdate(chart){for(const axis of Object.values(chart.options.scales||{})){if(!axis.ticks)continue;const callback=axis.ticks.callback;if(callback&&!callback.pfLanguageWrapped){const wrapped=function(...args){const value=callback.apply(this,args);return Array.isArray(value)?value.map(v=>translate(v)):translate(value);};wrapped.pfLanguageWrapped=true;axis.ticks.callback=wrapped;}}for(const dataset of chart.data.datasets||[]){const previous=chartLabels.get(dataset),source=previous&&dataset.label===previous.last?previous.source:canonical(dataset.label);dataset.label=translate(source);chartLabels.set(dataset,{source,last:dataset.label});}}});
  const localizedValidity=new WeakSet();
  document.addEventListener('invalid',event=>{const field=event.target;if(!field?.validity||typeof field.setCustomValidity!=='function')return;const v=field.validity;if(v.customError&&!localizedValidity.has(field)){const text=translate(field.validationMessage);if(text!==field.validationMessage)field.setCustomValidity(text);return;}const message=v.valueMissing?'Preencha este campo.':v.typeMismatch&&field.type==='email'?'Informe um e-mail válido.':v.patternMismatch?'Confira o formato deste campo.':v.rangeOverflow||v.rangeUnderflow||v.stepMismatch?'O valor está fora dos limites permitidos.':'Informe um valor válido para este campo.';field.setCustomValidity(translate(message));localizedValidity.add(field);},true);
  document.addEventListener('input',event=>{const field=event.target;if(localizedValidity.has(field)){field.setCustomValidity('');localizedValidity.delete(field);}},true);
  observer=new MutationObserver(schedule);apply();syncContainer();
  try{if(window.opener?.PFI18n){const sync=()=>setLanguage(window.opener.PFI18n.getLanguage(),false);window.opener.addEventListener('pf-language-change',sync);window.addEventListener('pagehide',()=>{try{window.opener.removeEventListener('pf-language-change',sync);}catch(_){}},{once:true});}}catch(_){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
 return api;
}

catalogue.push(...[["Simulador de Renda Fixa", "Fixed Income Simulator", "Simulador de renta fija"], ["100% do CDI", "100% of CDI", "100% del CDI"], ["120% do CDI", "120% of CDI", "120% del CDI"], ["Prefixado", "Fixed rate", "Tasa fija"], ["Poupança", "Savings account", "Cuenta de ahorro"], ["CDI hipotético (% ao ano)", "Hypothetical CDI (% per year)", "CDI hipotético (% anual)"], ["Selic hipotética (% ao ano)", "Hypothetical Selic (% per year)", "Selic hipotética (% anual)"], ["Inflação IPCA hipotética (% ao ano; opcional)", "Hypothetical IPCA inflation (% per year; optional)", "Inflación IPCA hipotética (% anual; opcional)"], ["Juro real do IPCA+ (% ao ano)", "IPCA+ real interest (% per year)", "Interés real de IPCA+ (% anual)"], ["Prefixado hipotético (% ao ano)", "Hypothetical fixed rate (% per year)", "Tasa fija hipotética (% anual)"], ["Poupança hipotética (% efetivo ao ano)", "Hypothetical savings rate (% effective per year)", "Ahorro hipotético (% efectivo anual)"], ["Informe valores válidos e não negativos.", "Enter valid nonnegative values.", "Introduce valores válidos y no negativos."], ["Selecione pelo menos um cenário de renda fixa.", "Select at least one fixed income scenario.", "Selecciona al menos un escenario de renta fija."], ["Confira os valores e informe um prazo inteiro de 1 a 600 meses.", "Check the amounts and enter a whole number of months from 1 to 600.", "Revisa los importes e introduce un plazo entero de 1 a 600 meses."], ["Informe taxas anuais entre 0% e 100%.", "Enter annual rates from 0% to 100%.", "Introduce tasas anuales entre 0% y 100%."], ["Confirme as premissas antes de calcular a renda fixa.", "Confirm the assumptions before calculating fixed income.", "Confirma los supuestos antes de calcular la renta fija."], ["O cenário ultrapassa os limites de cálculo. Reduza valores, taxas ou prazo.", "The scenario exceeds the calculation limits. Reduce amounts, rates or the term.", "El escenario supera los límites de cálculo. Reduce los importes, las tasas o el plazo."], ["Premissas alteradas. Confira e confirme novamente antes de calcular.", "Assumptions changed. Review and confirm again before calculating.", "Los supuestos han cambiado. Revísalos y confírmalos de nuevo antes de calcular."], ["Compare cenários hipotéticos. Taxas futuras constantes não são cotações nem promessa de rentabilidade. Esta simulação é independente do período dos lançamentos e não grava dados financeiros.", "Compare hypothetical scenarios. Constant future rates are neither quotes nor promised returns. This simulation is independent of the transaction period and does not save financial data.", "Compara escenarios hipotéticos. Las tasas futuras constantes no son cotizaciones ni promesas de rentabilidad. Esta simulación es independiente del período de los movimientos y no guarda datos financieros."], ["Taxas da referência histórica", "Historical reference rates", "Tasas de la referencia histórica"], ["Referência fornecida: Selic 11,75% ao ano; CDI 14% ao ano; IPCA 5,48% ao ano. Não são taxas atuais confirmadas. A diferença entre Selic e CDI pode refletir datas ou premissas inconsistentes; nenhum valor foi aplicado automaticamente.", "Supplied reference: Selic 11.75% per year; CDI 14% per year; IPCA 5.48% per year. These are not confirmed current rates. The Selic/CDI difference may reflect inconsistent dates or assumptions; no value was applied automatically.", "Referencia proporcionada: Selic 11,75% anual; CDI 14% anual; IPCA 5,48% anual. No son tasas actuales confirmadas. La diferencia entre Selic y CDI puede reflejar fechas o supuestos inconsistentes; no se ha aplicado ningún valor automáticamente."], ["Valor inicial para investir (R$)", "Initial amount to invest (R$)", "Importe inicial para invertir (R$)"], ["Aporte mensal de renda fixa (R$)", "Monthly fixed income contribution (R$)", "Aportación mensual de renta fija (R$)"], ["Prazo da renda fixa (meses)", "Fixed income term (months)", "Plazo de renta fija (meses)"], ["Cenários para comparar", "Scenarios to compare", "Escenarios para comparar"], ["Premissas desta comparação", "Assumptions for this comparison", "Supuestos de esta comparación"], ["Taxas efetivas anuais constantes, convertidas em taxas mensais equivalentes. Aportes no fim de cada mês.", "Constant effective annual rates, converted into equivalent monthly rates. Contributions at the end of each month.", "Tasas efectivas anuales constantes, convertidas en tasas mensuales equivalentes. Aportaciones al final de cada mes."], ["CDI: hipótese de 252 períodos úteis iguais por ano. 120% incide sobre a taxa diária equivalente, não sobre o capital. Sem calendário real de dias úteis.", "CDI: assumption of 252 equal business periods per year. 120% applies to the equivalent daily rate, not to principal. No actual business-day calendar.", "CDI: supuesto de 252 períodos hábiles iguales al año. El 120% se aplica a la tasa diaria equivalente, no al capital. Sin calendario real de días hábiles."], ["IPCA+: composição multiplicativa da inflação com o juro real. Poupança: informe uma taxa efetiva hipotética; a regra legal de remuneração não é calculada.", "IPCA+: inflation compounded multiplicatively with real interest. Savings account: enter a hypothetical effective rate; the statutory remuneration rule is not calculated.", "IPCA+: composición multiplicativa de la inflación y el interés real. Ahorro: introduce una tasa efectiva hipotética; no se calcula la regla legal de remuneración."], ["Valores brutos: impostos, taxas e custos não descontados. Não há estimativa líquida. Não modela oscilação de preço, resgate antecipado, risco de crédito ou liquidez.", "Gross amounts: taxes, fees and costs are not deducted. No net estimate. Price fluctuations, early redemption, credit risk and liquidity are not modeled.", "Importes brutos: no se descuentan impuestos, comisiones ni costes. No hay estimación neta. No se modelan fluctuaciones de precio, rescate anticipado, riesgo de crédito ni liquidez."], ["IPCA preenchido também desconta a inflação do valor futuro para mostrar poder de compra estimado em reais de hoje. Campo vazio não significa inflação zero.", "A supplied IPCA also discounts inflation from the future value to show estimated purchasing power in today’s reais. A blank field does not mean zero inflation.", "El IPCA introducido también descuenta la inflación del valor futuro para mostrar el poder adquisitivo estimado en reales de hoy. Un campo vacío no significa inflación cero."], ["Confirmo as taxas e premissas hipotéticas para esta comparação.", "I confirm the hypothetical rates and assumptions for this comparison.", "Confirmo las tasas y los supuestos hipotéticos de esta comparación."], ["Comparar renda fixa", "Compare fixed income", "Comparar renta fija"], ["Preencha os aportes, selecione os cenários e informe as taxas necessárias. Zero deve ser digitado explicitamente.", "Enter contributions, select scenarios and provide the required rates. Zero must be entered explicitly.", "Introduce las aportaciones, selecciona los escenarios e informa las tasas necesarias. El cero debe introducirse explícitamente."], ["Comparação bruta de renda fixa", "Gross fixed income comparison", "Comparación bruta de renta fija"], ["Aporte inicial", "Initial contribution", "Aportación inicial"], ["Aporte mensal", "Monthly contribution", "Aportación mensual"], ["Taxas anuais confirmadas", "Confirmed annual rates", "Tasas anuales confirmadas"], ["Valores nominais brutos; impostos e custos não descontados.", "Gross nominal amounts; taxes and costs not deducted.", "Importes nominales brutos; no se descuentan impuestos ni costes."], ["Inflação não informada: poder de compra não estimado.", "Inflation not provided: purchasing power not estimated.", "Inflación no informada: poder adquisitivo no estimado."], ["Poder de compra estimado com inflação anual constante", "Estimated purchasing power with constant annual inflation", "Poder adquisitivo estimado con inflación anual constante"], ["Renda fixa: valores brutos estimados por mês", "Fixed income: estimated gross amounts by month", "Renta fija: importes brutos estimados por mes"], ["Taxa efetiva anual estimada", "Estimated effective annual rate", "Tasa efectiva anual estimada"], ["Total aportado", "Total contributed", "Total aportado"], ["Valor futuro bruto", "Gross future value", "Valor futuro bruto"], ["Rendimento bruto", "Gross return", "Rendimiento bruto"], ["Poder de compra estimado", "Estimated purchasing power", "Poder adquisitivo estimado"], ["Premissas confirmadas do resultado", "Confirmed result assumptions", "Supuestos confirmados del resultado"], ["Comparar os prazos de exemplo", "Compare example terms", "Comparar los plazos de ejemplo"], ["Mesmos aportes e taxas confirmados; valores futuros brutos. O prazo livre acima continua sendo o cenário principal.", "Same confirmed contributions and rates; gross future values. The custom term above remains the main scenario.", "Mismas aportaciones y tasas confirmadas; valores futuros brutos. El plazo personalizado anterior sigue siendo el escenario principal."], ["Fora do limite de cálculo", "Beyond calculation limits", "Fuera del límite de cálculo"], ["Resultados calculados com as premissas confirmadas acima. Não classificam uma alternativa como melhor: orçamento, dívidas, reserva, objetivos, liquidez e risco também precisam ser avaliados. Projeções educativas, sem garantia de resultados.", "Results use the confirmed assumptions above. They do not rank an alternative as best: budget, debts, reserves, goals, liquidity and risk must also be assessed. Educational projections without guaranteed results.", "Los resultados utilizan los supuestos confirmados anteriores. No califican una alternativa como mejor: también hay que evaluar presupuesto, deudas, reserva, objetivos, liquidez y riesgo. Proyecciones educativas sin garantía de resultados."], ["Etapa 38.3: adiciona comparação hipotética de renda fixa com taxas editáveis e confirmação das premissas.", "Stage 38.3: adds hypothetical fixed income comparisons with editable rates and assumption confirmation.", "Etapa 38.3: añade comparaciones hipotéticas de renta fija con tasas editables y confirmación de supuestos."], ["Resultados brutos, inflação opcional, prazos livres e de exemplo, gráficos selecionáveis e impressão. Não altera lançamentos nem aplica taxas históricas automaticamente.", "Gross results, optional inflation, custom and example terms, chart selection and printing. Does not change transactions or automatically apply historical rates.", "Resultados brutos, inflación opcional, plazos personalizados y de ejemplo, selección de gráficos e impresión. No modifica movimientos ni aplica tasas históricas automáticamente."]]);

catalogue.push(...[["Inflação IPCA hipotética (% ao ano; exigida no IPCA+)", "Hypothetical IPCA inflation (% per year; required for IPCA+)", "Inflación IPCA hipotética (% anual; obligatoria para IPCA+)"], ["Mês", "Month", "Mes"]]);

catalogue.push(...[["A variação mensal inclui os aportes; não representa a taxa de rentabilidade do investimento.", "Monthly change includes contributions; it does not represent the investment rate of return.", "La variación mensual incluye las aportaciones; no representa la tasa de rentabilidad de la inversión."]]);

catalogue.push(...[["Assistente de planejamento financeiro", "Financial planning assistant", "Asistente de planificación financiera"], ["Abrir assistente de planejamento", "Open planning assistant", "Abrir asistente de planificación"], ["Renda e estabilidade", "Income and stability", "Ingresos y estabilidad"], ["Despesas mensais", "Monthly expenses", "Gastos mensuales"], ["Dívidas e atrasos", "Debts and overdue payments", "Deudas y atrasos"], ["Capacidade de investimento", "Investment capacity", "Capacidad de inversión"], ["Objetivos e prazos", "Goals and time frames", "Objetivos y plazos"], ["Necessidade de liquidez", "Liquidity needs", "Necesidad de liquidez"], ["Experiência e risco", "Experience and risk", "Experiencia y riesgo"], ["Contexto adicional", "Additional context", "Contexto adicional"], ["Revisão e confirmação", "Review and confirmation", "Revisión y confirmación"], ["Estável", "Stable", "Estables"], ["Variável", "Variable", "Variables"], ["Posso precisar a qualquer momento", "I may need it at any time", "Puedo necesitarlo en cualquier momento"], ["Posso precisar antes do prazo", "I may need it before the end of the term", "Puedo necesitarlo antes del plazo"], ["Posso aguardar o prazo", "I can wait until the end of the term", "Puedo esperar hasta el plazo"], ["Alguma experiência", "Some experience", "Algo de experiencia"], ["Baixa tolerância a perdas", "Low tolerance for losses", "Baja tolerancia a pérdidas"], ["Aceito alguma oscilação", "I accept some fluctuation", "Acepto alguna fluctuación"], ["Aceito oscilações relevantes", "I accept significant fluctuations", "Acepto fluctuaciones importantes"], ["Renda líquida mensal", "Net monthly income", "Ingresos mensuales netos"], ["Renda líquida mensal (R$)", "Net monthly income (R$)", "Ingresos mensuales netos (R$)"], ["Despesas fixas sem parcelas", "Fixed expenses excluding debt installments", "Gastos fijos sin cuotas de deudas"], ["Despesas fixas sem parcelas (R$)", "Fixed expenses excluding debt installments (R$)", "Gastos fijos sin cuotas de deudas (R$)"], ["Despesas variáveis sem parcelas", "Variable expenses excluding debt installments", "Gastos variables sin cuotas de deudas"], ["Despesas variáveis sem parcelas (R$)", "Variable expenses excluding debt installments (R$)", "Gastos variables sin cuotas de deudas (R$)"], ["Capital livre inicial", "Initial unallocated capital", "Capital libre inicial"], ["Capital livre inicial (R$)", "Initial unallocated capital (R$)", "Capital libre inicial (R$)"], ["Aporte mensal disponível", "Available monthly contribution", "Aportación mensual disponible"], ["Aporte mensal disponível (R$)", "Available monthly contribution (R$)", "Aportación mensual disponible (R$)"], ["Prazo de investimento", "Investment term", "Plazo de inversión"], ["Prazo de investimento (meses)", "Investment term (months)", "Plazo de inversión (meses)"], ["Reserva atual", "Current emergency reserve", "Reserva actual"], ["Reserva atual (R$)", "Current emergency reserve (R$)", "Reserva actual (R$)"], ["Gastos essenciais mensais", "Essential monthly expenses", "Gastos esenciales mensuales"], ["Gastos essenciais mensais (R$)", "Essential monthly expenses (R$)", "Gastos esenciales mensuales (R$)"], ["Cobertura desejada da reserva", "Desired reserve coverage", "Cobertura deseada de la reserva"], ["Cobertura desejada da reserva (meses)", "Desired reserve coverage (months)", "Cobertura deseada de la reserva (meses)"], ["Estabilidade da renda", "Income stability", "Estabilidad de los ingresos"], ["Existência de dívidas", "Whether debts exist", "Existencia de deudas"], ["Experiência com investimentos", "Investment experience", "Experiencia con inversiones"], ["Tolerância a perdas", "Tolerance for losses", "Tolerancia a pérdidas"], ["Saldos, taxas, parcelas e atrasos das dívidas", "Debt balances, rates, installments and overdue payments", "Saldos, tasas, cuotas y atrasos de las deudas"], ["Objetivos, valores e prazos completos", "Complete goals, amounts and time frames", "Objetivos, importes y plazos completos"], ["Como sua renda costuma variar?", "How does your income usually vary?", "¿Cómo suelen variar tus ingresos?"], ["Você tem dívidas?", "Do you have debts?", "¿Tienes deudas?"], ["Dívida", "Debt", "Deuda"], ["Identificação da dívida (opcional)", "Debt identifier (optional)", "Identificación de la deuda (opcional)"], ["Saldo devedor", "Outstanding debt balance", "Saldo de la deuda"], ["Juros informados (% ao mês)", "Reported interest (% per month)", "Interés informado (% mensual)"], ["Existe atraso?", "Is any payment overdue?", "¿Hay atrasos?"], ["Adicionar outra dívida", "Add another debt", "Añadir otra deuda"], ["Finalidade do objetivo", "Goal purpose", "Finalidad del objetivo"], ["Valor pretendido (R$)", "Target amount (R$)", "Importe deseado (R$)"], ["Valor pretendido", "Target amount", "Importe deseado"], ["Valor já destinado ao objetivo (R$)", "Amount already allocated to the goal (R$)", "Importe ya destinado al objetivo (R$)"], ["Aporte mensal destinado ao objetivo (R$)", "Monthly contribution allocated to the goal (R$)", "Aportación mensual destinada al objetivo (R$)"], ["Prazo do objetivo (meses)", "Goal time frame (months)", "Plazo del objetivo (meses)"], ["Adicionar outro objetivo", "Add another goal", "Añadir otro objetivo"], ["Quando você pode precisar resgatar o dinheiro?", "When might you need to withdraw the money?", "¿Cuándo puedes necesitar retirar el dinero?"], ["Tolerância a perdas e oscilações", "Tolerance for losses and fluctuations", "Tolerancia a pérdidas y fluctuaciones"], ["Quantidade de dependentes (opcional)", "Number of dependents (optional)", "Número de dependientes (opcional)"], ["Grande despesa futura prevista (R$; opcional)", "Expected large future expense (R$; optional)", "Gran gasto futuro previsto (R$; opcional)"], ["Contexto adicional (opcional; até 500 caracteres)", "Additional context (optional; up to 500 characters)", "Contexto adicional (opcional; hasta 500 caracteres)"], ["Confira antes de gerar a análise", "Review before generating the analysis", "Revisa antes de generar el análisis"], ["Como deseja concluir?", "How would you like to finish?", "¿Cómo deseas finalizar?"], ["Organização financeira sem projeções", "Financial organization without projections", "Organización financiera sin proyecciones"], ["Organização e comparação hipotética de renda fixa", "Organization and hypothetical fixed income comparison", "Organización y comparación hipotética de renta fija"], ["Cenários para comparar (somente se optar por projeções)", "Scenarios to compare (only if projections are selected)", "Escenarios para comparar (solo si eliges proyecciones)"], ["Adotar taxas do simulador de renda fixa", "Adopt fixed income simulator rates", "Adoptar tasas del simulador de renta fija"], ["Confirmei minhas respostas, os dados ausentes e as premissas acima.", "I have confirmed my answers, missing data and the assumptions above.", "He confirmado mis respuestas, los datos ausentes y los supuestos anteriores."], ["Confirmar e gerar análise", "Confirm and generate analysis", "Confirmar y generar análisis"], ["Seu resumo de planejamento", "Your planning summary", "Tu resumen de planificación"], ["1. Resumo da situação", "1. Situation summary", "1. Resumen de la situación"], ["2. Objetivos e prioridades", "2. Goals and priorities", "2. Objetivos y prioridades"], ["3. Premissas usadas", "3. Assumptions used", "3. Supuestos utilizados"], ["4. Proposta de organização do dinheiro", "4. Proposed money organization", "4. Propuesta de organización del dinero"], ["5. Cenários de aportes e prazos", "5. Contribution and term scenarios", "5. Escenarios de aportaciones y plazos"], ["6. Comparação dos investimentos considerados", "6. Comparison of the investments considered", "6. Comparación de las inversiones consideradas"], ["7. Riscos, limitações e pontos a confirmar", "7. Risks, limitations and points to confirm", "7. Riesgos, limitaciones y puntos a confirmar"], ["8. Próximas ações práticas", "8. Practical next steps", "8. Próximas acciones prácticas"], ["Parcelas mensais consideradas", "Monthly installments considered", "Cuotas mensuales consideradas"], ["Total mensal considerado", "Total monthly amount considered", "Total mensual considerado"], ["Sobra mensal informada", "Reported monthly surplus", "Excedente mensual informado"], ["Saldo devedor informado", "Reported outstanding debt", "Saldo de deuda informado"], ["Cobertura atual em meses", "Current coverage in months", "Cobertura actual en meses"], ["Meta de reserva escolhida", "Chosen reserve target", "Meta de reserva elegida"], ["Diferença para a meta da reserva", "Gap to the reserve target", "Diferencia hasta la meta de reserva"], ["Dependentes informados", "Reported dependents", "Dependientes informados"], ["Despesa futura prevista", "Expected future expense", "Gasto futuro previsto"], ["Contexto informado", "Reported context", "Contexto informado"], ["Maior taxa mensal informada entre as dívidas", "Highest reported monthly debt rate", "Mayor tasa mensual informada de las deudas"], ["Parcela mensal", "Monthly installment", "Cuota mensual"], ["Valor atual destinado", "Currently allocated amount", "Importe actual destinado"], ["Aporte necessário sem rendimento", "Required contribution without returns", "Aportación necesaria sin rendimiento"], ["Aporte destinado por mês", "Monthly allocated contribution", "Aportación mensual destinada"], ["Soma dos aportes mensais dos objetivos", "Sum of monthly goal contributions", "Suma de las aportaciones mensuales a objetivos"], ["Cenários confirmados do assistente", "Assistant confirmed scenarios", "Escenarios confirmados del asistente"], ["Metade do aporte no prazo escolhido", "Half the contribution over the chosen term", "Mitad de la aportación en el plazo elegido"], ["Comparar prazos alternativos", "Compare alternative terms", "Comparar plazos alternativos"], ["Taxa anual hipotética", "Hypothetical annual rate", "Tasa anual hipotética"], ["Liquidez e resgate", "Liquidity and withdrawal", "Liquidez y rescate"], ["Risco, emissor e garantias", "Risk, issuer and guarantees", "Riesgo, emisor y garantías"], ["Impostos e custos", "Taxes and costs", "Impuestos y costes"], ["Prazo e adequação ao objetivo", "Term and suitability for the goal", "Plazo y adecuación al objetivo"], ["A confirmar na oferta e na instituição", "To confirm in the offer and with the institution", "Por confirmar en la oferta y con la institución"], ["Referências educativas", "Educational references", "Referencias educativas"], ["CVM — Defina seus objetivos", "CVM — Define your goals", "CVM — Define tus objetivos"], ["CVM — Características dos investimentos", "CVM — Investment characteristics", "CVM — Características de las inversiones"], ["Revisar respostas", "Review answers", "Revisar respuestas"], ["Confira os campos numéricos: use valores válidos e não negativos.", "Check numeric fields: enter valid nonnegative values.", "Revisa los campos numéricos: introduce valores válidos y no negativos."], ["Prazos e cobertura desejada devem ser maiores que zero.", "Terms and desired coverage must be greater than zero.", "Los plazos y la cobertura deseada deben ser mayores que cero."], ["O prazo do objetivo deve ser maior que zero.", "The goal time frame must be greater than zero.", "El plazo del objetivo debe ser mayor que cero."], ["Confirme as informações e premissas antes de gerar a análise.", "Confirm the information and assumptions before generating the analysis.", "Confirma la información y los supuestos antes de generar el análisis."], ["Abra e preencha o simulador de renda fixa antes de adotar suas taxas.", "Open and complete the fixed income simulator before adopting its rates.", "Abre y completa el simulador de renta fija antes de adoptar sus tasas."], ["A análise tem caráter educativo, não garante resultados e não substitui orientação profissional individualizada.", "This analysis is educational, does not guarantee results and does not replace individualized professional guidance.", "Este análisis es educativo, no garantiza resultados y no sustituye la orientación profesional individualizada."], ["As despesas informadas superam a renda. Revise o fluxo de caixa antes de comprometer novos aportes.", "Reported expenses exceed income. Review cash flow before committing to new contributions.", "Los gastos informados superan los ingresos. Revisa el flujo de caja antes de comprometer nuevas aportaciones."], ["O aporte desejado supera a sobra mensal informada. A projeção é hipotética e não comprova capacidade de aporte.", "The desired contribution exceeds the reported monthly surplus. The projection is hypothetical and does not establish affordability.", "La aportación deseada supera el excedente mensual informado. La proyección es hipotética y no demuestra capacidad de aportación."], ["Há atraso informado. Confira vencimentos, encargos e possibilidades de negociação antes de ampliar compromissos.", "An overdue payment was reported. Check due dates, charges and negotiation options before increasing commitments.", "Se ha informado un atraso. Revisa vencimientos, cargos y opciones de negociación antes de ampliar compromisos."], ["A reserva informada está abaixo da cobertura escolhida. Separe a necessidade de reserva dos objetivos com prazo.", "The reported reserve is below the chosen coverage. Separate reserve needs from time-bound goals.", "La reserva informada está por debajo de la cobertura elegida. Separa la necesidad de reserva de los objetivos con plazo."], ["A renda foi declarada variável. Reveja a capacidade de aporte em meses de menor receita.", "Income was declared variable. Review contribution capacity in lower-income months.", "Los ingresos se declararon variables. Revisa la capacidad de aportación en meses de menores ingresos."], ["Existe uma despesa futura relevante informada. Inclua-a no calendário antes de comprometer o capital livre.", "A significant future expense was reported. Add it to the calendar before committing unallocated capital.", "Se ha informado un gasto futuro importante. Inclúyelo en el calendario antes de comprometer el capital libre."], ["A soma dos aportes dos objetivos supera a sobra mensal informada. Revise a distribuição antes de investir.", "Total goal contributions exceed the reported monthly surplus. Review allocations before investing.", "La suma de aportaciones a objetivos supera el excedente mensual informado. Revisa la distribución antes de invertir."], ["Com gastos essenciais iguais a zero, a cobertura da reserva em meses não é calculável. Confira essa informação.", "With essential expenses equal to zero, reserve coverage in months cannot be calculated. Check that information.", "Con gastos esenciales iguales a cero, no se puede calcular la cobertura de la reserva en meses. Revisa esa información."], ["A soma dos aportes destinados aos objetivos supera o aporte mensal disponível. Não use o mesmo dinheiro duas vezes.", "Total contributions allocated to goals exceed the available monthly contribution. Do not count the same money twice.", "La suma de aportaciones a objetivos supera la aportación mensual disponible. No cuentes el mismo dinero dos veces."], ["Você marcou ausência de dívidas, mas há fichas de dívida preenchidas. Revise essa informação.", "You selected no debts, but debt details have been entered. Review that information.", "Has indicado que no hay deudas, pero hay datos de deudas introducidos. Revisa esa información."], ["Os gastos essenciais informados superam as despesas totais calculadas. Confira os valores antes de usar a cobertura da reserva.", "Reported essential expenses exceed the calculated total expenses. Check amounts before using reserve coverage.", "Los gastos esenciales informados superan los gastos totales calculados. Revisa los importes antes de utilizar la cobertura de la reserva."], ["Informe gastos fixos e variáveis sem as parcelas de dívidas. As parcelas serão somadas separadamente para evitar dupla contagem.", "Enter fixed and variable expenses excluding debt installments. Installments are added separately to avoid double counting.", "Introduce gastos fijos y variables sin las cuotas de deudas. Las cuotas se suman por separado para evitar duplicidades."], ["Preencha as dívidas que deseja considerar. Juros mensais informados não substituem o custo efetivo total do contrato.", "Enter the debts to consider. Reported monthly interest does not replace the contract’s total effective cost.", "Introduce las deudas que deseas considerar. El interés mensual informado no sustituye el coste efectivo total del contrato."], ["Informe somente capital livre, separado da reserva e dos valores já destinados aos objetivos. Estes valores não são somados automaticamente.", "Enter only unallocated capital, separate from reserves and amounts already assigned to goals. These amounts are not automatically added together.", "Introduce solo capital libre, separado de la reserva y de los importes ya destinados a objetivos. Estos importes no se suman automáticamente."], ["Separe cada objetivo e seu aporte. Valores já reservados não devem ser repetidos como capital livre ou reserva de emergência.", "Separate each goal and its contribution. Already allocated amounts must not be repeated as unallocated capital or emergency reserves.", "Separa cada objetivo y su aportación. Los importes ya reservados no deben repetirse como capital libre o reserva de emergencia."], ["Use Voltar para corrigir as respostas. Campos vazios serão sinalizados como não informados, sem presumir zero.", "Use Back to correct answers. Blank fields are marked as not provided, without assuming zero.", "Usa Volver para corregir respuestas. Los campos vacíos se indican como no informados, sin suponer cero."], ["Referência histórica: Selic 11,75%, CDI 14% e IPCA 5,48% ao ano. Não são taxas atuais confirmadas; a diferença pode refletir datas ou premissas inconsistentes. Nenhuma é preenchida automaticamente.", "Historical reference: Selic 11.75%, CDI 14% and IPCA 5.48% annually. These are not confirmed current rates; the difference may reflect inconsistent dates or assumptions. None is automatically filled in.", "Referencia histórica: Selic 11,75%, CDI 14% e IPCA 5,48% anual. No son tasas actuales confirmadas; la diferencia puede reflejar fechas o supuestos inconsistentes. Ninguna se introduce automáticamente."], ["Importa somente taxas e cenários escolhidos; não substitui renda, capital livre, aportes ou objetivos. Taxas importadas também precisam ser confirmadas.", "Imports only rates and selected scenarios; it does not replace income, unallocated capital, contributions or goals. Imported rates must also be confirmed.", "Importa solo tasas y escenarios seleccionados; no sustituye ingresos, capital libre, aportaciones ni objetivos. Las tasas importadas también deben confirmarse."], ["Projeções: taxas efetivas anuais constantes, convertidas para taxas mensais equivalentes; aportes no fim de cada mês. CDI com hipótese de 252 períodos úteis iguais; 120% sobre a taxa diária equivalente. IPCA+ composto multiplicativamente. Poupança pela taxa hipotética informada, sem fórmula legal automática.", "Constant effective annual rates converted to equivalent monthly rates; contributions at month-end. CDI assumes 252 equal business periods; 120% of the equivalent daily rate. IPCA+ compounds multiplicatively. Savings use the reported hypothetical rate, without an automatic statutory formula.", "Tasas efectivas anuales constantes convertidas en tasas mensuales equivalentes; aportaciones al final del mes. CDI supone 252 períodos hábiles iguales; 120% de la tasa diaria equivalente. IPCA+ se compone multiplicativamente. Ahorro con tasa hipotética informada, sin fórmula legal automática."], ["Resultados brutos, sem descontar impostos ou custos. IPCA informado desconta a inflação do valor futuro e é obrigatório para IPCA+. As metas são nominais; seu aporte necessário será mostrado sem rendimento e sem correção automática do valor pretendido.", "Gross results without deducting taxes or costs. Reported IPCA discounts inflation from future value and is required for IPCA+. Goals are nominal; required contributions exclude returns and automatic target adjustment.", "Resultados brutos sin descontar impuestos ni costes. El IPCA informado descuenta la inflación del valor futuro y es obligatorio para IPCA+. Las metas son nominales; las aportaciones necesarias excluyen rendimiento y ajuste automático de la meta."], ["O simulador não prevê preços de venda, liquidez, carência, garantias, riscos ou condições de resgate de ofertas reais. Confirme essas informações com a instituição.", "The simulator does not predict sale prices, liquidity, lock-up periods, guarantees, risks or withdrawal conditions of actual offers. Confirm these with the institution.", "El simulador no prevé precios de venta, liquidez, carencias, garantías, riesgos ni condiciones de rescate de ofertas reales. Confirma esa información con la institución."], ["Base: respostas declaradas nesta sessão. Não é uma auditoria do banco de lançamentos nem uma avaliação formal de perfil de investidor.", "Basis: answers declared in this session. This is neither a transaction database audit nor a formal investor profile assessment.", "Base: respuestas declaradas en esta sesión. No es una auditoría de los movimientos ni una evaluación formal del perfil del inversor."], ["Não foi identificado um alerta pelas regras e respostas disponíveis. Isso não confirma que a situação esteja completa ou sem riscos.", "No alert was identified by the available rules and answers. This does not confirm the situation is complete or risk-free.", "No se ha identificado una alerta con las reglas y respuestas disponibles. Esto no confirma que la situación esté completa ni libre de riesgos."], ["Critério: maior taxa mensal declarada entre as dívidas listadas. Confira custo efetivo total, encargos e condições antes de decidir por quitação ou renegociação.", "Criterion: highest declared monthly rate among listed debts. Check total effective cost, charges and terms before deciding on repayment or renegotiation.", "Criterio: mayor tasa mensual declarada entre las deudas listadas. Revisa coste efectivo total, cargos y condiciones antes de decidir la amortización o renegociación."], ["Não há dívidas declaradas para comparar.", "There are no declared debts to compare.", "No hay deudas declaradas para comparar."], ["Sem taxas completas de dívidas, não é possível comparar seu custo financeiro.", "Without complete debt rates, their financial cost cannot be compared.", "Sin tasas completas de las deudas, no se puede comparar su coste financiero."], ["Cadastre seus objetivos e prazos para separar o dinheiro por finalidade.", "Enter goals and time frames to separate money by purpose.", "Introduce objetivos y plazos para separar el dinero por finalidad."], ["Despesas totais = fixas + variáveis + parcelas declaradas. Fixas e variáveis foram solicitadas sem parcelas para evitar dupla contagem. Campo vazio não equivale a zero. A sobra depende de todos esses valores.", "Total expenses = fixed + variable + declared installments. Fixed and variable expenses exclude installments to avoid double counting. A blank field is not zero. Surplus depends on all these amounts.", "Gastos totales = fijos + variables + cuotas declaradas. Los gastos fijos y variables excluyen cuotas para evitar duplicidades. Un campo vacío no equivale a cero. El excedente depende de todos estos importes."], ["Capital livre, reserva atual e valores dos objetivos são referências separadas. Não foram somados como uma carteira disponível. A cobertura desejada da reserva foi escolhida pelo usuário, sem meta presumida.", "Unallocated capital, current reserve and goal amounts are separate references. They were not added as an available portfolio. Desired reserve coverage was chosen by the user, without an assumed target.", "El capital libre, la reserva actual y los importes de objetivos son referencias separadas. No se han sumado como cartera disponible. El usuario eligió la cobertura de reserva, sin meta supuesta."], ["Objetivos: valores nominais; aporte necessário = diferença positiva entre meta e valor atual dividida pelo prazo, sem rendimento. Os cenários de aporte são alternativas e não devem ser somados como investimentos simultâneos.", "Goals are nominal; required contribution = positive gap between target and current amount divided by term, without returns. Contribution scenarios are alternatives and must not be added as simultaneous investments.", "Las metas son nominales; aportación necesaria = diferencia positiva entre meta e importe actual dividida por plazo, sin rendimiento. Los escenarios son alternativas y no deben sumarse como inversiones simultáneas."], ["Taxas efetivas anuais constantes, aportes mensais no fim do mês. CDI: 252 períodos úteis iguais por ano; 120% sobre a taxa diária equivalente. IPCA+: inflação composta com juro real. Poupança: taxa efetiva hipotética informada. Sem calendário real ou fórmula legal da poupança.", "Constant effective annual rates and monthly contributions at month-end. CDI: 252 equal business periods annually; 120% of the equivalent daily rate. IPCA+: inflation compounded with real interest. Savings: reported hypothetical effective rate. No actual calendar or statutory savings formula.", "Tasas efectivas anuales constantes y aportaciones al final del mes. CDI: 252 períodos hábiles iguales al año; 120% de la tasa diaria equivalente. IPCA+: inflación compuesta con interés real. Ahorro: tasa efectiva hipotética informada. Sin calendario real ni fórmula legal de ahorro."], ["Resultados brutos: impostos e custos não descontados. Inflação informada deflaciona o valor futuro. Sem inflação informada, o poder de compra não é estimado.", "Gross results: taxes and costs not deducted. Reported inflation deflates future value. Without inflation, purchasing power is not estimated.", "Resultados brutos: impuestos y costes no descontados. La inflación informada deflacta el valor futuro. Sin inflación informada, no se estima el poder adquisitivo."], ["Você escolheu organização financeira sem projeções. Nenhuma taxa ou rentabilidade foi presumida.", "You selected financial organization without projections. No rate or return was assumed.", "Has elegido organización financiera sin proyecciones. No se ha supuesto ninguna tasa ni rentabilidad."], ["Concilie renda, despesas e parcelas antes de definir o aporte. Quando a sobra não está calculável, complete os dados antes de comprometer novos valores.", "Reconcile income, expenses and installments before setting contributions. When surplus cannot be calculated, complete the data before committing new amounts.", "Concilia ingresos, gastos y cuotas antes de definir aportaciones. Si no se puede calcular el excedente, completa los datos antes de comprometer nuevos importes."], ["Mantenha a reserva separada do capital dos objetivos. A necessidade de usar o dinheiro deve orientar a verificação de liquidez e de risco.", "Keep reserves separate from goal capital. The need to use the money should guide checks of liquidity and risk.", "Mantén la reserva separada del capital de los objetivos. La necesidad de utilizar el dinero debe orientar la verificación de liquidez y riesgo."], ["Defina um aporte próprio para cada objetivo e confira a soma contra a capacidade mensal. Não atribua o aporte total a vários objetivos ao mesmo tempo.", "Set a separate contribution for each goal and check the sum against monthly capacity. Do not assign the total contribution to several goals at once.", "Define una aportación propia para cada objetivo y compara la suma con la capacidad mensual. No asignes la aportación total a varios objetivos a la vez."], ["Não há distribuição automática do seu dinheiro nem escolha de uma aplicação para todos os objetivos.", "There is no automatic allocation of your money or selection of one investment for all goals.", "No hay distribución automática del dinero ni selección de una inversión para todos los objetivos."], ["Os valores abaixo usam somente o capital livre e os aportes confirmados. Reserva e valores já destinados aos objetivos não foram incluídos.", "The amounts below use only unallocated capital and confirmed contributions. Reserves and amounts already allocated to goals are excluded.", "Los importes siguientes utilizan solo capital libre y aportaciones confirmadas. No incluyen reserva ni importes ya destinados a objetivos."], ["Para simular, volte à revisão, escolha a comparação e informe capital, aporte, prazo e taxas dos cenários selecionados.", "To simulate, return to review, select comparison and enter capital, contribution, term and rates for selected scenarios.", "Para simular, vuelve a la revisión, elige la comparación e introduce capital, aportación, plazo y tasas de los escenarios seleccionados."], ["Rendimento projetado não determina a melhor alternativa. As condições das ofertas não foram informadas; os pontos abaixo precisam de confirmação antes de avaliar adequação.", "Projected return does not determine the best alternative. Offer conditions were not provided; confirm the points below before assessing suitability.", "El rendimiento proyectado no determina la mejor alternativa. No se han informado condiciones de las ofertas; confirma los puntos siguientes antes de evaluar adecuación."], ["Este questionário registra sua experiência e tolerância declaradas; não determina um perfil formal nem autoriza operações financeiras.", "This questionnaire records your declared experience and tolerance; it does not determine a formal profile or authorize financial transactions.", "Este cuestionario registra tu experiencia y tolerancia declaradas; no determina un perfil formal ni autoriza operaciones financieras."], ["Taxas podem mudar; preços e condições de resgate não foram modelados. Projeções não garantem retorno, segurança ou disponibilidade. Não houve análise de contratos, ofertas, impostos individuais ou custo efetivo total das dívidas.", "Rates can change; prices and withdrawal terms were not modeled. Projections do not guarantee returns, safety or availability. Contracts, offers, individual taxes and total effective debt costs were not analyzed.", "Las tasas pueden cambiar; no se han modelado precios ni condiciones de rescate. Las proyecciones no garantizan rendimiento, seguridad ni disponibilidad. No se han analizado contratos, ofertas, impuestos individuales ni costes efectivos totales de las deudas."], ["Os campos principais foram informados; sua exatidão e as condições dos produtos ainda precisam ser verificadas.", "The main fields were provided; their accuracy and product conditions still need verification.", "Se han informado los campos principales; aún deben verificarse su exactitud y las condiciones de los productos."], ["Confira as informações declaradas com os extratos e contratos.", "Check declared information against statements and contracts.", "Contrasta la información declarada con extractos y contratos."], ["Revise primeiro os alertas e as inconsistências indicadas neste resumo.", "Review the alerts and inconsistencies in this summary first.", "Revisa primero las alertas e inconsistencias de este resumen."], ["Complete objetivos, prazos e aportes separados e confira a soma mensal.", "Complete goals, terms and separate contributions, and check the monthly total.", "Completa objetivos, plazos y aportaciones separadas y revisa la suma mensual."], ["Verifique liquidez, prazo, risco, impostos, custos e condições de resgate de cada oferta com a instituição.", "Verify liquidity, term, risk, taxes, costs and withdrawal conditions of each offer with the institution.", "Verifica con la institución liquidez, plazo, riesgo, impuestos, costes y condiciones de rescate de cada oferta."], ["Reveja o plano quando renda, despesas, objetivos ou taxas mudarem.", "Review the plan when income, expenses, goals or rates change.", "Revisa el plan cuando cambien ingresos, gastos, objetivos o tasas."], ["Assistente guiado local. As respostas ficam apenas nesta sessão e não são enviadas à IA online nem gravadas nas fichas. O assistente Gemini do cabeçalho permanece disponível separadamente.", "Local guided assistant. Answers stay in this session and are not sent to online AI or saved in records. The Gemini assistant in the header remains separately available.", "Asistente guiado local. Las respuestas permanecen en esta sesión y no se envían a la IA en línea ni se guardan en fichas. El asistente Gemini de la cabecera sigue disponible por separado."], ["Não informe senhas, números de cartão, documentos de identidade ou outros dados sensíveis.", "Do not enter passwords, card numbers, identity documents or other sensitive data.", "No introduzcas contraseñas, números de tarjeta, documentos de identidad ni otros datos sensibles."], ["Responda o que souber. Campos vazios permanecem não informados; zero deve ser digitado explicitamente.", "Answer what you know. Blank fields remain not provided; zero must be entered explicitly.", "Responde lo que sepas. Los campos vacíos permanecen no informados; el cero debe introducirse explícitamente."], ["Etapa 38.4: assistente guiado local de planejamento com perguntas por etapas e confirmação das premissas.", "Stage 38.4: local guided planning assistant with staged questions and assumption confirmation.", "Etapa 38.4: asistente guiado local de planificación con preguntas por etapas y confirmación de supuestos."], ["Resumo educativo em oito partes, cenários com o cálculo aprovado, impressão e idiomas. Respostas da sessão, sem envio à IA nem alteração de lançamentos ou fichas.", "Eight-part educational summary, scenarios using the approved calculation, printing and languages. Session answers without sending to AI or changing transactions or records.", "Resumen educativo en ocho partes, escenarios con el cálculo aprobado, impresión e idiomas. Respuestas de la sesión sin envío a la IA ni modificación de movimientos o fichas."]]);

catalogue.push(...[["Valor futuro bruto com metade do aporte", "Gross future value with half the contribution", "Valor futuro bruto con la mitad de la aportación"], ["Há objetivo cujo aporte destinado não alcança a meta no prazo, no cenário sem rendimento. Compare os aportes na tabela de objetivos.", "An allocated goal contribution does not reach its target by the deadline in the no-return scenario. Compare contributions in the goals table.", "Hay una aportación a objetivo que no alcanza la meta en el plazo en el escenario sin rendimiento. Compara las aportaciones en la tabla de objetivos."]]);

catalogue.push(...[["Iniciante", "Beginner", "Principiante"], ["Experiente", "Experienced", "Experimentado"], ["Alternativa", "Alternative", "Alternativa"], ["Passo", "Step", "Paso"]]);

catalogue.push(...[["Sugestões de descrição, rubrica e subitem", "Description, category and subcategory suggestions", "Sugerencias de descripción, categoría y subcategoría"], ["Ao digitar pelo menos duas letras, consulte descrições já usadas. Escolher uma descrição preenche somente esse campo; confira depois a rubrica e o subitem.", "Type at least two letters to find previously used descriptions. Choosing a description fills only that field; check the category and subcategory afterwards.", "Escriba al menos dos letras para consultar descripciones ya utilizadas. Elegir una descripción solo rellena ese campo; revise después la categoría y subcategoría."], ["Buscar descrições", "Find descriptions", "Buscar descripciones"], ["Descrições do histórico", "Descriptions from history", "Descripciones del historial"], ["Nenhuma descrição semelhante encontrada. Você pode manter ou escrever uma nova descrição.", "No similar description found. You can keep or write a new description.", "No se encontró ninguna descripción similar. Puede mantener o escribir una descripción nueva."], ["Ocorrências no histórico:", "Occurrences in history:", "Ocurrencias en el historial:"], ["Semelhança aproximada; confira o texto.", "Approximate match; check the text.", "Coincidencia aproximada; revise el texto."], ["Texto já utilizado; confira antes de usar.", "Previously used text; check before using.", "Texto ya utilizado; revise antes de usar."], ["Usar descrição", "Use description", "Usar descripción"], ["Há outras descrições. Digite mais letras para refinar a busca.", "There are more descriptions. Type more letters to refine the search.", "Hay más descripciones. Escriba más letras para refinar la búsqueda."], ["As descrições vêm do histórico. Nada será substituído sem sua escolha.", "Descriptions come from history. Nothing will be replaced without your choice.", "Las descripciones proceden del historial. No se sustituirá nada sin su elección."], ["Descrição preenchida no rascunho. Rubrica e subitem não foram alterados. Confira os dados antes de salvar.", "Description filled in the draft. Category and subcategory were not changed. Check the data before saving.", "Descripción rellenada en el borrador. No se modificaron la categoría ni la subcategoría. Revise los datos antes de guardar."], ["Edite a descrição no campo original. Nada foi salvo.", "Edit the description in the original field. Nothing was saved.", "Edite la descripción en el campo original. No se guardó nada."], ["IA-04 revisão 02: sugestões de descrições já cadastradas durante a digitação, com busca aproximada e escolha explícita.", "IA-04 revision 02: suggestions of previously entered descriptions while typing, with approximate search and explicit choice.", "IA-04 revisión 02: sugerencias de descripciones ya registradas al escribir, con búsqueda aproximada y elección explícita."], ["Descrição é preenchida separadamente de rubrica e subitem, sem gravação automática nem alteração do histórico.", "Description is filled separately from category and subcategory, without automatic saving or changes to history.", "La descripción se rellena por separado de la categoría y subcategoría, sin guardado automático ni cambios en el historial."]]);

catalogue.push(...[["Análise automática do período", "Automatic period analysis", "Análisis automático del período"], ["Incluir análise automática do período", "Include automatic period analysis", "Incluir análisis automático del período"], ["Atualizando a análise automática do relatório.", "Updating the automatic report analysis.", "Actualizando el análisis automático del informe."], ["Apuração realizada até:", "Realized figures through:", "Cifras realizadas hasta:"], ["Até três rubricas por tipo, ordenadas pelo maior valor absoluto entre os dois períodos. A participação usa somente o total filtrado do mesmo tipo, sem misturar receitas e despesas.", "Up to three categories per type, ranked by the largest absolute amount across the two periods. Shares use only the filtered total of the same type, without mixing income and expenses.", "Hasta tres categorías por tipo, ordenadas por el mayor importe absoluto entre los dos períodos. La participación utiliza solo el total filtrado del mismo tipo, sin mezclar ingresos y gastos."], ["Aumento registrado de", "Recorded increase of", "Aumento registrado de"], ["Base: valores realizados, com os mesmos filtros e critérios de data e liquidação do relatório.", "Basis: realized amounts, using the same filters and date and settlement criteria as the report.", "Base: importes realizados, con los mismos filtros y criterios de fecha y liquidación del informe."], ["Comentários locais e determinísticos sobre os lançamentos deste relatório. Não são recomendações de investimento.", "Local deterministic comments on the transactions in this report. They are not investment recommendations.", "Comentarios locales y deterministas sobre los movimientos de este informe. No son recomendaciones de inversión."], ["Comparação com o período anterior", "Comparison with the previous period", "Comparación con el período anterior"], ["Comparação indisponível: faltam registros realizados em um dos intervalos ou há datas incompatíveis. Não se presume um período completo sem registros como zero.", "Comparison unavailable: one interval lacks realized records or dates are incompatible. A full period without records is not assumed to be zero.", "Comparación no disponible: faltan registros realizados en uno de los intervalos o hay fechas incompatibles. Un período completo sin registros no se supone igual a cero."], ["Concentração e comparação das despesas por rubrica", "Expense concentration and comparison by category", "Concentración y comparación de gastos por categoría"], ["Concentração e comparação das receitas por rubrica", "Income concentration and comparison by category", "Concentración y comparación de ingresos por categoría"], ["Diferença em valor", "Amount difference", "Diferencia en importe"], ["Diminuição registrada de", "Recorded decrease of", "Disminución registrada de"], ["Estes comentários comparam somente realizados. O quadro de planejamento mantém a base selecionada na página e pode incluir pendências.", "These comments compare only realized amounts. The planning table retains the basis selected on the page and may include pending transactions.", "Estos comentarios comparan solo importes realizados. La tabla de planificación mantiene la base elegida en la página y puede incluir movimientos pendientes."], ["Há liquidações com data futura incluídas pelo critério da página de origem. Confira as datas; a comparação automática foi suspensa.", "Future-dated settlements are included by the source page criteria. Check the dates; automatic comparison has been suspended.", "Los criterios de la página de origen incluyen liquidaciones con fecha futura. Revise las fechas; se ha suspendido la comparación automática."], ["Maior rubrica de despesas no recorte:", "Largest expense category in this selection:", "Mayor categoría de gastos de esta selección:"], ["Maior rubrica de receitas no recorte:", "Largest income category in this selection:", "Mayor categoría de ingresos de esta selección:"], ["Menor movimento líquido entre os meses com registros no recorte:", "Lowest net movement among months with records in this selection:", "Menor movimiento neto entre los meses con registros de esta selección:"], ["Meses sem registros não são presumidos como zero; meses parciais não equivalem a meses completos.", "Months without records are not assumed to be zero; partial months do not equal full months.", "Los meses sin registros no se suponen iguales a cero; los meses parciales no equivalen a meses completos."], ["Movimento líquido registrado igual a zero:", "Recorded net movement equals zero:", "Movimiento neto registrado igual a cero:"], ["Movimento líquido registrado negativo:", "Negative recorded net movement:", "Movimiento neto registrado negativo:"], ["Movimento líquido registrado positivo:", "Positive recorded net movement:", "Movimiento neto registrado positivo:"], ["Não foi possível calcular os comentários com segurança. Os demais dados do relatório permanecem disponíveis.", "The comments could not be calculated reliably. The other report data remain available.", "No se pudieron calcular los comentarios con seguridad. Los demás datos del informe siguen disponibles."], ["Não há lançamentos realizados para comentar neste recorte. Isso não comprova ausência de movimentação fora dos registros carregados.", "There are no realized transactions to comment on in this selection. This does not prove there was no movement beyond the loaded records.", "No hay movimientos realizados para comentar en esta selección. Esto no demuestra ausencia de movimientos fuera de los registros cargados."], ["Os comentários descrevem o recorte filtrado, não toda a vida financeira. A ausência de registros não confirma ausência de receitas ou despesas. Confira o período, as classificações e a completude da fonte.", "The comments describe the filtered selection, not the entire financial situation. Missing records do not confirm the absence of income or expenses. Check the period, classifications and source completeness.", "Los comentarios describen la selección filtrada, no toda la situación financiera. La ausencia de registros no confirma ausencia de ingresos o gastos. Revise el período, las clasificaciones y la integridad de la fuente."], ["Parcela do total filtrado deste tipo:", "Share of the filtered total of this type:", "Parte del total filtrado de este tipo:"], ["Participação no total do tipo", "Share of total by type", "Participación en el total del tipo"], ["Período anterior considerado:", "Previous period considered:", "Período anterior considerado:"], ["Período considerado:", "Period considered:", "Período considerado:"], ["Período em andamento: o intervalo anterior é ajustado ao mesmo tempo decorrido até hoje.", "Period in progress: the previous interval is adjusted to the same elapsed time through today.", "Período en curso: el intervalo anterior se ajusta al mismo tiempo transcurrido hasta hoy."], ["Registros realizados sem data de pagamento válida usam o vencimento conforme a página de origem:", "Realized records without a valid payment date use the due date according to the source page:", "Los registros realizados sin fecha de pago válida utilizan el vencimiento según la página de origen:"], ["Resultado após os aportes; não representa saldo bancário conciliado.", "Result after contributions; it does not represent a reconciled bank balance.", "Resultado después de las aportaciones; no representa un saldo bancario conciliado."], ["Sem alteração registrada:", "No recorded change:", "Sin cambios registrados:"], ["Variação percentual", "Percentage change", "Variación porcentual"], ["N/A: percentual não calculável sem comparação disponível e base anterior positiva. Diferenças em valor permanecem visíveis quando há registros comparáveis.", "N/A: percentage cannot be calculated without an available comparison and a positive previous baseline. Amount differences remain visible when comparable records exist.", "N/A: el porcentaje no se puede calcular sin comparación disponible y una base anterior positiva. Las diferencias en importe siguen visibles cuando hay registros comparables."], ["Sem registros realizados deste tipo no recorte.", "No realized records of this type in the selection.", "Sin registros realizados de este tipo en la selección."], ["IA-05: análise automática opcional nos relatórios existentes, com comparações e participação por rubrica.", "IA-05: optional automatic analysis in existing reports, with comparisons and shares by category.", "IA-05: análisis automático opcional en los informes existentes, con comparaciones y participación por categoría."], ["Comentários locais respeitam filtros e critérios do relatório; opção incluir ou ocultar na prévia, PDF e impressão.", "Local comments respect report filters and criteria; include or hide them in the preview, PDF and printout.", "Los comentarios locales respetan los filtros y criterios del informe; se pueden incluir u ocultar en la vista previa, PDF e impresión."]]);

catalogue.push(...[["Registros:", "Records:", "Registros:"], ["N/A", "N/A", "N/A"]]);
catalogue.push(...[["Receitas realizadas", "Realized income", "Ingresos realizados"], ["Atual", "Current", "Actual"], ["Anterior", "Previous", "Anterior"], ["Trimestre atual", "Current quarter", "Trimestre actual"], ["Semestre atual", "Current half-year", "Semestre actual"], ["Ano atual", "Current year", "Año actual"], ["Personalizado", "Custom", "Personalizado"], ["Liquidadas", "Settled", "Liquidadas"], ["Pendentes", "Pending", "Pendientes"], ["Vencidas", "Overdue", "Vencidas"]]);
catalogue.push(...[["Maximizar assistente", "Maximize assistant", "Maximizar asistente"], ["Restaurar assistente", "Restore assistant", "Restaurar asistente"], ["Área de consultas e respostas", "Questions and answers area", "Área de consultas y respuestas"], ["IA-06.1: janela do assistente ampliada, com maximizar/restaurar e área central de rolagem.", "IA-06.1: wider assistant window, with maximize/restore and a central scrolling area.", "IA-06.1: ventana ampliada del asistente, con maximizar/restaurar y área central de desplazamiento."], ["Preserva conversa, filtros, consentimento e consultas existentes; adapta o layout à área visível e ao teclado móvel.", "Preserves the conversation, filters, consent and existing queries; adapts the layout to the visible area and mobile keyboard.", "Conserva la conversación, filtros, consentimiento y consultas existentes; adapta el diseño al área visible y al teclado móvil."]]);

catalogue.push(...[["Privacidade do assistente", "Assistant privacy", "Privacidad del asistente"], ["Gemini autorizado", "Gemini authorized", "Gemini autorizado"], ["Gemini não autorizado", "Gemini not authorized", "Gemini no autorizado"], ["Revogar autorização", "Revoke authorization", "Revocar autorización"], ["Privacidade e limites", "Privacy and limits", "Privacidad y límites"], ["Revogar bloqueia novos envios e interrompe a espera pela resposta. Dados já enviados ao provedor não podem ser recolhidos por este botão.", "Revoking blocks new submissions and stops waiting for the response. Data already sent to the provider cannot be recalled by this button.", "Revocar bloquea nuevos envíos y detiene la espera de la respuesta. Los datos ya enviados al proveedor no pueden recuperarse con este botón."], ["IA-06.2: avisos compactos do assistente com termos completos acessíveis e autorização explícita.", "IA-06.2: compact assistant notices with accessible full terms and explicit authorization.", "IA-06.2: avisos compactos del asistente con términos completos accesibles y autorización explícita."], ["Revogação bloqueia novos envios e cancela a espera; cálculo local, dados enviados e escopo de consentimento preservados.", "Revocation blocks new submissions and cancels waiting; local calculation, submitted data and consent scope are preserved.", "La revocación bloquea nuevos envíos y cancela la espera; se conservan el cálculo local, los datos enviados y el alcance del consentimiento."]]);

catalogue.push(...[["Consultas rápidas locais", "Quick local queries", "Consultas rápidas locales"], ["Consultas rápidas com Gemini", "Quick Gemini queries", "Consultas rápidas con Gemini"], ["Os cards preparam perguntas sobre o resumo autorizado. Clique em Enviar para consultar; nada é enviado ao selecionar.", "Cards prepare questions about the authorized summary. Click Send to query; selecting a card sends nothing.", "Las tarjetas preparan preguntas sobre el resumen autorizado. Pulsa Enviar para consultar; al seleccionar no se envía nada."], ["Os cards preparam consultas calculadas neste navegador. Clique em Enviar para consultar, sem IA externa.", "Cards prepare queries calculated in this browser. Click Send to query, without external AI.", "Las tarjetas preparan consultas calculadas en este navegador. Pulsa Enviar para consultar, sin IA externa."], ["Receitas, despesas e saldo por vencimento.", "Income, expenses and balance by due date.", "Ingresos, gastos y saldo por vencimiento."], ["Despesas previstas, pagas e em aberto.", "Planned, paid and unpaid expenses.", "Gastos previstos, pagados y pendientes."], ["Compare despesas com o período anterior.", "Compare expenses with the previous period.", "Compara gastos con el período anterior."], ["Consultar receitas", "Check income", "Consultar ingresos"], ["Receitas previstas, recebidas e a receber.", "Planned, received and unreceived income.", "Ingresos previstos, cobrados y por cobrar."], ["Quais são as receitas do período?", "What is the income for the period?", "¿Cuáles son los ingresos del período?"], ["Maiores rubricas de despesas do período.", "Largest expense categories in the period.", "Mayores categorías de gastos del período."], ["Valores a pagar", "Unpaid amounts", "Importes por pagar"], ["Despesas ainda em aberto no período.", "Expenses still unpaid in the period.", "Gastos aún pendientes del período."], ["Valores a receber", "Unreceived amounts", "Importes por cobrar"], ["Receitas ainda não recebidas no período.", "Income not yet received in the period.", "Ingresos aún no cobrados del período."], ["Possíveis duplicidades", "Possible duplicates", "Posibles duplicados"], ["Confira sem alterar registros automaticamente.", "Review without changing records automatically.", "Revisa sin modificar registros automáticamente."], ["Há lançamentos duplicados?", "Are there duplicate transactions?", "¿Hay movimientos duplicados?"], ["Diferença entre receitas e despesas previstas.", "Difference between planned income and expenses.", "Diferencia entre ingresos y gastos previstos."], ["Qual é o saldo previsto?", "What is the planned balance?", "¿Cuál es el saldo previsto?"], ["Maiores despesas", "Largest expenses", "Mayores gastos"], ["Até cinco lançamentos de maior valor.", "Up to five highest-value transactions.", "Hasta cinco movimientos de mayor importe."], ["Quais são as cinco maiores despesas?", "What are the five largest expenses?", "¿Cuáles son los cinco mayores gastos?"], ["Variações por rubrica", "Changes by category", "Variaciones por categoría"], ["Compare receitas e despesas separadamente.", "Compare income and expenses separately.", "Compara ingresos y gastos por separado."], ["Mostre as variações por rubrica", "Show changes by category", "Muestra las variaciones por categoría"], ["Meses com saldo negativo", "Months with negative balance", "Meses con saldo negativo"], ["Meses com registros; sem presumir dados ausentes.", "Months with records; no assumptions about missing data.", "Meses con registros; sin presuponer datos ausentes."], ["Quais meses tiveram saldo negativo?", "Which months had a negative balance?", "¿Qué meses tuvieron saldo negativo?"], ["Evolução anual", "Annual evolution", "Evolución anual"], ["Receitas, despesas e saldo mês a mês.", "Income, expenses and balance month by month.", "Ingresos, gastos y saldo mes a mes."], ["Mostre a evolução anual", "Show annual evolution", "Muestra la evolución anual"], ["Simular economia", "Simulate savings", "Simular ahorro"], ["Cenário de redução de despesas, sem rendimento.", "Expense reduction scenario, without returns.", "Escenario de reducción de gastos, sin rendimiento."], ["Simule uma redução de 10% nas despesas do período", "Simulate a 10% reduction in period expenses", "Simula una reducción del 10% en los gastos del período"], ["Diagnóstico financeiro", "Financial diagnosis", "Diagnóstico financiero"], ["Interprete os totais autorizados do período.", "Interpret the authorized period totals.", "Interpreta los totales autorizados del período."], ["Analisar comportamento de gastos", "Analyze spending behavior", "Analizar el comportamiento de gastos"], ["Avalie despesas e comparação disponível.", "Assess expenses and the available comparison.", "Evalúa gastos y la comparación disponible."], ["Avaliar comprometimento da renda", "Assess income commitments", "Evaluar el compromiso de ingresos"], ["Relacione despesas e receitas previstas.", "Relate planned expenses to income.", "Relaciona gastos e ingresos previstos."], ["Explicar variações financeiras", "Explain financial changes", "Explicar variaciones financieras"], ["Explique diferenças sem inventar causas.", "Explain differences without inventing causes.", "Explica diferencias sin inventar causas."], ["Oportunidades de economia", "Savings opportunities", "Oportunidades de ahorro"], ["Sugestões fundamentadas nos totais disponíveis.", "Suggestions based on available totals.", "Sugerencias basadas en los totales disponibles."], ["Avaliar compromissos financeiros", "Assess financial commitments", "Evaluar compromisos financieros"], ["Considere apenas pendências do resumo.", "Consider only pending items in the summary.", "Considera solo los pendientes del resumen."], ["Identificar padrões de despesas", "Identify expense patterns", "Identificar patrones de gastos"], ["Informe as limitações do histórico agregado.", "State the limitations of aggregated history.", "Indica las limitaciones del historial agregado."], ["Interpretar projeções financeiras", "Interpret financial projections", "Interpretar proyecciones financieras"], ["Diferencie previsão cadastrada de garantia.", "Distinguish registered forecasts from guarantees.", "Diferencia previsiones registradas de garantías."], ["Faça um diagnóstico financeiro usando apenas os totais e categorias do resumo autorizado. Declare dados insuficientes e não invente valores.", "Provide a financial diagnosis using only totals and categories in the authorized summary. State insufficient data and do not invent values.", "Realiza un diagnóstico financiero usando solo los totales y categorías del resumen autorizado. Indica datos insuficientes y no inventes valores."], ["Analise o comportamento dos gastos com base apenas nos totais e categorias atuais e anteriores do resumo autorizado. Não presuma recorrências sem histórico.", "Analyze spending behavior using only current and previous totals and categories in the authorized summary. Do not assume recurrence without history.", "Analiza el comportamiento de gastos usando solo los totales y categorías actuales y anteriores del resumen autorizado. No presupongas recurrencias sin historial."], ["Avalie o comprometimento da renda com base nas receitas e despesas previstas do resumo autorizado. Se a receita for zero, declare que o percentual não pode ser calculado.", "Assess income commitments using planned income and expenses in the authorized summary. If income is zero, state that the percentage cannot be calculated.", "Evalúa el compromiso de ingresos según los ingresos y gastos previstos del resumen autorizado. Si los ingresos son cero, indica que no se puede calcular el porcentaje."], ["Explique as variações financeiras entre os períodos do resumo autorizado. Diferencie números observados de possíveis causas, sem afirmar causas não comprovadas.", "Explain financial changes between periods in the authorized summary. Distinguish observed figures from possible causes without asserting unproven causes.", "Explica las variaciones financieras entre períodos del resumen autorizado. Diferencia cifras observadas de posibles causas, sin afirmar causas no comprobadas."], ["Identifique oportunidades de economia nos totais e categorias do resumo autorizado. Não presuma que todos os gastos possam ser cortados; explique limitações.", "Identify savings opportunities in totals and categories of the authorized summary. Do not assume all expenses can be cut; explain limitations.", "Identifica oportunidades de ahorro en los totales y categorías del resumen autorizado. No presupongas que todos los gastos pueden recortarse; explica limitaciones."], ["Avalie os compromissos financeiros considerando apenas despesas pendentes e vencimentos do resumo autorizado. Não invente dívidas, taxas ou parcelas.", "Assess financial commitments considering only pending expenses and due dates in the authorized summary. Do not invent debts, rates or installments.", "Evalúa compromisos financieros considerando solo gastos pendientes y vencimientos del resumen autorizado. No inventes deudas, tasas ni cuotas."], ["Identifique padrões nas despesas agregadas do resumo autorizado. Apenas dois períodos e categorias estão disponíveis: declare que isso não comprova sazonalidade, recorrência ou duplicidade de lançamentos.", "Identify patterns in aggregated expenses of the authorized summary. Only two periods and categories are available: state that this does not prove seasonality, recurrence or duplicate transactions.", "Identifica patrones en los gastos agregados del resumen autorizado. Solo hay dos períodos y categorías: indica que esto no demuestra estacionalidad, recurrencia ni movimientos duplicados."], ["Interprete o saldo previsto do resumo autorizado. Diferencie valores cadastrados de resultados garantidos. Não invente saldo bancário, rentabilidade ou projeções futuras sem dados.", "Interpret the planned balance in the authorized summary. Distinguish registered amounts from guaranteed results. Do not invent bank balances, returns or future projections without data.", "Interpreta el saldo previsto del resumen autorizado. Diferencia importes registrados de resultados garantizados. No inventes saldo bancario, rentabilidad ni proyecciones futuras sin datos."], ["Base: receitas e despesas cadastradas por vencimento, incluindo pendências. Não é saldo bancário; investimentos não entram nesta diferença. Filtros: período do assistente e base disponível para a conta; filtros de outras páginas não são herdados.", "Basis: registered income and expenses by due date, including pending items. This is not a bank balance; investments are excluded from this difference. Filters: assistant period and database available to the account; filters from other pages are not inherited.", "Base: ingresos y gastos registrados por vencimiento, incluidos pendientes. No es saldo bancario; las inversiones no entran en esta diferencia. Filtros: período del asistente y base disponible para la cuenta; no se heredan filtros de otras páginas."], ["Dados insuficientes: nenhum lançamento válido neste recorte. Ausência de registros não comprova ausência de renda ou gastos.", "Insufficient data: no valid transactions in this selection. Missing records do not prove absence of income or spending.", "Datos insuficientes: no hay movimientos válidos en esta selección. La ausencia de registros no demuestra ausencia de ingresos o gastos."], ["Para a evolução mensal, escolha um intervalo de até dez anos.", "For monthly evolution, select a range of up to ten years.", "Para la evolución mensual, elige un intervalo de hasta diez años."], ["Período analisado: {periodo}.", "Analyzed period: {periodo}.", "Período analizado: {periodo}."], ["Meses com saldo previsto negativo: {periodo}.", "Months with negative planned balance: {periodo}.", "Meses con saldo previsto negativo: {periodo}."], ["Evolução mensal dos valores previstos: {periodo}.", "Monthly evolution of planned amounts: {periodo}.", "Evolución mensual de los importes previstos: {periodo}."], ["{mes}: receitas {receitas}; despesas {despesas}; saldo previsto {saldo}.", "{mes}: income {receitas}; expenses {despesas}; planned balance {saldo}.", "{mes}: ingresos {receitas}; gastos {despesas}; saldo previsto {saldo}."], ["{mes}: sem registros; saldo não determinado.", "{mes}: no records; balance undetermined.", "{mes}: sin registros; saldo no determinado."], ["Nenhum mês com registros apresentou saldo previsto negativo.", "No month with records had a negative planned balance.", "Ningún mes con registros tuvo saldo previsto negativo."], ["No modo mensal, esta análise cobre o ano da referência selecionada. No intervalo personalizado, usa apenas suas datas, inclusive meses parciais. Meses sem registros não são tratados como saldo zero. Valores futuros são apenas previsões cadastradas.", "In monthly mode, this analysis covers the year of the selected reference. A custom range uses only its dates, including partial months. Months without records are not treated as zero balance. Future amounts are registered forecasts only.", "En modo mensual, este análisis abarca el año de la referencia seleccionada. Un intervalo personalizado usa solo sus fechas, incluidos meses parciales. Los meses sin registros no se tratan como saldo cero. Los importes futuros son solo previsiones registradas."], ["Rubricas de receitas", "Income categories", "Categorías de ingresos"], ["Rubricas de despesas", "Expense categories", "Categorías de gastos"], ["{rubrica}: atual {atual}; anterior {anterior}; diferença {diferenca}; variação {percentual}.", "{rubrica}: current {atual}; previous {anterior}; difference {diferenca}; change {percentual}.", "{rubrica}: actual {atual}; anterior {anterior}; diferencia {diferenca}; variación {percentual}."], ["N/D — base anterior zero", "N/A — previous baseline zero", "N/D — base anterior cero"], ["Sem registros deste tipo nos dois períodos.", "No records of this type in either period.", "Sin registros de este tipo en ambos períodos."], ["Mostradas as dez maiores variações absolutas de cada tipo.", "Showing the ten largest absolute changes of each type.", "Se muestran las diez mayores variaciones absolutas de cada tipo."], ["Comparação anterior: {periodo}.", "Previous comparison: {periodo}.", "Comparación anterior: {periodo}."], ["Maiores despesas previstas — até cinco lançamentos:", "Largest planned expenses — up to five transactions:", "Mayores gastos previstos — hasta cinco movimientos:"], ["{numero}. {descricao} · {rubrica} · {data} · {valor}", "{numero}. {descricao} · {rubrica} · {data} · {valor}", "{numero}. {descricao} · {rubrica} · {data} · {valor}"], ["Total de despesas do período: {valor}.", "Total period expenses: {valor}.", "Gastos totales del período: {valor}."], ["Nenhuma despesa válida neste recorte.", "No valid expenses in this selection.", "No hay gastos válidos en esta selección."], ["Informe uma redução entre 0% e 100% das despesas do período.", "Enter a reduction between 0% and 100% of period expenses.", "Indica una reducción entre el 0% y el 100% de los gastos del período."], ["Cenário hipotético: redução de {taxa} nas despesas do período.", "Hypothetical scenario: {taxa} reduction in period expenses.", "Escenario hipotético: reducción del {taxa} en los gastos del período."], ["Despesas de referência: {despesas}; economia hipotética: {economia}; novas despesas: {novas}; novo saldo previsto: {saldo}.", "Reference expenses: {despesas}; hypothetical savings: {economia}; new expenses: {novas}; new planned balance: {saldo}.", "Gastos de referencia: {despesas}; ahorro hipotético: {economia}; nuevos gastos: {novas}; nuevo saldo previsto: {saldo}."], ["Receitas mantidas. Sem rendimento, inflação ou repetição automática nos próximos meses. A viabilidade do corte não foi avaliada; nenhum lançamento foi alterado.", "Income unchanged. No returns, inflation or automatic repetition in future months. Cut feasibility has not been assessed; no transactions were changed.", "Ingresos mantenidos. Sin rendimiento, inflación ni repetición automática en próximos meses. No se evaluó la viabilidad del recorte; no se modificó ningún movimiento."], ["IA-06.3: consultas rápidas em grade única, com opções distintas para cálculo local e Gemini.", "IA-06.3: quick queries in a single grid, with distinct options for local calculation and Gemini.", "IA-06.3: consultas rápidas en una sola cuadrícula, con opciones distintas para cálculo local y Gemini."], ["Amplia análises locais por rubrica, maiores despesas, meses negativos, evolução anual e cenários de economia; sem alterar lançamentos.", "Expands local analysis by category, largest expenses, negative months, annual evolution and savings scenarios; without changing transactions.", "Amplía análisis locales por categoría, mayores gastos, meses negativos, evolución anual y escenarios de ahorro; sin modificar movimientos."]]);

catalogue.push(...[["O cálculo local responde às consultas disponíveis usando os registros financeiros, sem enviar perguntas ou totais à IA.", "Local calculation answers the available queries using financial records, without sending questions or totals to AI.", "El cálculo local responde a las consultas disponibles con los registros financieros, sin enviar preguntas ni totales a la IA."], ["Escolha um card ou escreva sua pergunta. Enter ou Enviar realiza a consulta.", "Choose a card or write your question. Press Enter or Send to run the query.", "Elige una tarjeta o escribe tu pregunta. Pulsa Enter o Enviar para consultar."]]);

catalogue.push(...[["Indicadores calculados pelo aplicativo por vencimento, incluindo recebidos/pagos e pendências. Receitas previstas = recebidas + a receber. Saldo previsto = receitas − despesas; exclui investimentos e saldo inicial e não representa saldo bancário. Filtros: período do assistente e base disponível para a conta; filtros de outras páginas não são herdados.", "Indicators calculated by the app by due date, including settled and pending amounts. Planned income = received + unreceived. Planned balance = income − expenses; it excludes investments and opening balance and is not a bank balance. Filters: assistant period and database available to the account; filters from other pages are not inherited.", "Indicadores calculados por la aplicación por vencimiento, incluidos importes liquidados y pendientes. Ingresos previstos = cobrados + por cobrar. Saldo previsto = ingresos − gastos; excluye inversiones y saldo inicial y no es saldo bancario. Filtros: período del asistente y base disponible para la cuenta; no se heredan filtros de otras páginas."], ["As despesas previstas superam as receitas previstas. Confira pendências e datas antes de ajustar o orçamento.", "Planned expenses exceed planned income. Review pending items and dates before adjusting the budget.", "Los gastos previstos superan los ingresos previstos. Revisa pendientes y fechas antes de ajustar el presupuesto."], ["O saldo previsto não comprova dinheiro disponível. Confira recebimentos e pagamentos antes de decidir.", "Planned balance does not prove available funds. Check receipts and payments before deciding.", "El saldo previsto no demuestra dinero disponible. Revisa cobros y pagos antes de decidir."], ["Há despesas em aberto neste período. Confira os lançamentos antes de assumir novos compromissos.", "There are unpaid expenses in this period. Review transactions before taking on new commitments.", "Hay gastos pendientes en este período. Revisa los movimientos antes de asumir nuevos compromisos."], ["Parte da receita prevista ainda não foi recebida. Confira os recebíveis.", "Some planned income has not been received. Review receivables.", "Parte de los ingresos previstos aún no se ha cobrado. Revisa los cobros pendientes."], ["Interpretação Gemini", "Gemini interpretation", "Interpretación de Gemini"], ["Análise financeira local", "Local financial analysis", "Análisis financiero local"], ["Análise do assistente financeiro", "Financial assistant analysis", "Análisis del asistente financiero"], ["Comprometimento da renda", "Income commitment", "Compromiso de ingresos"], ["Comprometimento da renda: {percentual}", "Income commitment: {percentual}", "Compromiso de ingresos: {percentual}"], ["Despesas por rubrica — até cinco maiores", "Expenses by category — up to five largest", "Gastos por categoría — hasta cinco mayores"], ["Os indicadores acima são cálculos locais. O texto abaixo é uma interpretação da IA e pode conter erros; confira os valores.", "The indicators above are local calculations. The text below is an AI interpretation and may contain errors; check the figures.", "Los indicadores anteriores son cálculos locales. El texto siguiente es una interpretación de la IA y puede contener errores; verifica los valores."], ["Copiar resposta", "Copy response", "Copiar respuesta"], ["Exportar PDF / Imprimir", "Export PDF / Print", "Exportar PDF / Imprimir"], ["Resposta copiada.", "Response copied.", "Respuesta copiada."], ["Texto para copiar manualmente", "Text to copy manually", "Texto para copiar manualmente"], ["Não foi possível copiar automaticamente. Selecione o texto abaixo e copie.", "Could not copy automatically. Select and copy the text below.", "No se pudo copiar automáticamente. Selecciona y copia el texto siguiente."], ["Não foi possível abrir a impressão. Tente novamente.", "Could not open printing. Try again.", "No se pudo abrir la impresión. Inténtalo de nuevo."], ["Somente leitura. Confira os registros antes de decidir.", "Read only. Review records before deciding.", "Solo lectura. Revisa los registros antes de decidir."], ["Usar cálculo local", "Use local calculation", "Usar cálculo local"], ["Tentar Gemini novamente", "Try Gemini again", "Volver a intentar Gemini"], ["Respostas recebidas nesta sessão: {quantidade}. Cota diária utilizada e restante: não informadas pelo servidor.", "Responses received in this session: {quantidade}. Daily quota used and remaining: not provided by the server.", "Respuestas recibidas en esta sesión: {quantidade}. Cuota diaria utilizada y restante: no informadas por el servidor."], ["Novos envios online bloqueados após limite informado pelo servidor. Use o cálculo local ou tente novamente explicitamente.", "New online submissions blocked after a server-reported limit. Use local calculation or explicitly try again.", "Nuevos envíos en línea bloqueados tras un límite informado por el servidor. Usa el cálculo local o vuelve a intentarlo explícitamente."], ["Consultas locais não consomem cota do Gemini.", "Local queries do not consume Gemini quota.", "Las consultas locales no consumen cuota de Gemini."], ["Confira a autorização e clique em Enviar para tentar uma nova consulta online.", "Review authorization and click Send to try another online query.", "Revisa la autorización y pulsa Enviar para intentar otra consulta en línea."], ["Sem conexão com a internet. Use o cálculo local; nenhuma consulta online foi enviada.", "No internet connection. Use local calculation; no online query was sent.", "Sin conexión a internet. Usa el cálculo local; no se envió ninguna consulta en línea."], ["Não foi possível conectar ao Gemini. Use o cálculo local ou tente novamente.", "Could not connect to Gemini. Use local calculation or try again.", "No se pudo conectar con Gemini. Usa el cálculo local o inténtalo de nuevo."], ["IA-06.4: respostas com indicadores locais, rubricas, avisos explicáveis, cópia e PDF/impressão.", "IA-06.4: responses with local indicators, categories, explainable notices, copying and PDF/printing.", "IA-06.4: respuestas con indicadores locales, categorías, avisos explicables, copia y PDF/impresión."], ["Trata processamento, falhas de rede e bloqueio após limite; cota diária depende de confirmação do servidor e não é presumida.", "Handles processing, network failures and blocking after a limit; daily quota requires server confirmation and is not assumed.", "Gestiona procesamiento, fallos de red y bloqueo tras un límite; la cuota diaria depende de confirmación del servidor y no se presupone."]]);

catalogue.push(...[["Comprometimento não calculado: não há receitas previstas positivas no recorte.", "Income commitment not calculated: no positive planned income in this selection.", "Compromiso de ingresos no calculado: no hay ingresos previstos positivos en esta selección."], ["Pergunta", "Question", "Pregunta"], ["Resposta", "Response", "Respuesta"]]);

catalogue.push(...[["Despesas previstas", "Planned expenses", "Gastos previstos"], ["Receitas recebidas", "Received income", "Ingresos cobrados"], ["Despesas pagas", "Paid expenses", "Gastos pagados"]]);

catalogue.push(...[["Não informado", "Not provided", "No informado"], ["Não calculável", "Cannot be calculated", "No se puede calcular"], ["Data efetiva", "Settlement date", "Fecha efectiva"], ["Conferência dos critérios", "Criteria review", "Revisión de criterios"], ["Conferência", "Review", "Revisión"], ["Resultado", "Result", "Resultado"], ["Realizado por data efetiva de liquidação até a data de corte. Sem data efetiva válida, o vencimento é usado somente quando o status indica liquidação. Pendências por vencimento, separadas dos realizados.", "Actuals use settlement dates up to the cutoff date. Without a valid settlement date, the due date is used only when status indicates settlement. Pending items use due dates and remain separate from actuals.", "Los importes realizados usan la fecha efectiva hasta la fecha de corte. Sin fecha efectiva válida, se usa el vencimiento solo si el estado indica liquidación. Los pendientes se presentan por vencimiento, separados de los realizados."], ["Conta não informada no recorte", "Account missing in this selection", "Cuenta no informada en la selección"], ["Liquidados sem data efetiva válida — vencimento usado", "Settled without a valid settlement date — due date used", "Liquidados sin fecha efectiva válida — se usa el vencimiento"], ["Liquidações futuras fora do realizado", "Future settlements excluded from actuals", "Liquidaciones futuras excluidas de los realizados"], ["Valores ausentes ou inválidos na fonte — não somados", "Missing or invalid source amounts — not summed", "Importes ausentes o no válidos en la fuente — no sumados"], ["Rótulo de transferência sem natureza interna confirmada", "Transfer label without confirmed internal nature", "Etiqueta de transferencia sin naturaleza interna confirmada"], ["Total desses registros sem confirmação", "Total of these unconfirmed records", "Total de estos registros sin confirmar"], ["O rótulo de transferência não comprova transferência interna. Esses registros foram mantidos nos totais; nenhum lançamento foi reclassificado.", "A transfer label does not prove an internal transfer. These records remain in totals; no transaction was reclassified.", "La etiqueta de transferencia no demuestra una transferencia interna. Estos registros permanecen en los totales; no se reclasificó ningún movimiento."], ["Saldo inicial e final usam o mesmo planejamento, conta, pessoa e critérios do recorte. Movimento líquido é apresentado separadamente.", "Opening and closing balances use the same planning records, account, person type and selection criteria. Net movement is shown separately.", "Los saldos inicial y final usan la misma planificación, cuenta, persona y criterios de selección. El movimiento neto se presenta por separado."], ["Não informado: dado ausente. Não calculável: faltam condições matemáticas ou base de comparação válida. Percentuais em pt-BR, com duas casas, sem arredondamento intermediário.", "Not provided: missing data. Cannot be calculated: mathematical conditions or a valid comparison baseline are missing. Percentages use pt-BR formatting with two decimal places and no intermediate rounding.", "No informado: dato ausente. No se puede calcular: faltan condiciones matemáticas o una base de comparación válida. Los porcentajes usan formato pt-BR, dos decimales y sin redondeo intermedio."], ["Transferências internas — entradas", "Internal transfers — inflows", "Transferencias internas — entradas"], ["Transferências internas — saídas", "Internal transfers — outflows", "Transferencias internas — salidas"], ["Saldo inicial informado", "Reported opening balance", "Saldo inicial informado"], ["Movimento líquido diário", "Daily net movement", "Movimiento neto diario"], ["Movimento líquido semanal", "Weekly net movement", "Movimiento neto semanal"], ["Não calculável: percentual indisponível sem comparação válida e base anterior positiva. Diferenças em valor permanecem visíveis quando há registros comparáveis.", "Cannot be calculated: percentage unavailable without a valid comparison and a positive prior baseline. Amount differences remain visible when comparable records exist.", "No se puede calcular: porcentaje no disponible sin comparación válida y base anterior positiva. Las diferencias de importe permanecen visibles cuando existen registros comparables."], ["Datas e liquidação seguem os mesmos critérios nos três relatórios.", "Dates and settlement use the same criteria across the three reports.", "Las fechas y liquidaciones siguen los mismos criterios en los tres informes."], ["Etapa 44.1: unifica critérios dos relatórios, datas, contas, transferências identificadas e origem dos saldos.", "Step 44.1: unifies report criteria, dates, accounts, identified transfers and balance sources.", "Etapa 44.1: unifica criterios, fechas, cuentas, transferencias identificadas y origen de saldos."], ["Preserva os registros e as telas; distingue dados ausentes de percentuais não calculáveis e usa evolução diária ou semanal em períodos curtos.", "Preserves records and screens; distinguishes missing data from incalculable percentages and uses daily or weekly trends for short periods.", "Conserva registros y pantallas; distingue datos ausentes de porcentajes no calculables y usa evolución diaria o semanal en períodos cortos."]]);
catalogue.push(...[["Os pendentes não integram os totais realizados. Datas e liquidação seguem os mesmos critérios nos três relatórios. Investimentos são apresentados separadamente das despesas.", "Pending items are excluded from actual totals. Dates and settlement use the same criteria across the three reports. Investments are shown separately from expenses.", "Los pendientes no integran los totales realizados. Las fechas y liquidaciones siguen los mismos criterios en los tres informes. Las inversiones se presentan separadas de los gastos."], ["Os valores por conta representam movimentos do recorte, não saldos bancários conciliados. Transferências internas identificadas aparecem separadas; sua exclusão dos totais obedece ao filtro informado.", "Account amounts represent movements in the selection, not reconciled bank balances. Identified internal transfers are shown separately; their exclusion from totals follows the selected filter.", "Los importes por cuenta representan movimientos de la selección, no saldos bancarios conciliados. Las transferencias internas identificadas aparecen separadas; su exclusión de los totales sigue el filtro seleccionado."], ["Saldo de referência informado no planejamento: {saldo} · data-base {data} · conta {conta} · pessoa {pessoa}. A abertura do período inclui os movimentos anteriores compatíveis. Não é confirmação de conciliação bancária.", "Planning reference balance: {saldo} · reference date {data} · account {conta} · person type {pessoa}. The period opening includes compatible prior movements. This does not confirm bank reconciliation.", "Saldo de referencia de la planificación: {saldo} · fecha de referencia {data} · cuenta {conta} · persona {pessoa}. La apertura del período incluye movimientos anteriores compatibles. No confirma conciliación bancaria."], ["Saldo inicial não informado ou incompatível com os filtros. Não foi presumido zero. Planejamento disponível; confira conta, pessoa, datas, transferências e recorte.", "Opening balance missing or incompatible with the filters. Zero was not assumed. Planning is available; check account, person type, dates, transfers and selection.", "Saldo inicial ausente o incompatible con los filtros. No se presupone cero. Planificación disponible; revise cuenta, persona, fechas, transferencias y selección."], ["Saldo inicial não informado ou incompatível com os filtros. Não foi presumido zero. Planejamento indisponível para esta origem/conta.", "Opening balance missing or incompatible with the filters. Zero was not assumed. Planning is unavailable for this source/account.", "Saldo inicial ausente o incompatible con los filtros. No se presupone cero. Planificación no disponible para este origen/cuenta."], ["Variação de {percentual} no mesmo recorte de filtros.", "Change of {percentual} under the same filters.", "Variación de {percentual} con los mismos filtros."], ["{percentual} dos gastos filtrados. Revise os itens antes de definir cortes.", "{percentual} of filtered expenses. Review items before deciding cuts.", "{percentual} de los gastos filtrados. Revise los elementos antes de decidir recortes."], ["Realizado antes de aportes: {atual}; meta {meta}.", "Actuals before contributions: {atual}; target {meta}.", "Realizado antes de aportaciones: {atual}; meta {meta}."], ["Valores fora do limite seguro do relatório.", "Amounts exceed the safe report limit.", "Los importes exceden el límite seguro del informe."]]);
catalogue.push(...[["Relatório Gerencial — Dashboard Pessoal", "Management Report — Personal Dashboard", "Informe de gestión — Panel personal"], ["Resumo gerencial do período", "Management summary for the period", "Resumen de gestión del período"], ["Receitas previstas", "Planned income", "Ingresos previstos"], ["Receitas recebidas", "Received income", "Ingresos cobrados"], ["Receitas a receber", "Unreceived income", "Ingresos por cobrar"], ["Despesas previstas", "Planned expenses", "Gastos previstos"], ["Despesas pagas", "Paid expenses", "Gastos pagados"], ["Despesas a pagar", "Unpaid expenses", "Gastos por pagar"], ["Aportes realizados", "Completed contributions", "Aportaciones realizadas"], ["Resultado previsto após aportes", "Planned result after contributions", "Resultado previsto tras aportaciones"], ["Resultado realizado após aportes", "Actual result after contributions", "Resultado realizado tras aportaciones"], ["Previsto = realizado no recorte + pendências do recorte, sem dupla contagem. Resultado previsto é condicionado à liquidação de todos esses pendentes; não é saldo bancário nem garantia de recebimento. Investimentos não integram despesas.", "Planned = actuals in the selection + pending items in the selection, without double counting. The planned result depends on settling all these pending items; it is neither a bank balance nor a guarantee of receipt. Investments are excluded from expenses.", "Previsto = realizado en la selección + pendientes de la selección, sin doble cómputo. El resultado previsto depende de liquidar todos estos pendientes; no es saldo bancario ni garantía de cobro. Las inversiones no integran los gastos."], ["Aportes pendentes considerados no resultado previsto: {valor}.", "Pending contributions included in the planned result: {valor}.", "Aportaciones pendientes consideradas en el resultado previsto: {valor}."], ["Não há lançamentos realizados neste recorte.", "There are no settled transactions in this selection.", "No hay movimientos liquidados en esta selección."], ["Execução e poupança", "Execution and savings", "Ejecución y ahorro"], ["Percentual", "Percentage", "Porcentaje"], ["Receitas recebidas / previstas", "Received / planned income", "Ingresos cobrados / previstos"], ["Despesas pagas / previstas", "Paid / planned expenses", "Gastos pagados / previstos"], ["Poupança realizada antes dos aportes", "Actual savings before contributions", "Ahorro realizado antes de aportaciones"], ["Previsto × realizado — receitas", "Planned × actual — income", "Previsto × realizado — ingresos"], ["Previsto × realizado — despesas", "Planned × actual — expenses", "Previsto × realizado — gastos"], ["Previstas", "Planned", "Previstos"], ["Recebidas", "Received", "Cobrados"], ["Pagas", "Paid", "Pagados"], ["Cinco maiores rubricas de despesas", "Five largest expense categories", "Cinco mayores categorías de gastos"], ["Participação nas despesas", "Share of expenses", "Participación en los gastos"], ["Vencidos, vencem hoje e a vencer", "Overdue, due today and upcoming", "Vencidos, vencen hoy y por vencer"], ["Situação na data de corte", "Status at the cutoff date", "Estado a la fecha de corte"], ["Quantidade", "Count", "Cantidad"], ["Aportes pendentes", "Pending contributions", "Aportaciones pendientes"], ["Vencem hoje", "Due today", "Vencen hoy"], ["Comparação anterior resumida", "Brief prior-period comparison", "Comparación anterior resumida"], ["Variação", "Change", "Variación"], ["Comparação limitada ao mesmo recorte e tempo decorrido. Sem registros comparáveis ou base positiva, o percentual não é calculável.", "Comparison uses the same selection and elapsed time. Without comparable records or a positive baseline, the percentage cannot be calculated.", "La comparación usa la misma selección y tiempo transcurrido. Sin registros comparables o base positiva, no se puede calcular el porcentaje."], ["Alertas prioritários", "Priority notices", "Avisos prioritarios"], ["Nenhum alerta pelos critérios deste resumo. Isso não confirma ausência de pendências ou dados incompletos.", "No notices under this summary criteria. This does not confirm the absence of pending items or incomplete data.", "Sin avisos según los criterios de este resumen. Esto no confirma la ausencia de pendientes ni de datos incompletos."], ["Há {quantidade} pendência(s) vencida(s): receitas {receitas}, despesas {despesas} e aportes {aportes}. Confira recebimentos e pagamentos.", "There are {quantidade} overdue items: income {receitas}, expenses {despesas} and contributions {aportes}. Review receipts and payments.", "Hay {quantidade} pendientes vencidos: ingresos {receitas}, gastos {despesas} y aportaciones {aportes}. Revise cobros y pagos."], ["Resultado realizado após aportes negativo: {valor}. Confira os compromissos antes de assumir novos gastos.", "Negative actual result after contributions: {valor}. Review commitments before taking on new expenses.", "Resultado realizado negativo tras aportaciones: {valor}. Revise compromisos antes de asumir nuevos gastos."], ["Poupança antes de aportes: {percentual}; meta cadastrada: {meta}. Revise o orçamento.", "Savings before contributions: {percentual}; recorded target: {meta}. Review the budget.", "Ahorro antes de aportaciones: {percentual}; meta registrada: {meta}. Revise el presupuesto."], ["Há {quantidade} registro(s) com rótulo de transferência sem confirmação de natureza interna. Permanecem nos totais.", "There are {quantidade} records labeled as transfers without confirmed internal nature. They remain in totals.", "Hay {quantidade} registros etiquetados como transferencia sin naturaleza interna confirmada. Permanecen en los totales."], ["Comparação indisponível: faltam registros realizados em um dos intervalos.", "Comparison unavailable: one interval lacks settled records.", "Comparación no disponible: faltan registros liquidados en uno de los intervalos."], ["Aumento registrado de {valor} no resultado após aportes.", "Recorded increase of {valor} in the result after contributions.", "Aumento registrado de {valor} en el resultado tras aportaciones."], ["Diminuição registrada de {valor} no resultado após aportes.", "Recorded decrease of {valor} in the result after contributions.", "Disminución registrada de {valor} en el resultado tras aportaciones."], ["Sem mudança no resultado registrado.", "No change in the recorded result.", "Sin cambio en el resultado registrado."], ["Realizados por liquidação até {data}; sem data efetiva válida, usa vencimento apenas quando o status indica liquidação. Pendentes por vencimento. Não informado indica ausência de dados; não calculável indica falta de base matemática. Valores monetários em reais; percentuais em pt-BR com duas casas.", "Actuals use settlement dates up to {data}; without a valid settlement date, the due date is used only if status indicates settlement. Pending items use due dates. Not provided means missing data; cannot be calculated means a missing mathematical baseline. Amounts are in BRL; percentages use pt-BR formatting with two decimal places.", "Los realizados usan liquidaciones hasta {data}; sin fecha efectiva válida, se usa el vencimiento solo si el estado indica liquidación. Los pendientes usan vencimientos. No informado indica datos ausentes; no calculable indica falta de base matemática. Importes en reales; porcentajes en formato pt-BR con dos decimales."], ["{conta} lançamento(s) sem conta informada; {data} liquidado(s) com vencimento usado por falta de data efetiva; {futuro} liquidação(ões) futura(s) fora do realizado; {valor} valor(es) ausente(s)/inválido(s) na fonte, não somado(s).", "{conta} transactions without an account; {data} settled items using due dates because settlement dates are missing; {futuro} future settlements excluded from actuals; {valor} missing/invalid source amounts, not summed.", "{conta} movimientos sin cuenta; {data} liquidados usando vencimiento por falta de fecha efectiva; {futuro} liquidaciones futuras excluidas de realizados; {valor} importes ausentes/no válidos en la fuente, no sumados."], ["Transferências internas identificadas obedecem ao filtro do cabeçalho. Nenhum registro foi reclassificado. Este resumo não substitui o extrato: consulte o Relatório de Fluxo de Caixa para lançamentos detalhados.", "Identified internal transfers follow the header filter. No record was reclassified. This summary does not replace a statement: use the Cash Flow Report for detailed transactions.", "Las transferencias internas identificadas siguen el filtro del encabezado. No se reclasificó ningún registro. Este resumen no sustituye el extracto: consulte el Informe de flujo de caja para movimientos detallados."], ["Resumo gerencial sem extrato completo. Para detalhes, escolha Fluxo de Caixa.", "Management summary without a full statement. For details, choose Cash Flow.", "Resumen de gestión sin extracto completo. Para detalles, elija Flujo de caja."], ["Planejamento Financeiro · Relatório Gerencial — Dashboard Pessoal", "Financial Planning · Management Report — Personal Dashboard", "Planificación financiera · Informe de gestión — Panel personal"], ["Etapa 44.2: diferencia o Dashboard com relatório gerencial, nove indicadores, execução, ranking, vencimentos e alertas.", "Step 44.2: differentiates the Dashboard with a management report, nine indicators, execution, ranking, due dates and notices.", "Etapa 44.2: diferencia el panel con informe de gestión, nueve indicadores, ejecución, clasificación, vencimientos y avisos."], ["Preserva os critérios comuns e os relatórios de Caixa e Análise; não altera lançamentos nem publica automaticamente.", "Preserves common criteria and the Cash Flow and Analysis reports; does not change transactions or publish automatically.", "Conserva criterios comunes y los informes de Caja y Análisis; no modifica movimientos ni publica automáticamente."]]);
catalogue.push(...[["Período efetivo: {inicio} — {fim}.", "Effective period: {inicio} — {fim}.", "Período efectivo: {inicio} — {fim}."], ["Situação apurada em {data}.", "Status as of {data}.", "Estado a fecha {data}."]]);
catalogue.push(...[["Indicador", "Indicator", "Indicador"], ["Fonte", "Source", "Fuente"], ["Contas", "Accounts", "Cuentas"], ["Filtros herdados", "Inherited filters", "Filtros heredados"], ["Planejamento Financeiro Pessoal", "Personal Financial Planning", "Planificación financiera personal"]]);
catalogue.push(...[["Relatório de Fluxo de Caixa — Realizado e Projetado", "Cash Flow Report — Actual and Projected", "Informe de flujo de caja — Realizado y proyectado"], ["Demonstrativo realizado e cenário projetado", "Actual statement and projected scenario", "Estado realizado y escenario proyectado"], ["Movimento", "Movement", "Movimiento"], ["Realizado", "Actual", "Realizado"], ["Pendente considerado", "Pending included", "Pendiente considerado"], ["Total condicional", "Conditional total", "Total condicional"], ["Fluxo realizado por data efetiva", "Actual cash flow by settlement date", "Flujo realizado por fecha efectiva"], ["Intervalo", "Interval", "Intervalo"], ["Movimento acumulado", "Cumulative movement", "Movimiento acumulado"], ["Saldo calculado", "Calculated balance", "Saldo calculado"], ["Entradas × saídas realizadas", "Actual inflows × outflows", "Entradas × salidas realizadas"], ["Despesas e aportes", "Expenses and contributions", "Gastos y aportaciones"], ["Movimento líquido acumulado", "Cumulative net movement", "Movimiento neto acumulado"], ["Movimento realizado", "Actual movement", "Movimiento realizado"], ["Recebíveis selecionados e hipóteses do cenário", "Selected receivables and scenario assumptions", "Cobros seleccionados y supuestos del escenario"], ["Considerado", "Included", "Considerado"], ["Vencimento original", "Original due date", "Vencimiento original"], ["Data prevista", "Expected date", "Fecha prevista"], ["Origem da data", "Date source", "Origen de la fecha"], ["Informada para este cenário", "Provided for this scenario", "Indicada para este escenario"], ["Vencimento ainda não ultrapassado", "Due date not yet passed", "Vencimiento aún no superado"], ["Sem nova data presumida", "No new date assumed", "Sin nueva fecha supuesta"], ["Cenários de movimento líquido", "Net movement scenarios", "Escenarios de movimiento neto"], ["Nenhum recebível", "No receivables", "Ningún cobro"], ["Recebíveis selecionados", "Selected receivables", "Cobros seleccionados"], ["Todos os recebíveis", "All receivables", "Todos los cobros"], ["Fluxo projetado por datas válidas", "Projected cash flow using valid dates", "Flujo proyectado por fechas válidas"], ["Movimento pendente", "Pending movement", "Movimiento pendiente"], ["Movimento acumulado com cenário", "Cumulative movement including scenario", "Movimiento acumulado con escenario"], ["Saldo projetado datado", "Dated projected balance", "Saldo proyectado con fecha"], ["Saldo realizado × projetado datado", "Actual × dated projected balance", "Saldo realizado × proyectado con fecha"], ["Saldo realizado na referência", "Actual balance at the reference date", "Saldo realizado en la referencia"], ["Gráfico de saldo indisponível sem saldo inicial compatível.", "Balance chart unavailable without a compatible opening balance.", "Gráfico de saldo no disponible sin saldo inicial compatible."], ["Vencimentos por semana — cenário", "Weekly due dates — scenario", "Vencimientos por semana — escenario"], ["Receitas selecionadas", "Selected income", "Ingresos seleccionados"], ["Despesas e aportes pendentes", "Pending expenses and contributions", "Gastos y aportaciones pendientes"], ["Movimentos e saldos por conta", "Movements and balances by account", "Movimientos y saldos por cuenta"], ["Internas — entradas", "Internal — inflows", "Internas — entradas"], ["Internas — saídas", "Internal — outflows", "Internas — salidas"], ["Movimentos líquidos por conta", "Net movements by account", "Movimientos netos por cuenta"], ["A pagar e receber — vencidos e a vencer", "Payables and receivables — overdue and upcoming", "Pagos y cobros — vencidos y por vencer"], ["Situação na referência", "Status at reference date", "Estado en la referencia"], ["Dias de atraso", "Days overdue", "Días de atraso"], ["Vence na referência", "Due at reference date", "Vence en la referencia"], ["Alertas de caixa", "Cash flow notices", "Avisos de caja"], ["Extrato cronológico realizado", "Chronological actual statement", "Extracto cronológico realizado"], ["Recebíveis considerados na projeção", "Receivables included in projection", "Cobros considerados en la proyección"], ["Data prevista opcional", "Optional expected date", "Fecha prevista opcional"], ["Nenhum recebível pendente neste recorte.", "No pending receivables in this selection.", "No hay cobros pendientes en esta selección."], ["Seleção de recebíveis inválida. Gere novamente a prévia.", "Invalid receivable selection. Generate the preview again.", "Selección de cobros no válida. Genere otra vez la vista previa."], ["A data prevista deve estar entre a referência e o fim do período.", "The expected date must be between the reference date and the end of the period.", "La fecha prevista debe estar entre la referencia y el fin del período."], ["Gere a prévia para carregar os recebíveis; ajuste seleção e datas antes de imprimir.", "Generate the preview to load receivables; adjust selection and dates before printing.", "Genere la vista previa para cargar cobros; ajuste selección y fechas antes de imprimir."], ["Seleção inicial: todos os recebíveis do recorte. Ajuste antes de imprimir. Vencidos sem nova data permanecem fora da projeção datada.", "Initial selection: all receivables in scope. Adjust before printing. Overdue items without new dates stay outside the dated projection.", "Selección inicial: todos los cobros de la selección. Ajuste antes de imprimir. Los vencidos sin nueva fecha quedan fuera de la proyección fechada."], ["O total condicional supõe a liquidação dos recebíveis selecionados e de todas as saídas pendentes deste recorte. Investimentos ficam separados das despesas. Movimento líquido não é saldo bancário. Sem saldo inicial compatível, saldos não são calculados.", "The conditional total assumes settlement of selected receivables and all pending outflows in this scope. Investments remain separate from expenses. Net movement is not a bank balance. Without a compatible opening balance, balances are not calculated.", "El total condicional supone liquidar los cobros seleccionados y todas las salidas pendientes de la selección. Las inversiones se separan de los gastos. El movimiento neto no es saldo bancario. Sin saldo inicial compatible no se calculan saldos."], ["Liquidados sem data efetiva válida usam o vencimento, conforme o status. Intervalos sem registros representam movimento registrado zero, não confirmação de completude da base.", "Settled items without valid settlement dates use due dates according to status. Intervals without records represent zero recorded movement, not confirmation of database completeness.", "Los liquidados sin fecha efectiva válida usan el vencimiento según el estado. Los intervalos sin registros representan movimiento registrado cero, no confirmación de integridad de la base."], ["Recebíveis vencidos não são entradas realizadas. Uma seleção altera somente esta simulação. Datas digitadas não são gravadas no cadastro. Valores sem data prevista participam do total condicional, mas ficam fora da linha do tempo projetada.", "Overdue receivables are not actual inflows. Selection changes only this simulation. Entered dates are not saved in records. Amounts without expected dates are included in the conditional total but excluded from the projected timeline.", "Los cobros vencidos no son entradas realizadas. La selección solo cambia esta simulación. Las fechas indicadas no se guardan en el registro. Los importes sin fecha prevista integran el total condicional pero quedan fuera de la línea temporal proyectada."], ["Comparação limitada a nenhum, até dois recebíveis individuais, seleção atual e todos os recebíveis; demais saídas pendentes são mantidas em todos os cenários. Barras mostram magnitude; vermelho indica resultado negativo.", "Comparison includes none, up to two individual receivables, current selection and all receivables; other pending outflows are retained in all scenarios. Bars show magnitude; red indicates negative results.", "La comparación incluye ninguno, hasta dos cobros individuales, selección actual y todos los cobros; las demás salidas pendientes se mantienen en todos los escenarios. Las barras muestran magnitud; el rojo indica resultado negativo."], ["Movimentos por conta incluem transferências internas identificadas, que não são receita/despesa consolidada quando excluídas pelo filtro. Não some saldos de escopos diferentes. Conta e saldo ausentes não foram inventados.", "Account movements include identified internal transfers, excluded from consolidated income/expenses when the filter excludes them. Do not add balances from different scopes. Missing accounts and balances were not invented.", "Los movimientos por cuenta incluyen transferencias internas identificadas, excluidas de ingresos/gastos consolidados cuando lo indica el filtro. No sume saldos de distintos ámbitos. No se inventan cuentas ni saldos ausentes."], ["Há saldo calculado negativo na base datada. Confira os vencimentos e a disponibilidade real.", "There is a negative calculated balance in the dated baseline. Review due dates and actual availability.", "Hay saldo calculado negativo en la base fechada. Revise vencimientos y disponibilidad real."], ["O movimento realizado foi negativo; sem saldo inicial válido isso não comprova insuficiência de caixa.", "Actual net movement was negative; without a valid opening balance this does not prove insufficient cash.", "El movimiento realizado fue negativo; sin saldo inicial válido esto no demuestra insuficiencia de caja."], ["Há pendências sem data futura válida na projeção; a disponibilidade por data está incompleta.", "The projection has pending items without valid future dates; availability by date is incomplete.", "Hay pendientes sin fecha futura válida en la proyección; la disponibilidad por fecha está incompleta."], ["Nenhum alerta pelos critérios do recorte; isso não confirma disponibilidade bancária.", "No notices under the selection criteria; this does not confirm bank availability.", "Sin avisos según los criterios de selección; esto no confirma disponibilidad bancaria."], ["Referência do cenário: {data}. Período efetivo: {inicio} — {fim}.", "Scenario reference: {data}. Effective period: {inicio} — {fim}.", "Referencia del escenario: {data}. Período efectivo: {inicio} — {fim}."], ["Itens selecionados sem data futura válida: {quantidade}. Não foram deslocados automaticamente para hoje. O último ponto datado pode diferir do total condicional por esses itens.", "Selected items without valid future dates: {quantidade}. They were not automatically moved to today. The last dated point may differ from the conditional total due to these items.", "Elementos seleccionados sin fecha futura válida: {quantidade}. No se trasladaron automáticamente a hoy. El último punto fechado puede diferir del total condicional por estos elementos."], ["Recebíveis vencidos: {quantidade} · {valor}. Confirme a previsão de recebimento.", "Overdue receivables: {quantidade} · {valor}. Confirm the expected receipt.", "Cobros vencidos: {quantidade} · {valor}. Confirme la previsión de cobro."], ["Saídas pendentes consideradas: {valor}. Confira compromissos e datas.", "Pending outflows included: {valor}. Review commitments and dates.", "Salidas pendientes consideradas: {valor}. Revise compromisos y fechas."], ["Aumento registrado de {valor} nas entradas realizadas.", "Recorded increase of {valor} in actual inflows.", "Aumento registrado de {valor} en entradas realizadas."], ["Diminuição registrada de {valor} nas entradas realizadas.", "Recorded decrease of {valor} in actual inflows.", "Disminución registrada de {valor} en entradas realizadas."], ["Planejamento Financeiro · Fluxo de Caixa — Realizado e Projetado", "Financial Planning · Cash Flow — Actual and Projected", "Planificación financiera · Flujo de caja — Realizado y proyectado"], ["Etapa 44.3: fluxo de caixa realizado e projetado, contas, vencimentos, extrato e alertas operacionais.", "Step 44.3: actual and projected cash flow, accounts, due dates, statement and operational notices.", "Etapa 44.3: flujo de caja realizado y proyectado, cuentas, vencimientos, extracto y avisos operativos."], ["Seleciona recebíveis e datas somente no cenário do relatório; não altera lançamentos nem presume nova data para vencidos.", "Selects receivables and dates only for the report scenario; does not change transactions or assume new dates for overdue items.", "Selecciona cobros y fechas solo para el escenario del informe; no modifica movimientos ni supone nuevas fechas para vencidos."]]);
catalogue.push(...[["Relatório Analítico — Análise e Planejamento Financeiro", "Analytical Report — Financial Analysis and Planning", "Informe analítico — Análisis y planificación financiera"], ["Diagnóstico e saúde financeira", "Diagnosis and financial health", "Diagnóstico y salud financiera"], ["Previsto no recorte", "Planned in this selection", "Previsto en la selección"], ["Resultado antes dos aportes", "Result before contributions", "Resultado antes de aportaciones"], ["Comprometimento da receita realizada", "Actual income commitment", "Compromiso de los ingresos realizados"], ["Meta de poupança cadastrada", "Recorded savings target", "Meta de ahorro registrada"], ["Economia adicional para atingir a meta", "Additional savings needed to reach the target", "Ahorro adicional necesario para alcanzar la meta"], ["Duas maiores rubricas — parcela das despesas", "Two largest categories — share of expenses", "Dos mayores categorías — participación en gastos"], ["Origem e concentração das receitas", "Income sources and concentration", "Origen y concentración de ingresos"], ["Origem / descrição", "Source / description", "Origen / descripción"], ["Receita recebida", "Received income", "Ingreso cobrado"], ["Participação nas receitas", "Share of income", "Participación en ingresos"], ["Despesas por rubrica e subitem", "Expenses by category and subcategory", "Gastos por categoría y subcategoría"], ["Rubrica / Subitem", "Category / Subcategory", "Categoría / Subcategoría"], ["Valor realizado", "Actual amount", "Importe realizado"], ["Participação na rubrica", "Share of category", "Participación en la categoría"], ["Participação das despesas — até cinco maiores", "Expense shares — up to five largest", "Participación de gastos — hasta cinco mayores"], ["Comparação com o período anterior", "Comparison with the previous period", "Comparación con el período anterior"], ["Diferença absoluta", "Absolute difference", "Diferencia absoluta"], ["Variação relativa", "Relative change", "Variación relativa"], ["Evolução histórica comparável", "Comparable historical evolution", "Evolución histórica comparable"], ["Cobertura observada", "Observed coverage", "Cobertura observada"], ["Sem registros", "No records", "Sin registros"], ["Mês completo do calendário", "Full calendar month", "Mes completo del calendario"], ["Mês parcial", "Partial month", "Mes parcial"], ["Diferença no resultado", "Difference in result", "Diferencia en el resultado"], ["Variação mensal", "Monthly change", "Variación mensual"], ["Evolução de receitas, despesas e resultado", "Income, expenses and result trends", "Evolución de ingresos, gastos y resultado"], ["Orçamento planejado × realizado", "Planned × actual budget", "Presupuesto previsto × realizado"], ["Limite informado", "Reported limit", "Límite informado"], ["Realizado filtrado", "Filtered actual amount", "Realizado filtrado"], ["Desvio sobre o limite", "Deviation from limit", "Desviación sobre el límite"], ["Utilização", "Usage", "Utilización"], ["Rubricas sem orçamento cadastrado", "Categories without a recorded budget", "Categorías sin presupuesto registrado"], ["Objetivos financeiros e aportes", "Financial goals and contributions", "Objetivos financieros y aportaciones"], ["Posição informada", "Reported position", "Posición informada"], ["Aporte mensal necessário", "Required monthly contribution", "Aportación mensual necesaria"], ["Parcelas simuladas", "Simulated installments", "Cuotas simuladas"], ["Conclusão estimada", "Estimated completion", "Finalización estimada"], ["Meta atingida conforme valor informado", "Goal reached according to reported amount", "Meta alcanzada según el importe informado"], ["Periodicidade de aporte não informada ou sem primeiro aporte válido.", "Contribution frequency missing or no valid first contribution date.", "Periodicidad de aportación no informada o sin primer aporte válido."], ["Patrimônio e dívidas informados", "Reported assets and debts", "Patrimonio y deudas informados"], ["Dívidas da posição", "Liabilities in the position", "Deudas de la posición"], ["Investimentos nos ativos", "Investments included in assets", "Inversiones incluidas en activos"], ["Progresso de quitação", "Repayment progress", "Progreso de amortización"], ["Término estimado", "Estimated end date", "Fin estimado"], ["Simulação local de economia", "Local savings simulation", "Simulación local de ahorro"], ["Premissa / indicador", "Assumption / indicator", "Supuesto / indicador"], ["Redução escolhida nas despesas pagas", "Selected reduction in paid expenses", "Reducción elegida en gastos pagados"], ["Economia simulada neste recorte", "Simulated savings in this selection", "Ahorro simulado en esta selección"], ["Resultado após aportes — original", "Result after contributions — original", "Resultado tras aportaciones — original"], ["Resultado após aportes — simulado", "Result after contributions — simulated", "Resultado tras aportaciones — simulado"], ["Poupança antes de aportes — simulada", "Savings before contributions — simulated", "Ahorro antes de aportaciones — simulado"], ["Resultado após aportes — cenários de redução", "Result after contributions — reduction scenarios", "Resultado tras aportaciones — escenarios de reducción"], ["Sem redução", "No reduction", "Sin reducción"], ["Metade da taxa escolhida", "Half the selected rate", "Mitad de la tasa elegida"], ["Taxa escolhida", "Selected rate", "Tasa elegida"], ["Recomendações explicáveis", "Explainable suggestions", "Sugerencias explicables"], ["Lançamentos relevantes para explicar despesas", "Relevant transactions explaining expenses", "Movimientos relevantes para explicar gastos"], ["Premissas da análise — somente neste relatório", "Analysis assumptions — only in this report", "Supuestos del análisis — solo en este informe"], ["Histórico comparável", "Comparable history", "Histórico comparable"], ["Redução simulada nas despesas (%)", "Simulated expense reduction (%)", "Reducción simulada de gastos (%)"], ["Periodicidade de aporte aos objetivos", "Goal contribution frequency", "Periodicidad de aportación a objetivos"], ["Mensal — hipótese do relatório", "Monthly — report assumption", "Mensual — supuesto del informe"], ["Primeiro aporte aos objetivos", "First contribution to goals", "Primer aporte a objetivos"], ["Incluir lançamentos relevantes aos desvios", "Include transactions relevant to deviations", "Incluir movimientos relevantes para las desviaciones"], ["Confira a janela histórica e a taxa de redução entre zero e cem.", "Check the history window and the reduction rate between zero and one hundred.", "Revise la ventana histórica y la tasa de reducción entre cero y cien."], ["Informe uma periodicidade válida e primeiro aporte a partir da referência.", "Provide a valid frequency and a first contribution on or after the reference date.", "Indique una periodicidad válida y un primer aporte a partir de la fecha de referencia."], ["Previsto combina realizados e pendências do mesmo recorte, sem dupla contagem; é condicionado à liquidação das pendências. Resultado não é saldo bancário. Investimentos são apresentados separadamente das despesas. Meta ausente não é substituída pelo padrão do aplicativo.", "Planned combines actuals and pending items in the same selection without double counting; it depends on their settlement. Result is not a bank balance. Investments are separate from expenses. A missing target is not replaced by the app default.", "Previsto combina realizados y pendientes de la misma selección sin doble cómputo; depende de liquidar los pendientes. El resultado no es saldo bancario. Las inversiones se separan de los gastos. Una meta ausente no se sustituye por el valor predeterminado de la aplicación."], ["Receitas são comparadas apenas às receitas; despesas apenas às despesas. Subitens exibem participação na rubrica e no total do respectivo tipo. Concentração elevada, isoladamente, não significa gasto excessivo.", "Income is compared only with income; expenses only with expenses. Subcategories show their share of the category and the corresponding type total. High concentration alone does not mean excessive spending.", "Los ingresos se comparan solo con ingresos; los gastos solo con gastos. Las subcategorías muestran su participación en la categoría y en el total del tipo correspondiente. Una concentración elevada por sí sola no significa gasto excesivo."], ["O gráfico resume até cinco rubricas; a tabela preserva todas as rubricas e subitens do recorte.", "The chart summarizes up to five categories; the table preserves all categories and subcategories in the selection.", "El gráfico resume hasta cinco categorías; la tabla conserva todas las categorías y subcategorías de la selección."], ["Percentual não calculável sem base anterior positiva ou comparação equivalente. Uma melhora absoluta pode existir mesmo quando o resultado anterior é negativo.", "Percentage cannot be calculated without a positive prior baseline or equivalent comparison. An absolute improvement may exist even when the prior result is negative.", "El porcentaje no se puede calcular sin base anterior positiva o comparación equivalente. Puede haber mejora absoluta aunque el resultado anterior sea negativo."], ["Sem gráfico histórico contínuo quando faltam meses; consulte a tabela. A presença de registros não confirma completude da base.", "No continuous historical chart when months are missing; see the table. Having records does not confirm database completeness.", "No hay gráfico histórico continuo cuando faltan meses; consulte la tabla. La presencia de registros no confirma la integridad de la base."], ["Limites são mensais e cadastrados. O realizado respeita apenas os filtros e datas do relatório; um recorte parcial não representa o orçamento inteiro. Ausência de limite não equivale a limite zero.", "Limits are monthly and recorded. Actuals follow only the report filters and dates; a partial selection does not represent the full budget. A missing limit is not a zero limit.", "Los límites son mensuales y registrados. Lo realizado respeta solo los filtros y fechas del informe; una selección parcial no representa todo el presupuesto. Un límite ausente no equivale a cero."], ["Periodicidade e primeiro aporte são hipóteses opcionais deste relatório, não alterações nas fichas. Sem ambas as premissas válidas, aporte necessário e conclusão não são calculados. Cálculo mensal sem rendimentos, com datas ajustadas ao fim do mês quando necessário, até 1.200 parcelas. O valor acumulado corresponde à data informada; aportes posteriores não cadastrados não são presumidos.", "Frequency and first contribution are optional report assumptions, not changes to planning records. Without both valid assumptions, required contribution and completion are not calculated. Monthly calculation assumes no returns, dates adjusted to month-end when needed, and up to 1,200 installments. The accumulated amount is as of the reported date; later unrecorded contributions are not assumed.", "La periodicidad y el primer aporte son supuestos opcionales del informe, no cambios en las fichas. Sin ambos supuestos válidos no se calculan el aporte necesario ni la finalización. El cálculo mensual no incluye rendimientos, ajusta fechas a fin de mes si hace falta y permite hasta 1.200 cuotas. El importe acumulado corresponde a la fecha informada; no se presuponen aportes posteriores no registrados."], ["Investimentos já integram os ativos; não são somados novamente. A posição é a última informada até a referência, não uma avaliação de mercado atualizada.", "Investments are already included in assets and are not added again. The position is the latest reported by the reference date, not an updated market valuation.", "Las inversiones ya integran los activos y no se suman de nuevo. La posición es la última informada hasta la referencia, no una valoración de mercado actualizada."], ["Sem posição patrimonial informada para este escopo. Não significa patrimônio igual a zero.", "No asset position reported for this scope. This does not mean zero net worth.", "No hay posición patrimonial informada para este ámbito. No significa patrimonio igual a cero."], ["Taxa ou parcela ausente não é zero. Amortização reutiliza o cálculo existente: taxa e parcela mensais constantes, sem novas dívidas nem encargos extras. Sem premissas suficientes, término não calculável. Não some dívidas detalhadas novamente às dívidas já incluídas na posição patrimonial.", "A missing rate or installment is not zero. Amortization reuses the existing calculation: constant monthly rate and installment, no new debts or extra charges. Without sufficient assumptions, completion cannot be calculated. Do not add detailed debts again to liabilities already included in the asset position.", "Una tasa o cuota ausente no es cero. La amortización reutiliza el cálculo existente: tasa y cuota mensuales constantes, sin nuevas deudas ni cargos extra. Sin supuestos suficientes no se calcula la finalización. No sume de nuevo las deudas detalladas a las ya incluidas en la posición patrimonial."], ["Redução hipotética sobre despesas líquidas pagas do recorte, somente quando esse total é positivo. Mantém receitas e aportes. Não presume juros, retornos, aumento de renda nem viabilidade de cortar gastos essenciais; não altera registros e não garante economia futura.", "Hypothetical reduction in net paid expenses in the selection, only when that total is positive. Income and contributions stay unchanged. No interest, returns, income growth or feasibility of cutting essential expenses are assumed; it does not alter records or guarantee future savings.", "Reducción hipotética de gastos netos pagados de la selección, solo si el total es positivo. Mantiene ingresos y aportaciones. No supone intereses, rendimientos, aumento de ingresos ni viabilidad de recortar gastos esenciales; no altera registros ni garantiza ahorro futuro."], ["Confira a completude dos dados e suas metas antes de decidir.", "Check data completeness and your goals before deciding.", "Revise la integridad de los datos y sus metas antes de decidir."], ["Até oito maiores despesas pagas do recorte, por valor, para apoiar a conferência. Não é extrato completo nem diagnóstico de gasto excessivo. O extrato completo permanece no Fluxo de Caixa.", "Up to eight largest paid expenses by amount in the selection to support review. This is neither a full statement nor a diagnosis of excessive spending. The full statement remains in Cash Flow.", "Hasta ocho mayores gastos pagados por importe de la selección para apoyar la revisión. No es extracto completo ni diagnóstico de gasto excesivo. El extracto completo permanece en Flujo de caja."], ["Fichas de planejamento indisponíveis para seleção de contas incompatível. Selecione uma conta ou o escopo integral para consultar metas, orçamento, patrimônio e dívidas.", "Planning records unavailable for an incompatible account selection. Select one account or the full scope to review goals, budget, assets and debts.", "Fichas de planificación no disponibles para una selección de cuentas incompatible. Seleccione una cuenta o el ámbito completo para consultar metas, presupuesto, patrimonio y deudas."], ["Fichas correspondem à conta e pessoa selecionadas. Filtros de rubrica, subitem, tipo e situação recortam lançamentos; não distribuem automaticamente patrimônio, dívidas ou objetivos por categoria.", "Planning records correspond to the selected account and person type. Category, subcategory, type and status filters select transactions; they do not automatically allocate assets, debts or goals to categories.", "Las fichas corresponden a la cuenta y persona seleccionadas. Los filtros de categoría, subcategoría, tipo y estado recortan movimientos; no distribuyen automáticamente patrimonio, deudas ni objetivos por categoría."], ["Objetivos só recebem projeções com periodicidade e data válidas. Nenhuma premissa é gravada no cadastro.", "Goals receive projections only with valid frequency and dates. No assumption is saved in records.", "Los objetivos solo reciben proyecciones con periodicidad y fechas válidas. No se guarda ningún supuesto en el registro."], ["Referência da análise: {data}. Período efetivo: {inicio} — {fim}.", "Analysis reference: {data}. Effective period: {inicio} — {fim}.", "Referencia del análisis: {data}. Período efectivo: {inicio} — {fim}."], ["Melhora no resultado após aportes: {valor}.", "Improvement in result after contributions: {valor}.", "Mejora en el resultado tras aportaciones: {valor}."], ["Janela escolhida: {quantidade} meses. Mantém os filtros de conteúdo; o intervalo do autofiltro de datas é substituído pela janela histórica. Mês em andamento é parcial. Ausência de registros não é tratada como zero.", "Selected window: {quantidade} months. Content filters remain; the date autofilter range is replaced by the historical window. The current month is partial. Missing records are not treated as zero.", "Ventana elegida: {quantidade} meses. Mantiene filtros de contenido; el intervalo del autofiltro de fechas se sustituye por la ventana histórica. El mes en curso es parcial. La ausencia de registros no se trata como cero."], ["Hipótese escolhida: aportes mensais a partir de {data}, até o prazo de cada objetivo.", "Selected assumption: monthly contributions from {data} until each goal deadline.", "Supuesto elegido: aportes mensuales desde {data} hasta el plazo de cada objetivo."], ["Resultado após aportes negativo: {valor}. Confira despesas e aportes separadamente antes de ajustar o plano.", "Negative result after contributions: {valor}. Review expenses and contributions separately before adjusting the plan.", "Resultado negativo tras aportaciones: {valor}. Revise gastos y aportaciones por separado antes de ajustar el plan."], ["Para a meta cadastrada de {percentual}, faltam {valor} de economia neste recorte. Revise gastos e viabilidade da meta.", "The recorded target of {percentual} needs {valor} more savings in this selection. Review spending and target feasibility.", "Para la meta registrada de {percentual}, faltan {valor} de ahorro en esta selección. Revise gastos y viabilidad de la meta."], ["Categorias com realizado acima do limite cadastrado: {quantidade}. Confira os itens e o período do orçamento.", "Categories with actuals above the recorded limit: {quantidade}. Review items and the budget period.", "Categorías con realizado superior al límite registrado: {quantidade}. Revise elementos y período del presupuesto."], ["Há {quantidade} combinação(ões) de mês e rubrica sem orçamento informado. Considere cadastrar limites após conferir os lançamentos.", "There are {quantidade} month/category combinations without a reported budget. Consider recording limits after reviewing transactions.", "Hay {quantidade} combinaciones de mes y categoría sin presupuesto informado. Considere registrar límites tras revisar los movimientos."], ["Receitas ainda a receber: {valor}. Não foram somadas à receita realizada.", "Income still to be received: {valor}. It was not added to actual income.", "Ingresos aún por cobrar: {valor}. No se sumaron a los ingresos realizados."], ["Aumento registrado de {valor} nas receitas realizadas.", "Recorded increase of {valor} in actual income.", "Aumento registrado de {valor} en ingresos realizados."], ["Diminuição registrada de {valor} nas receitas realizadas.", "Recorded decrease of {valor} in actual income.", "Disminución registrada de {valor} en ingresos realizados."], ["Planejamento Financeiro · Análise e Planejamento Financeiro", "Financial Planning · Financial Analysis and Planning", "Planificación financiera · Análisis y planificación financiera"], ["Etapa 44.4: relatório estratégico de análise, orçamento, objetivos, patrimônio, dívidas e cenários de economia.", "Step 44.4: strategic analysis report, budget, goals, assets, debts and savings scenarios.", "Etapa 44.4: informe estratégico de análisis, presupuesto, objetivos, patrimonio, deudas y escenarios de ahorro."], ["Usa metas cadastradas e premissas explícitas para aportes; preserva Dashboard, Fluxo de Caixa e registros financeiros.", "Uses recorded targets and explicit contribution assumptions; preserves Dashboard, Cash Flow and financial records.", "Usa metas registradas y supuestos explícitos de aportes; conserva Panel, Flujo de caja y registros financieros."]]);
catalogue.push(...[["Nenhuma informação disponível para este recorte.","No information available for this selection.","No hay información disponible para esta selección."],["Quitada conforme saldo informado","Paid off according to reported balance","Liquidada según el saldo informado"],["Estes comentários comparam somente realizados.","These comments compare actuals only.","Estos comentarios comparan solo los realizados."]]);
catalogue.push(...[["Etapa 44.5: padroniza a apresentação e a impressão dos três relatórios.", "Step 44.5: standardizes presentation and printing for the three reports.", "Etapa 44.5: unifica la presentación e impresión de los tres informes."], ["Melhora tabelas no celular, cores dos valores, cabeçalhos e paginação; preserva os cálculos e registros.", "Improves mobile tables, value colors, headers and pagination; preserves calculations and records.", "Mejora tablas móviles, colores de importes, encabezados y paginación; conserva cálculos y registros."]]);
catalogue.push(...[["Etapa 44.6: valida períodos, filtros e casos extremos dos três relatórios.", "Step 44.6: validates periods, filters and edge cases for the three reports.", "Etapa 44.6: valida períodos, filtros y casos extremos de los tres informes."], ["Preserva cálculos, dados e apresentação; amplia os testes de saldos, pendências e comparações.", "Preserves calculations, data and presentation; expands tests for balances, pending items and comparisons.", "Conserva cálculos, datos y presentación; amplía pruebas de saldos, pendientes y comparaciones."]]);
catalogue.push(...[["Etapa 44.7: consolida a validação dos três relatórios financeiros.", "Step 44.7: consolidates validation of the three financial reports.", "Etapa 44.7: consolida la validación de los tres informes financieros."], ["Mantém os cálculos e a apresentação aprovados; inclui evidências de regressão e conferência de exportação.", "Preserves approved calculations and presentation; includes regression and export verification evidence.", "Conserva cálculos y presentación aprobados; incluye evidencias de regresión y revisión de exportación."]]);
catalogue.push(...[["Saldos de planejamento", "Planning balances", "Saldos de planificación"], ["Saldo inicial de planejamento", "Opening planning balance", "Saldo inicial de planificación"], ["Saldo atual calculado", "Calculated current balance", "Saldo actual calculado"], ["Saldo final projetado", "Projected closing balance", "Saldo final proyectado"], ["Saldos de planejamento do mesmo recorte e escopo, não bancários conciliados. Atual = abertura + movimento realizado; projetado = abertura + movimento previsto, condicionado à liquidação das pendências. Saldos dependem da completude da base.", "Planning balances for the same selection and scope, not reconciled bank balances. Current = opening + actual movement; projected = opening + planned movement, conditional on pending settlement. Balances depend on data completeness.", "Saldos de planificación del mismo período y ámbito, no saldos bancarios conciliados. Actual = apertura + movimiento realizado; proyectado = apertura + movimiento previsto, condicionado a liquidar los pendientes. Los saldos dependen de datos completos."], ["Cinco maiores rubricas de despesas previstas", "Five largest planned expense categories", "Cinco mayores categorías de gastos previstos"], ["Cinco maiores rubricas de despesas realizadas", "Five largest actual expense categories", "Cinco mayores categorías de gastos realizados"], ["Total previsto", "Planned total", "Total previsto"], ["Participação nas despesas previstas", "Share of planned expenses", "Participación en gastos previstos"], ["Participação nas despesas realizadas", "Share of actual expenses", "Participación en gastos realizados"], ["Não há despesas previstas neste recorte.", "There are no planned expenses in this selection.", "No hay gastos previstos en esta selección."], ["Não há despesas realizadas neste recorte.", "There are no actual expenses in this selection.", "No hay gastos realizados en esta selección."], ["Despesas previstas = realizadas + pendentes do mesmo recorte, sem dupla contagem.", "Planned expenses = actual + pending expenses in the same selection, without double counting.", "Gastos previstos = realizados + pendientes de la misma selección, sin doble cómputo."], ["Vencem hoje: {quantidade} pendência(s) — receitas {valor}, despesas {valor} e aportes {valor}. Confira os compromissos do dia.", "Due today: {quantidade} pending item(s) — income {valor}, expenses {valor} and contributions {valor}. Review today’s commitments.", "Vencen hoy: {quantidade} pendiente(s) — ingresos {valor}, gastos {valor} y aportaciones {valor}. Revise los compromisos del día."], ["Qualidade dos dados no recorte: {quantidade} lançamento(s) sem conta informada. Confira os cadastros. Nenhuma conta foi atribuída automaticamente.", "Data quality in this selection: {quantidade} transaction(s) without an account. Review the records. No account was assigned automatically.", "Calidad de datos en esta selección: {quantidade} movimiento(s) sin cuenta informada. Revise los registros. No se asignó ninguna cuenta automáticamente."], ["Qualidade dos dados no recorte: {quantidade} liquidado(s) com vencimento usado por falta de data efetiva. Confira os cadastros. Nenhuma conta foi atribuída automaticamente.", "Data quality in this selection: {quantidade} settled item(s) using due dates because settlement dates are missing. Review the records. No account was assigned automatically.", "Calidad de datos en esta selección: {quantidade} liquidado(s) con vencimiento usado por falta de fecha efectiva. Revise los registros. No se asignó ninguna cuenta automáticamente."], ["Qualidade dos dados no recorte: {quantidade} lançamento(s) sem conta informada; {quantidade} liquidado(s) com vencimento usado por falta de data efetiva. Confira os cadastros. Nenhuma conta foi atribuída automaticamente.", "Data quality in this selection: {quantidade} transaction(s) without an account; {quantidade} settled item(s) using due dates because settlement dates are missing. Review the records. No account was assigned automatically.", "Calidad de datos en esta selección: {quantidade} movimiento(s) sin cuenta informada; {quantidade} liquidado(s) con vencimiento usado por falta de fecha efectiva. Revise los registros. No se asignó ninguna cuenta automáticamente."], ["Etapa 44.8.1: destaca vencimentos de hoje e qualidade dos dados no Dashboard gerencial.", "Step 44.8.1: highlights items due today and data quality in the management Dashboard.", "Etapa 44.8.1: destaca vencimientos de hoy y calidad de datos en el Panel gerencial."], ["Separa rankings previstos e realizados, colore resultados e mostra saldos de planejamento compatíveis.", "Separates planned and actual rankings, colors results and shows compatible planning balances.", "Separa clasificaciones previstas y realizadas, colorea resultados y muestra saldos de planificación compatibles."]]);
catalogue.push(...[["Menor saldo projetado datado", "Lowest dated projected balance", "Menor saldo proyectado fechado"], ["Não calculável sem saldo inicial compatível. Movimento líquido não é saldo disponível.", "Cannot be calculated without a compatible opening balance. Net movement is not available cash.", "No calculable sin saldo inicial compatible. El movimiento neto no es saldo disponible."], ["Não calculável: não há movimentos pendentes com datas válidas para a projeção.", "Cannot be calculated: no pending movements have valid projection dates.", "No calculable: no hay movimientos pendientes con fechas válidas para la proyección."], ["Insuficiência de caixa na projeção datada. Confira vencimentos e disponibilidade real.", "Cash shortfall in the dated projection. Review due dates and actual availability.", "Insuficiencia de caja en la proyección fechada. Revise vencimientos y disponibilidad real."], ["Não há saldo negativo na projeção datada; isso não confirma disponibilidade bancária.", "There is no negative balance in the dated projection; this does not confirm bank availability.", "No hay saldo negativo en la proyección fechada; esto no confirma disponibilidad bancaria."], ["Projeção datada incompleta: há pendências sem data futura válida. O menor saldo observado não abrange esses itens.", "Incomplete dated projection: some pending items have no valid future date. The lowest observed balance excludes those items.", "Proyección fechada incompleta: hay pendientes sin fecha futura válida. El menor saldo observado no incluye esos movimientos."], ["Saldo de planejamento condicionado às hipóteses selecionadas e à completude dos registros; não é saldo bancário conciliado.", "Planning balance conditional on selected assumptions and complete records; not a reconciled bank balance.", "Saldo de planificación condicionado a las hipótesis seleccionadas y a registros completos; no es saldo bancario conciliado."], ["Movimento líquido condicional", "Conditional net movement", "Movimiento neto condicional"], ["Comparação limitada a nenhum, até três recebíveis individuais na ordem do recorte, seleção atual e todos os recebíveis. Não são geradas combinações. Demais saídas pendentes são mantidas. Saldo final = abertura compatível + movimento condicional.", "Comparison limited to none, up to three individual receivables in selection order, current selection and all receivables. No combinations are generated. Other pending outflows remain included. Closing balance = compatible opening + conditional movement.", "Comparación limitada a ninguno, hasta tres cobros individuales en el orden del período, selección actual y todos los cobros. No se generan combinaciones. Se mantienen las demás salidas pendientes. Saldo final = apertura compatible + movimiento condicional."], ["Não há liquidações realizadas neste recorte. Isso não indica ausência de vínculo de conta nos lançamentos pendentes.", "There are no settled transactions in this selection. This does not indicate missing account links in pending transactions.", "No hay movimientos liquidados en esta selección. Esto no indica falta de vínculo de cuenta en los movimientos pendientes."], ["Há liquidações sem vínculo de conta informado. Nenhuma conta foi atribuída automaticamente.", "Some settled transactions have no account link. No account was assigned automatically.", "Hay movimientos liquidados sin vínculo de cuenta. No se asignó ninguna cuenta automáticamente."], ["Não há liquidações realizadas neste recorte.", "There are no settled transactions in this selection.", "No hay movimientos liquidados en esta selección."], ["Semana de {data}", "Week of {data}", "Semana del {data}"], ["Receitas selecionadas (verde) · Despesas e aportes pendentes (vermelho). Semanas sem movimento registrado são incluídas; isso não confirma completude da base.", "Selected income (green) · Pending expenses and contributions (red). Weeks with no recorded movement are included; this does not confirm complete data.", "Ingresos seleccionados (verde) · Gastos y aportaciones pendientes (rojo). Se incluyen semanas sin movimientos registrados; esto no confirma datos completos."], ["Etapa 44.8.2: destaca saldo mínimo datado e saldo final dos cenários de caixa.", "Step 44.8.2: highlights the dated minimum balance and scenario closing balances.", "Etapa 44.8.2: destaca el saldo mínimo fechado y saldos finales de los escenarios."]]);
catalogue.push(...[["Pendências do período", "Pending items for the period", "Pendientes del período"], ["Pendência", "Pending item", "Pendiente"], ["Valor pendente", "Pending amount", "Valor pendiente"], ["Aportes a pagar", "Contributions payable", "Aportaciones por pagar"], ["Comprometimento da receita prevista", "Planned income commitment", "Compromiso de los ingresos previstos"], ["Poupança prevista antes dos aportes", "Planned savings before contributions", "Ahorro previsto antes de aportaciones"], ["Receitas previstas — realizadas e a receber", "Planned income — received and receivable", "Ingresos previstos — recibidos y por cobrar"], ["Receita prevista", "Planned income", "Ingreso previsto"], ["Participação nas receitas previstas", "Share of planned income", "Participación en ingresos previstos"], ["Valor previsto", "Planned amount", "Valor previsto"], ["Concentração das receitas previstas — até cinco rubricas", "Planned income concentration — up to five categories", "Concentración de ingresos previstos — hasta cinco categorías"], ["Despesas previstas — pagas e a pagar", "Planned expenses — paid and payable", "Gastos previstos — pagados y por pagar"], ["Despesas previstas — até cinco rubricas", "Planned expenses — up to five categories", "Gastos previstos — hasta cinco categorías"], ["Sem registros históricos para gerar gráfico. A presença de registros não confirma completude da base.", "No historical records to plot. Recorded transactions do not confirm complete data.", "Sin registros históricos para generar gráfico. La presencia de registros no confirma datos completos."], ["Previsto filtrado", "Filtered planned amount", "Previsto filtrado"], ["Restante projetado", "Projected remaining amount", "Restante proyectado"], ["Utilização projetada", "Projected utilization", "Utilización proyectada"], ["Rubricas previstas sem orçamento", "Planned categories without budgets", "Categorías previstas sin presupuesto"], ["Aporte necessário por parcela", "Required contribution per installment", "Aportación necesaria por cuota"], ["Cálculo sem rendimentos, conforme periodicidade escolhida, com datas ajustadas ao fim do mês quando necessário, até 1.200 parcelas.", "Calculation without returns, at the selected frequency, with dates adjusted to month-end when necessary, up to 1,200 installments.", "Cálculo sin rendimientos, según periodicidad elegida, con fechas ajustadas al fin de mes cuando sea necesario, hasta 1.200 cuotas."], ["Periodicidade simulada: {texto}. Primeira data: {data}.", "Simulated frequency: {texto}. First date: {data}.", "Periodicidad simulada: {texto}. Primera fecha: {data}."], ["Base da economia simulada", "Basis for simulated savings", "Base del ahorro simulado"], ["Base das despesas na simulação", "Expense basis in the simulation", "Base de gastos en la simulación"], ["Redução escolhida na base indicada", "Chosen reduction on the indicated basis", "Reducción elegida sobre la base indicada"], ["Semanal — hipótese do relatório", "Weekly — report assumption", "Semanal — hipótesis del informe"], ["Trimestral — hipótese do relatório", "Quarterly — report assumption", "Trimestral — hipótesis del informe"], ["Anual — hipótese do relatório", "Annual — report assumption", "Anual — hipótesis del informe"], ["Redução hipotética sobre a base escolhida, somente quando o total de despesas é positivo. A base prevista inclui pagos e pendentes, sem dupla contagem. Mantém receitas e aportes da mesma base.", "Hypothetical reduction on the chosen basis only when total expenses are positive. The planned basis includes paid and pending items without double counting. Income and contributions use the same basis.", "Reducción hipotética sobre la base elegida solo cuando el total de gastos es positivo. La base prevista incluye pagados y pendientes sin doble cómputo. Mantiene ingresos y aportaciones de la misma base."], ["Escolha uma base válida para a economia simulada.", "Choose a valid basis for simulated savings.", "Elija una base válida para el ahorro simulado."], ["Maior origem de receita prevista: {percentual}. Confira a dependência desta origem; concentração isolada não confirma risco.", "Largest planned income source: {percentual}. Review dependence on this source; concentration alone does not confirm risk.", "Mayor origen de ingresos previstos: {percentual}. Revise la dependencia de este origen; la concentración aislada no confirma riesgo."], ["Variação entre primeiro e último resultado histórico observado: {valor}. Meses sem registros permanecem desconhecidos.", "Change between first and last observed historical results: {valor}. Months without records remain unknown.", "Variación entre el primer y último resultado histórico observado: {valor}. Los meses sin registros siguen siendo desconocidos."], ["Rubricas com previsto acima do orçamento: {quantidade}. Confira os compromissos antes de ajustar limites.", "Categories with planned expenses above budget: {quantidade}. Review commitments before adjusting limits.", "Categorías con previsto por encima del presupuesto: {quantidade}. Revise compromisos antes de ajustar límites."], ["Rubricas previstas sem orçamento: {quantidade}. Ausência de limite não significa limite zero.", "Planned categories without budgets: {quantidade}. A missing limit does not mean a zero limit.", "Categorías previstas sin presupuesto: {quantidade}. La ausencia de límite no significa límite cero."], ["Há metas sem premissas suficientes para estimar aportes. Informe periodicidade e primeira data se desejar simular.", "Some goals lack sufficient assumptions to estimate contributions. Enter a frequency and first date to simulate.", "Hay metas sin hipótesis suficientes para estimar aportaciones. Indique periodicidad y primera fecha si desea simular."], ["Resultado previsto após aportes negativo: {valor}. Revise despesas e recebimentos pendentes.", "Negative planned result after contributions: {valor}. Review pending expenses and receipts.", "Resultado previsto negativo tras aportaciones: {valor}. Revise gastos y cobros pendientes."], ["Possíveis duplicidades — conferir", "Possible duplicates — review", "Posibles duplicados — revisar"], ["Até dez pares com mesma descrição, tipo e data e diferença de até dois centavos. Não confirma duplicidade; nenhum registro foi excluído ou reclassificado.", "Up to ten pairs with the same description, type and date and up to two cents difference. This does not confirm duplication; no record was deleted or reclassified.", "Hasta diez pares con la misma descripción, tipo y fecha y diferencia de hasta dos centavos. No confirma duplicidad; no se eliminó ni reclasificó ningún registro."], ["Primeiro valor", "First amount", "Primer valor"], ["Segundo valor", "Second amount", "Segundo valor"], ["Periodicidade e primeiro aporte são hipóteses opcionais deste relatório, não alterações nas fichas. Sem ambas as premissas válidas, aporte necessário e conclusão não são calculados. Cálculo sem rendimentos, conforme periodicidade escolhida, com datas ajustadas ao fim do mês quando necessário, até 1.200 parcelas. O valor acumulado corresponde à data informada; aportes posteriores não cadastrados não são presumidos.", "Frequency and first contribution date are optional assumptions for this report, not changes to planning records. Without both valid assumptions, required contributions and completion are not calculated. No returns are assumed. Dates follow the chosen frequency and adjust to month-end when needed, up to 1,200 installments. Accumulated amounts refer to their recorded date; unrecorded later contributions are not assumed.", "La periodicidad y la primera aportación son hipótesis opcionales de este informe, no cambios en las fichas. Sin ambas hipótesis válidas no se calculan aportaciones ni conclusión. No se presumen rendimientos. Las fechas siguen la periodicidad elegida y se ajustan al fin de mes cuando es necesario, hasta 1.200 cuotas. El acumulado corresponde a su fecha informada; no se presumen aportaciones posteriores sin registrar."], ["Relatórios finais: pendências separadas, planejamento previsto, histórico com lacunas e conferência de possíveis duplicidades.", "Final reports: separate pending items, planned figures, history with gaps and possible duplicate review.", "Informes finales: pendientes separados, planificación prevista, histórico con lagunas y revisión de posibles duplicados."]]);
catalogue.push(...[["Redução hipotética nas despesas variáveis (%; opcional)", "Hypothetical reduction in variable expenses (%; optional)", "Reducción hipotética de gastos variables (%; opcional)"], ["Horizonte da economia (meses; opcional)", "Savings horizon (months; optional)", "Horizonte del ahorro (meses; opcional)"], ["Sem percentual informado, não há economia presumida. Horizonte vazio usa o prazo de investimento, se informado. Parcelas e despesas fixas não são reduzidas.", "No savings are assumed without a percentage. A blank horizon uses the investment term if provided. Installments and fixed expenses are not reduced.", "Sin porcentaje informado no se presume ahorro. El horizonte vacío usa el plazo de inversión, si se informó. Las cuotas y los gastos fijos no se reducen."], ["A soma dos aportes dos objetivos supera a capacidade do cenário de economia. A mesma economia não pode financiar integralmente várias metas.", "Combined goal contributions exceed the capacity of the savings scenario. The same savings cannot fully fund multiple goals.", "La suma de aportaciones a objetivos supera la capacidad del escenario de ahorro. El mismo ahorro no puede financiar íntegramente varias metas."], ["A economia depende de uma redução hipotética nas despesas variáveis. Não foi aplicada aos lançamentos nem distribuída automaticamente às metas.", "Savings depend on a hypothetical reduction in variable expenses. No transaction was changed and no savings were automatically allocated to goals.", "El ahorro depende de una reducción hipotética de gastos variables. No se aplicó a movimientos ni se distribuyó automáticamente entre metas."], ["Economia e metas — cenário local sem rendimento", "Savings and goals — local scenario without returns", "Ahorro y metas — escenario local sin rendimientos"], ["Redução hipotética nas despesas variáveis", "Hypothetical variable expense reduction", "Reducción hipotética de gastos variables"], ["Economia mensal simulada", "Simulated monthly savings", "Ahorro mensual simulado"], ["Horizonte da economia em meses", "Savings horizon in months", "Horizonte del ahorro en meses"], ["Economia acumulada simulada", "Simulated accumulated savings", "Ahorro acumulado simulado"], ["Sobra mensal após redução hipotética", "Monthly surplus after hypothetical reduction", "Excedente mensual tras reducción hipotética"], ["Capacidade mensal atual limitada ao aporte declarado", "Current monthly capacity capped by declared contribution", "Capacidad mensual actual limitada a la aportación declarada"], ["Capacidade mensal no cenário limitada ao aporte declarado", "Scenario monthly capacity capped by declared contribution", "Capacidad mensual del escenario limitada a la aportación declarada"], ["Soma dos aportes necessários das metas", "Combined required goal contributions", "Suma de aportaciones necesarias para las metas"], ["A economia acumulada é mensal × horizonte, sem juros. Não é valor já poupado. O valor atual de cada meta permanece separado do capital livre e da reserva. A capacidade usa o menor valor entre o aporte declarado e a sobra não negativa; não aumenta o aporte automaticamente.", "Accumulated savings equal monthly savings × horizon, without interest. This is not money already saved. Each goal’s current amount remains separate from free capital and reserves. Capacity uses the lower of the declared contribution and nonnegative surplus; it does not automatically increase contributions.", "El ahorro acumulado es mensual × horizonte, sin intereses. No es dinero ya ahorrado. El valor actual de cada meta permanece separado del capital libre y la reserva. La capacidad usa el menor valor entre la aportación declarada y el excedente no negativo; no aumenta automáticamente las aportaciones."], ["A distribuição informada ultrapassa a capacidade mensal atual. O cálculo das metas, sozinho, não comprova orçamento disponível.", "The stated allocation exceeds current monthly capacity. Goal calculations alone do not confirm an available budget.", "La distribución informada supera la capacidad mensual actual. El cálculo de metas por sí solo no confirma presupuesto disponible."], ["A distribuição informada também ultrapassa a capacidade do cenário. Reduza ou redistribua aportes, reveja prazos ou premissas.", "The stated allocation also exceeds scenario capacity. Reduce or reallocate contributions, or review deadlines and assumptions.", "La distribución informada también supera la capacidad del escenario. Reduzca o redistribuya aportaciones y revise plazos o hipótesis."], ["Valor projetado no prazo sem rendimento", "Projected amount at deadline without returns", "Valor proyectado al plazo sin rendimientos"], ["Restante no prazo", "Shortfall at deadline", "Restante al plazo"], ["Meses necessários com o aporte destinado", "Months required with allocated contribution", "Meses necesarios con la aportación asignada"], ["Meta no prazo pelo aporte destinado", "Goal at deadline using allocated contribution", "Meta al plazo con la aportación asignada"], ["Atinge no cenário nominal", "Reached in the nominal scenario", "Se alcanza en el escenario nominal"], ["Não atinge no cenário nominal", "Not reached in the nominal scenario", "No se alcanza en el escenario nominal"], ["As metas disputam o mesmo orçamento mensal. Seus aportes são somados uma única vez e comparados com a capacidade conjunta. Nenhuma economia ou capital livre foi destinado automaticamente a cada objetivo. Cenários não garantem resultado e não alteram fichas nem lançamentos.", "Goals share the same monthly budget. Their contributions are added once and compared with joint capacity. No savings or free capital were automatically assigned to individual goals. Scenarios do not guarantee outcomes or change planning records or transactions.", "Las metas comparten el mismo presupuesto mensual. Sus aportaciones se suman una sola vez y se comparan con la capacidad conjunta. No se asignó automáticamente ahorro ni capital libre a cada objetivo. Los escenarios no garantizan resultados ni modifican fichas o movimientos."], ["Plano IA: economia e metas locais com capacidade conjunta e testes finais do assistente.", "AI plan: local savings and goals with shared budget capacity and final assistant tests.", "Plan IA: ahorro y metas locales con capacidad conjunta y pruebas finales del asistente."]]);
catalogue.push(...[["Itens das fichas do planejamento", "Planning record items", "Elementos de las fichas de planificación"], ["Itens do meu planejamento", "My planning items", "Elementos de mi planificación"], ["Itens do simulador de investimentos", "Investment simulator items", "Elementos del simulador de inversiones"], ["↑ Voltar aos cards", "↑ Back to cards", "↑ Volver a las tarjetas"], ["↑ Fechar item", "↑ Close item", "↑ Cerrar elemento"], ["Consulte bens, dívidas da posição e evolução patrimonial.", "View assets, liabilities and changes in net worth.", "Consulte bienes, deudas de la posición y evolución patrimonial."], ["Consulte saldos, parcelas e cronogramas de quitação.", "View balances, installments and repayment schedules.", "Consulte saldos, cuotas y calendarios de liquidación."], ["Acompanhe metas, valores acumulados e cobertura da reserva.", "Track goals, accumulated amounts and reserve coverage.", "Siga metas, importes acumulados y cobertura de la reserva."], ["Abra os cenários compartilhados de aportes e poupança.", "Open shared contribution and savings scenarios.", "Abra escenarios compartidos de aportaciones y ahorro."], ["Organize renda, despesas, economia e metas com orientação local.", "Organize income, expenses, savings and goals with local guidance.", "Organice ingresos, gastos, ahorro y metas con orientación local."], ["Gestão do planejamento", "Planning management", "Gestión de la planificación"], ["Exporte ou atualize as fichas do planejamento.", "Export or refresh planning records.", "Exporte o actualice las fichas de planificación."], ["Informe estimativas de economia para os cenários.", "Enter savings estimates for the scenarios.", "Indique estimaciones de ahorro para los escenarios."], ["Calcule aportes, prazos e gráficos no simulador compartilhado.", "Calculate contributions, terms and charts in the shared simulator.", "Calcule aportaciones, plazos y gráficos en el simulador compartido."], ["Confira compromissos e premissas antes de decidir.", "Review commitments and assumptions before deciding.", "Revise compromisos e hipótesis antes de decidir."], ["Compare cenários de renda fixa com taxas e premissas explícitas.", "Compare fixed income scenarios with explicit rates and assumptions.", "Compare escenarios de renta fija con tasas e hipótesis explícitas."], ["Acesse o orientador de economia e metas.", "Open the savings and goals guide.", "Acceda al orientador de ahorro y metas."], ["Metas e categorias essenciais", "Targets and essential categories", "Metas y categorías esenciales"], ["Defina metas de poupança e categorias essenciais.", "Set savings targets and essential categories.", "Defina metas de ahorro y categorías esenciales."], ["Informe o saldo de referência por data e escopo.", "Enter the reference balance by date and scope.", "Indique el saldo de referencia por fecha y ámbito."], ["Defina limites mensais por rubrica.", "Set monthly limits by category.", "Defina límites mensuales por categoría."], ["Registre ativos, dívidas e investimentos da posição.", "Record assets, liabilities and investments for the position.", "Registre activos, deudas e inversiones de la posición."], ["Informe saldos, parcelas e condições das dívidas.", "Enter debt balances, installments and terms.", "Indique saldos, cuotas y condiciones de las deudas."], ["Cadastre objetivos, valores acumulados e prazos.", "Record goals, accumulated amounts and deadlines.", "Registre objetivos, importes acumulados y plazos."], ["Registre ações e estimativas mensais de economia.", "Record actions and monthly savings estimates.", "Registre acciones y estimaciones mensuales de ahorro."], ["Patrimônio e posições informadas", "Net worth and recorded positions", "Patrimonio y posiciones informadas"], ["Objetivos e reserva de emergência", "Goals and emergency reserve", "Objetivos y reserva de emergencia"], ["Etapa Extra01: cards internos nas fichas, planejamento pessoal e simulador de investimentos.", "Extra Step01: internal cards for records, personal planning and the investment simulator.", "Etapa Extra01: tarjetas internas en fichas, planificación personal y simulador de inversiones."]]);
catalogue.push(...[["Dívidas e compromissos", "Debts and commitments", "Deudas y compromisos"], ["Oportunidades de economia", "Savings opportunities", "Oportunidades de ahorro"], ["Simulação de aportes mensais", "Monthly contribution simulation", "Simulación de aportaciones mensuales"], ["Prioridades e plano de conferência", "Priorities and review plan", "Prioridades y plan de revisión"], ["Simulador de Renda Fixa", "Fixed income simulator", "Simulador de renta fija"], ["Simulador de Poupanças", "Savings simulator", "Simulador de ahorro"], ["Saldo de abertura", "Opening balance", "Saldo de apertura"], ["Orçamento por categoria", "Budget by category", "Presupuesto por categoría"], ["Posição patrimonial", "Asset position", "Posición patrimonial"], ["Ficha de dívida", "Debt record", "Ficha de deuda"], ["Objetivo financeiro", "Financial goal", "Objetivo financiero"], ["Ação e economia estimada", "Action and estimated savings", "Acción y ahorro estimado"]]);
catalogue.push(["Etapa Extra02: filtro Tipo de pessoa no celular, com Todas, PF, PJ e Não classificado; mantém busca e período.", "Extra Step02: person type filter on mobile, with All, PF, PJ and Unclassified; preserves search and period.", "Etapa Extra02: filtro de tipo de persona en el móvil, con Todas, PF, PJ y Sin clasificar; mantiene búsqueda y período."]);
catalogue.push(...[["Voltar ao topo", "Back to top", "Volver arriba"], ["Etapa Extra03: botão discreto Voltar ao topo nas páginas e seções com rolagem.", "Extra Step03: discreet Back to top button on scrollable pages and sections.", "Etapa Extra03: botón discreto Volver arriba en páginas y secciones desplazables."]]);
catalogue.push(...[["Meses selecionados:", "Selected months:", "Meses seleccionados:"], ["Nenhum mês selecionado.", "No month selected.", "Ningún mes seleccionado."], ["Seleção de mês inválida.", "Invalid month selection.", "Selección de mes no válida."], ["Etapa Extra05: seleção múltipla de meses nos filtros mensais, com meses separados e relatórios no mesmo recorte.", "Extra Step05: multi-month selection in monthly filters, including separate months and reports using the same scope.", "Etapa Extra05: selección múltiple en filtros mensuales, incluidos meses separados e informes con el mismo alcance."]]);
catalogue.push(...[["Manuais HTML V5.1.3. O acesso é verificado pelo servidor.", "HTML manuals V5.1.3. Access is checked by the server.", "Manuales HTML V5.1.3. El servidor verifica el acceso."], ["Consultar PDFs anteriores", "View previous PDFs", "Consultar PDF anteriores"], ["Pesquisar nos PDFs anteriores", "Search previous PDFs", "Buscar en PDF anteriores"], ["Verificando autorização e carregando manual…", "Checking authorization and loading manual…", "Verificando autorización y cargando manual…"], ["Baixar HTML para consulta offline", "Download HTML for offline reference", "Descargar HTML para consulta sin conexión"], ["Voltar aos manuais", "Back to manuals", "Volver a los manuales"], ["Documento autorizado. Consulta offline disponível pelo botão Baixar HTML.", "Document authorized. Use Download HTML for offline reference.", "Documento autorizado. Use Descargar HTML para consultar sin conexión."], ["Pesquise nos manuais HTML V5.1.3 disponíveis para sua conta. Confira a orientação no documento antes de aplicá-la.", "Search the HTML manuals V5.1.3 available to your account. Check the document before following its guidance.", "Busque en los manuales HTML V5.1.3 disponibles para su cuenta. Consulte el documento antes de seguir sus indicaciones."], ["O servidor não autorizou o documento ou ele ainda não está disponível.", "The server denied access or the document is not available yet.", "El servidor denegó el acceso o el documento aún no está disponible."], ["O arquivo recebido não corresponde à versão aprovada.", "The received file does not match the approved version.", "El archivo recibido no coincide con la versión aprobada."], ["O documento recebido excede o tamanho permitido.", "The received document exceeds the size limit.", "El documento recibido supera el tamaño permitido."], ["A conta mudou. Abra o manual novamente.", "The account changed. Open the manual again.", "La cuenta cambió. Abra el manual de nuevo."], ["O índice de pesquisa não corresponde ao manual aprovado.", "The search index does not match the approved manual.", "El índice de búsqueda no coincide con el manual aprobado."], ["Não encontrei uma orientação relacionada nos manuais disponíveis. Tente outras palavras.", "No related guidance was found in the available manuals. Try different words.", "No se encontraron indicaciones relacionadas en los manuales disponibles. Pruebe otras palabras."], ["Texto reconhecido da imagem; confira os detalhes na página original.", "Text recognized from an image; check the original page for details.", "Texto reconocido de una imagen; consulte los detalles en la página original."], ["Abrir no manual", "Open in manual", "Abrir en el manual"]]);
catalogue.push(...[["Manuais HTML V5.1.3 com leitura autenticada e isolamento do aplicativo.", "HTML manuals V5.1.3 with authenticated reading and isolation from the application.", "Manuales HTML V5.1.3 con lectura autenticada y aislamiento de la aplicación."], ["Pesquisa nos manuais autorizados abre o capítulo ou a página; texto do guia reconhecido das imagens é identificado.", "Search in authorized manuals opens the chapter or page; text recognized from guide images is identified.", "La búsqueda en manuales autorizados abre el capítulo o la página; se identifica el texto reconocido de las imágenes."], ["PDFs, leitor e pesquisa anteriores preservados durante a validação. Dados financeiros, senhas e sincronização preservados.", "Previous PDFs, reader and search preserved during validation. Financial data, passwords and synchronization preserved.", "PDF, lector y búsqueda anteriores preservados durante la validación. Datos financieros, contraseñas y sincronización preservados."]]);
catalogue.push(["Corrige a autenticação e o fechamento do leitor e da pesquisa HTML na versão distribuída do usuário.", "Fixes authentication and closing of the HTML reader and search in the distributed user version.", "Corrige la autenticación y el cierre del lector y de la búsqueda HTML en la versión distribuida del usuario."]);
catalogue.push(...[["Sincronização", "Synchronization", "Sincronización"], ["Sincronizar lançamentos", "Synchronize entries", "Sincronizar movimientos"], ["Lançamentos e planejamento têm confirmações separadas. Salve suas alterações antes de sincronizar.", "Entries and planning have separate confirmations. Save your changes before synchronizing.", "Los movimientos y la planificación tienen confirmaciones separadas. Guarde sus cambios antes de sincronizar."], ["Reserva, classificações e recuperação", "Reserve, classifications and recovery", "Reserva, clasificaciones y recuperación"], ["As notas são sincronizadas separadamente no painel Notas.", "Notes synchronize separately in the Notes panel.", "Las notas se sincronizan por separado en el panel Notas."], ["Acessos à sincronização reunidos na Gestão do planejamento, com confirmações separadas e recuperação preservada.", "Synchronization access gathered in Planning management, with separate confirmations and recovery preserved.", "Accesos a la sincronización reunidos en Gestión de la planificación, con confirmaciones separadas y recuperación preservada."], ["A sincronização dos lançamentos não está disponível.", "Entry synchronization is unavailable.", "La sincronización de movimientos no está disponible."]]);
catalogue.push(...[["Repetir este lançamento todos os meses", "Repeat this entry every month", "Repetir este movimiento todos los meses"], ["Por quantos meses deseja repetir?", "For how many additional months?", "¿Durante cuántos meses adicionales?"], ["Personalizar período", "Custom period", "Personalizar período"], ["Meses adicionais", "Additional months", "Meses adicionales"], ["A quantidade corresponde aos meses adicionais após o lançamento original.", "The quantity is the additional months after the original entry.", "La cantidad corresponde a los meses adicionales después del movimiento original."], ["Salvar original e revisar repetições", "Save original and review repeats", "Guardar original y revisar repeticiones"], ["Meses adicionais após o lançamento original. Salvar grava o original; cancelar a prévia não cria repetições.", "Additional months after the original entry. Save records the original; cancelling the preview creates no repeats.", "Meses adicionales después del movimiento original. Guardar registra el original; cancelar la vista previa no crea repeticiones."], ["Prévia das repetições", "Repeat preview", "Vista previa de repeticiones"], ["Repetições mensais", "Monthly repeats", "Repeticiones mensuales"], ["O lançamento original já foi salvo. Esta prévia ainda não criou as repetições.", "The original entry is saved. This preview has not created repeats.", "El movimiento original ya está guardado. Esta vista previa todavía no ha creado repeticiones."], ["Confirmar geração", "Confirm creation", "Confirmar creación"], ["Baixar backup da geração", "Download creation backup", "Descargar copia de la generación"], ["Cancelar prévia", "Cancel preview", "Cancelar vista previa"], ["Visualizar prévia", "Show preview", "Ver vista previa"], ["Gerar", "Create", "Crear"], ["Conferir: ocorrência da série já existente", "Review: an entry from this series already exists", "Revisar: ya existe un movimiento de la serie"], ["Conferir: possível coincidência", "Review: possible match", "Revisar: posible coincidencia"], ["O banco mudou. Cancele e reabra a prévia.", "The database changed. Cancel and reopen the preview.", "La base cambió. Cancele y vuelva a abrir la vista previa."], ["A conta ou o banco mudou. Cancele e reabra a prévia.", "The account or database changed. Cancel and reopen the preview.", "La cuenta o la base cambió. Cancele y vuelva a abrir la vista previa."], ["Sem conexão. O original está salvo; as repetições não foram geradas.", "Offline. The original is saved; repeats were not created.", "Sin conexión. El original está guardado; no se crearon repeticiones."], ["O salvamento do original não foi confirmado.", "Saving the original was not confirmed.", "No se confirmó el guardado del original."], ["O original não foi confirmado. Confira o formulário.", "The original was not confirmed. Check the form.", "No se confirmó el original. Revise el formulario."], ["A geração não foi confirmada.", "Creation was not confirmed.", "No se confirmó la creación."], ["Selecione as repetições.", "Select the repeats.", "Seleccione las repeticiones."], ["Informe uma quantidade inteira de meses adicionais.", "Enter a whole number of additional months.", "Indique un número entero de meses adicionales."], ["Informe de 1 a 1200 meses adicionais.", "Enter between 1 and 1200 additional months.", "Indique entre 1 y 1200 meses adicionales."], ["Confira tipo, vencimento e valor do lançamento original.", "Check the type, due date and amount of the original entry.", "Revise tipo, vencimiento e importe del movimiento original."], ["O total excede a precisão monetária permitida.", "The total exceeds the allowed monetary precision.", "El total supera la precisión monetaria permitida."], ["Confira o valor e a seleção da linha.", "Check the amount and row selection.", "Revise el importe y la selección de la fila."], ["Há uma ocorrência da série ou possível coincidência. Confira antes de selecionar.", "An entry from the series or a possible match exists. Review it before selecting.", "Existe un movimiento de la serie o una posible coincidencia. Revíselo antes de seleccionar."], ["O lançamento original mudou. Reabra a prévia.", "The original entry changed. Reopen the preview.", "El movimiento original cambió. Vuelva a abrir la vista previa."], ["Repetições mensais com prazos, prévia editável e geração protegida por backup e confirmação.", "Monthly repeats with durations, editable preview and creation protected by backup and confirmation.", "Repeticiones mensuales con plazos, vista previa editable y creación protegida por copia y confirmación."], ["3 meses", "3 months", "3 meses"], ["6 meses", "6 months", "6 meses"], ["12 meses", "12 months", "12 meses"], ["24 meses", "24 months", "24 meses"]]);
catalogue.push(...[["A geração de repetições exige perfil de Administrador. Desmarque a repetição para salvar normalmente.", "Creating repeats requires an Administrator profile. Uncheck repeat to save normally.", "Crear repeticiones requiere un perfil de Administrador. Desmarque la repetición para guardar normalmente."], ["A conta mudou. Reabra o formulário.", "The account changed. Reopen the form.", "La cuenta cambió. Vuelva a abrir el formulario."], ["Revise uma origem por vez pelo formulário de lançamento. Nenhum registro foi gerado.", "Review one source at a time using the entry form. No entries were created.", "Revise un origen a la vez en el formulario. No se creó ningún movimiento."], ["Atualize o aplicativo para gerar recorrências com recuperação.", "Update the application to create repeats with recovery.", "Actualice la aplicación para crear repeticiones con recuperación."]]);
catalogue.push(...[["As repetições selecionadas foram criadas neste dispositivo.", "The selected repeats were created on this device.", "Las repeticiones seleccionadas se crearon en este dispositivo."], ["Geração protegida indisponível. Atualize o aplicativo.", "Protected creation is unavailable. Update the application.", "La creación protegida no está disponible. Actualice la aplicación."], ["repetição(ões) criada(s) neste dispositivo.", "repeat(s) created on this device.", "repetición(es) creada(s) en este dispositivo."], ["Sincronização pelo fluxo existente; confira a confirmação da nuvem.", "Synchronization uses the existing flow; check the cloud confirmation.", "La sincronización usa el flujo existente; compruebe la confirmación de la nube."], ["Gerar {quantidade} lançamento(s) futuros? O original já está salvo.", "Create {quantidade} future entry/entries? The original is already saved.", "¿Crear {quantidade} movimiento(s) futuro(s)? El original ya está guardado."], ["Marque Repetir este lançamento todos os meses no cadastro. A geração usa prévia, confirmação e recuperação protegida.", "Select Repeat this entry every month in the form. Creation uses a preview, confirmation and protected recovery.", "Marque Repetir este movimiento todos los meses en el formulario. La creación usa vista previa, confirmación y recuperación protegida."]]);
catalogue.push(...[["Preferências e critérios", "Preferences and criteria", "Preferencias y criterios"], ["Registrar ação de economia", "Record a savings action", "Registrar una acción de ahorro"], ["Fechar ficha e voltar aos indicadores", "Close form and return to indicators", "Cerrar ficha y volver a los indicadores"], ["Fichas abertas no contexto de cada área, com formulários únicos, dados e rascunhos preservados.", "Forms open in their corresponding areas, with single forms, data and drafts preserved.", "Las fichas se abren en su área correspondiente, con formularios únicos, datos y borradores preservados."]]);
catalogue.push(...[["Resumo das despesas", "Expense summary", "Resumen de gastos"], ["Cinco indicadores e três detalhes.", "Five indicators and three details.", "Cinco indicadores y tres detalles."], ["Onde estou gastando mais?", "Where am I spending the most?", "¿Dónde gasto más?"], ["Cinco maiores Rubricas e outras despesas.", "Five largest categories and other expenses.", "Cinco categorías principales y otros gastos."], ["Comparação com o período anterior", "Comparison with the previous period", "Comparación con el período anterior"], ["Valores e variações em períodos equivalentes.", "Amounts and changes over equivalent periods.", "Importes y variaciones en períodos equivalentes."], ["Quanto posso economizar?", "How much can I save?", "¿Cuánto puedo ahorrar?"], ["Hipótese de redução de 0% a 30%.", "Hypothetical reduction from 0% to 30%.", "Reducción hipotética del 0% al 30%."], ["Sugestões para economizar", "Suggestions for saving", "Sugerencias para ahorrar"], ["Orientações locais explicadas pelos dados.", "Local guidance explained by the data.", "Orientaciones locales explicadas por los datos."], ["Confira despesas, comparações e oportunidades pelos dados.", "Review expenses, comparisons and opportunities from your data.", "Revise gastos, comparaciones y oportunidades según sus datos."], ["Seções de oportunidades de economia", "Savings opportunity sections", "Secciones de oportunidades de ahorro"], ["Total de despesas", "Total expenses", "Total de gastos"], ["Despesas fixas", "Fixed expenses", "Gastos fijos"], ["Despesas variáveis", "Variable expenses", "Gastos variables"], ["Juros, multas e encargos", "Interest, penalties and charges", "Intereses, multas y cargos"], ["Economia potencial", "Potential savings", "Ahorro potencial"], ["O cadastro não distingue despesas fixas e variáveis.", "The records do not distinguish fixed and variable expenses.", "Los registros no distinguen gastos fijos y variables."], ["Subconjunto das despesas; não somar novamente.", "A subset of expenses; do not add it again.", "Subconjunto de gastos; no sumar de nuevo."], ["Subtotal identificado; classificação financeira incompleta.", "Identified subtotal; financial classification is incomplete.", "Subtotal identificado; clasificación financiera incompleta."], ["Hipótese sobre a base variável elegível; não é economia realizada.", "Hypothesis based on eligible variable expenses; these are not actual savings.", "Hipótesis sobre gastos variables elegibles; no es ahorro realizado."], ["Sem classificação fixa/variável:", "Without fixed/variable classification:", "Sin clasificación fija/variable:"], ["Conferir classificação no Painel de Lançamentos", "Review classification in the entries panel", "Revisar clasificación en el panel de registros"], ["Mais três detalhes das despesas", "Three more expense details", "Tres detalles adicionales de gastos"], ["Assinaturas e serviços", "Subscriptions and services", "Suscripciones y servicios"], ["Não existe classificação de assinatura no cadastro.", "The records have no subscription classification.", "Los registros no tienen clasificación de suscripción."], ["Maior despesa do período", "Largest expense in the period", "Mayor gasto del período"], ["Rubrica com maior gasto", "Category with the highest spending", "Categoría con mayor gasto"], ["Outras despesas", "Other expenses", "Otros gastos"], ["Cinco maiores Rubricas e demais agrupadas. Clique para conferir sem alterar os filtros.", "Five largest categories with the rest grouped together. Click to review without changing filters.", "Cinco categorías principales y el resto agrupadas. Haga clic para revisar sin cambiar los filtros."], ["Recolher lançamentos", "Collapse entries", "Contraer registros"], ["Mês anterior completo", "Previous complete month", "Mes anterior completo"], ["Intervalo anterior de igual duração", "Previous interval of equal duration", "Intervalo anterior de igual duración"], ["Recorte parcial", "Partial period", "Período parcial"], ["Mesmos filtros de conteúdo.", "Same content filters.", "Mismos filtros de contenido."], ["Valores não confirmados: confira IDs e valores antes de comparar.", "Unconfirmed amounts: review IDs and values before comparing.", "Importes sin confirmar: revise los ID y valores antes de comparar."], ["Anterior", "Previous", "Anterior"], ["Atual", "Current", "Actual"], ["Diferença", "Difference", "Diferencia"], ["Variação", "Change", "Variación"], ["↑ Aumento", "↑ Increase", "↑ Aumento"], ["↓ Redução", "↓ Decrease", "↓ Reducción"], ["Estável", "Unchanged", "Sin cambios"], ["Sem lançamentos nos dois períodos.", "No entries in either period.", "Sin registros en ambos períodos."], ["Comparação indisponível: selecione um intervalo delimitado e contínuo.", "Comparison unavailable: select a bounded, continuous interval.", "Comparación no disponible: seleccione un intervalo delimitado y continuo."], ["Redução hipotética", "Hypothetical reduction", "Reducción hipotética"], ["Redução hipotética de despesas variáveis", "Hypothetical reduction of variable expenses", "Reducción hipotética de gastos variables"], ["Base variável elegível", "Eligible variable expense base", "Base variable elegible"], ["Economia do período", "Savings for the period", "Ahorro del período"], ["Despesas variáveis após redução", "Variable expenses after reduction", "Gastos variables después de la reducción"], ["Base indisponível: não há classificação de despesas variáveis no cadastro. Essencialidade, recorrência e natureza financeira não definem essa classificação.", "Base unavailable: the records have no variable expense classification. Essentiality, recurrence and financial nature do not define this classification.", "Base no disponible: los registros no tienen clasificación de gastos variables. Esencialidad, recurrencia y naturaleza financiera no definen esta clasificación."], ["Economia = base × percentual / 100; despesas variáveis após redução = base − economia. Sem projeção mensal/anual enquanto a base não for suficiente. Não altera lançamentos nem ações salvas.", "Savings = base × percentage / 100; variable expenses after reduction = base − savings. No monthly or annual projection without a sufficient base. Entries and saved actions are not changed.", "Ahorro = base × porcentaje / 100; gastos variables tras la reducción = base − ahorro. Sin proyección mensual o anual sin base suficiente. No cambia registros ni acciones guardadas."], ["Não foram identificadas oportunidades pelas regras atuais.", "No opportunities were identified by the current rules.", "No se identificaron oportunidades según las reglas actuales."], ["Orientações locais para conferência; não recomendam cortar despesas essenciais. Não são somadas às ações do planejamento.", "Local guidance for review; it does not recommend cutting essential expenses. It is not added to planning actions.", "Orientaciones locales para revisión; no recomiendan recortar gastos esenciales. No se suman a las acciones de planificación."], ["Juros, multas ou encargos explicitamente classificados no recorte.", "Interest, penalties or charges explicitly classified in the period.", "Intereses, multas o cargos clasificados explícitamente en el período."], ["Confira a origem e as condições antes de renegociar.", "Review the source and terms before renegotiating.", "Revise el origen y las condiciones antes de renegociar."], ["Aumento em relação ao intervalo anterior equivalente.", "Increase compared with the previous equivalent interval.", "Aumento respecto al intervalo anterior equivalente."], ["Confira os lançamentos e preserve as despesas essenciais.", "Review the entries and preserve essential expenses.", "Revise los registros y preserve los gastos esenciales."], ["Redução em relação ao intervalo anterior equivalente.", "Decrease compared with the previous equivalent interval.", "Reducción respecto al intervalo anterior equivalente."], ["Confira se houve mudança de datas ou pagamentos antes de considerar economia recorrente.", "Check for date or payment changes before treating it as recurring savings.", "Revise cambios de fechas o pagos antes de considerarlo ahorro recurrente."], ["Oportunidades de economia com cinco seções automáticas, comparação equivalente e hipóteses sem gravação.", "Savings opportunities with five automatic sections, equivalent comparisons and hypotheses without saving.", "Oportunidades de ahorro con cinco secciones automáticas, comparación equivalente e hipótesis sin guardar."], ["Pagas:", "Paid:", "Pagadas:"], ["Pendentes:", "Pending:", "Pendientes:"], ["Por status ou data futura:", "By status or future date:", "Por estado o fecha futura:"]]);
catalogue.push(...[["Há despesas sem valor válido neste recorte. Totais e comparações permanecem incompletos; confira os lançamentos.", "Some expenses have no valid amount in this period. Totals and comparisons remain incomplete; review the entries.", "Hay gastos sin importe válido en este período. Los totales y comparaciones siguen incompletos; revise los registros."], ["Subtotal com valor conhecido:", "Subtotal with known amounts:", "Subtotal con importes conocidos:"], ["lançamentos sem valor válido", "entries without a valid amount", "registros sin importe válido"]]);
catalogue.push(...[["Comportamento da despesa", "Expense behavior", "Comportamiento del gasto"], ["Não classificada", "Unclassified", "Sin clasificar"], ["Fixa", "Fixed", "Fijo"], ["Variável", "Variable", "Variable"], ["É assinatura ou serviço recorrente?", "Is this a subscription or recurring service?", "¿Es una suscripción o servicio recurrente?"], ["Comportamento e assinatura valem somente para este lançamento. Não alteram o valor nem o status.", "Behavior and subscription apply only to this entry. They do not change its amount or status.", "El comportamiento y la suscripción se aplican solo a este registro. No cambian el importe ni el estado."], ["Classificação da despesa inválida. Escolha novamente Comportamento e Assinatura antes de salvar.", "Invalid expense classification. Select Behavior and Subscription again before saving.", "Clasificación del gasto inválida. Seleccione de nuevo Comportamiento y Suscripción antes de guardar."], ["Classificação da despesa em rascunho. Salvar lançamento grava os campos; Cancelar descarta.", "Expense classification is a draft. Save entry saves the fields; Cancel discards them.", "La clasificación del gasto es un borrador. Guardar registro guarda los campos; Cancelar los descarta."], ["Classificação da despesa inválida. Confira Comportamento e Assinatura.", "Invalid expense classification. Review Behavior and Subscription.", "Clasificación del gasto inválida. Revise Comportamiento y Suscripción."], ["Classificação de despesa inválida ou incompatível.", "Invalid or incompatible expense classification.", "Clasificación del gasto inválida o incompatible."], ["Comportamento e assinatura", "Behavior and subscription", "Comportamiento y suscripción"], ["Classificação informada no lançamento.", "Classification entered in the record.", "Clasificación indicada en el registro."], ["Subtotal identificado; há despesas sem comportamento classificado.", "Identified subtotal; some expenses have no behavior classification.", "Subtotal identificado; hay gastos sin comportamiento clasificado."], ["Subconjunto das despesas, sem somar novamente ao total.", "A subset of expenses, not added to the total again.", "Subconjunto de gastos, sin sumarlo de nuevo al total."], ["Subtotal identificado; há despesas sem indicação de assinatura.", "Identified subtotal; some expenses have no subscription indication.", "Subtotal identificado; hay gastos sin indicación de suscripción."], ["Despesas classificadas por comportamento.", "Expenses classified by behavior.", "Gastos clasificados por comportamiento."], ["Economia mensal simulada", "Simulated monthly savings", "Ahorro mensual simulado"], ["Projeção anual da economia", "Annual savings projection", "Proyección anual del ahorro"], ["Hipótese sobre os lançamentos filtrados de um mês completo encerrado; anual = mensal × 12, sem garantia de repetição.", "Hypothesis based on filtered entries for one complete, closed month; annual = monthly × 12, with no guarantee of repetition.", "Hipótesis sobre registros filtrados de un mes completo cerrado; anual = mensual × 12, sin garantía de repetición."], ["Projeção mensal/anual indisponível: exige base elegível confirmada e um mês completo encerrado com lançamentos.", "Monthly/annual projection unavailable: it requires a confirmed eligible base and one complete, closed month with entries.", "Proyección mensual/anual no disponible: requiere una base elegible confirmada y un mes completo cerrado con registros."], ["Base incompleta: confira Comportamento, Natureza e Essencialidade nos lançamentos e os valores/IDs.", "Incomplete base: review Behavior, Nature and Essentiality in the entries and their amounts/IDs.", "Base incompleta: revise Comportamiento, Naturaleza y Esencialidad en los registros y sus importes/ID."], ["Base: despesas variáveis, não essenciais e não financeiras. Fixas, essenciais e financeiras ficam fora da hipótese.", "Base: variable, non-essential and non-financial expenses. Fixed, essential and financial expenses are excluded from the hypothesis.", "Base: gastos variables, no esenciales y no financieros. Los gastos fijos, esenciales y financieros quedan fuera de la hipótesis."], ["Assinaturas ou serviços recorrentes marcados no lançamento.", "Subscriptions or recurring services marked in the entry.", "Suscripciones o servicios recurrentes marcados en el registro."], ["Revise condições e uso, preservando itens essenciais. Não há corte automático.", "Review terms and usage while preserving essential items. There is no automatic cut.", "Revise condiciones y uso, preservando los elementos esenciales. No hay recorte automático."], ["Classificação fixa, variável e assinatura no lançamento, com indicadores de economia pela fonte original.", "Fixed, variable and subscription classification in the entry, with savings indicators from the original source.", "Clasificación fija, variable y de suscripción en el registro, con indicadores de ahorro desde la fuente original."]]);
catalogue.push(...[["Frequência da despesa", "Expense frequency", "Frecuencia del gasto"], ["Não informada", "Not specified", "No indicada"], ["Temporária", "Temporary", "Temporal"], ["Eventual", "Occasional", "Ocasional"], ["Comportamento, frequência e assinatura valem somente para este lançamento. Não geram novos lançamentos.", "Behavior, frequency and subscription apply only to this entry. They do not create new entries.", "El comportamiento, la frecuencia y la suscripción se aplican solo a este registro. No generan nuevos registros."], ["Comportamento, frequência e assinatura", "Behavior, frequency and subscription", "Comportamiento, frecuencia y suscripción"], ["Frequência no lançamento e aplicação protegida da classificação da planilha.", "Entry frequency and protected application of spreadsheet classification.", "Frecuencia del registro y aplicación protegida de la clasificación de la hoja de cálculo."]]);
catalogue.push(...[["Carregar regras de sugestões", "Load suggestion rules", "Cargar reglas de sugerencias"], ["Sugestão da planilha preenchida. Confira os campos antes de salvar.", "Spreadsheet suggestion filled in. Review the fields before saving.", "Sugerencia de la hoja de cálculo completada. Revise los campos antes de guardar."], ["Sem regra inequívoca para estes campos. Preencha a classificação manualmente.", "No unambiguous rule for these fields. Enter the classification manually.", "No hay una regla inequívoca para estos campos. Complete la clasificación manualmente."], ["Regras de sugestões indisponíveis. O preenchimento manual continua disponível.", "Suggestion rules are unavailable. Manual entry remains available.", "Las reglas de sugerencias no están disponibles. Puede completar los campos manualmente."], ["Aguarde a consulta das regras ou escolha a classificação manualmente.", "Wait for the rule lookup or select the classification manually.", "Espere la consulta de reglas o seleccione la clasificación manualmente."], ["Regras de sugestões carregadas nesta conta. Use Sincronizar planejamento para levá-las ao outro aparelho.", "Suggestion rules loaded for this account. Use Sync planning to send them to the other device.", "Reglas de sugerencias cargadas para esta cuenta. Use Sincronizar planificación para enviarlas al otro dispositivo."], ["Carregamento de regras cancelado.", "Rule loading canceled.", "Carga de reglas cancelada."], ["Selecione o arquivo privado de regras de sugestões.", "Select the private suggestion rules file.", "Seleccione el archivo privado de reglas de sugerencias."], ["Confirme a conta antes de carregar as regras.", "Confirm the account before loading rules.", "Confirme la cuenta antes de cargar las reglas."], ["A conta ou o formulário mudou. Reabra antes de carregar as regras.", "The account or form changed. Reopen it before loading rules.", "La cuenta o el formulario cambió. Vuelva a abrirlo antes de cargar las reglas."], ["O planejamento mudou. Confira novamente antes de carregar as regras.", "The planning data changed. Review it again before loading rules.", "La planificación cambió. Revísela de nuevo antes de cargar las reglas."], ["Arquivo de regras de despesas inválido.", "Invalid expense rules file.", "Archivo de reglas de gastos inválido."], ["Há regras repetidas ou ambíguas.", "There are duplicate or ambiguous rules.", "Hay reglas duplicadas o ambiguas."], ["Sugestões exatas da planilha no cadastro, com escolha manual preservada.", "Exact spreadsheet suggestions in entry forms, preserving manual choices.", "Sugerencias exactas de la hoja de cálculo en el registro, conservando las decisiones manuales."], ["Carregar {quantidade} regras de sugestões nesta conta? Elas preencherão classificações em cadastros sem escolha própria. Nenhum lançamento existente será alterado.", "Load {quantidade} suggestion rules for this account? They will fill classifications in forms without a manual choice. No existing entry will be changed.", "¿Cargar {quantidade} reglas de sugerencias para esta cuenta? Completarán las clasificaciones sin una decisión manual. No se modificará ningún registro existente."]]);
catalogue.push(...[["Controle dos Meus Gastos", "My spending control", "Control de mis gastos"], ["Consulte gastos, limites, categorias e contas pendentes.", "Review expenses, limits, categories and unpaid bills.", "Consulte gastos, límites, categorías y cuentas pendientes."], ["Seções do controle dos meus gastos", "Spending control sections", "Secciones del control de mis gastos"], ["Resumo dos meus gastos", "My spending summary", "Resumen de mis gastos"], ["Estou gastando mais do que planejei?", "Am I spending more than planned?", "¿Estoy gastando más de lo planeado?"], ["Meus gastos por categoria", "My spending by category", "Mis gastos por categoría"], ["Ajustar meu limite de gastos", "Adjust my spending limit", "Ajustar mi límite de gastos"], ["Dicas para controlar meus gastos", "Tips to control my spending", "Consejos para controlar mis gastos"], ["Contas que ainda preciso pagar", "Bills I still need to pay", "Cuentas que todavía debo pagar"], ["Consulta dos gastos e limites na base selecionada.", "Review expenses and limits on the selected basis.", "Consulte gastos y límites en la base seleccionada."], ["Confira os limites e gastos realizados existentes.", "Review existing limits and actual spending.", "Revise los límites y gastos realizados existentes."], ["Rubricas do recorte, com acesso aos lançamentos.", "Categories in this period, with access to entries.", "Categorías del período, con acceso a los registros."], ["Abra o cadastro central de limites por rubrica.", "Open the central category limit form.", "Abra el registro central de límites por categoría."], ["Observações locais já disponíveis para seus limites.", "Existing local observations about your limits.", "Observaciones locales disponibles sobre sus límites."], ["Pendências por vencimento na consulta existente.", "Unpaid bills by due date in the existing view.", "Cuentas pendientes por vencimiento en la consulta existente."], ["Despesas da base selecionada", "Expenses on the selected basis", "Gastos de la base seleccionada"], ["Despesas realizadas confirmadas", "Confirmed actual expenses", "Gastos realizados confirmados"], ["Limites cadastrados no recorte", "Limits registered for this period", "Límites registrados en el período"], ["Respeita a base e os filtros indicados acima.", "Uses the basis and filters shown above.", "Respeta la base y los filtros indicados arriba."], ["Pagamentos confirmados conforme os critérios existentes.", "Confirmed payments under the existing criteria.", "Pagos confirmados según los criterios existentes."], ["Conta, pessoa e período selecionados.", "Selected account, person and period.", "Cuenta, persona y período seleccionados."], ["Esta rodada organiza os acessos existentes. A visão de previsto, pago e pendente será integrada na próxima subetapa.", "This update organizes existing access. Planned, paid and pending views will be integrated in the next substep.", "Esta actualización organiza los accesos existentes. Las vistas de previsto, pagado y pendiente se integrarán en la siguiente subetapa."], ["Sem despesas na base selecionada.", "No expenses on the selected basis.", "Sin gastos en la base seleccionada."], ["Abrir cadastro de limites", "Open limit form", "Abrir registro de límites"], ["Revisar limite", "Review limit", "Revisar límite"], ["Não há alertas de limite identificados neste recorte.", "No limit alerts identified for this period.", "No hay alertas de límite identificadas en este período."], ["Contas a pagar por vencimento", "Bills payable by due date", "Cuentas por pagar por vencimiento"], ["Pendências conforme a consulta existente e os filtros indicados acima.", "Unpaid bills from the existing view and the filters above.", "Cuentas pendientes según la consulta existente y los filtros indicados arriba."], ["Não há contas pendentes neste recorte.", "No unpaid bills in this period.", "No hay cuentas pendientes en este período."], ["Controle dos Meus Gastos organizado em seis cards, preservando cadastro e cálculos existentes.", "Spending control organized into six cards, preserving existing forms and calculations.", "Control de gastos organizado en seis tarjetas, conservando los registros y cálculos existentes."]]);
catalogue.push(...[["Previsto, pago e pendente do período selecionado.", "Planned, paid and pending amounts for the selected period.", "Importes previstos, pagados y pendientes del período seleccionado."], ["Compare o previsto e o pago com os limites válidos.", "Compare planned and paid amounts with valid limits.", "Compare los importes previstos y pagados con los límites válidos."], ["Limite, previsto, pago e pendente por rubrica.", "Limit, planned, paid and pending amounts by category.", "Límite e importes previstos, pagados y pendientes por categoría."], ["Pendências por vencimento, incluindo atrasadas e futuras.", "Unpaid bills by due date, including overdue and future bills.", "Cuentas pendientes por vencimiento, incluidas vencidas y futuras."], ["Quanto vou receber?", "How much will I receive?", "¿Cuánto voy a recibir?"], ["Quanto vou gastar?", "How much will I spend?", "¿Cuánto voy a gastar?"], ["Quanto já paguei?", "How much have I paid?", "¿Cuánto he pagado?"], ["Quanto falta pagar?", "How much is left to pay?", "¿Cuánto falta pagar?"], ["Quanto pretendo gastar?", "How much do I plan to spend?", "¿Cuánto pretendo gastar?"], ["Quanto deverá sobrar?", "How much should remain?", "¿Cuánto debería sobrar?"], ["Receitas previstas, incluindo as já recebidas.", "Planned income, including income already received.", "Ingresos previstos, incluidos los ya recibidos."], ["Despesas previstas, incluindo as já pagas.", "Planned expenses, including expenses already paid.", "Gastos previstos, incluidos los ya pagados."], ["Pagamentos confirmados no período selecionado.", "Confirmed payments in the selected period.", "Pagos confirmados en el período seleccionado."], ["Contas abertas por vencimento, sem presumir quitação parcial.", "Open bills by due date, without assuming partial settlement.", "Cuentas abiertas por vencimiento, sin presumir liquidación parcial."], ["Receitas previstas menos despesas previstas. Não é saldo bancário.", "Planned income minus planned expenses. This is not a bank balance.", "Ingresos previstos menos gastos previstos. No es un saldo bancario."], ["Vencimento define o previsto; DT PG confirmada até hoje define o pago.", "Due date defines planned amounts; payment dates confirmed through today define paid amounts.", "El vencimiento define lo previsto; las fechas de pago confirmadas hasta hoy definen lo pagado."], ["Não se aplica", "Not applicable", "No se aplica"], ["Não cadastrado", "Not registered", "No registrado"], ["Não comparável", "Not comparable", "No comparable"], ["Cobertura parcial", "Partial coverage", "Cobertura parcial"], ["Conferir limites e dados do recorte", "Review limits and period data", "Revisar límites y datos del período"], ["Limites cadastrados no planejamento central para os meses e rubricas do recorte.", "Limits registered in central planning for the selected months and categories.", "Límites registrados en la planificación central para los meses y categorías seleccionados."], ["Nenhum limite foi presumido como zero.", "No missing limit was assumed to be zero.", "No se supuso que un límite ausente fuera cero."], ["Não foram rateados nem aplicados a um recorte incompatível.", "They were not prorated or applied to an incompatible selection.", "No se prorratearon ni se aplicaron a una selección incompatible."], ["Limites cadastrados: {valor}. Não foram rateados nem aplicados a um recorte incompatível.", "Registered limits: {valor}. They were not prorated or applied to an incompatible selection.", "Límites registrados: {valor}. No se prorratearon ni se aplicaron a una selección incompatible."], ["Despesas previstas", "Planned expenses", "Gastos previstos"], ["Despesas pagas", "Paid expenses", "Gastos pagados"], ["Limite cadastrado", "Registered limit", "Límite registrado"], ["Excesso previsto", "Planned excess", "Exceso previsto"], ["Máximo entre zero e previsto menos limite confirmado.", "Maximum of zero and planned expenses minus the confirmed limit.", "Máximo entre cero y gastos previstos menos el límite confirmado."], ["Limite restante após pagamentos", "Remaining limit after payments", "Límite restante después de los pagos"], ["Limite menos pago; pode ser negativo.", "Limit minus paid amounts; it may be negative.", "Límite menos lo pagado; puede ser negativo."], ["Sobra prevista do orçamento", "Planned budget remainder", "Remanente previsto del presupuesto"], ["Limite menos previsto. Não é dinheiro disponível na conta.", "Limit minus planned expenses. This is not money available in the account.", "Límite menos gastos previstos. No es dinero disponible en la cuenta."], ["Percentual utilizado pelos pagamentos: {percentual}", "Percentage used by payments: {percentual}", "Porcentaje utilizado por los pagos: {percentual}"], ["Despesas previstas dentro do limite", "Planned expenses within the limit", "Gastos previstos dentro del límite"], ["Não há comparação confirmada com um limite válido neste recorte.", "There is no confirmed comparison with a valid limit for this selection.", "No hay una comparación confirmada con un límite válido para esta selección."], ["Recorte parcial: o limite mensal não foi rateado nem comparado.", "Partial period: the monthly limit was not prorated or compared.", "Período parcial: el límite mensual no se prorrateó ni comparó."], ["Filtro de conteúdo: o limite integral não é comparável a este recorte.", "Content filter: the full limit is not comparable to this selection.", "Filtro de contenido: el límite completo no es comparable con esta selección."], ["Cobertura parcial dos limites: confira as rubricas e meses sem cadastro.", "Partial limit coverage: review categories and months without registered limits.", "Cobertura parcial de límites: revise las categorías y meses sin límites registrados."], ["Há pagamentos parciais sem um saldo confirmado pelo modelo atual. Confira no editor completo.", "Some partial payments have no balance confirmed by the current model. Review them in the full editor.", "Hay pagos parciales sin un saldo confirmado por el modelo actual. Revise el editor completo."], ["Há baixas sem data confirmada ou datadas no futuro; o total ainda a pagar não está confirmado.", "Some settlements have no confirmed date or a future date; the remaining payable total is unconfirmed.", "Hay liquidaciones sin fecha confirmada o con fecha futura; el total pendiente de pago no está confirmado."], ["Há despesas sem vencimento válido; o total previsto do período não está confirmado.", "Some expenses have no valid due date; planned expenses for the period are unconfirmed.", "Hay gastos sin vencimiento válido; los gastos previstos del período no están confirmados."], ["Há receitas sem vencimento válido; o total previsto do período não está confirmado.", "Some income has no valid due date; planned income for the period is unconfirmed.", "Hay ingresos sin vencimiento válido; los ingresos previstos del período no están confirmados."], ["O filtro de Tipo exclui valores necessários; os indicadores correspondentes não se aplicam.", "The Type filter excludes required amounts; the corresponding indicators are not applicable.", "El filtro de Tipo excluye importes necesarios; los indicadores correspondientes no se aplican."], ["Há registros não confirmados. Confira os lançamentos no painel.", "Some records are unconfirmed. Review the entries in the ledger.", "Hay registros sin confirmar. Revise los movimientos en el panel."], ["Controle dos Gastos com valores previstos, pagos e pendentes, filtros e limites identificados.", "Spending control with planned, paid and pending amounts, filters and identified limits.", "Control de gastos con importes previstos, pagados y pendientes, filtros y límites identificados."]]);
catalogue.push(...[["Voltar ao valor automático", "Return to the automatic value", "Volver al valor automático"], ["Referência automática", "Automatic reference", "Referencia automática"], ["Limite ou referência: {valor}", "Limit or reference: {valor}", "Límite o referencia: {valor}"], ["Referência automática: despesas previstas do recorte. É uma sugestão que pode mudar; não é um limite salvo.", "Automatic reference: planned expenses for the selection. This suggestion may change; it is not a saved limit.", "Referencia automática: gastos previstos de la selección. Esta sugerencia puede cambiar; no es un límite guardado."], ["Referência automática: {valor}. É uma sugestão, não uma meta confirmada.", "Automatic reference: {valor}. This is a suggestion, not a confirmed target.", "Referencia automática: {valor}. Es una sugerencia, no una meta confirmada."], ["Escolha o mês e a rubrica.", "Choose the month and category.", "Elija el mes y la categoría."], ["O limite mudou. Reabra a ficha antes de salvar.", "The limit changed. Reopen the form before saving.", "El límite cambió. Vuelva a abrir la ficha antes de guardar."], ["O mês ou a rubrica mudou. Reabra a ficha antes de salvar.", "The month or category changed. Reopen the form before saving.", "El mes o la categoría cambió. Vuelva a abrir la ficha antes de guardar."], ["Limite personalizado: {valor}. Referência automática do mês completo para esta rubrica: {referencia}. Pode mudar com os lançamentos. Salvar cria ou atualiza um limite personalizado.", "Custom limit: {valor}. Automatic reference for this category for the full month: {referencia}. It may change with entries. Saving creates or updates a custom limit.", "Límite personalizado: {valor}. Referencia automática del mes completo para esta categoría: {referencia}. Puede cambiar con los movimientos. Guardar crea o actualiza un límite personalizado."], ["Nenhum limite salvo. Referência automática do mês completo para esta rubrica: {referencia}. Pode mudar com os lançamentos. Salvar cria ou atualiza um limite personalizado.", "No saved limit. Automatic reference for this category for the full month: {referencia}. It may change with entries. Saving creates or updates a custom limit.", "Ningún límite guardado. Referencia automática del mes completo para esta categoría: {referencia}. Puede cambiar con los movimientos. Guardar crea o actualiza un límite personalizado."], ["A conta ou a ficha mudou. Reabra antes de continuar.", "The account or form changed. Reopen before continuing.", "La cuenta o la ficha cambió. Vuelva a abrirla antes de continuar."], ["Controle dos Gastos com referência automática, limite personalizado e retorno confirmado ao automático.", "Spending control with automatic references, custom limits and confirmed return to automatic values.", "Control de gastos con referencia automática, límite personalizado y retorno confirmado al valor automático."]]);
catalogue.push(...[["Revise os gastos acima do limite", "Review expenses above the limit", "Revise los gastos por encima del límite"], ["Confira as despesas previstas antes de ajustar o limite ou decidir cortes.", "Review planned expenses before adjusting the limit or deciding on cuts.", "Revise los gastos previstos antes de ajustar el límite o decidir recortes."], ["Confira as contas que ainda faltam pagar", "Review the bills still to be paid", "Revise las cuentas que aún faltan pagar"], ["Revise vencimentos e disponibilidade real. Contas futuras também fazem parte desse total.", "Review due dates and actual funds available. Future bills are also included in this total.", "Revise los vencimientos y la disponibilidad real. Las cuentas futuras también forman parte de este total."], ["Há sobra prevista em uma categoria", "A category has a planned remainder", "Hay un remanente previsto en una categoría"], ["É limite menos despesas previstas, não dinheiro disponível na conta.", "This is the limit minus planned expenses, not money available in the account.", "Es el límite menos los gastos previstos, no dinero disponible en la cuenta."], ["Confira a reserva antes de destinar a sobra", "Review the reserve before allocating the remainder", "Revise la reserva antes de destinar el remanente"], ["A sobra é prevista. Confira recebimentos e a reserva no planejamento; nenhum valor será transferido automaticamente.", "The remainder is planned. Review receipts and the reserve in planning; no amount is transferred automatically.", "El remanente es previsto. Revise los cobros y la reserva en la planificación; no se transferirá ningún importe automáticamente."], ["Sem comparação confirmada", "No confirmed comparison", "Sin comparación confirmada"], ["Dentro do limite", "Within the limit", "Dentro del límite"], ["Próximo do limite", "Close to the limit", "Cerca del límite"], ["Previsto, pago e limite", "Planned, paid and limit", "Previsto, pagado y límite"], ["Previsto, pago e limite confirmado", "Planned, paid and confirmed limit", "Previsto, pagado y límite confirmado"], ["Limite confirmado", "Confirmed limit", "Límite confirmado"], ["A referência automática não é desenhada como um limite confirmado.", "The automatic reference is not plotted as a confirmed limit.", "La referencia automática no se representa como un límite confirmado."], ["Economia e simulação", "Savings and simulation", "Ahorro y simulación"], ["Ver oportunidades de economia", "View savings opportunities", "Ver oportunidades de ahorro"], ["Abrir simulação de aportes mensais", "Open monthly contribution simulation", "Abrir simulación de aportaciones mensuales"], ["Conferir reserva no planejamento", "Review the reserve in planning", "Revisar la reserva en la planificación"], ["Antes de destinar a sobra prevista, confira recebimentos e reserva no planejamento.", "Before allocating the planned remainder, review receipts and the reserve in planning.", "Antes de destinar el remanente previsto, revise los cobros y la reserva en la planificación."], ["Não há orientações confirmadas para este recorte. Confira os avisos de dados e limites.", "There is no confirmed guidance for this selection. Review data and limit notices.", "No hay orientaciones confirmadas para esta selección. Revise los avisos de datos y límites."], ["Como é definido o aviso?", "How is the notice defined?", "¿Cómo se define el aviso?"], ["Próximo do limite: despesas previstas a partir de 80% de um limite positivo confirmado, sem excesso.", "Close to the limit: planned expenses from 80% of a confirmed positive limit, without exceeding it.", "Cerca del límite: gastos previstos desde el 80% de un límite positivo confirmado, sin superarlo."], ["Gráfico indisponível para valores negativos; confira os indicadores.", "Chart unavailable for negative amounts; review the indicators.", "Gráfico no disponible para importes negativos; revise los indicadores."], ["Controle dos Gastos com dicas locais, gráfico comparativo e relatório completo por período e filtros.", "Spending control with local guidance, a comparison chart and a full report by period and filters.", "Control de gastos con orientaciones locales, gráfico comparativo e informe completo por período y filtros."]]);
catalogue.push(...[["Como Está Minha Vida Financeira?", "How Is My Financial Life?", "¿Cómo Está Mi Vida Financiera?"], ["Consulte situação, gastos, contas, reserva e próximos passos.", "Review your situation, expenses, bills, reserve and next steps.", "Consulte su situación, gastos, cuentas, reserva y próximos pasos."], ["Minha situação financeira", "My financial situation", "Mi situación financiera"], ["Estou gastando demais?", "Am I spending too much?", "¿Estoy gastando demasiado?"], ["Minhas contas estão em dia?", "Are my bills up to date?", "¿Mis cuentas están al día?"], ["Minha reserva está suficiente?", "Is my reserve sufficient?", "¿Mi reserva es suficiente?"], ["Quanto posso guardar por mês?", "How much can I save per month?", "¿Cuánto puedo ahorrar al mes?"], ["O que devo melhorar?", "What should I improve?", "¿Qué debo mejorar?"], ["Personalizar minha análise", "Customize my analysis", "Personalizar mi análisis"], ["Responder perguntas opcionais", "Answer optional questions", "Responder preguntas opcionales"], ["Observações e ações existentes", "Existing observations and actions", "Observaciones y acciones existentes"], ["Conferir resumo financeiro", "Review financial summary", "Revisar resumen financiero"], ["Conferir controle dos gastos", "Review spending control", "Revisar control de gastos"], ["Conferir contas e vencimentos", "Review bills and due dates", "Revisar cuentas y vencimientos"], ["Consulta educativa. Confira os dados antes de decidir.", "Educational view. Review the data before deciding.", "Consulta educativa. Revise los datos antes de decidir."], ["Diagnóstico financeiro organizado em seis cards, com acesso opcional ao assistente local preservado.", "Financial diagnosis organized into six cards, with optional access to the preserved local assistant.", "Diagnóstico financiero organizado en seis tarjetas, con acceso opcional al asistente local conservado."]]);
catalogue.push(...[["Recebimentos menos despesas e aportes pagos, pela fonte central de caixa.", "Receipts minus expenses and paid contributions, using the central cash source.", "Cobros menos gastos y aportaciones pagadas, según la fuente central de caja."], ["O filtro exclui parte da base necessária para estimar a capacidade mensal.", "The filter excludes part of the data needed to estimate monthly capacity.", "El filtro excluye parte de la base necesaria para estimar la capacidad mensual."], ["Selecione somente meses completos e encerrados.", "Select only complete, closed months.", "Seleccione solo meses completos y cerrados."], ["A cobertura dos meses selecionados ainda não foi atestada no planejamento.", "Coverage of the selected months has not been attested in planning.", "La cobertura de los meses seleccionados aún no se ha certificado en la planificación."], ["Estimativa sobre meses completos atestados, com recebimentos e pagamentos confirmados. Não é garantia de disponibilidade.", "Estimate based on attested complete months with confirmed receipts and payments. This does not guarantee available funds.", "Estimación sobre meses completos certificados, con cobros y pagos confirmados. No garantiza disponibilidad."], ["Há meses sem receitas ou despesas confirmadas, saídas pendentes ou dados não confirmados.", "Some months lack confirmed income or expenses, have pending outflows or unconfirmed data.", "Hay meses sin ingresos o gastos confirmados, salidas pendientes o datos sin confirmar."], ["Suas receitas previstas cobrem suas despesas", "Your planned income covers your expenses", "Sus ingresos previstos cubren sus gastos"], ["Suas despesas previstas superam suas receitas", "Your planned expenses exceed your income", "Sus gastos previstos superan sus ingresos"], ["Lançamentos correspondentes", "Corresponding entries", "Movimientos correspondientes"], ["Valores não confirmados. Confira os registros antes de decidir.", "Unconfirmed amounts. Review the records before deciding.", "Importes sin confirmar. Revise los registros antes de decidir."], ["Sobra ou falta prevista", "Planned remainder or shortfall", "Remanente o falta previstos"], ["Sobra ou falta prevista: {valor}", "Planned remainder or shortfall: {valor}", "Remanente o falta previstos: {valor}"], ["Previsto por vencimento. Sobra do período não é saldo bancário.", "Planned by due date. The period remainder is not a bank balance.", "Previsto por vencimiento. El remanente del período no es saldo bancario."], ["Sem limite cadastrado", "No registered limit", "Sin límite registrado"], ["Limite ausente, parcial ou incompatível não confirma cumprimento de orçamento. Referência automática é uma sugestão.", "A missing, partial or incompatible limit does not confirm budget compliance. An automatic reference is a suggestion.", "Un límite ausente, parcial o incompatible no confirma el cumplimiento del presupuesto. La referencia automática es una sugerencia."], ["Contas atrasadas: {valor}", "Overdue bills: {valor}", "Cuentas atrasadas: {valor}"], ["Atrasadas", "Overdue", "Atrasadas"], ["Vencem hoje", "Due today", "Vencen hoy"], ["Futuras", "Future", "Futuras"], ["Ver atrasadas", "View overdue bills", "Ver atrasadas"], ["Ver vencimentos de hoje", "View bills due today", "Ver vencimientos de hoy"], ["Ver futuras", "View future bills", "Ver futuras"], ["Despesas e aportes em aberto por vencimento. Não são pagamentos realizados.", "Expenses and contributions open by due date. These are not completed payments.", "Gastos y aportaciones pendientes por vencimiento. No son pagos realizados."], ["Meta atingida", "Target reached", "Meta alcanzada"], ["Progresso da reserva: {percentual}", "Reserve progress: {percentual}", "Progreso de la reserva: {percentual}"], ["Meta cadastrada", "Registered target", "Meta registrada"], ["Percentual atingido", "Percentage reached", "Porcentaje alcanzado"], ["Posição atual informada no planejamento para a conta e pessoa selecionadas, independente do período e dos filtros de lançamentos.", "Current position reported in planning for the selected account and person, independent of the period and entry filters.", "Posición actual informada en la planificación para la cuenta y persona seleccionadas, independiente del período y de los filtros de movimientos."], ["Confira a ficha principal, a meta e eventuais conflitos de origem.", "Review the primary record, target and any source conflicts.", "Revise la ficha principal, la meta y los posibles conflictos de origen."], ["Meta atingida conforme os valores informados.", "Target reached according to reported amounts.", "Meta alcanzada según los importes informados."], ["A reserva informada ainda não atingiu a meta cadastrada.", "The reported reserve has not yet reached the registered target.", "La reserva informada aún no alcanzó la meta registrada."], ["Capacidade mensal estimada após aportes pagos", "Estimated monthly capacity after paid contributions", "Capacidad mensual estimada después de aportaciones pagadas"], ["Base da estimativa mensal", "Monthly estimate basis", "Base de la estimación mensual"], ["Economia potencial e rendimentos hipotéticos não são somados.", "Potential savings and hypothetical returns are not added.", "No se suman el ahorro potencial ni los rendimientos hipotéticos."], ["Diagnóstico integrado ao previsto, orçamento, pendências, reserva atual e capacidade mensal estimada.", "Diagnosis integrated with forecasts, budget, pending bills, current reserve and estimated monthly capacity.", "Diagnóstico integrado a previsiones, presupuesto, pendientes, reserva actual y capacidad mensual estimada."]]);
catalogue.push(...[["Confira as contas atrasadas", "Review overdue bills", "Revise las cuentas atrasadas"], ["Há contas vencidas ainda em aberto no recorte selecionado.", "Some bills are overdue and still open in the selected range.", "Hay cuentas vencidas aún pendientes en el intervalo seleccionado."], ["Ver contas atrasadas", "View overdue bills", "Ver cuentas atrasadas"], ["Lançamentos pendentes por vencimento", "Pending entries by due date", "Movimientos pendientes por vencimiento"], ["Confira os vencimentos de hoje", "Review bills due today", "Revise los vencimientos de hoy"], ["Há contas que vencem hoje e ainda estão em aberto.", "Some bills are due today and still open.", "Hay cuentas que vencen hoy y siguen pendientes."], ["Revise a falta prevista no período", "Review the planned shortfall", "Revise la falta prevista en el período"], ["As despesas previstas superam as receitas previstas. Confira o fluxo antes de assumir novos compromissos.", "Planned expenses exceed planned income. Review cash flow before taking on new commitments.", "Los gastos previstos superan los ingresos previstos. Revise el flujo antes de asumir nuevos compromisos."], ["Receitas menos despesas previstas", "Planned income minus planned expenses", "Ingresos menos gastos previstos"], ["As despesas previstas superam o limite confirmado e compatível com o recorte.", "Planned expenses exceed the confirmed limit compatible with this range.", "Los gastos previstos superan el límite confirmado y compatible con el intervalo."], ["Orçamento central confirmado", "Confirmed central budget", "Presupuesto central confirmado"], ["Confira o déficit mensal após aportes pagos", "Review the monthly deficit after paid contributions", "Revise el déficit mensual después de aportaciones pagadas"], ["Recebimentos menos despesas e aportes pagos resultaram em déficit mensal na base atestada.", "Receipts minus expenses and paid contributions resulted in a monthly deficit in the attested data.", "Los cobros menos gastos y aportaciones pagadas resultaron en un déficit mensual en la base certificada."], ["Conferir capacidade mensal", "Review monthly capacity", "Revisar capacidad mensual"], ["Resultado médio dos meses completos atestados", "Average result of attested complete months", "Resultado medio de meses completos certificados"], ["Confira o valor que falta para a reserva", "Review the reserve target gap", "Revise el importe que falta para la reserva"], ["Ficha principal e meta cadastrada", "Primary record and registered target", "Ficha principal y meta registrada"], ["Posição informada", "Reported position", "Posición informada"], ["Organize as contas futuras", "Organize future bills", "Organice las cuentas futuras"], ["São compromissos em aberto por vencimento, não pagamentos realizados.", "These are open commitments by due date, not completed payments.", "Son compromisos pendientes por vencimiento, no pagos realizados."], ["Ver contas futuras", "View future bills", "Ver cuentas futuras"], ["Confira a despesa futura declarada", "Review the declared future expense", "Revise el gasto futuro declarado"], ["Valor informado por você nesta sessão. Confira o calendário antes de comprometer novos aportes; não foi descontado da capacidade.", "Amount you provided in this session. Review the calendar before committing new contributions; it was not deducted from capacity.", "Importe informado por usted en esta sesión. Revise el calendario antes de comprometer nuevas aportaciones; no se descontó de la capacidad."], ["Conferir fluxo de caixa", "Review cash flow", "Revisar flujo de caja"], ["Resposta opcional desta sessão", "Optional answer from this session", "Respuesta opcional de esta sesión"], ["Hipótese de sessão", "Session assumption", "Hipótesis de sesión"], ["Confira o equilíbrio mensal", "Review monthly balance", "Revise el equilibrio mensual"], ["Confira a capacidade mensal estimada", "Review estimated monthly capacity", "Revise la capacidad mensual estimada"], ["Estimativa histórica após despesas e aportes pagos; não garante dinheiro disponível.", "Historical estimate after expenses and paid contributions; it does not guarantee available money.", "Estimación histórica después de gastos y aportaciones pagadas; no garantiza dinero disponible."], ["Confira se deseja definir um limite", "Review whether to set a limit", "Revise si desea definir un límite"], ["Não há limite cadastrado para esta comparação; não é possível afirmar cumprimento de orçamento.", "No limit is registered for this comparison; budget compliance cannot be established.", "No hay límite registrado para esta comparación; no es posible afirmar el cumplimiento del presupuesto."], ["Confira a base da análise", "Review the analysis data", "Revise la base del análisis"], ["Não há uma orientação quantitativa confirmada para este recorte. Confira cobertura, valores e critérios.", "There is no confirmed quantitative guidance for this range. Review coverage, amounts and criteria.", "No hay orientación cuantitativa confirmada para este intervalo. Revise cobertura, importes y criterios."], ["Conferir dados e metodologia", "Review data and methodology", "Revisar datos y metodología"], ["Consulta local dos dados selecionados", "Local review of selected data", "Consulta local de los datos seleccionados"], ["Nenhuma resposta opcional informada.", "No optional answers provided.", "No se informaron respuestas opcionales."], ["Renda variável declarada", "Declared variable income", "Ingresos variables declarados"], ["Renda estável declarada", "Declared stable income", "Ingresos estables declarados"], ["Necessidade de liquidez declarada", "Declared liquidity needs", "Necesidad de liquidez declarada"], ["Experiência declarada", "Declared experience", "Experiencia declarada"], ["Tolerância a perdas declarada", "Declared loss tolerance", "Tolerancia a pérdidas declarada"], ["Despesa futura declarada: {valor}", "Declared future expense: {valor}", "Gasto futuro declarado: {valor}"], ["Use somente as perguntas que desejar. Respostas ficam nesta sessão; não preenchem aportes nem alteram o diagnóstico numérico. Experiência e tolerância declaradas não definem um perfil formal.", "Use only the questions you wish. Answers stay in this session; they do not fill contributions or change the numeric diagnosis. Declared experience and tolerance do not establish a formal profile.", "Use solo las preguntas que desee. Las respuestas permanecen en esta sesión; no rellenan aportaciones ni cambian el diagnóstico numérico. La experiencia y tolerancia declaradas no definen un perfil formal."], ["Prioridades neste recorte: {n}", "Priorities in this range: {n}", "Prioridades en este intervalo: {n}"], ["Outras consultas e ações existentes", "Other existing reviews and actions", "Otras consultas y acciones existentes"], ["Voltar ao diagnóstico", "Back to diagnosis", "Volver al diagnóstico"], ["Fonte: {texto}", "Source: {texto}", "Fuente: {texto}"], ["A reserva atual informada ainda não atingiu a meta cadastrada.", "The reported current reserve has not yet reached its registered target.", "La reserva actual informada aún no alcanzó la meta registrada."], ["Você declarou necessidade de resgate antes do prazo; confira a liquidez da reserva.", "You declared a need for early withdrawal; review reserve liquidity.", "Declaró necesidad de rescate anticipado; revise la liquidez de la reserva."], ["Você declarou renda variável; confira também os meses de menor receita.", "You declared variable income; also review lower-income months.", "Declaró ingresos variables; revise también los meses de menores ingresos."], ["Diagnóstico com até três orientações locais e perguntas opcionais do assistente original, somente nesta sessão.", "Diagnosis with up to three local priorities and optional questions from the original assistant, only in this session.", "Diagnóstico con hasta tres orientaciones locales y preguntas opcionales del asistente original, solo en esta sesión."]]);
catalogue.push(...[["Base dos dados", "Data basis", "Base de los datos"], ["Período selecionado", "Selected period", "Período seleccionado"], ["Período efetivo dos lançamentos", "Effective entry period", "Período efectivo de los movimientos"], ["Base selecionada", "Selected basis", "Base seleccionada"], ["Meses selecionados", "Selected months", "Meses seleccionados"], ["Referência da consulta", "Review reference", "Referencia de la consulta"], ["Período e filtros do diagnóstico", "Diagnosis period and filters", "Período y filtros del diagnóstico"], ["Sobra do período não é saldo bancário.", "The period remainder is not a bank balance.", "El remanente del período no es saldo bancario."], ["Ação sugerida", "Suggested action", "Acción sugerida"], ["Diagnóstico financeiro", "Financial diagnosis", "Diagnóstico financiero"], ["Hipóteses de sessão não alteram lançamentos, fichas ou dinheiro disponível.", "Session assumptions do not change entries, planning records or available money.", "Las hipótesis de sesión no cambian movimientos, fichas ni dinero disponible."], ["Relatório do diagnóstico indisponível.", "Diagnosis report unavailable.", "Informe del diagnóstico no disponible."], ["Valor mínimo", "Minimum amount", "Importe mínimo"], ["Valor máximo", "Maximum amount", "Importe máximo"], ["Sem busca", "No search", "Sin búsqueda"], ["Autofiltros", "Automatic filters", "Filtros automáticos"], ["Transferências internas", "Internal transfers", "Transferencias internas"], ["Intervalo contínuo", "Continuous range", "Intervalo continuo"], ["Consulta educativa. Confira os dados antes de decidir.", "Educational review. Check the data before deciding.", "Consulta educativa. Revise los datos antes de decidir."], ["Estimativa histórica após despesas e aportes pagos; não garante dinheiro disponível. Você declarou renda variável; confira também os meses de menor receita.", "Historical estimate after expenses and paid contributions; it does not guarantee available money. You declared variable income; also review lower-income months.", "Estimación histórica después de gastos y aportaciones pagadas; no garantiza dinero disponible. Declaró ingresos variables; revise también los meses de menores ingresos."], ["A reserva atual informada ainda não atingiu a meta cadastrada. Você declarou necessidade de resgate antes do prazo; confira a liquidez da reserva.", "The reported current reserve has not reached its registered target. You declared a need for early withdrawal; review reserve liquidity.", "La reserva actual informada aún no alcanzó la meta registrada. Declaró necesidad de rescate anticipado; revise la liquidez de la reserva."], ["PDF e impressão do diagnóstico com seis itens, até três orientações, filtros e valores qualificados; banco vazio não presume equilíbrio.", "Diagnosis PDF and printing with six items, up to three priorities, filters and qualified amounts; empty data does not imply balance.", "PDF e impresión del diagnóstico con seis elementos, hasta tres orientaciones, filtros e importes calificados; una base vacía no presume equilibrio."]]);
catalogue.push(...[["Simulação de Economia e Acumulação de Dinheiro", "Saving and Money Accumulation Simulation", "Simulación de Ahorro y Acumulación de Dinero"], ["Situação, reserva, meta, cenário e orientações em cinco cards.", "Situation, reserve, target, scenario and guidance in five cards.", "Situación, reserva, meta, escenario y orientaciones en cinco tarjetas."], ["Seções de economia e acumulação", "Saving and accumulation sections", "Secciones de ahorro y acumulación"], ["Médias dos mesmos meses completos encerrados e atestados, com receitas e despesas confirmadas.", "Averages from the same attested complete closed months, with confirmed income and expenses.", "Medias de los mismos meses completos cerrados y certificados, con ingresos y gastos confirmados."], ["Receitas recebidas confirmadas", "Confirmed received income", "Ingresos cobrados confirmados"], ["Despesas pagas confirmadas", "Confirmed paid expenses", "Gastos pagados confirmados"], ["Média mensal de receitas", "Average monthly income", "Media mensual de ingresos"], ["Média mensal de despesas", "Average monthly expenses", "Media mensual de gastos"], ["Capacidade estimada antes dos aportes", "Estimated capacity before contributions", "Capacidad estimada antes de aportaciones"], ["Totais previstos por vencimento; realizados confirmados pela data de pagamento até hoje. Sobra do período não é saldo bancário.", "Totals planned by due date; actuals confirmed by payment date through today. The period remainder is not a bank balance.", "Totales previstos por vencimiento; realizados confirmados por fecha de pago hasta hoy. El remanente del período no es saldo bancario."], ["Meses comparáveis: {n}", "Comparable months: {n}", "Meses comparables: {n}"], ["Há déficit entre as médias mensais: {valor}. Capacidade antes dos aportes limitada a zero.", "There is a deficit between monthly averages: {valor}. Capacity before contributions is limited to zero.", "Hay déficit entre las medias mensuales: {valor}. La capacidad antes de aportaciones se limita a cero."], ["Capacidade antes dos aportes compara as médias de receitas e despesas. A capacidade após aportes pagos continua separada no cenário; não somar os dois valores.", "Capacity before contributions compares average income and expenses. Capacity after paid contributions remains separate in the scenario; do not add the two amounts.", "La capacidad antes de aportaciones compara las medias de ingresos y gastos. La capacidad después de aportaciones pagadas permanece separada en el escenario; no sume ambos importes."], ["Minha reserva financeira atualizada", "My updated financial reserve", "Mi reserva financiera actualizada"], ["Posição acumulada atual por conta e pessoa, independente do período de lançamentos. Não somar novamente adicionais ao saldo informado.", "Current accumulated position by account and person, independent of the entry period. Do not add contributions to the reported balance again.", "Posición acumulada actual por cuenta y persona, independiente del período de movimientos. No vuelva a sumar aportaciones al saldo informado."], ["Histórico de adicionais mensais", "Monthly additions history", "Historial de aportaciones mensuales"], ["Não informado. A ficha atual contém posição consolidada; não comprova movimentos anteriores nem retiradas.", "Not reported. The current record contains a consolidated position; it does not establish previous movements or withdrawals.", "No informado. La ficha actual contiene una posición consolidada; no demuestra movimientos anteriores ni retiradas."], ["Evolução da minha reserva", "My reserve evolution", "Evolución de mi reserva"], ["Histórico real não informado. A projeção do cenário não representa evolução realizada da reserva.", "Actual history not reported. The scenario projection does not represent actual reserve evolution.", "Historial real no informado. La proyección del escenario no representa la evolución realizada de la reserva."], ["Abrir Meu Planejamento Financeiro", "Open My Financial Planning", "Abrir Mi Planificación Financiera"], ["Prazo cadastrado", "Registered deadline", "Plazo registrado"], ["Previsão de depósitos: {texto}. A data cadastrada é um objetivo, não uma garantia. O cenário de simulação permanece separado da reserva real.", "Deposit forecast: {texto}. The registered date is a target, not a guarantee. The simulation scenario remains separate from the actual reserve.", "Previsión de depósitos: {texto}. La fecha registrada es un objetivo, no una garantía. El escenario de simulación permanece separado de la reserva real."], ["Abrir cenário de simulação", "Open simulation scenario", "Abrir escenario de simulación"], ["Quando atingirei minha meta?", "When will I reach my target?", "¿Cuándo alcanzaré mi meta?"], ["Simulação de acumulação de dinheiro", "Money accumulation simulation", "Simulación de acumulación de dinero"], ["Orientações financeiras automáticas", "Automatic financial guidance", "Orientaciones financieras automáticas"], ["Previsto, realizado e médias de meses comparáveis.", "Planned, actual and comparable-month averages.", "Previsto, realizado y medias de meses comparables."], ["Posição oficial, histórico e evolução.", "Official position, history and evolution.", "Posición oficial, historial y evolución."], ["Meta, prazo cadastrado e critérios de previsão.", "Target, registered deadline and forecast criteria.", "Meta, plazo registrado y criterios de previsión."], ["Mesmo formulário e cenário compartilhado.", "The same shared form and scenario.", "El mismo formulario y escenario compartido."], ["Até três orientações pelas fontes existentes.", "Up to three priorities from existing sources.", "Hasta tres orientaciones según las fuentes existentes."], ["Orientações locais; hipóteses não alteram lançamentos ou a reserva. Confira os dados antes de decidir.", "Local guidance; assumptions do not change entries or the reserve. Review the data before deciding.", "Orientaciones locales; las hipótesis no cambian movimientos ni la reserva. Revise los datos antes de decidir."], ["Card 02 de acumulação organizado em cinco partes, com totais previstos/realizados e médias comparáveis; cenário original preservado.", "Accumulation card 02 organized into five parts, with planned/actual totals and comparable averages; original scenario preserved.", "Tarjeta 02 de acumulación organizada en cinco partes, con totales previstos/realizados y medias comparables; escenario original conservado."]]);
catalogue.push(...[["Saldo consolidado oficial", "Official consolidated balance", "Saldo consolidado oficial"], ["Confira a conciliação da reserva", "Review reserve reconciliation", "Revise la conciliación de la reserva"], ["Selecione a ficha primária da reserva", "Select the primary reserve record", "Seleccione la ficha primaria de la reserva"], ["Confira a ficha primária selecionada", "Review the selected primary record", "Revise la ficha primaria seleccionada"], ["Cadastre ou selecione a reserva no planejamento", "Register or select the reserve in planning", "Registre o seleccione la reserva en la planificación"], ["Reserva inicial separada", "Separate initial reserve", "Reserva inicial separada"], ["Retiradas realizadas", "Actual withdrawals", "Retiradas realizadas"], ["O saldo consolidado não é uma reserva inicial nem um aporte mensal. Para criar histórico futuro, o cadastro deve ser integrado ao planejamento, com backup e aprovação antes da migração.", "The consolidated balance is not an initial reserve or a monthly contribution. Future history must be integrated into planning, with backup and approval before migration.", "El saldo consolidado no es una reserva inicial ni una aportación mensual. El historial futuro debe integrarse en la planificación, con copia de seguridad y aprobación antes de la migración."], ["Sem movimentos datados, o gráfico de evolução real não está disponível.", "Without dated movements, the actual evolution chart is unavailable.", "Sin movimientos fechados, el gráfico de evolución real no está disponible."], ["Reserva no simulador integrada à posição consolidada oficial, com data, progresso e excedente; histórico ausente identificado sem inventar movimentos.", "Reserve in the simulator uses the official consolidated position, date, progress and excess; missing history is identified without invented movements.", "La reserva del simulador usa la posición consolidada oficial, fecha, progreso y excedente; se identifica el historial ausente sin inventar movimientos."]]);
catalogue.push(...[["Quanto já tenho guardado? (R$)", "How much have I saved? (R$)", "¿Cuánto tengo ahorrado? (R$)"], ["Quanto quero guardar por mês? (R$)", "How much do I want to save monthly? (R$)", "¿Cuánto quiero ahorrar por mes? (R$)"], ["Por quanto tempo quero guardar?", "For how long do I want to save?", "¿Durante cuánto tiempo quiero ahorrar?"], ["Opções avançadas do cenário", "Advanced scenario options", "Opciones avanzadas del escenario"], ["Rendimento estimado (% ao mês)", "Estimated return (% per month)", "Rendimiento estimado (% mensual)"], ["Restaurar valores do planejamento", "Restore planning values", "Restaurar valores de la planificación"], ["Usar economia potencial do Card 01", "Use potential savings from Card 01", "Usar ahorro potencial de la Tarjeta 01"], ["Origem do valor inicial: {texto}.", "Initial amount source: {texto}.", "Origen del importe inicial: {texto}."], ["Origem do aporte mensal: {texto}.", "Monthly contribution source: {texto}.", "Origen de la aportación mensual: {texto}."], ["Cenário manual", "Manual scenario", "Escenario manual"], ["Escolha manual", "Manual choice", "Elección manual"], ["Reserva oficial consolidada", "Official consolidated reserve", "Reserva oficial consolidada"], ["Sem reserva confirmada; zero é hipótese manual", "No confirmed reserve; zero is a manual assumption", "Sin reserva confirmada; cero es una hipótesis manual"], ["Escolha manual; sem base mensal confirmada", "Manual choice; no confirmed monthly basis", "Elección manual; sin base mensual confirmada"], ["Os valores de origem mudaram. Seu cenário foi preservado; use Restaurar valores do planejamento para adotar a referência atual.", "Source amounts changed. Your scenario was preserved; use Restore planning values to adopt the current reference.", "Los importes de origen cambiaron. Su escenario se conservó; use Restaurar valores de la planificación para adoptar la referencia actual."], ["Aporte é uma escolha de cenário. A fonte para aportes reais é Receita Recebida; confira sua disponibilidade financeira. Nenhum valor será transferido.", "Contributions are a scenario choice. Actual contributions come from received income; review your available funds. No amount will be transferred.", "La aportación es una elección del escenario. Las aportaciones reales provienen de ingresos cobrados; revise su disponibilidad financiera. No se transferirá ningún importe."], ["Previsão no cenário atual: {texto}.", "Forecast in the current scenario: {texto}.", "Previsión en el escenario actual: {texto}."], ["Meta oficial; saldo inicial, aporte e rendimento são hipóteses do cenário. Limite de previsão: 600 meses. Não altera o prazo cadastrado.", "Official target; initial balance, contributions and return are scenario assumptions. Forecast limit: 600 months. The registered deadline is unchanged.", "Meta oficial; saldo inicial, aportaciones y rendimiento son hipótesis del escenario. Límite de previsión: 600 meses. No cambia el plazo registrado."], ["Confira os valores do cenário", "Review scenario values", "Revise los valores del escenario"], ["Meta positiva não informada", "Positive target not reported", "Meta positiva no informada"], ["Sem previsão sem aporte positivo", "No forecast without a positive contribution", "Sin previsión sin aportación positiva"], ["Meta não atingida em 600 meses", "Target not reached within 600 months", "Meta no alcanzada en 600 meses"], ["Há déficit nas médias comparáveis. Revise as despesas antes de assumir aportes.", "Comparable averages show a deficit. Review expenses before committing to contributions.", "Las medias comparables muestran déficit. Revise los gastos antes de comprometer aportaciones."], ["Capacidade antes dos aportes é uma referência estimada; confira os recebimentos e compromissos.", "Capacity before contributions is an estimate; review receipts and commitments.", "La capacidad antes de aportaciones es una estimación; revise cobros y compromisos."], ["Guardar mensalmente aumenta o capital próprio; o valor simulado não comprova dinheiro disponível.", "Saving monthly increases your own capital; a simulated amount does not establish available money.", "Ahorrar mensualmente aumenta el capital propio; un importe simulado no demuestra dinero disponible."], ["Não comprometa todo o saldo com depósitos. Preserve os pagamentos e a reserva necessária.", "Do not commit the entire balance to deposits. Preserve payments and the required reserve.", "No comprometa todo el saldo en depósitos. Preserve los pagos y la reserva necesaria."], ["Dinheiro próprio", "Own money", "Dinero propio"], ["Total projetado", "Projected total", "Total proyectado"], ["Depósitos no prazo", "Deposits over the term", "Depósitos en el plazo"], ["Dinheiro próprio e total projetado", "Own money and projected total", "Dinero propio y total proyectado"], ["Comparar cenários de renda e ações", "Compare income and action scenarios", "Comparar escenarios de ingresos y acciones"], ["Cálculo do cenário atual; aportes ao fim de cada mês. Dinheiro próprio e rendimentos são apresentados separadamente.", "Current scenario calculation; contributions at the end of each month. Own money and returns are shown separately.", "Cálculo del escenario actual; aportaciones al final de cada mes. Dinero propio y rendimientos se muestran por separado."], ["Informe valores monetários válidos; zero deve ser explícito.", "Enter valid amounts; zero must be explicit.", "Indique importes válidos; el cero debe ser explícito."], ["Informe a taxa; zero é válido.", "Enter the rate; zero is valid.", "Indique la tasa; cero es válido."], ["Economia mensal indisponível: selecione um mês completo encerrado com base elegível.", "Monthly savings unavailable: select a complete closed month with an eligible basis.", "Ahorro mensual no disponible: seleccione un mes completo cerrado con base elegible."], ["Hipótese do Card 01 — substitui o aporte, sem somar", "Card 01 assumption — replaces the contribution without adding", "Hipótesis de Tarjeta 01 — sustituye la aportación sin sumar"], ["Simulador de acumulação com origem dos valores, recálculo automático, restauração das referências e previsão da meta; economia potencial só por escolha explícita.", "Accumulation simulator with value sources, automatic recalculation, restored references and target forecast; potential savings only by explicit choice.", "Simulador de acumulación con origen de importes, recálculo automático, restauración de referencias y previsión de meta; ahorro potencial solo por elección explícita."]]);
catalogue.push(...[["PDF e impressão da acumulação com filtros, reserva oficial, origem dos valores, cenário atual e previsão da meta; saída estática sem controles.", "Accumulation PDF and printing with filters, official reserve, value sources, current scenario and target forecast; static output without controls.", "PDF e impresión de acumulación con filtros, reserva oficial, origen de importes, escenario actual y previsión de meta; salida estática sin controles."], ["Período e filtros da acumulação", "Accumulation period and filters", "Período y filtros de acumulación"], ["Meses completos comparáveis", "Comparable complete months", "Meses completos comparables"], ["Meses comparáveis", "Comparable months", "Meses comparables"], ["Capacidade antes dos aportes e após aportes são referências distintas; não somar.", "Capacity before and after contributions are separate references; do not add them.", "La capacidad antes y después de aportaciones son referencias distintas; no las sume."], ["Ficha oficial da reserva", "Official reserve record", "Ficha oficial de la reserva"], ["Previsão no cenário atual", "Forecast in the current scenario", "Previsión en el escenario actual"], ["Hipótese de cenário", "Scenario assumption", "Hipótesis del escenario"], ["Cenário da sessão; não altera a reserva real nem os lançamentos.", "Session scenario; it does not change the actual reserve or entries.", "Escenario de sesión; no cambia la reserva real ni los movimientos."], ["Origem do valor inicial", "Initial amount source", "Origen del importe inicial"], ["Origem do aporte mensal", "Monthly contribution source", "Origen de la aportación mensual"], ["Os valores de origem mudaram. O cenário impresso foi preservado.", "Source values changed. The printed scenario was preserved.", "Los valores de origen cambiaron. Se conservó el escenario impreso."], ["Cenário incompleto ou inválido; nenhum resultado anterior foi reutilizado.", "Incomplete or invalid scenario; no previous result was reused.", "Escenario incompleto o inválido; no se reutilizó ningún resultado anterior."], ["Projeções nominais com aportes ao fim do mês, sem impostos, custos ou inflação. Rendimentos não garantidos.", "Nominal projections with month-end contributions, excluding taxes, costs and inflation. Returns are not guaranteed.", "Proyecciones nominales con aportaciones al final del mes, sin impuestos, costes ni inflación. Rendimientos no garantizados."], ["A fonte para aportes reais é Receita Recebida; o aporte simulado depende de escolha e disponibilidade financeira.", "Actual contributions come from received income; the simulated contribution depends on choice and available funds.", "Las aportaciones reales provienen de ingresos cobrados; la aportación simulada depende de elección y disponibilidad financiera."], ["Economia potencial do Card 01 é hipótese e não foi somada à reserva ou à capacidade.", "Potential savings from Card 01 are an assumption and were not added to the reserve or capacity.", "El ahorro potencial de la Tarjeta 01 es una hipótesis y no se sumó a la reserva ni a la capacidad."], ["Relatório de acumulação indisponível.", "Accumulation report unavailable.", "Informe de acumulación no disponible."]]);
catalogue.push(...[["Valores ou taxas alterados. Clique em Calcular para atualizar o resultado.", "Values or rates changed. Click Calculate to update the result.", "Los valores o tasas cambiaron. Pulse Calcular para actualizar el resultado."], ["Consultas e ajustes da renda fixa", "Fixed-income queries and settings", "Consultas y ajustes de renta fija"], ["Ajustar taxas", "Adjust rates", "Ajustar tasas"], ["Atualizar taxas", "Update rates", "Actualizar tasas"], ["Resultado da simulação", "Simulation result", "Resultado de la simulación"], ["Informações sobre os cálculos", "Calculation information", "Información sobre los cálculos"], ["Referências oficiais indisponíveis neste contexto. Informe as taxas manualmente.", "Official references are unavailable in this context. Enter rates manually.", "Referencias oficiales no disponibles en este contexto. Indique las tasas manualmente."], ["Taxas anuais usadas", "Annual rates used", "Tasas anuales utilizadas"], ["Premissas usadas no resultado", "Assumptions used in the result", "Supuestos utilizados en el resultado"], ["Mesmos aportes e taxas informados; valores futuros brutos. O prazo livre acima continua sendo o cenário principal.", "Same contributions and rates entered; gross future values. The custom term above remains the main scenario.", "Mismas aportaciones y tasas indicadas; valores futuros brutos. El plazo personalizado anterior sigue siendo el escenario principal."], ["Resultados calculados com as premissas informadas acima. Não classificam uma alternativa como melhor: orçamento, dívidas, reserva, objetivos, liquidez e risco também precisam ser avaliados. Projeções educativas, sem garantia de resultados.", "Results use the assumptions entered above. They do not rank an alternative as best: budget, debts, reserve, goals, liquidity and risk also need review. Educational projections without guaranteed results.", "Los resultados usan los supuestos indicados arriba. No clasifican una alternativa como mejor: también deben evaluarse presupuesto, deudas, reserva, objetivos, liquidez y riesgo. Proyecciones educativas sin resultados garantizados."], ["Referências consultadas. Confira as datas antes de calcular.", "References checked. Review dates before calculating.", "Referencias consultadas. Revise las fechas antes de calcular."], ["Origem das taxas usadas", "Source of rates used", "Origen de las tasas utilizadas"], ["Renda fixa com botão Calcular sem confirmação obrigatória e cards para ajustes, atualização, resultado e informações; fórmulas e referências preservadas.", "Fixed income with Calculate without mandatory confirmation and cards for settings, updates, results and information; formulas and references preserved.", "Renta fija con Calcular sin confirmación obligatoria y tarjetas de ajustes, actualización, resultado e información; fórmulas y referencias conservadas."]]);
catalogue.push(...[["Simulação hipotética de valores brutos, sem desconto de impostos e custos. Rendimentos não garantidos. Independente do período dos lançamentos; não grava dados financeiros.", "Hypothetical simulation of gross values, excluding taxes and costs. Returns are not guaranteed. Independent of the entry period; it does not save financial data.", "Simulación hipotética de valores brutos, sin descontar impuestos ni costes. Rendimientos no garantizados. Independiente del período de movimientos; no guarda datos financieros."]]);
catalogue.push(...[["Taxa não informada", "Rate not provided", "Tasa no indicada"], ["IPCA não informado", "IPCA not provided", "IPCA no indicado"], ["juro real não informado", "Real interest not provided", "Interés real no indicado"], ["ao ano (IPCA histórico)", "per year (historical IPCA)", "al año (IPCA histórico)"], ["ao ano (juro real)", "per year (real interest)", "al año (interés real)"], ["ao ano (referência; não é taxa de compra)", "per year (reference; not a purchase rate)", "al año (referencia; no es tasa de compra)"], ["ao ano", "per year", "al año"], ["Personalizada", "Customized", "Personalizada"], ["Referência anterior; confira a data", "Earlier reference; check date", "Referencia anterior; revise la fecha"], ["Referência consultada", "Reference checked", "Referencia consultada"], ["Referências ainda não disponíveis.", "References not available yet.", "Referencias aún no disponibles."], ["Última referência obtida", "Last reference obtained", "Última referencia obtenida"], ["Atualização pendente ou incompleta.", "Update pending or incomplete.", "Actualización pendiente o incompleta."], ["Valor personalizado apenas nesta simulação.", "Value customized only for this simulation.", "Valor personalizado solo para esta simulación."], ["Capital livre para investir não cadastrado; zero é uma hipótese editável.", "Available investment capital not registered; zero is an editable assumption.", "Capital disponible para invertir no registrado; cero es un supuesto editable."], ["Aporte mensal para investimentos não cadastrado; zero é uma hipótese editável.", "Monthly investment contribution not registered; zero is an editable assumption.", "Aportación mensual para inversiones no registrada; cero es un supuesto editable."], ["Aportes reais dependem de Receita Recebida e da disponibilidade financeira. Ajustes aqui não alteram o planejamento.", "Actual contributions depend on Received Income and available funds. Changes here do not alter the plan.", "Las aportaciones reales dependen de Ingresos Recibidos y disponibilidad financiera. Los ajustes aquí no cambian la planificación."], ["Renda fixa mostra taxas junto aos produtos e distingue valores personalizados de capital e aporte sem cadastro; reserva e dados reais preservados.", "Fixed income shows rates beside products and distinguishes customized values from unregistered capital and contributions; reserve and real data preserved.", "Renta fija muestra tasas junto a los productos y distingue valores personalizados de capital y aportaciones sin registro; reserva y datos reales conservados."]]);
catalogue.push(...[["Simulação calculada em", "Simulation calculated on", "Simulación calculada el"], ["Calcule a renda fixa com os valores atuais antes de imprimir.", "Calculate fixed income with the current values before printing.", "Calcule la renta fija con los valores actuales antes de imprimir."], ["Renda fixa confere valores atuais antes de imprimir, registra a data do cálculo e melhora a paginação do resultado sem alterar fórmulas ou dados.", "Fixed income checks current values before printing, records the calculation date and improves result pagination without changing formulas or data.", "Renta fija comprueba los valores actuales antes de imprimir, registra la fecha del cálculo y mejora la paginación sin cambiar fórmulas ni datos."]]);
catalogue.push(["Simulação independente do período dos lançamentos.","Simulation independent of the entries period.","Simulación independiente del período de movimientos."]);
catalogue.push(...[["Agrupar por", "Group by", "Agrupar por"], ["Exibição do saldo", "Balance display", "Visualización del saldo"], ["Opções avançadas do gráfico", "Advanced chart options", "Opciones avanzadas del gráfico"], ["Saldo inicial do período", "Period opening balance", "Saldo inicial del período"], ["Resultado do período", "Period result", "Resultado del período"], ["Saldo final estimado", "Estimated closing balance", "Saldo final estimado"], ["Movimentação acumulada (início em zero)", "Cumulative movement (starting at zero)", "Movimiento acumulado (inicio en cero)"], ["Recebimentos atrasados", "Overdue receipts", "Cobros atrasados"], ["Saldo inicial não confirmado para estes filtros. A movimentação acumulada começa em zero e não representa saldo bancário.", "Opening balance unconfirmed for these filters. Cumulative movement starts at zero and does not represent a bank balance.", "Saldo inicial no confirmado para estos filtros. El movimiento acumulado empieza en cero y no representa un saldo bancario."], ["Saldo inicial informado; confira a conciliação antes de usar como saldo bancário.", "Opening balance provided; check reconciliation before using it as a bank balance.", "Saldo inicial informado; compruebe la conciliación antes de usarlo como saldo bancario."], ["Valores previstos não representam dinheiro recebido.", "Forecast amounts do not represent received funds.", "Los importes previstos no representan dinero recibido."], ["Fluxo de Caixa com nomes simples, datas acessíveis e opções do gráfico recolhidas, preservando filtros e cálculos.", "Cash Flow with simple labels, accessible dates and collapsed chart options, preserving filters and calculations.", "Flujo de Caja con nombres simples, fechas accesibles y opciones del gráfico plegadas, preservando filtros y cálculos."]]);
catalogue.push(...[["Informe o saldo inicial para estimar o saldo final.", "Enter an opening balance to estimate the closing balance.", "Informe el saldo inicial para estimar el saldo final."], ["Saldo informado; não equivale a saldo bancário conciliado.", "Provided balance; not a reconciled bank balance.", "Saldo informado; no equivale a un saldo bancario conciliado."], ["Receitas identificadas na base selecionada.", "Income identified in the selected records.", "Ingresos identificados en los registros seleccionados."], ["Sem registros financeiros identificados.", "No financial records identified.", "No se identificaron registros financieros."], ["Despesas e aportes sem dados neste período.", "No expense or investment contribution data for this period.", "Sin datos de gastos ni aportes de inversión en este período."], ["Entradas menos despesas e aportes em investimentos.", "Income minus expenses and investment contributions.", "Ingresos menos gastos y aportes de inversión."], ["Depende de saldo inicial informado.", "Requires a provided opening balance.", "Depende de un saldo inicial informado."], ["Sem movimentos identificados para estimar o fechamento.", "No identified movements to estimate a closing balance.", "Sin movimientos identificados para estimar el cierre."], ["Saldo inicial mais resultado do período.", "Opening balance plus the period result.", "Saldo inicial más resultado del período."], ["Recebidos e pagos confirmados", "Confirmed receipts and payments", "Cobros y pagos confirmados"], ["Confirmado e inferido, conforme a base selecionada", "Confirmed and inferred, according to the selected basis", "Confirmado e inferido según la base seleccionada"], ["Para ver a evolução do saldo, selecione mais de um mês.", "Select more than one month to see balance trends.", "Seleccione más de un mes para ver la evolución del saldo."], ["Sem dados financeiros para o período e os filtros selecionados. A ausência de registros não confirma movimentação zero.", "No financial data for the selected period and filters. Missing records do not confirm zero activity.", "Sin datos financieros para el período y los filtros seleccionados. La ausencia de registros no confirma movimientos cero."], ["Período parcial: os valores respeitam as datas selecionadas e a data de referência do realizado. A comparação percentual usa somente meses inteiros equivalentes.", "Partial period: values follow the selected dates and the actuals reference date. Percentage comparisons use equivalent whole months only.", "Período parcial: los valores respetan las fechas seleccionadas y la fecha de referencia de lo realizado. La comparación porcentual usa solo meses enteros equivalentes."], ["Períodos sem registros não comprovam ausência de movimentação; as lacunas não são ligadas no gráfico.", "Periods without records do not prove no activity; gaps are not connected in the chart.", "Los períodos sin registros no prueban ausencia de movimientos; los huecos no se conectan en el gráfico."], ["Fluxo de caixa diário", "Daily cash flow", "Flujo de caja diario"], ["Entradas e saídas do mês selecionado", "Income and outflows for the selected month", "Ingresos y salidas del mes seleccionado"], ["Fluxo de Caixa com cinco indicadores e gráfico adaptável ao período, distinguindo despesas, aportes e ausência de registros sem alterar os cálculos.", "Cash Flow with five indicators and a period-adaptive chart, distinguishing expenses, contributions and missing records without changing calculations.", "Flujo de Caja con cinco indicadores y un gráfico adaptable al período, distinguiendo gastos, aportes y ausencia de registros sin cambiar los cálculos."]]);
catalogue.push(["Ao digitar pelo menos duas letras, consulte descrições já usadas. Em novos lançamentos, uma descrição igual completa o cadastro pelo histórico. Confira os campos antes de salvar.","Type two letters to look up descriptions. Exact matches fill new entries from history. Review before saving.","Escriba dos letras para buscar descripciones. Las coincidencias exactas completan nuevos registros. Revise antes de guardar."]);
catalogue.push(["Empresa · Nova sede desde 01/01/2027", "Company · New office since 01/01/2027", "Empresa · Nueva sede desde 01/01/2027"]);
catalogue.push(["Confira possíveis obrigações já cadastradas. IPTU integral e parcelas podem se referir ao mesmo imposto.", "Check existing obligations. Full IPTU and installments may refer to the same tax.", "Revise las obligaciones existentes. El IPTU completo y las cuotas pueden corresponder al mismo impuesto."]);
catalogue.push(["Escritório · vigência das sugestões", "Office · suggestion dates", "Oficina · vigencia de sugerencias"]);
catalogue.push(["Até 31/12/2026 vale o histórico. A partir de 01/01/2027, use Empresa para IPTU Escritório, Parcelamento IPTU Escritório I ou II e Condomínio Escritório. Nenhuma cobrança é gerada. Confira os compromissos antigos antes de salvar.", "Through 2026 use history. From 2027 use Empresa for office IPTU, installments I or II and condominium fees. No charges are created. Check prior obligations.", "Hasta 2026 se usa el historial. Desde 2027 use Empresa para IPTU de oficina, cuotas I o II y comunidad. No se generan cargos. Revise las obligaciones anteriores."]);
catalogue.push(["Sugestões de despesas do escritório por vencimento a partir de 2027, com aviso de possíveis duplicidades e sem gerar cobranças.", "Office expense suggestions by due date from 2027, with duplicate warnings and no automatic charges.", "Sugerencias de gastos de oficina por vencimiento desde 2027, con avisos de posibles duplicados y sin generar cargos."]);
catalogue.push(["Valores e títulos dos balanços e balancetes legíveis nos temas claro e escuro.", "Readable amounts and headings in financial statements in light and dark modes.", "Importes y títulos legibles en los informes financieros en modo claro y oscuro."]);
catalogue.push(["Balanços e balancetes com resumo em quatro blocos, evolução mensal e consulta de contas vencidas.", "Financial reports with a four-part summary, monthly trends and overdue items.", "Informes financieros con resumen en cuatro bloques, evolución mensual y consulta de cuentas vencidas."]);
catalogue.push(["Cadastro simplificado sem classificação avançada ou repetição mensal. O histórico foi preservado.", "Simplified entries without advanced classification or monthly repeats. History preserved.", "Registro simplificado sin clasificación avanzada ni repetición mensual. Se conserva el historial."]);
catalogue.push(["O cadastro avisa sobre possíveis duplicações no mesmo mês, mesmo com vencimentos diferentes.", "Entries are checked for possible duplicates within the same month.", "Se comprueban posibles duplicados dentro del mismo mes."]);
catalogue.push(["Selecione 11 meses adicionais e revise repetições pelo original salvo. O escopo considera a pessoa e as regras existentes.", "Repeat a saved entry for 11 more months. Classification uses the person and saved rules.", "Repita el registro guardado por 11 meses más. La clasificación usa la persona y las reglas guardadas."]);
catalogue.push(["O cadastro usa o histórico e permite revisar repetições sem duplicar o original.", "Use previous entries and review repeats without duplicating the original.", "Use el historial y revise repeticiones sin duplicar el original."]);
catalogue.push(["A edição do pagamento pausa a atualização automática. Confira a baixa no dispositivo e na nuvem.", "Payment editing pauses automatic refresh. Check the local and cloud payment dates.", "La edición del pago pausa la actualización automática. Consulte la fecha local y en la nube."]);
catalogue.push(["Balanços e balancetes transportam o saldo final para a abertura do mês e do ano seguintes.", "Statements carry closing balances into the following month and year.", "Los balances trasladan el saldo final al mes y al año siguientes."]);
catalogue.push(["Conferência de vencimentos no bloqueio J7 e melhor contraste nos botões do aviso de atualização.", "Due date checks for J7 and clearer update notice buttons.", "Verificación de vencimientos en J7 y botones de actualización más legibles."]);
catalogue.push(["A conferência da janela é automática e os avisos de bloqueio têm prioridade sobre o estado da nuvem.", "Window checks are automatic and lock warnings take priority over cloud status.", "La comprobación es automática y el bloqueo tiene prioridad sobre el estado de la nube."]);
catalogue.push(["A janela pode confirmar a conta após a abertura quando a versão e as cópias financeiras coincidem.", "The window can confirm the account after startup when the version and financial copies match.", "La ventana puede confirmar la cuenta tras abrirse si coinciden la versión y las copias financieras."]);
catalogue.push(["O aviso de bloqueio agora identifica o motivo da falha ao revalidar a janela.", "The lock message now explains why window validation failed.", "El aviso de bloqueo ahora indica por qué falló la validación de la ventana."]);
catalogue.push(...[["Saldo inicial cadastrado", "Registered opening balance", "Saldo inicial registrado"], ["Saldo inicial cadastrado (R$)", "Registered opening balance (R$)", "Saldo inicial registrado (R$)"], ["Data do saldo inicial", "Opening balance date", "Fecha del saldo inicial"], ["Saldo no início do período", "Balance at the start of the period", "Saldo al inicio del período"], ["Receitas na base selecionada", "Income on the selected basis", "Ingresos según la base seleccionada"], ["Total de saídas", "Total outflows", "Total de salidas"], ["Saldo final calculado", "Calculated closing balance", "Saldo final calculado"], ["Consultar ou editar saldo de abertura", "View or edit opening balance", "Consultar o editar saldo de apertura"], ["O saldo dos períodos seguintes é calculado automaticamente pelo aplicativo.", "The app automatically calculates the balance for subsequent periods.", "La aplicación calcula automáticamente el saldo de los períodos siguientes."], ["Padrão não salvo; nenhum saldo cadastrado nesta conta/pessoa.", "Unsaved default; no opening balance registered for this account/person.", "Valor predeterminado sin guardar; no hay saldo registrado para esta cuenta/persona."], ["Melhorias na sincronização e recuperação de dados, na importação de Excel, nos filtros, gráficos e relatórios e na leitura pelo celular.", "Improvements to data synchronization and recovery, Excel imports, filters, charts, reports and mobile readability.", "Mejoras en la sincronización y recuperación de datos, la importación de Excel, los filtros, los gráficos, los informes y la lectura en el móvil."], ["Fluxo de Caixa mostra data e valor do saldo inicial cadastrado, abre sua edição e simplifica os títulos sem alterar fórmulas ou dados.", "Cash Flow shows the registered opening balance date and amount, opens its editor and simplifies labels without changing formulas or data.", "Flujo de Caja muestra la fecha y el valor del saldo inicial registrado, abre su edición y simplifica los títulos sin cambiar fórmulas ni datos."]]);
bootFinancialLanguage(catalogue);
})();
