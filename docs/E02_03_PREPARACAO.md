# E02.03 — Centralização do acesso à sincronização

Referência: Plano Executivo com Exclusão e Desfazer, página 7. Anexo Técnico com Exclusão e Desfazer, páginas 15–16 (fontes oficiais e preservação), 55 (mapa de fontes). Base atual: V5.1.89. Esta rodada é de análise; não altera código executável nem publica arquivos.

## Condição do roteiro

“Somente após comprovação, centralizar acesso à sincronização; manter mecanismos internos necessários.” O aceite da mesma página determina registrar a pendência e manter controles específicos quando não houver comprovação no ambiente real autorizado.

O usuário aprovou prosseguir e, na pergunta de conferência, selecionou a segunda opção: “Já conferi; vou informar o resultado e a versão”. A versão dos dois aparelhos e os resultados concretos ainda não foram fornecidos. A seleção não foi convertida em comprovação de sucesso.

## Acessos e mecanismos conferidos

| Domínio | Acesso/implementação existente | Preservar |
|---|---|---|
| Lançamentos | Segurança → sincronização; `sincronizarAgoraNuvem` / `pfSincronizarConta`, em index.html; card correspondente em automacao/areas_cards.js | Fila, autenticação, comparação de versões, confirmação, recuperação e retorno de erro |
| Planejamento integral | Meu Planejamento Financeiro → Gestão do planejamento → Sincronizar planejamento; `[data-planning-cloud]`, em automacao/analise_financeira.js; automacao/planejamento_nuvem.js e planejamento_nuvem_core.js | Dono, revisão, token, cópias antes de operações, CAS remoto, conflitos, edição durante envio e revisão nos consumidores |
| Reserva principal | `[data-reserve-cloud]`; automacao/reserva_nuvem.js | Projeção coerente com planejamento integral, comparação, restauração e cópias próprias |
| Classificações | `[data-classification-cloud]`; automacao/classificacao_nuvem.js | Projeção coerente com planejamento integral, comparação, restauração e cópias próprias |
| Notas | Interface e motor próprios; automacao/notas_ui.js e notas_core.js | Sincronização independente; erro das notas não confirma nem invalida envio financeiro |

Centralizar o acesso não significa criar um botão que declare todos os domínios sincronizados após apenas o envio financeiro. O ponto de entrada deve reutilizar as operações e os resultados existentes de cada domínio, conservar decisões explícitas em conflitos e manter acesso às recuperações. Não criar tabela, serviço, transporte ou base paralelos, nem alterar a paleta aprovada na V5.1.89.

## Registro que falta para avaliar liberação

- Versão do aplicativo no PC e no celular, usando a mesma conta.
- Resultado de envio e recebimento de alterações legítimas do planejamento e permanência após fechar/reabrir.
- Resultado de backup legível e restauração em cópia isolada; não provocar substituição no banco pessoal para produzir evidência.
- Limites remanescentes de offline, conflitos, escopo conta/pessoa e atualização dos consumidores. Ensaios simulados já aprovados permanecem válidos no seu nível, sem convertê-los em teste de servidor.

Evidência já disponível: suíte V5.1.89 com 270 testes, geração oficial e comparação visual local; testes de duas cópias, concorrência, falhas e restauração documentados na V5.1.88. Não repetir a suíte sem alteração executável. Nada desta rodada acessou conta pessoal, credencial, SQL, servidor ou dados financeiros.

## Retomada

Continuar em E02.03, página 7, a partir dos resultados informados. Se suficientes, implementar a centralização dos acessos com os mecanismos acima preservados e verificar navegação/retorno em PC e celular. Se parciais, registrar precisamente o que falta; não remover controles específicos nem avançar para E03 como se E02.03 tivesse sido concluída. Não há pacote novo para GitHub nesta rodada. Limite permanente de futuras entregas: 90 arquivos por pacote, commit até 50 caracteres.

## Resultado desta retomada

Usuário posteriormente confirmou que realizou os testes e está tudo OK; autorizou continuar. Centralização implementada na V5.1.90. Relato não informa a versão e não foi observado independentemente pelo Codex. Estado atual e validações em E02_03_CENTRAL_90.md; esta preparação permanece como histórico.
