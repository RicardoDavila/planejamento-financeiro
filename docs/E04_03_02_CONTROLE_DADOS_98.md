# E04.03.02 — Dados do Controle dos Meus Gastos — V5.1.98

Plano Executivo, página 9, E04.03; Anexo Técnico, Anexo D, páginas 54–57; subetapa 02 da tabela da página 57. A V5.1.97/subetapa 01 foi aprovada pelo usuário. Esta entrega conclui somente a integração de dados.

## Resultado e consulta

Análise Financeira → 03 — Controle dos Meus Gastos → Resumo dos meus gastos apresenta seis indicadores: receitas previstas, despesas previstas, pagamentos confirmados, contas pendentes, limite válido e sobra prevista. Os cards de comparação, categorias e pendências usam a mesma apuração. Detalhes por rubrica abrem em consulta local, sem mudar filtros globais ou salvar lançamentos. Ajustar meu limite mantém o formulário central existente.

O exemplo de aceitação do PDF foi verificado: receitas 10.000, despesas previstas 8.500, pagas 5.600 e limite 8.000 resultam em pendentes 2.900, sobra prevista 1.500 e excesso previsto 500. Limite restante após pagamentos é 2.400; sobra prevista do orçamento é −500. A sobra de receitas não é saldo bancário.

## Fonte e regras

spendingData é uma projeção pura de integratedLedger/ledgerMeasure e do cadastro central de limites. Reutiliza conta, pessoa, datas, seleção de meses e filtros de conteúdo. Valores monetários internos permanecem em centavos. Nenhuma nova base, tabela SQL, dependência, armazenamento ou gravação financeira foi introduzida. Fontes anteriores de cálculos, gravação, classificação, sincronização e recuperação permanecem preservadas; apenas a nova projeção de controle e sua apresentação foram adicionadas.

Previsto e pendente usam vencimento; pago usa a data efetiva confirmada até hoje. Por isso, em recortes diferentes, previsto menos pago não é necessariamente igual ao pendente. Não há dupla contagem de valores pagos no previsto. Tipo que exclui receita ou despesa produz “Não se aplica” nos indicadores correspondentes.

Limites são lidos por conta/pessoa/mês/rubrica. Comparação exige meses completos e cobertura de todas as rubricas e meses necessários; não soma um limite geral presumido aos limites por rubrica. Zero cadastrado é válido; ausência não vira zero. Cobertura parcial mostra o subtotal cadastrado com aviso, sem comparação total indevida. Dias parciais, subitem, status, busca e filtro de valor não recebem rateio arbitrário de limite mensal.

Valor ausente, ID ambíguo, data inválida, pagamento futuro/inferido e marcações antigas de pagamento parcial têm qualificação de confiança. O projeto não possui modelo canônico de saldo parcial para esses formatos antigos; a entrega não inventa uma quitação ou saldo. Categorias e pendências mantêm a advertência e a consulta dos registros existentes.

## Validação e limites

Suíte completa: 294 testes, incluindo cenário do PDF, meses cruzados, limites zero/ausentes/parciais, filtros, conta/pessoa, pagamentos parciais, datas/valores inválidos, imutabilidade, desktop e mobile. Verificador de recursos aprovados e geração oficial em pasta vazia aprovados. Pacote e hashes são conferidos no fechamento; teto de 90 arquivos e commit de até 50 caracteres.

Capturas privadas antes/depois com fontes reais e dados fictícios em memória: navegador local, iframe de 1200/390 px, escala 0,67, temas claro/escuro. O navegador confirmou o resumo e a rolagem; os testes automatizados conferiram a abertura e o retorno dos detalhes por rubrica. Não constituem teste da PWA completa, de aparelho físico ou da nuvem. As imagens ficam fora do pacote público; aceite visual no aplicativo publicado permanece pendente.

Nenhuma reimportação de classificação, restauração de JSON ou nova carga de regras é necessária. A paleta, fontes, ícones e folhas CSS são preservados.

## Continuação

Próximo: E04.03.03 — Orçamento, referência automática explícita e retorno confirmado ao automático; Executivo p.9, Anexo D pp.55–57. Depois: subetapa 04 — Orientações/relatórios. Esses itens não fazem parte desta entrega. Nada publicado pelo Codex.
