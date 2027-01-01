# Importar e exportar lançamentos em Excel

1. Antes de importar, salve um **Backup JSON**. Use esse formato para fazer uma cópia completa.
2. Em **Exportar Excel (DB)**, confira a aba `Lancamentos_DB`. As duas últimas colunas são `Conta` e `TipoPessoa`. A primeira leva o nome da conta. A segunda aceita `PF`, `PJ` ou `Não classificado`.
3. Preserve os identificadores em `ID_Item`. A importação atualiza os registros com o mesmo ID e pode substituir valores, datas e descrições. Confira se a planilha pertence à base aberta.
4. Em **Importar Excel**, selecione a planilha. Para lançamentos novos, os campos opcionais acompanham os dados. Quando o registro já tem conta ou tipo de pessoa, o aplicativo preserva o respectivo vínculo local. Planilhas antigas sem as duas colunas continuam aceitas.
5. Confira os totais e os filtros por conta, PF e PJ. Se houver IDs repetidos ou valores inválidos, corrija a planilha antes de tentar novamente.

O Excel leva o nome da conta, sem reconstruir objetos de cadastro, histórico ou outras configurações do aplicativo.
