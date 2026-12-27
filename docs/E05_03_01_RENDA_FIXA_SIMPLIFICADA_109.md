# V5.1.109 — E05.03 / subetapa 01 — Renda fixa

Plano Executivo p.10; Anexo E p.60 (requisitos pp.58–60). Base V5.1.108. Entrega limitada à primeira subetapa: tela, quatro cards e Calcular sem reconfirmação. A E05.03 inteira ainda não está concluída.

O simulador mantém valores, prazo e produtos na tela principal. Ajustar taxas, Atualizar taxas, Resultado da simulação e Informações sobre os cálculos começam fechados e abrem separadamente. Voltar aos cards fecha o painel. Calcular abre o resultado; editar valores ou taxas invalida o resultado anterior. A validação nativa abre o painel de taxas quando precisa focar um campo inválido. O resultado calculado entra na impressão mesmo se o card estiver fechado, sem abrir o painel da aplicação.

A confirmação adicional foi removida do formulário e do cálculo, sem consentimento artificial. As validações de valores, seleção, meses, limites e taxas ausentes continuam ativas. Zero precisa ser explícito. Prazo padrão12 meses; valores iniciais continuam vazios nesta subetapa. Fórmulas, conversões, aportes ao fim do mês, inflação e arredondamentos foram preservados. O controlador oficial mantém consulta, cache, datas, origem, restauração e proteção de alterações manuais; mudaram apenas dois textos que mencionavam confirmação.

Conferência independente: 60 configurações fictícias × seis produtos =360 resultados exatamente iguais aos da V108. As funções number, annualRate, point e calculate também são comparadas por conteúdo; read difere somente pela retirada da confirmação. Núcleo financeiro, planejamento, nuvem, classificações, relatórios pessoais e assistente preservados. Nenhum CSS, paleta, fonte ou ícone global alterado. Nenhum dado financeiro gravado.

Regressões novas cobrem cálculo sem confirmação, limites/taxas ausentes/zero, quatro cards/foco/retorno, invalidação, reinício, impressão do resultado fechado e traduções. Testes anteriores que exigiam a confirmação foram atualizados para a solução autorizada, mantendo validações. O contrato aprovado agora exige Calcular, descarte do campo legado e limites em lugar da antiga confirmação. Suíte completa, geração oficial, hashes e reconstrução incremental têm resultados no ESTADO.json da entrega.

Conferência visual nativa Edge com dados fictícios: antes/depois, claro/escuro, larguras1200 e390 em escala0,67; dez capturas privadas, incluindo abertura de Ajustar taxas e retorno verificado. Trata-se de viewport móvel no PC, sem aparelho físico, servidor de taxas real ou impressão nativa de PDF nesta entrega. Impressão coberta por teste automatizado. Evidências privadas fora do pacote público.

Como conferir após publicar: Análise Financeira → 08 — Simulador de Investimentos → Simulador de Renda Fixa. Abra Ajustar taxas, preencha os valores/taxas necessários e clique Calcular, sem checkbox adicional. Confira os quatro cards e Voltar aos cards.

Próxima: E05.03 / subetapa02, Anexo E p.60, Executivo p.10 — taxas junto aos produtos e integração das fontes de capital livre/aporte do planejamento, separadas da reserva. Ausência deverá ficar explícita; não assumir saldo bancário ou economia simulada. Subetapa03: resultados/PDF/responsividade. Histórico real da reserva C02 continua pendente do modelo/migração já registrados. Nada publicado pelo Codex.
