# E01.01 — Retomada da correção individual V5.1.79

**Localização: PDF 01, página 6, Etapa 01 — Segurança e Auditoria, item E01.01. Referências do PDF 02: páginas 2, 18–19 e 35–43.**

Estado: validação concluída no laboratório isolado do navegador, com os limites abaixo. Não houve necessidade de corrigir módulos de produção. A V5.1.79 permanece como base.

## O que mudou na evidência

Antes havia provas com Storage/worker/reload simulados. Agora foi executado um laboratório no navegador integrado, em origem local exclusiva (127.0.0.1 com porta própria), sem abrir o site publicado, autenticar conta real ou ler seu armazenamento. O laboratório contém somente duas despesas fictícias e copia os módulos canônicos sem alteração, com corpos originais de carregamento/persistência.

Foi empregado localStorage real, SHA-256 real, Web Locks real, service worker real e recarga real de documento. O gate de navegação do worker é o canônico do projeto; o invólucro de instalação/serviço do laboratório é próprio do teste, não é o cache PWA completo da produção.

## Resultados observados

| Cenário | Resultado |
|---|---|
| Proteção inicial e APIs nativas | Passou: armazenamento temporário, alias, remover/limpar, duas cópias hashadas, lock exclusivo e gate real disponíveis |
| Análise e prévia | Passou: cinco chaves financeiras preservadas sem gravação |
| Perfil não autorizado e cancelamento | Passou: recusados antes da alteração, usando identidade/perfil fictícios |
| Correção individual fictícia | Passou: descrição/valor, IDs 1 e 2 e propriedades extras preservados, total de 3.234 centavos conferido, histórico/backup/memória coerentes |
| Revisão modificada após análise | Passou: fotografia antiga recusada sem sobrescrever |
| Segunda janela na mesma origem | Passou: aba auxiliar real causou recusa antes da gravação; aba fechada antes da recuperação |
| Interrupção de escrita | Passou: falha injetada após escrever o mestre, seguida de falha de diário, deixou recuperação pendente e bloqueou novas escritas |
| Recuperação após recarga | Passou: boot restaurou as cinco chaves, removeu pendência e só então recarregou o banco; não agendou envio remoto |

O agendamento de sincronização foi contabilizado por uma fixture: ocorreu somente após confirmação local e retirada do marcador. Isso não comprova envio ou confirmação de servidor.

## Limites da comprovação

- Conta/perfil, normalização de referência sem alteração, renderizadores e agendamento remoto são fixtures do laboratório; não houve autenticação real nem teste de RLS/Supabase.
- A interrupção é uma falha de escrita injetada; houve recarga nativa, mas não encerramento forçado do processo, queda de energia, falha física de disco ou teste do armazenamento após reiniciar o computador.
- O escopo nativo desta rodada é pessoal/local. Não comprova universalmente outros escritores, clientes antigos, todas as fichas IndexedDB, múltiplos dispositivos, distribuição dentro de iframe, celular ou o cache PWA integral.
- Os campos legados allWritersCoordinated e recoveryAfterBrowserRestart continuam false no diagnóstico. Não foram convertidos em sucesso por causa do laboratório; os oito resultados acima são a nova evidência específica.
- Exclusão e desfazer permanecem fora desta liberação. A lixeira não está coberta pelas cinco chaves do diário atual; a E01.03 precisa tratar seu próprio escopo.

## Arquivos e preservação

Código do laboratório: work/e01_01_browser_v79, fora do aplicativo e do pacote de publicação. Resultado: RESULTADO_NAVEGADOR.json; hashes e limites: FONTES_LABORATORIO.json. O relatório foi salvo pelo navegador no servidor de loopback exclusivo do teste; a política da página bloqueou rede externa.

As duas abas de teste foram fechadas e o servidor local foi encerrado. Nenhum dado real, credencial, layout, cor, fonte, ícone, fórmula ou fonte executável de produção foi alterado. Os 475 arquivos da base continuam com os hashes da V5.1.79 validada. Não foram repetidos a suíte completa ou o gerador; não há nova versão ou pacote para GitHub nesta rodada.

## Continuidade autorizada

O usuário autorizou seguir com análise e codificação sem aprovação rotineira. Essa orientação substitui a pausa entre itens para essas atividades; não autoriza publicação, alteração de dados reais, credenciais, migrações ou mudanças de regras financeiras fora do escopo.

**Próximo: E01.02 — nove grupos da auditoria, PDF 01 página 6; PDF 02 páginas 35–39 (contexto 2 e 18–19).** Conferir cobertura e informações existentes preservando o layout. Não refazer leitura ou validações concluídas e não presumir que quatro grupos atuais já correspondam aos nove previstos.
