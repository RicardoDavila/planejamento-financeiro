# E02.04 — V5.1.87: retorno visível da sincronização

Plano Executivo página 7: atualização dos consumidores. Correção prioritária do clique sem mensagem informado pelo usuário, não fechamento integral da E02.04.

Causa reproduzida em navegador: a página mantém duas instâncias do bloco de gestão, uma oculta e outra visível. O querySelector pegava a primeira e escrevia o resultado no bloco oculto. A renderização também descartava o texto e a comparação guardados apenas no DOM. Os testes anteriores com um único bloco não reproduziam a composição real.

Agora o retorno é mantido em estado efêmero por conta e aplicado a todas as instâncias do bloco. O render da página reaplica mensagens, comparação e habilitação dos controles. Trocar conta/bloquear limpa o estado; não usa localStorage, novo timer, serviço ou mudança de CSS/layout. Clique repetido durante operação é bloqueado. Mensagens de sucesso, falha e conflito continuam sendo os resultados reais do controlador, sem converter erro em confirmação.

Os corpos do transporte HTTP, núcleo de sincronização, reserva, classificações, backup/restauração e motores financeiros permanecem preservados. Não houve mudança de cálculos ou dados pessoais.

Validação: 265 testes completos, verificador e geração oficial em pasta vazia; três canais e ZIP/reconstrução conferidos. Novo ensaio cobre bloco oculto antes do visível, substituição dos nós, sucesso/conflito/erro, troca de conta e integração com render/limpeza, sem novos timers. Em navegador real local com fontes canônicos e DOM/CSS reais, o erro foi reproduzido antes do ajuste final; depois apareceram Planejamento enviado..., a mensagem permaneceu após Atualizar planejamento e o segundo clique mostrou Planejamento igual à cópia da nuvem. Provedor do plano em memória, autenticação e HTTP eram fictícios, sem conta ou servidor pessoal. Evidência em RESULTADO_NAVEGADOR.json.

Uma execução completa em andamento foi interrompida quando o navegador revelou a causa adicional; o resultado final acima pertence à nova execução completa com os fontes corrigidos e congelados. Não houve publicação pelo Codex. Teste real Supabase, PWA completa e equivalência PC/celular permanecem pendentes. E02.03 continua condicionada à comprovação.

Após instalar V5.1.87, Meu Planejamento Financeiro > Gestão do planejamento > Sincronizar planejamento deve mostrar o resultado logo abaixo do botão. Durante a operação mostra Sincronizando o planejamento…; depois mostra enviado, recebido, cópias iguais, conflito ou erro. Ausência de mensagem na V86 não comprova falha do envio: ela podia estar no bloco oculto.

Próximo: continuar E02.04 — consumidores e equivalência PC/celular, preservando controles específicos e distinguindo ensaios simulados/locais do ambiente real.
