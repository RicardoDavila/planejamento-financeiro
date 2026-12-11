# Classificações nos formulários — V5.1.66
1. 14-B: implementada a consulta automática dos padrões já cadastrados, em Novo/Editar e Lançamento rápido.
2. Natureza e Essencialidade aparecem após Sub-Item e antes de Descrição; nesta entrega são somente leitura.
3. Fonte oficial preservada: settings.classifications, PFAnalysisMath.classification e PFPlanningStore existente.
4. Um único escopo é recuperado; múltiplos escopos exigem escolha explícita de conta/pessoa, sem fallback silencioso.
5. Sub-Item prevalece sobre Rubrica; ausência permanece Não classificado; essencialidade não se aplica a receitas.
6. Respostas tardias e troca de conta não preenchem campos; sem nova base, escrita, timer, migração ou alteração dos lançamentos.
7. 215 testes completos aprovados; verificador aprovado, geração oficial em pasta vazia e três canais conferidos.
8. Núcleo, store e rotinas originais de salvar/editar/rápido preservados; interface testada em DOM simulado.
9. 14-C pendente: definir/alterar o padrão pelo lançamento com confirmação; exceções, lote e sincronização também pendentes.
