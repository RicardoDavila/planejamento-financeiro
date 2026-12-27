# E05.01 / C03 — Cenário de acumulação — V5.1.107

Plano Executivo página 10; Anexo C páginas 50 e 51. Base V5.1.106. Não encerra a Etapa 05; C04 de PDF/impressão permanece seguinte.

## Onde conferir

Análise Financeira → 08 — Simulador de Investimentos → Simulação de Economia e Acumulação de Dinheiro → Simulação de acumulação de dinheiro. Os outros dois cards correspondentes são Quando atingirei minha meta? e Orientações financeiras automáticas.

## Mudança

Um formulário de cenário compartilhado com Dashboard e Meu Planejamento Financeiro. Perguntas: quanto já tenho guardado, quanto quero guardar por mês e por quanto tempo. Prazos rápidos 6 meses, 1/2/3/5/10/20 anos e personalizado de 1 a 600 meses. Rendimento inicial zero ao mês e critério de renda existentes nas opções avançadas. Comparações antigas de percentuais de renda, ações e economias da sessão permanecem em detalhes. Cores, CSS, fontes e ícones existentes preservados.

Entrada monetária aceita vírgula ou ponto decimal, com até duas casas, sem separador de milhar. Zero deve ser explícito; vazio, valor negativo, valor monetário inválido, prazo/taxa fora dos limites retiram a projeção anterior. Recálculo durante a edição atualiza apenas resultados/origem/meta/orientações, sem reconstruir os campos, inclusive no ciclo periódico existente. Pontos interativos dos gráficos reutilizam slots sem crescimento por digitação repetida e sem invalidar os demais gráficos. Cálculo em centavos e futureValue anterior intacto: depósitos ao fim do mês, taxa mensal hipotética.

Resultados: valor inicial, depósitos no prazo, capital próprio (Aportes totais), rendimento e total futuro. Gráfico separa dinheiro próprio e total projetado. Sem rendimentos: 2000 + 500 × 12 = 8000, rendimento zero. Não grava lançamentos, metas, reserva, classificações ou patrimônio.

## Origem e mudanças na fonte

A referência inicial vem da reserva oficial confirmada, com mesma seleção/conta/pessoa. Sem reserva confirmada, zero inicial é identificado como hipótese manual, não saldo comprovado. O modelo atual não tem mensal planejado nem movimentos canônicos para média de adicionais; não inventar essas fontes. Usa capacidade antes dos aportes dos mesmos meses completos encerrados/atestados, quando válida; caso contrário pede escolha manual. A fonte para aportes reais continua Receita Recebida e depende da disponibilidade do usuário.

O cenário é de sessão, com origem explícita. Valores editados não são substituídos quando reserva, cobertura ou filtros mudam. A mudança da referência é avisada; Restaurar valores do planejamento adota explicitamente o saldo e o aporte disponíveis atuais, preservando taxa e prazo do cenário. Valores editados, cálculo e rascunhos são isolados por conta/bloqueio. Não acrescenta timer, storage ou transporte.

Usar economia potencial do Card 01 é uma escolha explícita. Consulta a projeção mensal canônica de um mês completo encerrado com base elegível. Substitui o aporte simulado, sem somar à capacidade, à reserva ou ao aporte anterior. A hipótese fica identificada. Sem projeção mensal válida, mantém o cenário e explica a indisponibilidade. Não converte economia de um período parcial em valor mensal.

## Meta e orientações

Meta positiva oficial da ficha; saldo inicial/aporte/taxa são do cenário. Sem rendimento: teto((meta − inicial)/aporte); com rendimento: consulta futureValue mês a mês até 600. Meta atingida/excedida resulta em zero meses. Meta ausente/zero, aporte não positivo, entrada inválida, overflow ou limite não atingido não geram previsão afirmativa. O prazo cadastrado continua separado e não é regravado.

Orientações locais: déficit/capacidade comparável quando confirmados, efeito de depósitos e aviso para preservar pagamentos e reserva. Sem IA externa ou conclusão de disponibilidade bancária. Valores oficiais da reserva/meta no rodapé substituem a referência antiga de meta calculada por despesas essenciais.

## Verificações e limites

Novos testes: fontes, ausência/zero, FV8000, meta23 depósitos com inicial3500/aporte500/meta15000, meta atingida, limites e comparação independente de capitalização mensal. Desktop/mobile: recálculo com vírgula, inválidos, foco/formulário preservado, presets, referência alterada sem sobrescrita, restauração, escolha de hipótese, imutabilidade, ausência de timer novo e isolamento por conta/bloqueio. Traduções EN/ES dos controles principais. Testes existentes de simulador, renda fixa, assistente, reserva e cards reaprovados. Resultado da suíte completa e reconstrução no ESTADO.json do pacote.

Conferência nativa local com dados fictícios: antes/depois em largura1200, escala0,67, tema claro; digitação real de500,00 produziu recálculo a0%. A estabilidade final no ciclo periódico foi validada automaticamente. Duas capturas privadas; tema escuro e celular físico não foram inspecionados nativamente nesta entrega. Cobertura automatizada desktop/mobile e CSS sem alterações. Não houve uso do banco real, Supabase real ou publicação. PDF específico fica para C04.

Histórico real da reserva continua pendente do modelo integrado e migração aprovada descritos na C02; nenhum movimento ou gráfico histórico foi inventado. Próxima: C04 — PDF/impressão e regressões, Executivo p.10; Anexo C p.51.


### Fechamento da validação107

323 casos únicos verificados. A execução completa teve321 sucessos e2 falhas exclusivamente na estrutura dos testes antigos: prefixo da limpeza da sessão e dependência da assinatura de renderização. Foram corrigidos somente test_planejamento_retorno.py e test_quadro_02c.cjs, preservando/reforçando as verificações, e os3 métodos dos módulos afetados passaram na repetição. Hashes comprovam que nenhum fonte do aplicativo mudou entre a suíte completa e a repetição. Resultado consolidado em work/validacao_cenario_107_consolidada_resultado.json; log original mantido com suas2 falhas, não reescrito como execução limpa. Geração/verificador/reconstrução conferidos. Pacote22 arquivos, limite90.
