# E04.02 — Classificação de despesas — V5.1.94

Complemento autorizado da E04.02, Plano Executivo página 9; Etapa original 06, Anexo B, páginas 44–46 do Anexo Técnico. Resolve a ausência de fonte fixa/variável/assinatura registrada na V5.1.93. Nenhum trabalho da E04.03 foi iniciado. Implementação local e ensaios fictícios; publicação não realizada pelo Codex.

## Como usar

Em Cadastro → Novo Lançamento, Editar ou Lançamento Rápido, selecione Tipo Despesa. Preencha Comportamento da despesa: Fixa, Variável ou Não classificada; e É assinatura ou serviço recorrente?: Sim, Não ou Não informado. São campos do lançamento, independentes da modalidade compartilhada/individual de Natureza e Essencialidade. Salvar lançamento grava os dois campos; Cancelar descarta o rascunho. O botão Salvar classificação continua sendo o dos padrões de Natureza/Essencialidade e não grava estes dois campos por conta própria.

Para classificar registros antigos, abra Editar, preencha e salve. Não é preciso redigitar valores ou datas. Em Receita/Investimentos os dois campos ficam ocultos e desabilitados; não se aplicam ao cálculo. Metadado anterior válido de uma despesa convertida em receita é preservado, sem aplicação nessa receita. Não foi feita classificação automática por descrição, Rubrica, recorrência ou essencialidade.

Para conferir os resultados: Análise Financeira → 08 — Simulador de Investimentos → Oportunidades de economia. Selecione um período com despesas. Fixas, variáveis e assinaturas são recalculadas pela seleção. Despesas ainda não classificadas permanecem sinalizadas, e totais parciais são identificados. Assinaturas são subconjunto independente de fixa/variável: não se somam de novo ao total e não significam despesa dispensável.

## Economia potencial e integração

Base elegível = despesas Variáveis, Não essenciais e Não financeiras. Natureza/Essencialidade vêm das fontes e precedências atuais (padrão ou exceção individual). Fixas, essenciais e financeiras são excluídas. Valores/IDs inválidos, perfil inválido, saldo elegível negativo ou classificação que ainda possa alterar a elegibilidade bloqueiam a base, sem converter ausência em zero. Assinatura não define elegibilidade. Uma despesa essencial/financeira já está excluída mesmo sem comportamento conhecido; não é necessário presumir comportamento para justificar essa exclusão.

Redução de 0–30%, inicial10; centavos: economia = base × percentual /100, com arredondamento; após redução = base − economia. Exemplo ensaiado: fixa1200, variável3600, total4800; dos variáveis,200 essenciais e100 financeiros são excluídos. Base3300 →10%=330 → após redução2970. Assinaturas4500 continuam como subconjunto, sem elevar o total4800. Na tela fictícia com uma despesa3300:10%→330/2970;30%→990/2310.

Projeção mensal/anual somente para um mês completo encerrado com lançamentos e base confirmada. Mensal é a hipótese do mês filtrado; anual é mensal×12, com método explícito e sem garantia de repetição. Recorte parcial, mês em andamento, vários meses ou período sem lançamentos não recebem extrapolação. Exemplo330→3960/ano,990→11880/ano. A simulação não altera lançamentos, aportes, reserva, objetivos ou ações salvas.

Dashboard/Perspectiva e Quadro02.6 usam agora essa fonte automática e os próprios filtros/planejamento do Dashboard, com mesmo dono e percentual da sessão. Não usam as três estimativas manuais antigas como economia automática. A consulta detalhada do Quadro também recalcula pela mesma fonte; o modo Banco completo usa as próprias datas e recusa extrapolação se não corresponder a mês completo. Não recupera estimativa manual antiga quando a fonte automática está ausente. O Quadro identifica o recorte e o método, sem somar a hipótese ao realizado/capacidade/reserva. O endpoint legado investmentSummary e os cenários antigos continuam disponíveis aos outros consumidores; os novos indicadores automáticos usam economyHypothesis e o cálculo canônico. Sugestão de revisar assinaturas usa marcação explícita e preserva essenciais.

## Persistência e compatibilidade

Campo opcional classificacaoDespesa no próprio registro financeiro: version1, behavior unknown/fixed/variable, subscription unknown/yes/no. Ausência é desconhecida; ambos desconhecidos podem omitir o campo sem mudar o significado. ClassificacaoIndividual de Natureza/Essencialidade continua separada e sem alteração de esquema. Voltar ao padrão de Natureza/Essencialidade preserva o comportamento/assinatura já escolhidos.

