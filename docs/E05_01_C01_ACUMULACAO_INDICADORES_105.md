# E05.01 / C01 — Acumulação: fontes, layout e indicadores — V5.1.105

Plano Executivo página10, E05.01; Anexo C páginas47–52, subetapa01 da página51. Continuação autorizada sobre V5.1.104. Entrega de título, organização e indicadores; não encerra as quatro subetapas do Anexo C.

## Onde conferir

Análise Financeira → 08 — Simulador de Investimentos → 02 — Simulação de Economia e Acumulação de Dinheiro. Os cinco cards principais do simulador continuam existentes. Dentro do item02 há cinco partes, com apenas um detalhe aberto por vez e retorno. Paleta, fontes, ícones e CSS originais preservados.

| Card interno | Conteúdos do Anexo C preservados | Situação nesta entrega |
| --- | --- | --- |
| Minha situação financeira | Situação financeira | Totais previstos, recebidos/pagos confirmados, sobra prevista e médias comparáveis. |
| Minha reserva financeira atualizada | Reserva, histórico de adicionais e evolução | Consulta oficial atual; histórico/evolução acessíveis em detalhes, identificados como não informados no modelo atual. Nenhum movimento ou gráfico real inventado. |
| Quando atingirei minha meta? | Meta e prazo | Meta, diferença e data cadastrada existentes; meta atingida identificada. Previsão de depósitos ainda não presumida. |
| Simulação de acumulação de dinheiro | Simulador compartilhado | Mesmo formulário, cálculo, cenário, taxa e gráfico anteriores. Nenhum preenchimento automático novo. |
| Orientações financeiras automáticas | Orientações | Reutiliza até3 orientações locais do diagnóstico, sem criar recomendações ou fontes paralelas. |

São sete conteúdos agrupados em cinco partes. O formulário de cenário, renda fixa e questionário permanecem únicos. Atalhos antigos que pedem diretamente uma simulação abrem o formulário interno, sem exigir nova procura. A impressão genérica abre os painéis de acumulação na cópia, preservando o acesso; a adaptação específica de PDF é C04.

## Fontes e indicadores

accumulationData é uma projeção de leitura sobre spendingData e diagnosisData. Funções financeiras anteriores intactas. Previsão por vencimento, realizado por data efetiva até hoje; tipos separados e filtros herdados. Totais válidos vazios são zero, como determina C p.48/52; média inviável e valores ausentes não viram zero. Mostrar total vazio não afirma equilíbrio ou capacidade de poupar. Sobra prevista não é saldo bancário.

Médias de receitas e despesas usam os mesmos samples de meses completos encerrados e atestados da fonte central de capacidade: ambos os lados confirmados, sem saídas pendentes, inferência, data/valor inválido ou pagamento parcial. Exibe quantidade e meses. Mantém o critério conservador existente: mês atual/parcial, cobertura não atestada, base insuficiente ou filtro de conteúdo tornam as médias indisponíveis. Não extrapola meses nem trata ausência como mês zero.

Capacidade estimada antes dos aportes = máximo(0, média de receitas − média de despesas), em centavos. Déficit entre médias é avisado. A capacidade após aportes pagos, já existente no cenário e no diagnóstico, permanece separada. Não somar ambas, economias potenciais ou rendimento hipotético.

Reserva e meta reutilizam a seleção oficial por conta/pessoa e a posição atual, independente do período de lançamentos. Nenhum adicional é somado ao saldo consolidado. A inspeção de defaultPlan/validatePlan e do store confirmou goals com current/target/date/deadline, sem movimentos individuais, retiradas ou aporte mensal planejado. Nenhuma migração, novo cadastro, SQL ou transporte. C02 deverá validar qualquer trabalho adicional necessário sobre esse modelo; histórico real não foi criado nesta entrega.

## Verificações

318 testes completos aprovados, verificador e geração oficial em pasta vazia. Novos testes conferem fonte de previstos/realizados, médias comuns e origem, antes/depois de aportes, déficit, vazio/zero, filtros Tipo/Rubrica/Sub-Item/busca/situação/valores/datas, reserva independente, dados imutáveis e ausência de histórico presumido. Desktop/mobile: cinco cards exclusivos, aria/foco/retorno, sete conteúdos acessíveis, formulário único, cenário2000+500×12=8000 a0%, navegação e recarga preservando os campos, atalhos, estabilidade e limpeza por conta/bloqueio. Idiomas en/es e fontes idênticas nos três canais.

Reaprovados os testes existentes do simulador compartilhado, assistente, cards principais, diagnóstico e estabilidade. Hashes congelados, dependências e reconstrução incremental conferidos no fechamento. Nenhum dado financeiro do usuário alterado; store, nuvem, backup, restauração, classificações, recorrência, questionário, renda fixa e Gemini preservados.

Dez capturas privadas em navegador local com dados fictícios em memória: antes/depois1200/390px, escala visual0,67, claro/escuro; indicadores do período e formulário preservado. Inspeção visual do laboratório, não PWA completa ou aparelho físico. Não houve servidor real, impressão física, novo PDF nativo ou publicação pelo Codex nesta subetapa. Conferência da versão publicada permanece com o usuário.

## Próxima subetapa

E05.01 / C02 — Reserva, meta, adicionais, histórico e atualização; Executivo p.10, Anexo C p.49/51. Validar o modelo antes de propor migração; preservar saldo consolidado sem inventar passado. Depois C03 simplificação do cenário/meta/orientações e integração explícita com Card01; C04 PDF e regressões. A E05.04 do Executivo prevê a integração final do diagnóstico. Não antecipar essas entregas nem declarar toda Etapa05 concluída. Manter pacote<=90 e commit<=50. Não importar JSON nem reaplicar classificações/regras.
