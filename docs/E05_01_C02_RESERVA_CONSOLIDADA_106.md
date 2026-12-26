# E05.01 / C02 — Reserva consolidada — V5.1.106

Plano Executivo página 10; Anexo C páginas 49 e 51. Base V5.1.105 aprovada pelo usuário. Integração dos dados disponíveis, sem alteração do modelo financeiro. A C02 não entrega histórico de movimentos: o modelo atual não o contém.

## Resultado e localização

Análise Financeira → 08 — Simulador de Investimentos → 02 — Simulação de Economia e Acumulação de Dinheiro → Minha reserva financeira atualizada.

A consulta apresenta saldo oficial, meta, falta, percentual, excedente, nome e data da posição consolidada. A barra limita-se a 100%, enquanto o percentual e o excedente permanecem explícitos. Meta zero não divide por zero; meta ausente não vira zero. Seleção ausente/ambígua, ficha desatualizada ou conciliação pendente não expõem um saldo como confirmado.

Fonte única: diagnosisData → reserveState / goalStatus, respeitando seleção primária, conta e pessoa. A posição atual não é reduzida por período, pesquisa, tipo ou rubrica dos lançamentos. Não soma adicionais ao consolidado, investimentos, resultado de caixa ou hipóteses do cenário. Formulário, cálculo e cenário anteriores preservados.

## Modelo validado e limite

goals guarda id, conta/pessoa, nome, data, current, target, deadline e kind. Não há lista canônica de movimentos, saldo inicial independente, retiradas ou valor mensal planejado. snapshots são cobertura mensal; quickWins são hipóteses; transações de investimentos não comprovam aportes nesta reserva. Nenhuma dessas fontes foi convertida em histórico.

Os detalhes identificam reserva inicial, adicionais realizados, retiradas e mensal planejado como não informados. Sem movimentos datados, não há tabela mensal nem gráfico de evolução real. A posição atual não foi desenhada como uma série histórica. Nenhuma migração, novo campo persistido, SQL ou alteração no transporte de nuvem.

## Proposta para histórico futuro — documentada, não implementada

Integrar o cadastro de movimentos à ficha original em Meu Planejamento Financeiro. A análise permanece somente leitura. Antes de migrar, criar backup verificado e obter aprovação específica, conforme Anexo C p.49. Não preencher meses passados automaticamente.

Contrato proposto: posição de abertura explicitamente confirmada, com valor e data; movimentos identificados por ID estável, vinculados à conta/pessoa e à ficha da reserva, data efetiva, tipo aporte/retirada e valor positivo em centavos; exclusões e desfazer pelo mecanismo aprovado de recuperação. O saldo da abertura já inclui o passado até aquela data: apenas movimentos posteriores entram na soma. A data da ficha existente não deve ser presumida como abertura de um novo histórico.

Salvar abertura/movimentos/versão em transação; conflito deve preservar ambas as cópias e bloquear substituição silenciosa. Migrar backup/restauração e PC/celular em conjunto, sem canal paralelo. Mensal planejado é escolha manual do usuário com fonte Receita Recebida; não é aporte realizado. Não criar lançamento financeiro automaticamente nem somar reserva ao capital livre de investimento.

Depois de aprovação e implementação desse contrato: saldo = abertura + aportes efetivos − retiradas; tabela mensal com movimentos e saldo; série real separada das projeções. Validar edição, exclusão, desfazer, restauração, repetição de sincronização, offline e conflitos com dados fictícios. Nenhuma dessas gravações foi liberada nesta entrega.

## Verificações

Novos testes matemáticos cobrem saldo consolidado, escopo e filtros, atualização de posição, remoção, restauração, zero, ausência, meta atingida e excedida, seleção múltipla, conciliação e imutabilidade. Testes de interface desktop/mobile exercitam alterações na fonte persistida com reloadPlanning existente, conferem escape, barra limitada, mensagens de ausência e preservação do banco. Nenhum timer novo.

O mecanismo de atualização, store, sincronização e restauração existentes são preservados. Os testes locais não comprovam envio a Supabase real ou aparelho físico. Resultado da suíte completa, geração e contagem constam em ESTADO.json do pacote.

## Continuação

C03: simplificação do simulador, origem do aporte, previsão de meta e integração explícita com oportunidades de economia. C04: PDF e regressões. Histórico real permanece condicionado ao contrato e à migração aprovada acima; não declarar toda C02 ou Etapa 05 concluída.
