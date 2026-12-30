# Etapa 09 · Matriz de verificação local

Base funcional `dc2be3c`, após a E08.04. Referência local de `origin/main` em `8b8a9d6`, sem nova consulta ao GitHub. Roteiro executivo, páginas 5 a 14. A página de cada grupo corresponde ao número da etapa mais cinco. Os resultados abaixo são de desenvolvimento e não substituem aceite do usuário.

## Resultado e limites

- **Local** indica cobertura pelos testes indicados, limitada aos cenários executados. Não significa que todos os critérios visuais foram conferidos nesta rodada.
- **Parcial** indica que a evidência não substitui testes com aparelhos ou serviços reais. **Histórico** e **Documentado** apontam para registros anteriores, sem repetição integral nesta rodada.
- A geração em destino novo produziu 29 arquivos. Os três aplicativos declaram V5.1.114. Os dois arquivos version.json indicam os canais pessoal e distribuição. A versão não foi incrementada. Rever a versão e a atualização do cache antes da publicação para distinguir esta revisão da já instalada.
- O teste P executou os arquivos de serviço com armazenamento e rede simulados. O canal pessoal usa `planejamento-financeiro-v5-1-114` e o arquivo alternativo sw.js usa o sufixo `shell`, ambos com seis entradas. A distribuição usa `pf-distribuicao-v5-1-114` com nove entradas. A raiz e index.html são entradas distintas. Gemini não registra um worker próprio. Não foi demonstrado o funcionamento offline completo em um aparelho instalado.
- Os arquivos de demonstração `teste-gemini/demonstracao.html` e `teste-gemini/preview-celular.html` estão na saída padrão. Não enviar a pasta gerada como pacote incremental. Excluir também dados pessoais, backups, credenciais, prévias e ZIPs anteriores. A contagem da geração não é a contagem para o GitHub.

## Como reproduzir

Os nomes de módulos na matriz correspondem a arquivos `automacao/test_NOME.py` executados por S. Para isolar um módulo, use `python -m unittest discover -s automacao -p 'test_NOME.py'` com o nome da linha. A coluna de evidência remete ao registro histórico ou desta rodada. A sigla Doc indica conferência documental.

```powershell
# V
python automacao/verificar_recursos_aprovados.py
# S
python -m unittest discover -s automacao -p 'test_*.py'
# G
$pasta = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
python automacao/gerar.py --output $pasta
# P
node automacao/test_geracao_final.cjs $pasta
# F
node automacao/test_ferramentas_auxiliares.cjs $pasta
# C
node automacao/test_sync_celular.cjs "$pasta/index.html"
node automacao/test_sync_integrado.cjs "$pasta/index.html"
```

P, F e C foram executados separadamente sobre os arquivos gerados. O login recusado em C é um cenário simulado. R identifica os módulos de S para revisão de uso e apresentação, `mobile_layout`, `idiomas`, `impressao_sem_relogin`, `consistencia_relatorios` e `periodos_filtros_relatorios`. O identifica `avisos_atualizacao`, `planejamento_backup`, `recuperacao_nuvem` e `sync_celular`. V confere o contrato dos recursos previamente aprovados.

## Evidências por item

