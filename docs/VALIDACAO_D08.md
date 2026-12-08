# Validação D-08 — sete decisões implementadas

As regras B04, B05, B10, B11, B12, B13 e B14 estão implementadas nos fontes e nos canais gerados para conferência. Nenhuma publicação ou migração financeira foi executada.

- Suíte completa: **205 testes aprovados**, na cópia de fontes com módulos sincronizados e contextos protegidos de geração preservados.
- Rechecagem da versão final: **34 testes aprovados** nos consumidores afetados, após o ajuste da leitura periódica do planejamento no ciclo já existente, sem novos timers.
- O teste novo cobre 60 combinações de evidência de liquidação e cenários adicionais para os sete contratos, incluindo controles reais do planejamento, persistência transacional em memória, troca de dono, resposta tardia, atualização do planejamento com filtros estáveis e Dashboard renderizado em DOM simulado.
- Matriz independente: 33 recortes × três modelos de relatório × duas origens. Valores esperados foram revisados pela separação entre confirmado e inferido; não usam o seletor de produção como oráculo.
- Verificador de recursos aprovados e geração oficial em pasta vazia aprovados. Versão declarada pelo gerador: V5.1.58; isso não afirma que exista publicação dessa versão.
- Validada composição estável dos oito HTMLs de entrada e presença dos helpers finais nos três aplicativos. As regiões protegidas de autenticação e sincronização continuam sujeitas aos testes e às verificações estritas do gerador; nenhuma proteção foi afrouxada.
- No projeto de trabalho, os 10 HTMLs recebidos foram preservados. Os templates sincronizados do pacote de fontes foram produzidos em cópia isolada; o site foi produzido pelo gerador oficial em outra pasta vazia.

## Arquivos entregues

- `Atualizacao_Fontes_Etapa01_D08.zip`: atualização **cumulativa** sobre a base fornecida, reunindo D-01 a D-08, testes, documentação e templates HTML sincronizados. Caminhos relativos preservados. A quantidade de arquivos e seus hashes estão em `MANIFESTO_D08.json`, dentro do ZIP.
- `Aplicativo_Conferencia_D08.zip`: site estático gerado para conferência, com os três canais e recursos conhecidos pelo gerador. É saída de geração; conserve os fontes para futuras gerações.
- `alteracoes_D08.diff`: somente o lote D-08, comparado ao checkpoint anterior; o ZIP de fontes inclui também os lotes anteriores para não omitir dependências.

## Comportamentos e limites

- Sem data efetiva válida, o status não gera caixa confirmado: o valor permanece no subtotal inferido. O modo Total informado permite a consulta conjunta com identificação explícita.
- Previsto por vencimento, fluxo por liquidação e realizado são bases distintas. Nos relatórios legados, a projeção de realizado confirmado + pendências é identificada como fluxo; o Resumo por Período apresenta previsão por vencimento.
- Classificação e cobertura mensal são escolhas explícitas do usuário. Até serem informadas, os respectivos totais completos, médias e metas podem aparecer não classificados ou insuficientes; nenhum histórico é preenchido automaticamente.
- A ficha de reserva do planejamento é canônica; o saldo legado continua visível com origem própria. Divergência impede confirmação integrada e progresso. Não houve soma, migração ou escolha de saldo real.
- Critérios e ficha primária usam o armazenamento local de planejamento existente, por dono/conta/pessoa. Este lote não cria sincronização em nuvem para esse armazenamento nem atesta equivalência entre dispositivos.
- Sem dados reais, Supabase, SQL, envio externo ou GitHub. Foram usados dados fictícios e armazenamento simulado nos testes. Não houve conferência visual em navegador, conciliação bancária real ou publicação.
- Campos manuais mensais C20/C21 continuam fora deste lote. A implementação dos sete contratos não encerra automaticamente toda a Etapa01 ou o plano de 13 etapas.
