# E04.03.03 — Orçamento e referência automática — V5.1.99

Plano Executivo página 9, E04.03; Anexo D páginas 55–57, subetapa 03 da tabela da página 57. A entrega V5.1.98 foi aprovada pelo usuário. Esta rodada conclui somente o orçamento; orientações, gráficos e relatórios ampliados continuam na subetapa 04.

## Resultado e onde conferir

Análise Financeira → 03 — Controle dos Meus Gastos → Resumo dos meus gastos: na ausência de limite cadastrado, a pergunta Quanto pretendo gastar? mostra as despesas previstas como Referência automática, identificada como sugestão variável. Comparações não afirmam cumprimento de orçamento com base nessa sugestão.

Meus gastos por categoria distingue limites centrais de referências automáticas. Quando há cobertura parcial, as categorias com limite mantêm seus valores e as demais mostram a própria referência; não se soma sugestão e orçamento em um limite total confirmado.

Ajustar meu limite de gastos reutiliza o formulário central. Mês e rubrica aproveitam o contexto e o autofiltro de datas; se houver várias rubricas sem seleção, a rubrica permanece para escolha. A referência do editor sempre considera o mês e a rubrica completos, no mesmo escopo de conta/pessoa, sem ratear por dias, descrição, status, subitem ou valor filtrado. O campo de valor fica vazio quando não há limite: o número sugerido é apenas placeholder. Salvar é uma escolha explícita de personalização. Um limite existente, inclusive zero, preenche o campo e tem prioridade.

Mudar mês ou rubrica carrega a ficha correspondente. Salvar mantém o mesmo cadastro, identificador e validação transacional existentes. Ao salvar com sucesso, a mesma ficha é reaberta; falhas/conflitos não são anunciados como sucesso. Alteração silenciosa de mês/rubrica não desloca um limite antigo para outro contexto.

Voltar ao valor automático pede confirmação com mês, rubrica, conta/pessoa e valor salvo. Cancelar preserva tudo. Confirmar remove somente aquele limite pelo mecanismo central S.remove; ele permanece na lixeira recuperável existente. Desfazer última remoção, nas fichas do planejamento, pode restaurá-lo. Outra edição, troca de conta, escopo ou formulário bloqueia uma remoção indevida.

## Preservação

Novas funções puras spendingBudget e budgetEditorContext reutilizam spendingData da V98, intacta. Nenhum lançamento, classificação individual, regra privada ou dado real foi alterado pelo Codex. Não há nova tabela, campo persistido, migração, dependência, SQL, timer ou alteração no transporte da nuvem. Limites continuam em budgets; a origem personalizada é identificada pelo próprio cadastro explícito. Referência automática não é persistida como meta.

CSS, paleta, fontes, ícones, módulos financeiros de gravação, store, backup e sincronização são preservados. O usuário não precisa restaurar JSON nem carregar novamente regras/classificações para instalar esta versão.

## Validação

296 testes completos, verificador de recursos aprovados e geração oficial em pasta vazia. Testes novos verificam origem, ausência/zero, referência dinâmica, cobertura parcial, filtros completos do editor, gravação e reabertura, troca de mês, cancelamento, retorno recuperável, conflito e troca de conta, em ambientes desktop/mobile. Persistência exercitada em store canônica de memória e contratos existentes; não é confirmação de sincronização física PC/celular ou Supabase real.

Navegador local com fontes reais e dados fictícios em memória: antes/depois do formulário em iframe de 1200/390 px, escala 0,67, claro/escuro; rolagem; salvar R$8.000; exibir confirmação de retorno e cancelar preservando o valor. A confirmação bem-sucedida de remoção e o desfazer foram testados automaticamente. O ajuste final do mês por autofiltro foi validado por teste; a equivalência dos resultados dos cenários capturados foi conferida. As capturas privadas ficam fora do GitHub. Não comprovam PWA completa, aparelho físico ou permanência após encerrar navegador. Aceite visual da V99 no aplicativo publicado pendente.

Pacote incremental sobre V98, até 90 arquivos, com caminhos/hashes/reconstrução verificados no fechamento. Nada publicado pelo Codex.

Próxima: E04.03.04 — Orientações e testes, Executivo p.9; Anexo D pp.54–57: integrar cards01/02, dicas locais, gráficos, PDF/impressão e conferências entre canais. Não avançar para E04.04 antes de concluir E04.03.
