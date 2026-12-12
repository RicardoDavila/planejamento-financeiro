# Conferência 02-D — parte automática concluída

Versão do aplicativo mantida: **V5.1.62**. Esta rodada acrescenta testes e documentação; o código de produção permanece igual ao da correção anterior.

## Resultados

- **210 testes automáticos aprovados**, com fontes congeladas por SHA-256 durante a suíte. Verificador de recursos aprovado e geração oficial em pasta vazia concluída.
- Novo teste concilia **20 snapshots** entre quadro, Dashboard, núcleo, fluxo de caixa e resumo por período. Verifica atualização por operações em memória, vazio, ausência de valor, filtros, duplicidade, reserva sem meta e zero/ausência de limite.
- Massa padrão: reserva **23,33%**, falta **R$ 11.500,00**, despesas pendentes **R$ 2.900,00** e sobra prevista antes de investimentos **R$ 1.500,00**. Custos financeiros de **R$ 110,00** já estão nas despesas.
- Valores de caixa respeitam aportes separados: com abertura de R$1.000, receitas recebidas de R$7.000, despesas pagas de R$5.600 e aportes pagos de R$600, o saldo é R$1.800. A projeção completa é R$1.500, incluindo R$1.000 de investimentos previstos. As referências R$2.400/R$2.500 do exemplo complementar excluem investimentos; são critérios diferentes e não foram confundidos.
- Nenhuma alteração em lançamentos, cenários, reserva, fórmulas, CSS ou versão. Não houve publicação nem acesso a banco/Supabase real. Campos adiados permanecem pendentes.

## Conferência visual pendente

O Chrome automatizado foi bloqueado antes de abrir a página por permissão do canal IPC. O navegador controlado recusou o protocolo file://. Esses bloqueios não foram contornados. Não houve execução visual atestada, captura de tela aprovada, teste em dispositivo físico ou impressão física.

A página **Conferencia_Visual_02D_V5.1.62.html** foi preparada para conferência manual. Usa componentes da geração oficial com dados fictícios e planejamento em memória, sem login, conexão à nuvem ou gravação financeira. Os 12 scripts passaram na compilação; isso não substitui a execução no navegador. A página não é uma atualização do aplicativo.

Abra o arquivo no Chrome e clique em **Abrir/reabrir quadro**. Confira:

1. Expandir/Recolher os nove grupos, Banco completo e retorno ao Período selecionado.
2. Conferir junto aos valores e Todos os lançamentos do escopo, com linhas, quantidades e valores.
3. Alternar claro/escuro. Reduzir a largura da janela e reabrir o quadro para conferir a apresentação móvel pela Análise.
4. Navegar com Tab/Enter e verificar foco visível, retorno aos grupos e ao topo.
5. Salvar quadro em PDF/Imprimir e conferir valores, cabeçalhos e detalhe escolhido. O diálogo de impressão é real, com dados fictícios.

Não é necessário limpar dados do aplicativo. O aceite visual continua pendente; a 02-D não foi declarada integralmente concluída.

## Arquivos para o repositório

`Testes_e_Documentacao_02D.zip` contém somente os arquivos de testes/contrato/documentação alterados. Preserve os caminhos e os demais arquivos do repositório. A página fictícia fica fora desse pacote de publicação.

Commit: `Testes: confere integracao do quadro financeiro`.
