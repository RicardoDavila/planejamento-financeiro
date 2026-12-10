# Validação 02-B — V5.1.60

Os seis grupos restantes foram integrados ao Quadro Completo: custo financeiro, reserva de emergência, perspectiva pessoal, resumo financeiro, fluxo de caixa e atenção/próximo passo. Os três grupos anteriores foram preservados.

- Suíte completa: **207 testes aprovados**, com hashes dos arquivos de execução iguais durante a suíte. Em seguida, um ajuste estritamente visual fixou percentuais em duas casas decimais; os contratos 02-A/02-B foram repetidos, os cinco arquivos afetados foram conferidos e todos os hashes finais reconferidos para empacotar.
- Novo contrato testa nove grupos, somas compartilhadas, custos sem dupla contagem, natureza/essencialidade independentes e precedência do Sub-Item, posição de reserva independente do período, legado/conflitos, seleção de ficha, excedente e barra limitada a 100%.
- Verificadas ausências, zero, quantidade de IDs, duplicidades, valores desconhecidos, filtros, taxa sem renda positiva, alterações de snapshot, simulações isoladas e imutabilidade dos dados fictícios.
- Fluxo comparado ao adaptador do relatório existente: abertura zero/ausente, transporte incompleto, saldo realizado, hipótese condicional, menor saldo negativo/data, pendências sem data futura, inferidos, liquidações futuras e fonte de outro dono/período. Orçamento zero é válido e filtros parciais não geram comparação indevida.
- Instalação do Dashboard exercitada em DOM simulado, com leitura assíncrona do planejamento, nove grupos, privacidade, mudança de dono e apenas os timers anteriores. PT/EN/ES preservados.
- Verificador de recursos aprovados e geração oficial em pasta vazia concluídos; os três aplicativos gerados contêm o módulo integrado e V5.1.60. Oito templates sincronizados com composição estável e regiões protegidas intactas.

## Limites e pendências

Adicionais individuais de reserva, campos mensais C20/C21 e fonte automática do Card 01 ainda não possuem fonte integrada. São indicados como não informados, sem converter saldo consolidado em histórico, criar percentual ou inventar recorrência. A origem dos futuros campos mensais manuais continua sendo Receita Recebida, conforme disponibilidade financeira do usuário.

A reserva é posição atual; as demais transações respeitam o período e os filtros existentes. Projeção condicional não é dinheiro disponível em banco. Saldos com fonte insuficiente não são confirmados. Custos financeiros já pertencem às despesas, e simulações não são somadas a resultados realizados.

Esta é a 02-B. Banco completo, controles próprios, detalhamento de lançamentos e fontes, PDF específico, conferência de acessibilidade e integração/adaptação móvel pertencem às próximas subetapas 02-C/02-D. O guard desktop/touch anterior está preservado.

Não houve inspeção visual em navegador nesta rodada. Nenhum dado pessoal do relatório fornecido foi incluído no pacote ou nos testes. Não houve acesso a banco real, Supabase, SQL ou publicação.

## Envio

Extraia `Enviar_ao_GitHub_V5.1.60.zip` e envie todos os arquivos de seu conteúdo à raiz do repositório existente, no mesmo commit, preservando as pastas e os demais arquivos. A atualização parte da V5.1.59 enviada anteriormente. O manifesto externo lista os caminhos e hashes.

O novo `automacao/quadro_integrado.js` e o gerador atualizado precisam ser enviados juntos. `Aplicativo_Conferencia_V5.1.60.zip` é uma cópia do site gerado para conferência, separada das fontes.

Commit sugerido: `V5.1.60: integra os nove grupos financeiros`.

Após concluir a publicação no GitHub Pages, confira **V5.1.60** e acesse **Dashboard Pessoal → 02 — Quadro Completo de Lançamentos**. Os nove grupos devem abrir seus detalhes, incluindo 02.4–02.9.
