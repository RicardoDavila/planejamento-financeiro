# Validação 02-C — V5.1.61

Foram implementados os controles do Quadro Completo e o detalhamento por indicador/fonte, com os nove grupos e cálculos anteriores preservados.

- **208 testes aprovados**, incluindo o novo contrato de consulta, instalação desktop, renderização móvel, navegação por controles, PDF do quadro e preservação de valores no PDF geral.
- Zero e valor desconhecido continuam distintos; IDs repetidos mostram todas as versões. HTML de descrições é escapado. Banco completo preserva filtros de conteúdo e não altera filtros globais. Intervalos acima de dez anos mantêm lista completa e indicam a indisponibilidade dos indicadores.
- Estado por dono, bloqueio de valores, troca de conta e leitura tardia testados em DOM simulado. Sem timer periódico novo ou gravação financeira. Impressão usa os helpers de apresentação e o diálogo existentes, com escopo, referência e detalhes escolhidos.
- Verificador de recursos aprovados e geração oficial em pasta vazia concluídos. Três aplicativos gerados contêm a V5.1.61 e o módulo novo; oito templates sincronizados com composição estável e regiões protegidas preservadas. Hashes de execução permaneceram iguais durante a suíte. Após proteção pontual na renderização de nomes de alertas com caracteres especiais, os contratos 02-A/02-B/02-C foram repetidos e todos os hashes finais reconferidos para a entrega.

## Como conferir após publicar

No PC: Dashboard Pessoal → 02 — Quadro Completo de Lançamentos.

1. Compare Período selecionado e Banco completo. Os filtros globais devem continuar iguais; o quadro informa seu próprio escopo.
2. Use Expandir todos/Recolher todos e clique em Conferir junto a um indicador para abrir registros ou a explicação da fonte. Confira total, IDs e linhas, mantendo versões conflitantes visíveis.
3. Abra Todos os lançamentos do escopo. No Banco completo, registros ativos sem datas/classificação continuam disponíveis.
4. Use Salvar quadro em PDF/Imprimir quadro. O documento inclui os valores e a lista ou detalhe escolhido. No diálogo, selecione Salvar como PDF quando desejar um arquivo.
5. No celular: Análise financeira → 02 — Quadro Completo de Lançamentos. Confira a coluna única, campos rotulados, expansão e retorno.

Não houve inspeção visual em navegador nem impressão física nesta rodada. Os testes de interface usam VM/DOM simulado. A conferência integrada final fica para 02-D.

## Pendências preservadas

Conforme pedido do usuário, cobertura/meta em meses, adicionais individuais e campos mensais C20/C21 ficam para depois. Não foram criados movimentos ou valores presumidos. Nenhuma mudança foi aplicada a dados pessoais, Supabase, SQL ou conta real.

## Envio

Extraia Enviar_ao_GitHub_V5.1.61.zip e envie todos os arquivos à raiz do repositório existente, mantendo as pastas, no mesmo commit. A base é V5.1.60. Envie os novos automacao/quadro_consulta.js/.css junto com o gerador atualizado. Preserve os demais arquivos.

Commit: `V5.1.61: detalha consultas do quadro`.

O aplicativo de conferência é a saída oficial do gerador, separada das fontes. Nada foi publicado pelo agente.
