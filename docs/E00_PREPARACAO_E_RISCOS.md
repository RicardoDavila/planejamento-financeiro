> ESTADO ATUAL: preparação E00.01–E00.04 concluída para aprovação. Versão V5.1.79 e sucesso da publicação confirmados pelas imagens posteriores do usuário. Ver E00_FECHAMENTO.md (repositório) ou FECHAMENTO_ETAPA_00.md (pasta de evidências). Pendências históricas de versão abaixo estão superadas; validação isolada real e ampliações seguem nas etapas correspondentes.

# Etapa 00 - Preparação e riscos

Roteiro vigente: Executivo de 15 páginas com inclusão de exclusão/desfazer e Anexo de 67 páginas, fornecidos pelo usuário. E00 é a primeira rodada autorizada. **Estado: registro da preparação para revisão, com comprovação da versão instalada e validação real pendentes. Não é aprovação de correções reais nem conclusão integral de produção.**

## Aplicação das páginas iniciais

| Página E | Orientação | Aplicação nesta rodada |
|---|---|---|
| E1 - Plano Executivo | Ordem/IDs/checkpoints e reaproveitamento | Apenas E00; último checkpoint V5.1.79; não reiniciar auditoria |
| E2 - Governança e glossário | Ações locais reversíveis; fontes únicas; previsto/realizado; zero/ausência | Inspeção e cópia de código; nenhuma mudança de regra, dado financeiro, credencial, Supabase ou publicação |
| E3 - Mapa de integração e recuperação | Identificar fontes e cobertura; código difere de dados | Matriz do escopo atual, com cobertura/pendências explícitas; matriz completa na E02 |
| E4 - Dependências | Segurança antes de ampliar correções; sequência das etapas | Não avançar à E01 sem checkpoint; proposta de navegação excluída pela orientação posterior do usuário |
| E5 - Preparação e riscos | E00.01–04 | Registros abaixo, sem alteração executável |

## E00.01 - Base, commit, versão, gerador, PWA e checkpoint

- Base fornecida mais recente: planejamento-financeiro-main 15 12 2026 as 21 12.zip, com 542 arquivos. O comentário do ZIP identifica o commit beaa7e2e1e65e58c94f78ee41354f899afded4d5; não é consulta remota do commit implantado.
- Os 475 arquivos de código comparados são idênticos aos fontes congelados da V5.1.79. O ZIP de 14/12 também contém o mesmo commit e os mesmos fontes. A única diferença de arquivo compartilhado da pasta de trabalho é docs/PROGRESSO_CODEX.md, atualizado nesta conversa. A pasta extraída não contém histórico .git.
- version.json da fonte pessoal/distribuição declara V5.1.19; templates index/app trazem versões históricas. automacao/versao_publicacao.json é V5.1.79. Não igualar esses arquivos por suposição.
- automacao/gerar.py usa a versão declarada (ou --version), substitui a versão nos HTMLs, grava version.json pessoal/distribuição e atualiza caches. O workflow publicar.yml gera build/site e publica essa saída, não apenas o template-fonte.
- A geração oficial anterior preservada declara V5.1.79 e caches planejamento-financeiro-v5-1-79, planejamento-financeiro-v5-1-79shell e pf-distribuicao-v5-1-79. O gate de navegação está presente nos workers gerados. Não houve nova geração.
- Pacote anterior: 99 arquivos, integridade e hashes conferidos. Último checkpoint: V5.1.79 aprovado pelo usuário; não confundir aprovação da entrega com prova de instalação/publicação.
- **Pendente:** versão hoje visível no aplicativo e commit/Actions efetivamente implantado. Consulta pública não confirmou; não usar página indexada antiga como prova. Pergunta ao usuário enviada, ainda sem resposta específica de versão.

## E00.02 - Referências e anexos

Os PDFs reenviados são idênticos às cópias atualizadas geradas nesta conversa. Caminhos e hashes completos estão em E00_02_REFERENCIAS.json. A referência de trabalho é a fornecida pelo usuário ao pedir seguir o roteiro; isso não comprova que cada requisito já foi implementado/aprovado anteriormente.

