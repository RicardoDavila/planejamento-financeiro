# E04.03.04 — Orientações e testes — V5.1.100

Plano Executivo página 9, E04.03; Anexo D páginas 54–57, subetapa 04 na tabela da página 57. O usuário autorizou continuar após a V5.1.99. Esta entrega conclui a implementação das quatro subetapas do Controle dos Gastos; aceite visual no aplicativo publicado e conferência em aparelhos/servidor continuam a cargo do usuário.

## Onde conferir

Análise Financeira → 03 — Controle dos Meus Gastos → Estou gastando mais do que planejei?: gráfico de barras responsivo para previsto, pago e limite confirmado, com rótulos e valores. Referência automática não é desenhada como limite salvo. Há estados Dentro do limite, Próximo do limite e Acima do limite. Próximo é aplicado ao previsto a partir de 80% de um limite positivo confirmado, sem excesso; o critério fica recolhido em Como é definido o aviso?. Valores negativos são mantidos nos indicadores e não são convertidos em barras positivas; informação ausente não vira barra de valor zero confirmado.

Dicas para controlar meus gastos: até três orientações locais por recorte, conforme excesso confirmado, pendências, sobra de categoria e revisão da reserva. As sobras são previsões, não disponibilidade bancária. Economia e simulação fica recolhido por padrão, com economia potencial e referência mensal quando a fonte já as permite. Os atalhos abrem Oportunidades de economia, Simulação de aportes mensais e a reserva existentes, preservando filtros e hipóteses manuais. Nada preenche aportes ou transfere valores automaticamente.

Salvar em PDF/Imprimir desta seção prepara as seis partes completas, independentemente do card aberto: resumo, comparação, categorias, limites cadastrados, dicas e contas pendentes. Inclui período efetivo, meses, conta/pessoa, Tipo, Rubrica/Sub-Item, busca, status, faixas de valor, transferências, origem de cada limite/referência e lançamentos previstos, pagos e pendentes. Dados pessoais de notas não integram o documento. Controles interativos, edição e formulários não aparecem. Os relatórios globais anteriores permanecem preservados; a mudança é no documento da seção Controle dos Gastos.

## Fontes e preservação

spendingGuidance é uma nova projeção pura de spendingBudget/spendingData e economy, que permanecem intactas. A economia usa exatamente a base e o percentual já adotados no card01; projeção mensal exige mês completo encerrado e base elegível confirmada. O card02 continua sendo o simulador único. As dicas não somam hipóteses à reserva, às ações ou aos lançamentos.

Nenhuma nova base, campo persistido, dependência, SQL, API, timer ou mudança de Supabase. Gravação financeira, store, backup, recuperação, transporte da nuvem, regras privadas e classificações são preservados. CSS, paleta, fontes e ícones existentes são reutilizados. Não há importação de JSON nem reaplicação de classificações nesta instalação.

## Validação e limites da prova

300 testes completos, verificador de recursos aprovados e geração oficial em pasta vazia. Novos testes cobrem exemplo do PDF (10.000/8.500/5.600/2.900/8.000, sobra1.500 e excesso500), limite zero/ausente/parcial, classificação incompleta, avisos/80%, escape, relatório completo sem controles, navegação, filtros, atualização após leitura e bloqueio. Fontes canônicas e UI são iguais nos três canais pessoal/distribuição/teste; a composição gerada também é conferida no fechamento.

Dois clientes fictícios exercitam o transporte existente por adaptador simulado: envio/recebimento do orçamento, cálculo offline, retomada e conflito sem sobrescrita. Isso não comprova Supabase real nem PC/celular físicos. A sincronização financeira continua pelo mecanismo existente; esta tarefa não gravou dados reais nem fez envio à nuvem do usuário.

Navegador local com fontes reais e dados fictícios em memória: comparação antes/depois no computador e largura de celular (iframe1200/390, escala0,67), claro/escuro, barras/legendas por rolagem, dicas, preparação do relatório completo com seis partes no computador e celular. A impressão foi direcionada a iframe fictício: não foi criado PDF físico, aberto diálogo de impressora nem validada paginação em impressora real. Capturas privadas ficam fora do GitHub. Conferir PDF salvo e sincronização física após publicação.

Pacote incremental sobre V99, até90 arquivos, commit até50 caracteres; contagem, caminhos, hashes e reconstrução verificados no fechamento. Nada publicado pelo Codex.

Próximo item do roteiro: E04.04 — Diagnóstico, Plano Executivo página9: seis cards, até três orientações locais e personalização opcional; preservar assistente local e Gemini, sem gravar hipóteses. A integração final desse diagnóstico é prevista após E05. Não iniciar essa próxima tarefa sem a aprovação da entrega atual.
