# E03.02 — Recorrência mensal: prévia isolada preparada

Plano Executivo página 8; Anexo Técnico páginas 66–67, Anexo H. Base do aplicativo: V5.1.90. Situação: componente de prévia pronto para integração; E03.02 ainda não ativada no formulário de produção.

Inspeção encontrou a recorrência antiga em automacao/desktop_aprovado.js, função recurringCandidates e diálogo Simulações e recorrência. Seu teste existente automacao/test_desktop_aprovado.cjs é executado por test_desktop_aprovado.py em versões pessoal/distribuição. Oferece um mês de destino, mediante prévia e confirmação, e não o conjunto de prazos e ajustes exigido pelo novo roteiro. Não foi substituída nem refatorada nesta rodada.

Comando registrado antes da execução: `python -B -X utf8 -m unittest discover -s automacao -p test_desktop_aprovado.py -v`. Resultado: 1 teste Python aprovado, com execuções Node pessoal e distribuição.

Componente local: work/e03_02_previa/recorrencia_previa.js. Teste: `node work/e03_02_previa/test_previa.cjs`, 144 verificações aprovadas. Disponibiliza opção inicialmente desmarcada, campos recolhidos, 12 meses sugeridos, 3/6/12/24 e prazo personalizado inteiro de 1 a 1200 meses, sempre adicionais após o original. O limite técnico é do protótipo e deve ser compatibilizado com o limite do lote antes da integração de gravação. Usa PFAnalysisMath.shiftMonths oficial, valores em centavos, prévia com vencimento/descrição/valor/status, ajuste individual, seleção, total recalculado e cancelamento sem escrita. Exemplo de seis repetições a R$ 1.402,40: R$ 8.414,40. Receita/despesa, mês curto, bissexto, recuperação do dia original em março, virada do ano, prazo inválido, escape de HTML e proteção do objeto original foram testados. Ocorrências já existentes da mesma série e possíveis equivalências na base fornecida são sinalizadas, começam desmarcadas e não podem ser selecionadas sem resolver a divergência; o teste usa uma lista completa fictícia e comprova que ela permanece intacta. A integração ainda deverá garantir que o chamador forneça a base completa do aplicativo, não a lista filtrada. A prévia não fornece IDs financeiros nem copia data de pagamento ou valores parciais.

Demonstração autocontida: outputs/Etapa-03/E03.02-Previa/Previa_Recorrencia_E03_02.html. Dados fictícios; sem armazenamento/rede, credenciais ou bibliotecas novas. Reutiliza estilos canônicos, com alternância de tema. O HTML ainda não foi inspecionado em navegador/aparelho físico nesta rodada; não declarar aceite visual ou funcionamento no formulário real por esses ensaios.

Código de produção, CSS, recorrência antiga, versão, dados e transportes inalterados. Nenhum pacote para GitHub foi gerado. Não publicar o protótipo como atualização do aplicativo.

Retomada exata: continuar E03.02, página 8, integrando a prévia ao fluxo de salvamento. Conferir em conjunto com E03.03 (identidades, status, base completa/equivalências, recarga/duplo clique) e E03.04 (confirmação, backup, recuperação e consumidores) antes de ativar a geração. Não conectar uma caixa Repetir ao salvamento normal enquanto ela não tiver efeito definido e testado. A prévia isolada não conclui o aceite integral da E03.02 nem autoriza declarar pronta a geração em lote. Manter limite de 90 arquivos na futura entrega.

## Continuação implementada — V5.1.91

A prévia foi promovida e ligada ao formulário; geração protegida e recuperação implementadas nas E03.03/E03.04. Este documento é histórico da demonstração. Estado atual, fluxo de original já salvo, permissões e limites em E03_FECHAMENTO_91.md.
