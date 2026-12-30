# E08.01 — Calendário financeiro e calculadora

Plano Executivo p. 13 e Anexo Técnico pp. 3 e 23. O mapa descreve os componentes existentes e os pontos de integração das próximas etapas. A E08.02 acrescentou os atalhos descritos ao final deste mapa.

## Fontes e comportamento

Os três aplicativos contêm os componentes diretamente em `index.html`, `distribuicao/app.html` e `teste-gemini/app.html`. Os nomes abaixo permitem localizar cada bloco sem depender de números de linha. Ações e Ferramentas em `automacao/areas_cards.js` encaminha os cliques para controles originais. Essa camada é exclusiva do PC.

| Recurso | Abertura e fechamento | Origem dos valores e detalhes |
| --- | --- | --- |
| Calendário financeiro | `abrirCalendarioFinanceiro()` redefine o mês atual e abre `#modalCalendarioFinanceiro`. `fecharCalendarioFinanceiro()` remove a classe aberto e restaura aria-hidden. | `renderCalendarioV45()` agrupa a lista `transacoes` por vencimento, sem usar data de pagamento nem reproduzir os filtros de outra tela. Os 42 dias de `#cal45Grid` incluem dias adjacentes. Cada total soma os valores dos itens, sem subtrair despesas. As marcas distinguem receita, despesa, investimento e vencido. `mostrarDetalhesCalendarioV45()` preenche `#cal45Detail` ao escolher o dia. |
| Calculadora | `abrirCalculadora()` abre `#modalCalculadora`, zera a operação e foca o visor. `fecharCalculadora()` oculta a janela. Escape e clique no fundo também fecham. | O bloco que define `window.abrirCalculadora` mantém o estado em memória. Usa `#calculadoraTeclado`, botões com data-calc e o visor somente leitura `#calcDisplay`. A futura ação de copiar deve ler o valor apresentado sem preencher o formulário nem disparar gravações. |

O seletor de períodos `PFCalendar` em `dashboard_interacoes.js` tem outra finalidade. Não substitui o calendário de vencimentos. A renderização atual percorre os registros recebidos sem filtragem própria de exclusões. A integração deve manter a origem e conferir o escopo da conta e a proteção dos valores antes da abertura.

### Correção de navegação

Nos três canais, avançar a partir de 31/01/2026 exibia março. A chamada a setMonth preservava o dia 31 e ultrapassava o fim de fevereiro. `calendarioV45Mes` agora indica dia 1 ao trocar o mês exibido. Os vencimentos e a seleção de detalhes usam as mesmas rotinas anteriores.

## Telas e condições para os atalhos

| Destino | Onde verificar | Critério |
| --- | --- | --- |
| Lançamentos e cadastro | `entries`, `new`, `#layout-workspace`, `#formLancamento` | Exibir nos campos e tabelas financeiros. Preservar edição, foco, seleção e rolagem independente. |
| Dashboard e consultas | `dashboard`, `#pfPersonalDashboard`, Quadro Completo e detalhes | Manter os filtros e o retorno aos cartões. Respeitar valores ocultos. |
| Gráficos | `charts`, `#pfGraphicsPage`, análise mensal móvel | Preservar escolhas, legenda, pontos e retorno. Não sobrepor menus. |
| Análise, planejamento, fluxo e simuladores | `analysis`, `#pfAnalysisPage`, planejamento, projeções, renda fixa e reserva | Incluir quando houver valores ou datas. Preservar cenários e campos em edição. |
| Auditoria e outras consultas | `#pfBankAudit`, conferência, histórico, lixeira, relatórios na tela | Conferir o conteúdo financeiro visível e a janela ativa. Não interferir nas confirmações nem em ações de alteração. |
| Ações e Ferramentas | `tools` em `dashboard_referencia.js` e `areas_cards.js` | Manter os acessos originais. Cada ferramenta deve usar a mesma instância na página. |
| Mobile e segunda tela | `#pfMobileShell > header.bar`, `#pm-app`, Mais, `segunda_tela.js` | Avaliar a tela ativa em cada documento. A barra é irmã da área móvel. Preservar notas, controles inferiores e teclado virtual. |
| Fora do escopo | Login, recuperação, segurança, ajuda e menus sem dados financeiros, exportações, PDF e impressão | Não inserir ferramentas nos documentos gerados ou em telas sem contexto financeiro. |

## Conflitos a tratar na integração

- O fundo das janelas ocupa a tela. Abrir as duas simultaneamente no PC exige verificar a ordem, a captura de cliques e o foco. Reabrir a calculadora apaga a operação.
- O teclado da calculadora escuta o documento enquanto a janela está aberta. Ao permitir interação com o formulário, delimitar a captura para que dígitos, vírgula, Enter, Escape e Backspace cheguem ao destino correto.
- Conferir `#pfIaDialog`, `#pfBackToTop`, navegação, rodapé e botões de salvar. `voltar_topo.js` já identifica obstáculos fixos e janelas modais visíveis. Usar as posições reais também ao redimensionar.
- Manter as regras de `mobile_legibilidade.css` para o calendário. A classe no-print do calendário não cobre automaticamente os novos controles e a calculadora.

