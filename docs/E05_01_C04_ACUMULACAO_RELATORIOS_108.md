# E05.01 / C04 — PDF e impressão da acumulação — V5.1.108

Plano Executivo página10; Anexo C página51. Base V5.1.107 aprovada. Nova saída estática para a acumulação; nenhuma alteração no layout, cores, fontes e ícones da navegação do aplicativo.

## Onde conferir

Análise Financeira → 08 — Simulador de Investimentos → Simulação de Economia e Acumulação de Dinheiro. Use Salvar em PDF ou Imprimir no cabeçalho desse item. Imprimir no topo enquanto o item está selecionado abre o mesmo documento, independente do detalhe interno aberto.

## Conteúdo e fontes

Cinco seções preservam os sete conteúdos: situação financeira; reserva oficial, histórico e evolução; meta; cenário; orientações. Inclui período/filtros, conta/pessoa, data de referência, critérios temporais, médias/capacidade com origem e ausência explícita. Consulta accumulationData/diagnosisData/accumulationTarget/futureValue existentes; não cria seleção financeira ou fórmula paralela.

Saldo/meta da reserva são posição consolidada oficial, independentes do recorte de lançamentos. Histórico e evolução reais continuam identificados como indisponíveis: o cadastro não contém movimentos datados. Não desenha um gráfico histórico fictício nem soma adicionais ao saldo. A migração da C02 continua pendente de modelo integrado, backup e aprovação.

O cenário impresso lê os campos atuais quando presentes, mesmo se ainda não foi acionado Calcular. Uma entrada inválida retira o resultado anterior; não imprime projeção desatualizada. Mostra origem declarada, mudança da referência, saldo inicial, aporte, prazo, taxa mensal, depósitos, dinheiro próprio, rendimento e total futuro. Meta oficial e prazo cadastrado são separados da previsão hipotética de até600meses. Gráfico estático separa dinheiro próprio/total projetado; taxa zero pode sobrepor as linhas. Economia potencial continua hipótese que substitui aporte por escolha, sem somar à reserva/capacidade.

Saída sem formulário, botão, script, seletor ou pontos clicáveis. Escapa nomes e filtros; não inclui notas nem contexto livre do assistente. Guarda de autenticação/visibilidade/conta/epoch antes da geração e da impressão diferida existente. Não modifica cenário, filtros, fichas, transações ou nuvem. Demais rotas de impressão, relatórios, cálculos e estilos globais preservados.

## Evidência e validação

Documento fictício português impresso nativamente pelo Microsoft Edge em Salvar como PDF, A4 paisagem. A primeira amostra teve5páginas, incluindo uma nota isolada. Ajuste apenas no CSS específico de impressão da acumulação reduziu a3páginas; as3 foram renderizadas com Poppler e inspecionadas, sem cortes, sobreposições ou notas isoladas. Pypdf confirmou7conteúdos, valores, paginação, orientação e ausência de campos interativos. PDF, HTMLs PT/EN/ES, fixture, imagens e amostra inicial permanecem em PDFs_FICTICIOS_PRIVADOS fora do ZIP público. Não são dados do usuário.

Testes novos: português/inglês/espanhol, FV8000 e meta26 no cenário2000/500/meta15000, reserva oficial3500 separada, ausência/zero, fonte alterada, filtros, escape, taxa/prazo/aporte inválidos, imutabilidade; impressão desktop/mobile simulada com rascunho atual, base atual ao clique, independência do detalhe aberto, bloqueio e troca de conta. Fontes idênticos nos3canais. Resultado da suíte completa, verificador, geração em pasta vazia, hashes e reconstrução no ESTADO.json do pacote.

Sem impressão física, aparelho móvel físico, sincronização Supabase real ou publicação pelo Codex nesta entrega. Sincronização, restauração, conflitos e regressões cobertos pelos testes existentes com dados fictícios. O aceite em dispositivo real permanece com o usuário.

## Próximo ponto do roteiro

E05.02, Executivo p.10: prazos rápidos/personalizado, taxa inicial0%, aportes ao fim do mês, separação capital/rendimento, restauração e aviso de origem já foram implementados na C03/V107 e preservados na C04. Evitar criar outra implementação desses controles. Histórico não inventado.

Próxima implementação: E05.03 — Renda fixa, Executivo página10; Anexo E páginas58–60. Conferir Calcular sem reconfirmação, taxas ao lado dos investimentos, atualização/restauração oficiais, preservação manual e detalhes recolhidos. E05.04 e conclusão compartilhada do diagnóstico seguem depois. Não declarar toda Etapa05 concluída.
