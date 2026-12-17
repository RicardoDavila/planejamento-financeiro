# E02.04 — V5.1.88: consumidores atualizados pela revisão

Plano Executivo, página 7. Conferência da atualização dos consumidores com a mesma fonte oficial e escopo conta/pessoa. Ambiente de produção/servidor/dispositivo físico permanece pendente; não libera centralização E02.03 automaticamente.

Lacuna reproduzida antes da correção: após alterar o planejamento na store compartilhada, a Análise e reportContext ainda devolviam o valor anterior (10000 centavos em vez de 17500). O Dashboard já usava planningSnapshot com leitura fresca; resolver um relatório pela Análise podia conservar o plano antigo.

Agora a rotina existente da página (800 ms) verifica a revisão atual quando a Análise está aberta. A leitura explícita do contexto dos relatórios também confere o registro atual antes de montar a nova fotografia. Leituras simultâneas são compartilhadas; respostas tardias são recusadas por conta/epoch/referência da posição carregada, sem voltar sobre gravação mais recente. Nenhum timer novo.

Falha de leitura ou desaparecimento de registro anteriormente presente não vira plano vazio/zero. O painel exibe aviso de possível desatualização e um novo relatório não é gerado com a cópia antiga como se fosse atual. Recuperada a leitura, o aviso é retirado. Atualização reaproveita captura de formulários e não limpa rascunhos/valores esperados; o teste confirmou que uma ficha antiga não pode sobrescrever a revisão nova. Não grava lançamentos ou plano durante consulta.

Mapa de consumidores conferidos:

| Consumidor | Fonte / atualização |
|---|---|
| Análise / Meu Planejamento | Registro atual do owner; revisão conferida na rotina existente |
| Quadro integrado / reserva / patrimônio / dívidas / limites | Modelos recebem o plan atualizado no render da mesma página |
| Contexto do relatório Analítico e Fluxo | Aguarda leitura atual, confere identidade depois do await e clona a fotografia |
| Relatório do Dashboard | resolveContext associa o plan fresco da Análise apenas à mesma conta |
| Dashboard Pessoal | planningSnapshot já lê store atual; comportamento preservado |
| Quadro de consulta | fresh solicita contextos atuais da origem; recebe o plano conferido |
| Simulações da sessão | Parâmetros digitados não são substituídos por fichas ou lançamentos |

Relatórios/impressões já abertos continuam sendo fotografias datadas; esta mudança garante revisão atual para novos contextos, não reescreve documentos já impressos.

Validação: 267 testes completos, verificador e geração oficial em pasta vazia; fontes canônicos dos três canais, CSS/regiões protegidas, pacote/hashes/reconstrução conferidos. Teste novo executa o ciclo desktop e móvel: revisão externa, painel atualizado, snapshot/contexto coerentes, exportação de Fluxo com abertura nova (R$ 1.023,45), conflito de ficha antiga, falha sem relatório obsoleto, retomada, resposta tardia de outra conta e ausência de gravação financeira. Testes transversais existentes do quadro/Dashboard/relatórios permanecem aprovados.

Em navegador local com DOM/CSS reais e fontes canônicos, foi observada meta fictícia de R$ 100,00 passando para R$ 175,00 (20% para 35%) após atualização da store sem chamar reloadPlanning. O mesmo ocorreu na largura móvel 390 × 844. Planejamento em memória, sessão e recebimento eram fictícios. Isso não comprova Supabase real, PWA completa ou dois dispositivos físicos. Evidência em RESULTADO_NAVEGADOR.json.

CSS, cores, fontes, ícones, cálculos, núcleo/transporte de sincronização, reserva, classificações, backup/restauração e lançamentos foram preservados. Nada publicado pelo Codex; sem acesso a banco pessoal, SQL ou biblioteca nova.

Próximo: fechar a matriz da Etapa 02 com as pendências de ambiente real explicitadas e avaliar E02.03 somente conforme seu critério de comprovação. Não remover controles específicos de reserva/classificações.
