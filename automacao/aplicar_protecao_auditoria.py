"""Proteção antes dos scripts; pré-carga sem alterar os corpos financeiros protegidos."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_protecao_auditoria(html):
 if 'id="formLancamento"' not in html:return html
 html=re.sub(r'\n?<script id="pf-audit-protection-boot">[\s\S]*?</script>\n?','',html)
 source=(ROOT/'automacao/auditoria_protecao_boot.js').read_text(encoding='utf-8-sig')
 html=re.sub(r'(<meta\b[^>]*charset[^>]*>)',lambda m:m[1]+'\n<script id="pf-audit-protection-boot">'+source+'</script>\n',html,count=1,flags=re.I)
 marker='/* pf-audit-preload-guard */'
 prelude=marker+"\n(()=>{const load=carregarTransacoes;carregarTransacoes=function(...args){window.PFAuditProtection?.beforeLoad();return load.apply(this,args);};})();\n"
 # Function declarations are hoisted within the original core script. Wrap before any statement executes.
 html=re.sub(r'/\* pf-audit-preload-guard \*/\n\(\(\)=>\{const load=carregarTransacoes;[\s\S]*?\}\)\(\);\n','',html)
 loader=html.find('        function carregarTransacoes(')
 if loader<0:raise ValueError('Carregador original não localizado.')
 tags=list(re.finditer(r'<script\b[^>]*>',html[:loader]));anchor=tags[-1]
 html=html[:anchor.end()]+prelude+html[anchor.end():]
 return html