Reutilizada a transação existente do formulário: mesma validação da conta/base, ID estável, salvamento original, diário temporário, leitura de retorno, histórico e reversão das chaves se alguma gravação falhar. Efeitos/apresentação/envio são executados somente após confirmação local. A classificação gera histórico específico quando muda. O salvamento normal mantém sua derivação usual de status/metadados; os testes comparam o registro com o mesmo salvamento de controle sem os campos novos.

Normalização copia o registro e preserva o campo; banco mestre, cópia mensal, pacote financeiro, backup e lixeira mantêm a mesma informação. Validação rejeita versão/enum inválidos antes de normalizar, restaurar ou receber pacote; não sobrescreve a cópia local nessa rejeição. Não há nova chave persistente, tabela, IndexedDB, SQL, API ou transporte. Conta/servidor reais não foram acessados.

Recorrência mensal carrega o novo perfil para as cópias pendentes e valida a estrutura. A regra anterior de não copiar classificacaoIndividual permanece. Auditoria reconhece estrutura inválida e compara mudanças de comportamento/assinatura entre cópias; valores financeiros não são alterados por essa consulta.

Atualize PC e celular para V5.1.94 antes de editar classificações. Clientes antigos não conhecem o novo campo e podem descartá-lo ao reconstruir um registro. Os ensaios verificam clientes atualizados e payloads locais, não a interoperabilidade de edição com versões antigas nem o envio real ao Supabase.

## Interface

Usadas as classes, paleta, fontes e componentes existentes. Nenhum novo layout ou ícone. Acréscimo CSS restrito a fazer o atributo hidden prevalecer dentro da classificação: controles individuais ficam ocultos no modo compartilhado, e os novos campos ficam ocultos fora de Despesa. Antes, o display de label podia tornar visível um controle que o código marcava como oculto. No celular, os novos campos seguem a coluna já existente, sem largura mínima nova ou ocultação de valores financeiros.

## Verificação

284 testes completos aprovados; verificador de recursos e geração oficial em pasta vazia. Fontes dos canais pessoal/distribuição/teste, namespace e regiões protegidas conferidos. CSS anterior preservado com acréscimo de hidden; fórmulas anteriores ao bloco de Economia intactas.

Testes novos usam funções normais extraídas do aplicativo para salvar/normalizar/histórico/coletar/aplicar pacote e validar backup: dois namespaces; campos originais/IDs; reabertura; rascunho/cancelar; retorno ao padrão; ocultação por tipo; validação de versão/enum; lixeira; dez falhas em mestre/mês/data/token/histórico com restauração integral; conta diferente e fotografia obsoleta bloqueadas; formulário rápido. Coleta/recebimento usam Map/Storage fictícios, sem HTTP real.

Matemática/consumidores: fixas+variáveis conciliadas, assinatura como subconjunto, base3300/330/2970/3960,0/10/30%, essenciais/financeiras excluídas, desconhecidos e perfis inválidos, ausência distinta de zero, IDs, filtros, projeção parcial recusada, recorrência e Dashboard/Quadro com conta/recorte. Testes antigos de Natureza/Essencialidade, Economia, auditoria e assistente continuaram aprovados.

Navegador: formulário real e funções financeiras normais extraídas, CSS/módulos reais, laboratório separado com conta/planejamento/envio fictícios. Em Editar, perfil variable/yes salvo no ID1, valor3300, um registro, histórico2; Economia em novembro apresentou3300/330/2970/3960. Slider30% atualizou990/2310/11880. Novo Lançamento com os dois campos, antes/depois mobile claro (a versão anterior não os tinha), desktop claro/escuro e mobile escuro. Em390×844 os seletores mediram262,4px e ficaram dentro do formulário; ao trocar para Receita ficaram disabled/hidden/displaynone. Não comprova PWA completa, aparelhos físicos, reinício do sistema ou servidor. O laboratório não carrega o aplicativo inteiro nem fontes externas; sua casca é representativa. PDF nativo/paginação não reensaiados nesta entrega; os valores continuam usando a preparação de impressão da E04.02.

## Entrega

Pacote cumulativo sobre V5.1.92, também conferido sobre V5.1.93, até90 arquivos; inclui as dependências e documentos da V93 caso ela ainda não tenha sido enviada. Caminhos, hashes e reconstrução das duas bases conferidos. Extraia e envie os arquivos preservando as pastas; não envie somente o ZIP e não apague os anteriores. Checkpoint antes desta alteração: work/checkpoints/e04_02_classificacao_94/fontes_antes.zip.

Próximo: E04.03 — Controle dos Gastos, Plano Executivo página9. A pendência de fonte fixa/variável/assinatura da V93 foi resolvida. Registros antigos sem preenchimento permanecem desconhecidos até classificação pelo usuário.
