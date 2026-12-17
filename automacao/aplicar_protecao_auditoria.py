"""Proteção antes dos scripts; pré-carga sem alterar os corpos financeiros protegidos."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_protecao_auditoria(html):
 if 'id="formLancamento"' not in html:return html
 html=re.sub(r'\n?<script id="pf-audit-decisions">[\s\S]*?</script>\n?','',html)
 html=re.sub(r'\n?<script id="pf-audit-mutations">[\s\S]*?</script>\n?','',html)
 html=re.sub(r'\n?<script id="pf-audit-transaction-engine">[\s\S]*?</script>\n?','',html)
 html=re.sub(r'\n?<script id="pf-audit-protection-boot">[\s\S]*?</script>\n*','\n',html)
 decisions=(ROOT/'automacao/auditoria_decisoes.js').read_text(encoding='utf-8-sig')
 mutations=(ROOT/'automacao/auditoria_mutacoes.js').read_text(encoding='utf-8-sig')
 engine=(ROOT/'automacao/auditoria_transacao.js').read_text(encoding='utf-8-sig')
 source=(ROOT/'automacao/auditoria_protecao_boot.js').read_text(encoding='utf-8-sig')
 html=re.sub(r'(<meta\b[^>]*charset[^>]*>)\n*',lambda m:m[1]+'\n<script id="pf-audit-decisions">'+decisions+'</script>\n<script id="pf-audit-mutations">'+mutations+'</script>\n<script id="pf-audit-transaction-engine">'+engine+'</script>\n<script id="pf-audit-protection-boot">'+source+'</script>\n',html,count=1,flags=re.I)
 marker='/* pf-audit-preload-guard */'
 prelude=marker+"\n(()=>{const p=window.PFAuditProtection;if(!p)return;p.bindMemory(()=>transacoes,v=>{transacoes=v;});const load=carregarTransacoes;carregarTransacoes=function(...args){p.beforeLoad();const rows=load.apply(this,args);p.afterLoad();return rows;};for(const name of ['salvarLocalStorage','registrarHistorico','enviarParaLixeira','executarRestauracaoBackup','aplicarPacoteNuvem','salvarLancamento','salvarLancamentoRapido','excluirLancamento','restaurarDaLixeira','salvarPacoteNuvem']){const fn=window[name];if(typeof fn==='function')window[name]=function(...args){return p.runEntry(fn,this,args);};}})();\n/* /pf-audit-preload-guard */\n"
 # Function declarations are hoisted within the original core script. Wrap before any statement executes.
 html=re.sub(r'/\* pf-audit-preload-guard \*/[\s\S]*?/\* /pf-audit-preload-guard \*/\n?','',html)
 html=re.sub(r'/\* pf-audit-preload-guard \*/\n\(\(\)=>\{const load=carregarTransacoes;[\s\S]*?\}\)\(\);\n','',html)
 loader=html.find('        function carregarTransacoes(')
 if loader<0:raise ValueError('Carregador original não localizado.')
 tags=list(re.finditer(r'<script\b[^>]*>',html[:loader]));anchor=tags[-1]
 html=html[:anchor.end()]+prelude+html[anchor.end():]
 return html