| ID | Escopo | Verificação | Resultado e limite | Evidência | Estado |
|---|---|---|---|---|---|
| E00.01 | Base, versão e geração | `versao_publicacao` | Base local dc2be3c e versão 114 verificadas | [Registro](E00_FECHAMENTO.md) | Local |
| E00.02 | Referências A–H e fluxo | Doc | Índice histórico consultado. Sem nova comparação dos originais A–H | [Registro](E00_REFERENCIAS_DOCUMENTAIS.md) | Histórico |
| E00.03 | Transporte e recuperação | `recuperacao_nuvem` | Mapa existente e recuperação simulada | [Registro](E00_MAPA_RECUPERACAO_AUDITORIA.md) | Parcial |
| E00.04 | Riscos e retomada | Doc | Riscos anteriores registrados. Pendências atuais abaixo | [Registro](E00_PREPARACAO_E_RISCOS.md) | Documentado |
| E01.01 | Correção individual | `auditoria_protecao` | Motor e proteções locais. Navegador documentado na V5.1.79 | [Registro](E01_01_VALIDACAO_NAVEGADOR.md) | Parcial |
| E01.02 | Nove grupos da auditoria | `auditoria_banco` | Cobertura dos grupos e referências | [Registro](E01_02_NOVE_GRUPOS.md) | Local |
| E01.03 | Editar, excluir e desfazer | `auditoria_protecao` | Recuperação e transações em ambiente isolado | [Registro](E01_03_LIXEIRA_DESFAZER_82.md) | Local |
| E01.04 | Conferência e relatórios | `auditoria_relatorios`, `auditoria_banco` | Leitura simulada. Comparação com a conta real pendente | [Registro](E01_04_RELATORIOS_84.md) | Parcial |
| E02.01 | Contratos de recuperação | `recuperacao_nuvem` | Contratos locais e matriz histórica | [Registro](E02_01_MATRIZ.json) | Parcial |
| E02.02 | Sincronização, backup e restauração | `planejamento_backup`, `sync_celular` | Backup local e conflitos simulados. Falta o par PC e celular | [Registro](E02_02_BACKUP_85.md) | Parcial |
| E02.03 | Central de sincronização | `central_sincronizacao` | Ações da central em teste local | [Registro](E02_03_CENTRAL_90.md) | Parcial |
| E02.04 | Retorno e atualização de telas | `planejamento_consumidores`, `planejamento_retorno` | Consumidores verificados. Comparação física pendente | [Registro](E02_04_CONSUMIDORES_88.md) | Parcial |
| E03.01 | Data de pagamento | `edicao_data` | Editor preservado | [Registro](E03_01_CONFERENCIA_DT_PG.md) | Local |
| E03.02 | Prévia de recorrência | `recorrencia_mensal` | Opções e prévia testadas | [Registro](E03_02_PREVIA_ISOLADA.md) | Local |
| E03.03 | Datas, IDs e duplicações | `recorrencia_mensal` | Casos de calendário e repetição | [Registro](E03_FECHAMENTO_91.md) | Local |
| E03.04 | Gravação e recuperação de recorrências | `recorrencia_mensal` | Cenários simulados. Nenhum lançamento real | [Registro](E03_FECHAMENTO_91.md) | Local |
| E04.01 | Fichas financeiras | `fichas_contextuais` | Contexto das fichas testado | [Registro](E04_01_FICHAS_92.md) | Local |
| E04.02 | Economia e classificação | `economia` | Indicadores locais | [Registro](E04_02_ECONOMIA_93.md) | Local |
| E04.03 | Controle de gastos | `controle_gastos` | Controles e orçamento | [Registro](E04_03_04_ORIENTACOES_100.md) | Local |
| E04.04 | Diagnóstico financeiro | `diagnostico_integracao`, `diagnostico_relatorios` | Integração e relatórios locais | [Registro](E04_04_04_DIAGNOSTICO_RELATORIOS_104.md) | Local |
| E05.01 | Acumulação e reserva | `acumulacao`, `reserva_acumulacao` | Indicadores e posição de reserva | [Registro](E05_01_C02_RESERVA_CONSOLIDADA_106.md) | Local |
| E05.02 | Prazos, taxa e aportes | `cenario_acumulacao` | Cenários cobertos no marco histórico C03 | [Registro](E05_01_C03_CENARIO_ACUMULACAO_107.md) | Local |
| E05.03 | Renda fixa | `renda_fixa_fechamento`, `renda_fixa_taxas_valores` | Taxas e valores em testes locais | [Registro](E05_03_03_RENDA_FIXA_CONFERENCIA_111.md) | Local |
| E05.04 | Independência dos cenários | `acumulacao_relatorio`, `renda_fixa_fechamento` | Regressões das duas áreas | [Registro](E05_04_FECHAMENTO_INTEGRADO_111.md) | Local |
| E06.01 | Fluxo e períodos | `fluxo_linguagem_16b` | Filtros e agrupamento | [Registro](E06_01_16B_FLUXO_CAIXA_112.md) | Local |
| E06.02 | Saldos e cinco cartões | `fluxo_adaptavel_16cd` | Saldos e apresentação adaptável | [Registro](E06_02_16CD_FLUXO_CAIXA_113.md) | Local |
| E06.03 | Tabela e pendências | `fluxo_caixa`, `fluxo_caixa_relatorio` | Tabela e relatório, marco d0f9147 | [Registro](PROGRESSO_CODEX.md) | Local |
| E06.04 | Previsão de 30, 60 e 90 dias | `previsao_financeira` | Previsão, zero e ausência, marcos 2304a7c e a7cc493 | [Registro](PROGRESSO_CODEX.md) | Local |
| E07.01 | Dashboard e Quadro Completo | `dashboard_pessoal` | Cartões e detalhes. Prévia anterior em 0dd9260 | [Registro](PROGRESSO_CODEX.md) | Local |
| E07.02 | Evolução mensal por categoria | `graficos_visao_geral` | R$, percentual e variação, inclusive lacunas | [Registro](PROGRESSO_CODEX.md) | Local |
| E07.03 | Relatórios e filtros | `periodos_filtros_relatorios`, `relatorios_modos` | Critérios equivalentes e modos preservados | [Registro](PROGRESSO_CODEX.md) | Local |
| E07.04 | Gráficos, legendas e impressão | `graficos_visao_geral`, `graficos_mobile_render` | PDF e temas conferidos na E07.04. Toque simulado | [Registro](PROGRESSO_CODEX.md) | Parcial |
| E08.01 | Mapa das ferramentas | `ferramentas_auxiliares` | Componentes e fevereiro em anos comum e bissexto | [Registro](E08_01_FERRAMENTAS.md) | Local |
| E08.02 | Atalhos e cópia | `ferramentas_auxiliares` | Simulação de cópia permitida e bloqueada | [Registro](E08_01_FERRAMENTAS.md) | Local |
| E08.03 | Janelas e controles móveis | `ferramentas_auxiliares`, `voltar_topo` | Arraste e obstáculos simulados. Falta teclado virtual real | [Registro](E08_01_FERRAMENTAS.md) | Parcial |
| E08.04 | Teclado, temas e impressão | `ferramentas_auxiliares` | Seis PDFs conferidos na E08.04. Falta dispositivo físico | [Registro](E08_01_FERRAMENTAS.md) | Parcial |
| E09.01 | Verificador e suíte | V + S | Verificador concluído e 344 testes passaram | [Registro](PROGRESSO_CODEX.md) | Local |
| E09.02 | Geração, versão e cache | G + P + F | 29 arquivos e três aplicativos verificados | [Registro](PROGRESSO_CODEX.md) | Local |
| E09.03 | Conferência integrada | R + C + O | Offline e conflitos simulados. Falta conferência física | [Registro](PROGRESSO_CODEX.md) | Parcial |
| E09.04 | Manuais e entrega | Doc | Guia local para revisão. Manuais publicados e pacote cumulativo pendentes | [Registro](E09_GUIA_LOCAL.md) | Pendente |

## Pendências antes de distribuir

Conferir a conta e o canal nos dois aparelhos, comparar as bases sem forçar gravação, validar a atualização do aplicativo instalado e testar a recuperação em ambiente isolado. Conferir toque, teclado virtual e impressão física. Revisar visualmente o guia antes de alterar os manuais publicados. Após a conferência com o PC, comparar a base remota atual e reconstruir a atualização com os arquivos necessários, conferindo caminhos, hashes e limite de 90 arquivos por pacote. Publicação depende de autorização separada.
