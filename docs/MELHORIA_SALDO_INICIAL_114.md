# V5.1.114 — Consulta simples do saldo inicial

Melhoria solicitada pelo usuário após E06.02 (Executivo p.11). Não avança nem substitui E06.03 /16-E–F, que permanece como próximo item do roteiro.

Já existiam cadastro, editor e transporte automático de saldo. Foram reaproveitados. Análise Financeira →02 — Fluxo de Caixa agora mostra a data e o valor do Saldo inicial cadastrado na mesma apresentação do resumo. Usa o registro canônico aplicável ao período; se não houver um anterior ao período, mostra o cadastro mais recente no mesmo escopo. Não troca silenciosamente o saldo calculado pelo valor de outro período. Filtros de conteúdo não transformam cadastro existente em zero.

Consultar ou editar saldo de abertura encaminha o ID ao editor existente e preenche seus campos originais. Consultar, abrir ou fechar a ficha não grava. A gravação continua dependendo da ação Salvar já existente, com as validações e proteções anteriores. Os demais acessos de criação/edição foram mantidos.

R$0,00 aparece como padrão de cadastro não salvo somente quando não há saldo registrado na conta/pessoa selecionada. O novo formulário inicia com zero apenas nesse caso. Esse padrão não é gravado automaticamente, não cria posição bancária e não transforma a abertura calculada nula em zero. Saldo zero já cadastrado é tratado como cadastro existente.

Títulos ajustados no fluxo e na ficha: Saldo inicial cadastrado; Saldo no início do período; Receitas recebidas; Total de saídas; Saldo final calculado; Consultar ou editar saldo de abertura. Nas bases que não representam realizado confirmado, o título das receitas permanece explícito como Receitas na base selecionada, evitando chamar previsão de receita recebida. Incluída a frase: “O saldo dos períodos seguintes é calculado automaticamente pelo aplicativo.” Relatórios canônicos e outras áreas mantêm seus textos e comportamento.

Fórmulas, valores cadastrados, núcleo financeiro, cálculo dos cinco cards, transporte dos saldos, gráfico, banco, armazenamento, sincronização e CSS/layout preservados. Apenas apresentação, ligação ao editor e valor inicial de campo não salvo foram ajustados. Nenhuma migração, novo cadastro ou dado financeiro foi aplicado.

## Validação proporcional solicitada

8 testes direcionados passaram: consulta/edição e padrão zero em PC/celular simulados; seleção por período/conta/pessoa e zero registrado; preservação dos cinco indicadores/gráfico; filtros; sete destinos das fichas; módulos sincronizados nos três canais; versão; backup/restauração existente. Cópias dos registros e lançamentos permaneceram iguais durante a consulta. Também passaram verificador de recursos aprovados, geração oficial em pasta vazia, conferência dos módulos gerados e hashes/reconstrução do pacote.

Conforme solicitação de economia, não foi repetida a suíte completa. A orientação geral do AGENTS.md sobre suíte completa cede nesta rodada ao pedido explícito do usuário de realizar somente os testes necessários. Não houve novo ensaio visual nativo, telefone físico ou nuvem real; a estrutura e os estilos continuam iguais à113.

## Aplicação

Pacote cumulativo sobre V5.1.111/112/113, com no máximo90 arquivos. Contagem, hashes e reconstrução de cada base em ESTADO.json e MANIFESTO_PACOTE.json. Extrair e enviar o conteúdo à raiz do GitHub, mantendo as pastas; não enviar apenas o ZIP. Não usar Restaurar: não há dados financeiros para importar. Aguardar o Actions e conferir V5.1.114.

Commit: Simplifica consulta do saldo inicial

Nada publicado pelo Codex. Próxima etapa do roteiro permanece E06.03 — Executivo p.11; Anexo pp.25–26, tabela e contas a pagar/receber.
