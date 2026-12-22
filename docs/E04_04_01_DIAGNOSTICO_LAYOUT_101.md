# E04.04.01 — Diagnóstico e layout — V5.1.101

Plano Executivo página9, E04.04; Anexo F páginas61–63, subetapa01 da página63. O usuário autorizou continuar apósV100. Esta entrega é de diagnóstico/layout; integração automática, priorização nova e relatórios completos do diagnóstico pertencem às próximas subetapas.

## Resultado e onde conferir

Análise Financeira → 05 — Como Está Minha Vida Financeira?: seis cards — Minha situação financeira; Estou gastando demais?; Minhas contas estão em dia?; Minha reserva está suficiente?; Quanto posso guardar por mês?; O que devo melhorar?. Botões nativos, foco/aria, um detalhe por vez e retornos. Visão geral sem novos gráficos.

Os detalhes reutilizam valores, contagens e consultas existentes da base selecionada, sem novas fórmulas. Não constituem ainda os seis indicadores automáticos completos do Anexo F. O resultado da base não é saldo bancário; a consulta de capacidade permanece no simulador existente e não recebe um valor presumido. Limites, fluxo, reserva e simulação têm atalhos para os destinos originais. Todas as observações/ações antigas continuam acessíveis no sexto card; a priorização em até três orientações será feita na subetapa03.

Personalizar minha análise fica fechado por padrão. Responder perguntas opcionais leva ao assistente local original, no seu destino existente. O formulário não foi copiado nem substituído: continua único, com dez passos e respostas apenas na sessão. Não é necessário responder ao questionário para consultar os seis cards. Os acessos antigos ao assistente e o Gemini do cabeçalho são preservados e permanecem separados. Nenhum envio ao Gemini foi executado.

## Inspeção dos dez passos e fontes para as próximas subetapas

| Passo atual | Fonte já localizada | Informação que continua exigindo escolha humana |
| --- | --- | --- |
| 1 Renda e estabilidade | Lançamentos, renda mensal já calculada pelo simulador | Estabilidade declarada; renda média não prova renda fixa |
| 2 Despesas mensais | Perfis fixa/variável no lançamento e card01 de economia | Redução e horizonte hipotéticos; evitar dupla contagem de parcelas |
| 3 Dívidas e atrasos | Fichas centrais de dívida e pendências | Condições contratuais, taxas e parcelas ausentes; pendência não prova principal de dívida |
| 4 Capacidade de investimento | Cenário único de aportes e fontes mensais existentes | Capital livre, aporte e prazo escolhidos; não transferir hipótese automaticamente |
| 5 Reserva de emergência | Ficha principal, meta, conciliação e critérios centrais | Confirmações e campos ausentes; não somar referências da mesma reserva |
| 6 Objetivos e prazos | Fichas centrais de metas e objetivos | Destinação dos aportes e premissas de prazo; não duplicar o cadastro |
| 7 Necessidade de liquidez | Não inferível dos lançamentos | Prazo em que a pessoa pode precisar do dinheiro |
| 8 Experiência e risco | Não inferível dos lançamentos | Experiência e tolerância declaradas, sem presumir perfil formal |
| 9 Contexto adicional | Respostas opcionais da sessão | Dependentes, despesa futura e contexto; preservar privacidade |
| 10 Revisão e confirmação | Resultados e simulador de renda fixa existentes | Conferência das hipóteses e confirmação explícita |

Nesta subetapa os dez passos foram inspecionados e mantidos intactos; não foram preenchidos, filtrados ou persistidos automaticamente. Ajustes de personalização e aproveitamento de dados exigem os critérios das subetapas02/03. A integração final do diagnóstico está prevista apósE05 no Executivo.

## Preservação e validação

Nenhuma alteração no core financeiro, assistente_planejamento.js, renda_fixa.js, Gemini, armazenamento, backup, sincronização, classificação ou regras privadas. Sem nova base, SQL, API, dependência, timer, CSS, paleta ou fonte. Mudança na composição e navegação da página; dados financeiros e respostas pessoais não foram modificados pelo Codex.

302 testes completos, verificador de recursos aprovados e geração oficial em pasta vazia. Novos testes: seis cards exclusivos, aria/foco/retorno, personalização recolhida, atalhos, formulário único, filtros/dados/revisão preservados, estabilidade e bloqueio, em ambientes desktop/mobile; mesmas fontes nos três canais. O fluxo original do assistente foi testado com dados fictícios e permaneceu aprovado. Fontes congelados, arquivos gerados, dependências e reconstrução incremental são conferidos no fechamento.

Navegador local com fontes reais e dados fictícios em memória: antes/depois1200/390px, escala0,67, claro/escuro; rolagem até os cards finais; abertura opcional e acesso ao passo1/10 original. Capturas privadas fora do GitHub. Não comprova PWA completa, aparelho físico, Supabase ou impressão real. Aceite visual da V101 após publicação pendente. Não é necessário importar JSON nem reaplicar classificações/regras.

Pacote incremental sobreV100, até90 arquivos; commit até50 caracteres. Nada publicado pelo Codex.

Próximo: E04.04.02 — Integração, Executivo p.9, Anexo F pp.61–63: conectar fontes canônicas, filtros, reserva e orçamento; validar igualdade/atualização dos indicadores. Depois03 orientações/personalização e04 relatórios/testes. Não declarar E04.04 inteira concluída nesta entrega.
