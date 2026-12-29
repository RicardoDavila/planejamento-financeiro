# Correção de publicação — V5.1.114

O bloqueio foi reproduzido em `test_assistente_respostas.cjs`: o relatório em inglês esperava “Received income”. A melhoria114 havia acrescentado uma entrada duplicada de “Receitas recebidas” ao final do catálogo global, sobrescrevendo a tradução existente por “Income received”. Isso afetava o assistente, embora a consulta do saldo passasse nos testes direcionados. A seleção anterior não incluiu essa integração do catálogo compartilhado.

Corrigido removendo somente a entrada duplicada. A aplicação reutiliza o verbete canônico “Receitas recebidas / Received income / Ingresos cobrados”. O título em português solicitado permanece igual. Nenhum teste existente foi removido ou relaxado; acrescentada regressão PT/EN/ES nos três canais para proteger o glossário.

7 testes direcionados passaram: respostas/exportação/proteções do assistente; segurança e traduções do assistente; regressão do glossário; consulta/edição do saldo em PC/celular simulados; idiomas globais; módulos incorporados. O teste que falhava agora passa nos três canais. Verificador e geração oficial em pasta vazia passaram. Não foi repetida a suíte completa; os resultados são direcionados, não uma declaração de execução integral dos342 testes.

Fórmulas, valores, cadastro/editor do saldo, núcleo, armazenamento, nuvem, CSS/layout e demais JavaScripts preservados byte a byte. Somente catálogo e suas cópias nos HTMLs foram corrigidos, junto do contrato, testes e documentação.

Este é um complemento do pacote114 já enviado ao GitHub. Extraia o novo ZIP e envie seu conteúdo à raiz, mantendo as pastas. Não é necessário reenviar os31 arquivos anteriores nem usar Restaurar. O novo commit iniciará novamente o GitHub Actions. A versão continua V5.1.114, pois a publicação anterior foi bloqueada. Nada publicado pelo Codex.

Commit: Corrige traducao para publicar V5.1.114

Após o Actions ficar verde, confira V5.1.114 no aplicativo. Próximo item do roteiro permanece E06.03 /16-E–F — Executivo p.11; Anexo pp.25–26.
