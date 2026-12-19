# E04.02 — Oportunidades de Economia — V5.1.93

Plano Executivo com Exclusão e Desfazer, página 9, E04.02. Etapa original 06, Anexo B, páginas físicas 44–46 do Anexo Técnico; referência consolidada na página 19. Entrega local com as indisponibilidades de classificação previstas no documento. Nada publicado pelo Codex.

## Onde conferir

Análise Financeira → 08 — Simulador de Investimentos → Oportunidades de economia. Cinco cards internos usam o layout e os temas existentes: Resumo das despesas; Onde estou gastando mais?; Comparação com o período anterior; Quanto posso economizar?; Sugestões para economizar.

Os três campos manuais de estimativas saíram desta tela. Cenários anteriores/importação do Dashboard e ações salvas no planejamento foram preservados, com suas fontes separadas. A hipótese percentual não substitui aporte, ação salva ou economia realizada. Registrar ação de economia continua nas sugestões, abrindo a ficha canônica da E04.01.

## Dados e cálculos

Resumo com cinco indicadores: total, fixas, variáveis, juros/multas/encargos e economia potencial. Três detalhes recolhidos: assinaturas/serviços, maior despesa e Rubrica de maior gasto. Pagas, pendentes e demais estados/data futura aparecem separados conforme a base selecionada. Natureza financeira usa a classificação canônica; juros/multas/encargos são subconjunto identificado, não somados de novo. Tarifas e outros custos financeiros não são artificialmente renomeados para juros.

Não existe classificação fixa/variável nem assinatura no esquema atual. O anexo manda indicar a limitação nesse caso. Estes indicadores e a base/economia simulada permanecem Dados insuficientes quando há despesas. Não são inferidos por palavras, recorrência ou essencialidade; nenhuma classificação ou campo novo foi inventado. Essa fonte permanece pendente para uma futura ampliação do cadastro. Sem despesas elegíveis e sem valores desconhecidos, zero é explícito com estado vazio.

Despesas com valor inválido/ausente são selecionadas em diagnóstico separado, conservando filtros de conteúdo e datas; faixa monetária não permite decidir sua inclusão/exclusão, portanto continuam sinalizadas. O total e os indicadores de maior gasto ficam indisponíveis, subtotal conhecido identificado, comparação não confirmada e hipótese bloqueada. Não se converte valor ausente em zero. IDs ausentes/repetidos também qualificam a leitura, sem deduplicação ou decisão sobre valores oficiais.

Gráfico horizontal: cinco maiores Rubricas e Outras despesas, valores em BRL e percentuais com duas casas. Soma das barras e dos detalhes reconcilia o subtotal conhecido. Clicar abre apenas a tabela local daquela Rubrica/grupo, sem mudar filtros globais nem banco. Descrições e nomes do usuário escapados. Lançamentos continuam editáveis pelo Painel de Lançamentos; o detalhamento de Economia é leitura.

Comparação conserva filtros não temporais: mês completo contra mês anterior completo; demais intervalos delimitados e contínuos contra intervalo imediatamente anterior de igual duração. No realizado, o período corrente termina na data de referência. Exemplo observado: 01–15/11 contra 17–31/10; Moradia 90,00 → 100,00, aumento 10,00 / 11,11%. Meses descontínuos, seleção vazia ou período realizado ainda futuro não recebem comparação inventada. Base anterior não positiva não recebe percentual; apresenta Sem base de comparação. Aumento/redução têm texto/seta além da cor.

Controle da hipótese de 0% a 30%, inicial 10%, com atualização imediata. Regra pura em centavos: economia = base × percentual / 100, arredondada a centavos; variável após redução = base − economia. Exemplo matemático ensaiado: 3300,00 × 10% = 330,00; após redução 2970,00. No aplicativo, nenhuma base variável é presumida enquanto não houver fonte confiável. Não há projeção mensal/anual a partir de base insuficiente. Nada é gravado ou somado às ações existentes.

