# Dt Pg diretamente no campo — V5.1.64

Conforme o esclarecimento do usuário, o campo de data fica sempre disponível na coluna **Dt Pg** da lista original. Foi retirado o botão Editar data e o painel inicial da V5.1.63.

## Como usar

1. Clique no próprio campo **Dt Pg** e digite a data, ou utilize o calendário do navegador.
2. Pressione **Enter** ou clique em **Salvar** na mesma linha.
3. **Cancelar/Esc** descarta a digitação; sair do campo não salva. Hoje apenas preenche a data para confirmação.

O editor completo continua disponível em Ação, como antes. Para limpar uma data existente, apague seu conteúdo e confirme com Enter/Salvar; será solicitada confirmação. Campo incompleto é recusado, preservando a data gravada.

## Validação

**212 testes completos aprovados**. A validação financeira e a persistência da versão anterior foram preservadas. Os testes específicos verificam que o input já existe antes do foco e é mantido durante a digitação, sem exigir Editar; também confirmam ausência de gravação no foco/digitação/calendário/Hoje, Enter/Salvar, Cancelar/Esc, campo incompleto, impressão, conflitos e recuperação de falhas.

Composição dos templates estabilizada, regiões protegidas preservadas, verificador aprovado e geração oficial em pasta vazia concluída. Os três canais contêm V5.1.64 e o campo direto. Os hashes permaneceram iguais durante a suíte e foram conferidos antes da entrega.

Testes de interface usam DOM/eventos simulados. Não houve inspeção visual em navegador, acesso à conta real, publicação ou alteração de dados pessoais. A conferência ampliada da 03-B e a conferência visual da 02-D permanecem pendentes.

## Envio

Extraia Enviar_ao_GitHub_V5.1.64.zip e envie todos os arquivos à raiz do repositório existente, mantendo as pastas e conservando os demais arquivos, no mesmo commit. Base: V5.1.63.

Commit: `V5.1.64: digitacao direta na coluna Dt Pg`.

Após a publicação, confirme V5.1.64. A coluna Dt Pg deve mostrar o campo de data diretamente, sem o botão Editar data.
