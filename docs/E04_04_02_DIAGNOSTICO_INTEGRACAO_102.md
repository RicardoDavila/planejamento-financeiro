# E04.04.02 — Integração — V5.1.102

Plano Executivo página 9, E04.04; Anexo F páginas 61–63, subetapa 02 na página 63. Entrega incremental sobre V5.1.101, autorizada pelo usuário.

## Resultado e conferência

Análise Financeira → 05 — Como Está Minha Vida Financeira?. Os mesmos seis cards passam a consultar as fontes centrais. Layout, paleta, fontes, ícones e CSS preservados.

| Card | Fonte e comportamento |
| --- | --- |
| Minha situação financeira | Receitas e despesas previstas, sobra/falta na fonte central. Não representa saldo bancário. |
| Estou gastando demais? | Comparação do orçamento existente com as despesas previstas no recorte compatível. Ausência de limite, cobertura parcial e incompatibilidade permanecem distintas de cumprimento. |
| Minhas contas estão em dia? | Despesas e aportes pendentes por vencimento: atrasados, hoje e futuros. Listas somente leitura, sem mudar filtros ou registrar pagamentos. Valores incompletos não viram zero. |
| Minha reserva está suficiente? | Ficha principal e conciliação existentes: reserva atual, meta monetária, diferença e percentual com duas casas. Posição acumulada atual por conta/pessoa, independente do período e dos filtros de lançamentos. Só afirma suficiência com reserva confirmada e meta válida. |
| Quanto posso guardar por mês? | Estimativa mensal compartilhada com o simulador existente, descrita abaixo. Não preenche aportes nem substitui cenários manuais. |
| O que devo melhorar? | Observações existentes preservadas. A nova priorização em até três orientações pertence à subetapa 03. |

Filtros de lançamentos são respeitados nas respectivas fontes. Reserva acumulada não é uma soma de lançamentos do período: mantém o escopo de conta/pessoa e a posição atual. Referências conflitantes da reserva não são somadas nem confirmadas automaticamente.

## Capacidade mensal

Média do resultado mensal da fonte central de caixa: recebimentos confirmados menos despesas pagas e aportes pagos. Exige meses selecionados completos e encerrados, cobertura mensal atestada no planejamento, registros de receita e despesa, valores/datas confirmados, sem liquidação inferida, parcial ou futura e sem saídas pendentes nesses meses. Filtros de conteúdo que excluam parte dessa base tornam a estimativa não aplicável. Sem prova suficiente, apresenta o motivo; não presume zero. Déficit permanece negativo. Um zero explicitamente registrado pode ser válido.

Não usa receita prevista, rentabilidade hipotética nem economia potencial como dinheiro disponível. É estimativa histórica, sem garantia de disponibilidade. A mesma projeção somente leitura aparece no simulador, sem modificar capital livre, aporte mensal ou outras hipóteses.

## Validação e limites

306 testes completos exigidos no fechamento, verificador de recursos aprovados e geração oficial em pasta vazia. Testes específicos conferem os exemplos do Anexo F: receitas 10.000, despesas 8.500, sobra 1.500, limite 8.000 e excesso 500; atraso 350, futuro 2.550; reserva 3.500, meta 15.000, falta 11.500 e 23,33%. Também cobrem filtros, conta/pessoa, dados ausentes, metas inválidas, conflito de reserva, aportes pendentes, atualização após edição e planejamento, zero explícito, déficit e preservação dos dados.

Sincronização e recuperação offline foram ensaiadas com adaptador fictício em dois dispositivos simulados. Não equivalem a teste de servidor real, aparelho físico ou publicação. Navegador local com fontes reais e dados fictícios em memória: antes/depois em 1200/390px, escala visual 0,67, claro/escuro; detalhes de reserva e lista de atrasadas. Dez capturas privadas, fora do pacote GitHub. Aceite na PWA publicada permanece para o usuário.

Função nova de projeção somente leitura no core; demais funções canônicas preservadas. Armazenamento, nuvem, classificações, regras privadas, backup, restauração, questionário original, renda fixa e assistente/Gemini preservados. Nenhuma alteração de dados financeiros, SQL, dependência ou timer. Não importar JSON nem reaplicar classificações/regras para esta entrega.

## Continuidade

Próxima: E04.04.03 — Orientações e personalização, Executivo página 9 e Anexo F página 63. Depois: subetapa 04, relatórios/testes. Integração final do diagnóstico prevista após E05; esta entrega não encerra toda E04.04. Pacote incremental até 90 arquivos, commit até 50 caracteres; nada publicado pelo Codex.