| Referência | Páginas físicas T |
|---|---|
| Anexo A - Auditoria | 35–43 |
| Anexo B - Economia | 44–46 |
| Anexo C - Acumulação | 47–52 |
| Anexo D - Controle dos Gastos | 53–57 |
| Anexo E - Renda Fixa | 58–60 |
| Anexo F - Vida Financeira | 61–63 |
| Anexo G - Dt Pg | 64–65 |
| Anexo H - Recorrência | 66–67 |
| Etapa 16 - Fluxo de Caixa | 24–27 |

Identificação e hashes dos intervalos registrados; capítulos fora da auditoria não foram relidos integralmente nem executados. Instruções históricas de reinício não substituem o Executivo. Layout, cores, fontes, ícones, cards, assistente, pessoa, idiomas e moedas permanecem fora de alterações por orientação expressa posterior.

## E00.03 - Recuperação do escopo

Ver docs/E00_MAPA_RECUPERACAO_AUDITORIA.md e MATRIZ_RECUPERACAO_E00.json. Cobertura comprovada no nível simulado: banco mestre, cópia mensal, histórico, data local de alteração e token; diário v2 com antes/depois, SHA-256 e marcador pendente. Revalidação protege contra base/dono/prévia divergentes. As provas existentes foram reaproveitadas após conferir identidade dos fontes.

Lixeira não integra a lista fechada do diário atual: exclusão e desfazer não podem ser liberados com simples ativação de botão. A extensão precisa de recuperação, conflitos e retenção definidos na E01.03. Fichas IndexedDB, notas e transportes complementares não foram declarados cobertos pelo pacote geral. Isso não exige investigação integral desses módulos para concluir a preparação da edição individual.

## E00.04 - Decisões, riscos e retomada

| Decisão | Estado |
|---|---|
| D01 - Versão efetiva | Base/commit do ZIP/gerador/PWA local conferidos; instalado e implantado pendentes |
| D02 - Documentos | Referências vigentes e hashes identificados; não presumir aprovação técnica integral de cada anexo |
| D03 - Recuperação | Prova simulada existente conferida; lixeira não coberta; ambiente real pendente |
| D04 - Regras e navegação | Preservar regras financeiras; sem mudanças de layout/paleta/fontes/ícones; simplificação de dados/cálculos dentro do roteiro |
| D05 - Real/publicação | Nenhuma intervenção no banco real, Supabase ou publicação; nenhum sucesso remoto declarado |

Cópia íntegra do código guardada em work/checkpoints/e00_v5179. Nenhum fonte executável alterado. Nenhuma suíte ou geração repetida. Evidências e decisões ficam neste registro e em docs/PROGRESSO_CODEX.md.

**Retomada:** confirmar a versão instalada/publicação pendente e apresentar este checkpoint da E00 para aprovação, conforme E00.04. Próxima etapa proposta: E01.01 (E6; T2, 18–19, 35–43), navegador isolado e recuperação da correção individual, preservando a V5.1.79. Não iniciar exclusão/desfazer nem as simplificações posteriores fora da sequência. Não solicitar nova aprovação para inspeções reversíveis já autorizadas na E00.

## Evidência posterior do usuário — E00.01, E5

A captura do diálogo “Versão atual do projeto” mostra V5.1.79. A versão declarada pelo aplicativo aberto está, portanto, confirmada e coincide com a base preparada. A captura não comprova resultado do GitHub Actions, commit implantado ou versão do service worker ativo. Os registros anteriores de versão instalada pendente ficam superados apenas nesse aspecto. Nenhuma mudança no aplicativo ou teste novo foi feito para registrar a evidência.

## Evidência posterior — publicação exibida com sucesso, E00.01 / E5

A captura enviada pelo usuário mostra a execução “correcao individual com recuperacao” do workflow “Publicar aplicativo e distribuicao” na branch main com ícone verde de sucesso. Com a imagem anterior do aplicativo V5.1.79, o ZIP fornecido e as provas locais, a conferência da base do E00.01 fica concluída. As ressalvas anteriores sobre ausência de evidência de sucesso da publicação ficam superadas por esta captura; não se presume inspeção independente do SHA completo remoto ou do worker ativo. Esses limites permanecem para validação de ambiente na E01.01.
Próximo item de acompanhamento: E00.02, página E5 — referências A–H e Etapa 16. O inventário e os hashes já foram identificados e foram reconferidos sem reler todos os anexos. Sem novos testes, geração, alteração no aplicativo ou publicação pelo Codex.
