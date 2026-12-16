# E01.02 — nove grupos da auditoria | incremento V5.1.80

Referência: Plano Executivo p.6; Anexo Técnico p.35–39. Base aprovada V5.1.79. Implementação incremental; não declarar concluídas todas as regras históricas do anexo.

Os nove grupos ficam no filtro da auditoria existente. A instrução mais recente do usuário de preservar o layout prevalece sobre criar nove cards novos. Nenhuma alteração de CSS, cores, fontes, ícones, cabeçalho, assistente, navegação, Tipo de Pessoa ou seletores de idioma/moeda. HTMLs sincronizados nos três canais.

Entregue: grupos Duplicidades, Campos em branco, Divergências financeiras, Datas e status, Rubricas/Sub-Itens, Textos, Integridade, Nuvem e Histórico. Regras anteriores e consultas por regra preservadas. Valores inválidos agrupados em financeiro; precisão numérica com mais de dois decimais sinalizada para revisão. Zero, valores negativos legítimos, campos opcionais, antecipações e pagamentos parciais continuam seguindo os contratos anteriores. Nenhum arredondamento ou ajuste financeiro gravado.

Textos: espaços externos/repetidos e composição Unicode geram sugestões sem impor padronização. Referências: nomes não localizados no catálogo local e Sub-Item sem Rubrica geram revisão; não são prova de erro nem autorizam substituição. Catálogo ausente/corrompido não vira catálogo vazio. O catálogo disponível não registra vínculos suficientes para afirmar compatibilidade entre Rubrica e Sub-Item.

Histórico: resumo da quantidade de eventos com validação estrutural/data, sem expor detalhes privados nem habilitar revisão de um evento como se fosse lançamento. Ausente/corrompido é indisponível, não zero. Retenção limitada não prova toda a sequência de correções. Nuvem: conserva consulta explícita e painel existente; selecionar grupo não consulta o servidor. Não apresentar esses dois grupos como zero ocorrências. Alteração do catálogo/histórico invalida a fotografia para análise/prévia/exportação.

PDF resumido e Excel incluem grupos e limites de cobertura. Contagem resumida continua por linha com prioridade de erro; contagens de ocorrências são distintas. Dados pessoais de histórico/notas não entram no DTO nem nas exportações.

Validação: 249 testes completos aprovados com fontes congelados; teste novo de grupos e cobertura, guardas/imutabilidade, fontes auxiliares alteradas, histórico inválido/vazio, zero/negativo, DOM principal/distribuição e exportações simuladas. Verificador aprovado. Geração oficial em pasta inicialmente inexistente, ativos canônicos nos três canais, CSS e corpos financeiros protegidos, ordem de boot e workers conferidos. Sem nova conferência visual em navegador, dispositivo ou Supabase nesta rodada. O laboratório nativo E01.01 é evidência da V79 e não foi reclassificado como teste visual da V80.

Pendências para fechamento integral da E01.02: sugestões por nomes semelhantes/acentuação e variantes observadas; comparação lado a lado de suspeitas e abertura do editor completo; inventário de referências ociosas/duplicadas e vínculos apenas onde houver fonte confiável. Reconciliações financeiras exigem critérios equivalentes e referência confiável; não inferir erro pelo sinal. Substituição coletiva, manter/ignorar persistente, exclusão e desfazer pertencem à E01.03; três modalidades de PDF e histórico detalhado à E01.04. Nada disso está liberado por este incremento.

Nenhum dado financeiro real alterado, SQL, nova tabela/API ou publicação. Próximo ponto: continuar as pendências E01.02 acima, sem repetir E00/E01.01 e sem pedir aprovação rotineira para análise/código. Publicação e teste do usuário ainda pendentes.

## Continuação V5.1.81

A lista de pendências locais da V5.1.80 foi tratada em docs/E01_02_REVISAO_81.md, preservando os limites de cobertura. Este documento descreve o incremento histórico V80; consulte o relatório V81 para o estado atual.
