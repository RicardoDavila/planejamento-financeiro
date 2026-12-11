# Conciliação local da reserva — V5.1.68
1. Usuário confirmou na conversa a opção 2: ficha principal e valor antigo representam a mesma reserva.
2. Implementada a confirmação explícita nas configurações, por dono/escopo e ID da ficha, usando a estrutura existente.
3. Saldo e meta não mudam; o valor antigo é preservado e nunca somado à ficha principal.
4. Valores iguais sozinhos não confirmam identidade; a confirmação registra o snapshot do valor antigo e sua meta em meses.
5. Atualizações futuras da ficha oficial alimentam os indicadores; mudar a fonte antiga ou a ficha exige nova conferência.
6. A troca da seleção atualiza os valores exibidos e desmarca a confirmação; o salvamento revalida fonte, conta e seleção na transação.
7. 217 testes completos aprovados; verificador, geração oficial e três canais conferidos; dados fictícios e DOM simulado.
8. Persistência, sincronização financeira antiga e lançamentos preservados; nenhuma migração, nova tabela ou publicação.
9. PENDENTE: sincronização PC/celular da ficha oficial e da confirmação, conferência visual e classificação 14-C; este lote não conclui a integração completa.
