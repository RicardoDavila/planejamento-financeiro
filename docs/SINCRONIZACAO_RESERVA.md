# Sincronização manual da reserva — V5.1.69
1. Novo botão Sincronizar reserva em Meu Planejamento Financeiro: usar a mesma conta e V5.1.69 nos dois dispositivos.
2. Reutiliza endpoint, sessão, trava de envio e tabela financeira atuais; sem nova tabela, RPC ou biblioteca.
3. Transporta apenas fichas de reserva e seleção/meta em meses/conciliação dos escopos; não duplica nem soma saldos.
4. Fonte oficial continua no planejamento; base de comparação e cópias de segurança ficam no mesmo registro plans por dono.
5. Alterações nos dois lados são bloqueadas, preservadas e comparadas antes da escolha; decisão obsoleta não sobrescreve nova cópia.
6. PATCH e store condicionais; falhas/rede/offline/troca de conta não confirmam gravação; cópias podem ser baixadas e restauradas.
7. Pacote financeiro preserva a reserva remota; edições financeiras durante envio continuam pendentes. Adaptação dos três canais conferida.
8. 221 testes completos aprovados, verificador e geração final em pasta vazia aprovados; testes de HTTP/IndexedDB/PC-celular simulados.
9. NÃO testado em Supabase nem dispositivos reais; nada publicado e nenhum dado real alterado. Não é sincronização de reserva em segundo plano; 14-C permanece pendente.