Até três sugestões locais explicam valor, motivo e ação: custos explicitamente identificados, aumento e redução em período equivalente. Não há limiar arbitrário de relevância nem recomendação indiscriminada de cortar essenciais; ausência de regra acionada é informada. Sem API de IA ou serviço pago.

## Interface e exportação

Usadas classes, cores e ícones existentes. CSS anterior preservado como prefixo, com acréscimo restrito às tabelas/percentuais de Economia. No celular, tabelas passam a blocos com todos os campos e seus rótulos; cabeçalhos permanecem acessíveis, sem colunas ou valores descartados. Percentuais do gráfico herdam a cor de texto do tema para contraste. Desktop mantém tabela. Sem larguras mínimas novas ou redesenho geral.

Preparação de impressão/PDF inclui cinco seções, detalhes recolhidos expandidos, gráfico com seis grupos, filtros/conta/pessoa/basis, meses/faixa de valores/datas/transferências e percentual da hipótese. Controle interativo é removido. Textos/valores permanecem; setas diferenciam variações em impressão sem cor. Catálogo de inglês/espanhol atualizado sem alterar códigos financeiros ou registros.

## Verificação e limites

281 testes completos aprovados, verificador de recursos e geração oficial em pasta vazia. Fontes canônicas embutidas conferidas nos três canais. Testes novos: totais/centavos, Top5+Outras, detalhamento, filtros por conta/pessoa/Tipo/Rubrica/Sub-Item/Descrição/status/faixa, previsto/realizado, parcial/mês anterior/seleção descontínua, base zero, valores ausentes, IDs, financeiro como subconjunto, hipótese 0–30%, estado vazio e fontes intactas. Interface em Node: cinco cards em desktop/mobile, drilldown sem autofiltros, percentual, privacidade, traduções, formulário de cenário/ficha únicos e store inalterada. Testes das sete fichas e do assistente continuaram aprovados.

Navegador local com dados fictícios e módulos/CSS reais: antes/depois em desktop escuro e 390×844 claro; gráfico móvel escuro com contraste corrigido, comparação móvel sem quebrar moeda. Total 325,15; Outras 55,09 detalha 30,04+25,05; comparação parcial acima; controle 10→30% sem mudança de revisão (1). Caso com valor ausente exibiu total insuficiente e subtotal conhecido, sem falso zero. Desktop claro: a rotina real de impressão clonou o documento para iframe de teste, adaptador apenas do destino window.open/print. Conferidos cinco painéis, seis barras, percentual30, sem range, filtros e valores325,15/55,09. Isso comprova preparação DOM; não a paginação de um PDF físico ou o diálogo nativo do sistema. A tentativa de janela nativa não ficou disponível para inspeção neste navegador.

Ensaios não acessaram conta pessoal, dados reais, Supabase ou credenciais. Store do laboratório é em memória; não comprova IndexedDB físico, nuvem ou aparelhos físicos. Não houve SQL, migração, transporte ou temporizador novo. Conferência visual final e PDF nativo no aplicativo publicado permanecem com o usuário.

## Entrega e retomada

Incremental sobre V5.1.92, até 90 arquivos, caminhos/hashes/dependências e reconstrução integral conferidos. Checkpoint local anterior: work/checkpoints/e04_02_93/fontes_antes.zip. Extraia e envie os arquivos mantendo as pastas; não envie apenas o ZIP nem apague arquivos anteriores.

Próximo: E04.03 — Controle dos Gastos, Plano Executivo página 9. Pendência explícita da E04.02: fonte de classificação fixa/variável/assinatura; até existir, não liberar base ou projeções presumidas. Aceite visual antes de retirar acessos antigos, mantidos nesta entrega.

## Continuação V5.1.94 — fonte implementada

A ausência de fixa/variável/assinatura descrita neste relatório histórico foi resolvida por classificacaoDespesa no lançamento. Indicadores e projeções elegíveis usam a fonte canônica; registros antigos permanecem desconhecidos até preenchimento explícito. Persistência e limites atuais em E04_02_CLASSIFICACAO_94.md.