## Verificação reproduzível na raiz do projeto

O primeiro teste executa os blocos originais em memória com registros fictícios imutáveis. O segundo grupo cobre os componentes vizinhos. Para validar a geração, substituir a variável pela pasta vazia escolhida no PowerShell.

```powershell
node automacao/test_ferramentas_auxiliares.cjs
node automacao/test_dashboard_interacoes.cjs
node automacao/test_dashboard_referencia.cjs
node automacao/test_cards_39.cjs
node automacao/test_planejamento_retorno.cjs
node automacao/test_mobile_layout.cjs
node automacao/test_voltar_topo.cjs
node automacao/test_assistente_janela.cjs
node automacao/test_segunda_tela.cjs
python automacao/verificar_recursos_aprovados.py
python -m unittest discover -s automacao -p 'test_*.py'
$pasta = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
python automacao/gerar.py --output $pasta
node automacao/test_ferramentas_auxiliares.cjs $pasta
```

A cobertura inclui abertura, fechamento, dias e quantidades, valores, detalhes, virada do ano, fevereiro comum e bissexto, cálculo por teclado e liberação das teclas após fechar. Posicionamento, cópia, toque físico e uso simultâneo dependem da integração posterior.


## E08.02 — Acesso rápido e cópia

As fontes são `automacao/ferramentas_auxiliares.js` e `automacao/ferramentas_auxiliares.css`. O gerador em `aplicar_voltar_topo.py` inclui o par apenas em páginas com as duas janelas originais. `aplicar_recorrencia.py` preserva a sequência recorrência, atalhos e Voltar ao topo. Os dois módulos Python, os dois fontes novos, os idiomas e os HTMLs correspondentes devem acompanhar a atualização.

Os botões ficam empilhados na borda inferior direita. A proteção de valores oculta o acesso ao calendário. O visor da calculadora permanece somente leitura. O botão de cópia aguarda a resposta da área de transferência e, em caso de bloqueio, seleciona o resultado para cópia manual. O atalho Ctrl+C não zera a conta. A cópia não preenche campos nem grava lançamentos.

O teste `node automacao/test_ferramentas_auxiliares.cjs` também simula a permissão e a recusa da área de transferência, os estados de autenticação e proteção, o retorno ao campo de origem e a ocultação na Ajuda. Ele aceita a pasta de geração como argumento. A prévia usa um painel fictício simplificado com as duas janelas. O comportamento simultâneo e a adaptação a obstáculos em cada tela pertencem à E08.03.

## E08.03 — Uso simultâneo e tela estreita

Em telas a partir de 901 px com ponteiro preciso e fora do layout móvel, as duas janelas podem ficar abertas sobre a página. O cabeçalho permite arrastar, e Alt com as setas move a janela em foco em passos de 20 px. A posição é limitada pela área disponível e dura até fechar a janela. Selecionar um atalho já aberto traz a ferramenta para a frente sem zerar o visor ou reiniciar o calendário. Escape dentro da ferramenta fecha a janela ativa.

A calculadora só processa teclas originadas nela. O código do teclado e o foco ao abrir ficam nos três HTMLs originais. O restante da integração continua nos dois fontes de ferramentas em automacao.

Em modo móvel, só uma ferramenta fica visível por vez. Ao estreitar a tela com duas abertas, a outra fica temporariamente oculta. A posição dos atalhos é recalculada na rolagem e no redimensionamento, considerando a área visível, os controles sob os botões e o texto monetário. Se a faixa estiver totalmente ocupada, o conjunto pode ficar oculto até voltar a haver espaço. Voltar ao topo mantém seu cálculo independente.

O teste de ferramentas inclui os limites do arraste, separação do teclado, preservação de resultado, fechamento independente e obstáculos móveis. A prévia em 390 px usa controles de navegação e assistente simulados. Conferir o toque, teclado virtual e a impressão na revisão E08.04.

## E08.04 — Revisão da impressão, temas e entradas

O teste de ferramentas também compara o CSS embutido com a fonte, verifica os seletores de impressão, a navegação por Alt e setas, a separação do Enter no formulário, as teclas acionadas por clique, os detalhes do dia e o fechamento com Escape. O contrato preserva os seletores de tema e impressão.

Na conferência local do Edge, a página de ensaio isolou o calendário, a calculadora e os atalhos de cada HTML gerado com uma lista de 12 lançamentos fictícios. Para cada canal, foram comparadas as renderizações das impressões com ambas as ferramentas abertas e fechadas. O aviso de cópia foi simulado para confirmar sua ausência no papel. Os seis PDFs renderizados em PNG a 820 px pelo pdftoppm produziram imagens idênticas de uma página. O mesmo cenário nos três canais produziu capturas idênticas por configuração em desktop claro, desktop escuro e largura móvel de 390 px. A comparação se refere aos componentes isolados, sem acesso a contas ou lançamentos reais.
