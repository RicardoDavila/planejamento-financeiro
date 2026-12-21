# E04.03.01 — Controle dos Meus Gastos: navegação

Roteiro: Plano Executivo, página 9, item E04.03. Anexo Técnico, Anexo D, páginas 53–57, subetapa 01 — Layout (tabela da página 57). Regra de simplificação: Executivo página 2 e Técnico página 14.

## Entrega V5.1.97

O card 03 em Análise Financeira passa a se chamar Controle dos Meus Gastos. A abertura inicial apresenta seis destinos: Resumo dos meus gastos; Estou gastando mais do que planejei?; Meus gastos por categoria; Ajustar meu limite de gastos; Dicas para controlar meus gastos; Contas que ainda preciso pagar.

Somente o destino escolhido abre o conteúdo. Há retorno aos cards e fechamento do item. Os cards reutilizam as classes, fontes, ícones, cores e adaptação existentes: três colunas na largura de computador, uma coluna na largura de celular. Nenhum CSS foi alterado. O cadastro de orçamento continua o mesmo, único, no destino de ajuste; os acessos anteriores a essa ficha foram mantidos. Os filtros e rascunhos dos formulários são preservados.

Esta entrega organiza os acessos e reaproveita as consultas já existentes. Resumo mostra as despesas da base selecionada, despesas realizadas confirmadas e quantidade de limites no recorte. Comparação conserva o cálculo existente de realizado e limite; categorias usam o agrupamento atual; dicas reutilizam observações de limite já calculadas; contas pendentes usam a consulta existente por vencimento. Não há um novo cálculo de previsto ou novo método de referência automática.

## Preservação e testes

O núcleo de cálculos, armazenamento, sincronização, classificação e regras privadas da V96 permaneceram inalterados. Nenhum lançamento real ou planejamento de conta real foi lido ou alterado nesta rodada. Não há migração, novos campos, tabela de servidor ou importação de dados. Ajustar um limite permanece uma ação do usuário no cadastro central existente.

Testes específicos em desktop e shell móvel conferem os seis destinos, um painel por vez, abrir/fechar, formulário de limite único, acessos anteriores, filtros, banco, revisão do planejamento, estabilidade e bloqueio da visualização. A suíte completa passou com 292 testes, além da geração oficial e do verificador de recursos aprovados. O manifesto da entrega verifica fontes congelados, hashes, dependências e reconstrução incremental sobre V5.1.96, com até 90 arquivos.

Foram observadas e registradas oito vistas antes/depois, em temas claro/escuro e larguras internas de 1200 e 390 pixels, no navegador local. A vista móvel foi conferida também por rolagem até os cards finais, abertura de Contas que ainda preciso pagar e retorno aos cards. O laboratório usa os módulos e CSS reais com dados fictícios e planejamento em memória, dentro de iframe com escala de apresentação. Isso não é ensaio em celular físico nem da PWA completa ou do servidor. As capturas integrais do navegador são privadas e ficam fora do pacote GitHub. A ferramenta do navegador integrado falhou; a conferência foi feita pelo controle nativo do Chrome.

## Como conferir

Após publicar o pacote e confirmar V5.1.97, abrir Análise Financeira → 03 — Controle dos Meus Gastos. Conferir os seis cards e seus retornos nos dois temas. Ajustar meu limite de gastos deve abrir o formulário central de orçamento já existente. Para conferir sem alterar dados, não salvar mudanças no formulário.

Não importar ou restaurar arquivos JSON nesta etapa. As classificações e regras privadas carregadas anteriormente não precisam ser reaplicadas.

## Pendências da E04.03

Esta é somente a subetapa 01, não o encerramento da E04.03. Após aceite visual, seguir para subetapa 02 — Dados: integrar os seis indicadores e separar previsto, pago e pendente, incluindo filtros parciais e valores desconhecidos. Depois vêm subetapa 03 — Orçamento: referência automática identificada, limite opcional e retorno confirmado ao automático; e subetapa 04 — Orientações e testes: integração final, gráficos, relatórios e ensaios de sincronização.

Exemplo de aceite a implementar/conferir nas próximas subetapas: receita 10.000, despesa prevista 8.500, paga 5.600, limite 8.000 → pendente 2.900, sobra prevista 1.500 e excesso previsto 500. Não tratar limite ausente como zero, não ratear mensalidades arbitrariamente nem somar limite geral e categorias em duplicidade. Não retirar acessos antigos antes da comprovação de cobertura e aceite visual.
