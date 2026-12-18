# E04.01 — Fichas no contexto financeiro — V5.1.92

Plano Executivo com Exclusão e Desfazer, página 9, E04.01; Anexo Técnico, página 12, T11. Implementação e verificação local concluídas. Nada publicado pelo Codex.

As sete fichas canônicas existentes abrem junto dos indicadores correspondentes:

- Saldo de abertura: Fluxo de Caixa.
- Orçamento por categoria: Orçamento Planejado × Realizado.
- Posição patrimonial: Meu Planejamento Financeiro → Patrimônio.
- Dívida: Meu Planejamento Financeiro → Dívidas.
- Objetivo e reserva: Meu Planejamento Financeiro → Objetivos e reserva.
- Ação e economia estimada: Simulador de Investimentos → ações de economia.
- Metas e critérios: Confiabilidade e Metodologia → Preferências e critérios.

O acesso Fichas do Planejamento Pessoal permanece: seus sete cards encaminham aos mesmos destinos. Fechar ficha volta aos indicadores da área. Não foram criados formulários paralelos, tabelas, chaves ou cadastros. A renderização reutiliza a fonte canônica de cada formulário, uma vez por tipo; não preserva identidade de nós DOM após reconstruir a tela.

Mantidos PFPlanningStore, validações, IDs, persistência, sincronização, exportação, remoção/desfazer e metadados existentes. Navegar não altera revisão nem registros. Rascunhos e fotografia de conflito são conservados ao retomar a mesma edição. Filtros, conta/pessoa e fontes de cálculo preservados. CSS, paleta, fontes e ícones não alterados. O acesso antigo só poderá ser retirado após aceitação visual.

Validação: 278 testes completos aprovados, verificador de recursos e geração oficial em pasta vazia. Testes novos exercitam os sete destinos em desktop/mobile, unicidade dos sete formulários, navegação antiga, fechamento no contexto, filtros, privacidade e igualdade integral do registro/lançamentos antes e depois de navegar. Fontes embutidas nos três canais conferidas.

Navegador local: desktop escuro, saldo de abertura encaminhado ao Fluxo de Caixa; rascunho 42,00 preservado ao fechar/reabrir pelo acesso antigo; edição do ID opening de 123,45 para 250,00 resultou em revisão 2, um único saldo, mesmo ID e 25000 centavos. Tela 390×844 clara: Objetivo encaminhado a Objetivos e reserva; campos legíveis e formulário no contexto. Dados fictícios e provedor em memória, com módulos e CSS reais. Não comprova IndexedDB físico, PWA completa, nuvem ou aparelhos físicos; nenhuma conta/dado real foi acessado.

Pacote incremental sobre V5.1.91, limite de 90 arquivos, caminhos, hashes, dependências e reconstrução conferidos. Checkpoint local: work/checkpoints/e04_01_92/fontes_antes.zip.

Próximo: E04.02 — Plano Executivo, página 9: Economia. A antiga navegação permanece até conferência visual do usuário no aplicativo atualizado.
