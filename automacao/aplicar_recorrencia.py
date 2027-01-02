"""Substitui a repetição pelo aviso de possível duplicidade."""
import re
from pathlib import Path

def aplicar_recorrencia(html):
    if 'id="formLancamento"' not in html:return html
    for ident in ('pf-monthly-repeat-style','pf-monthly-preview','pf-monthly-core','pf-monthly-ui','pf-entry-guard'):
        html=re.sub(r'<(script|style) id="'+ident+r'">[\s\S]*?</\1>\n?', '', html)
    code=Path(__file__).with_name('cadastro_simples.js').read_text(encoding='utf-8')
    anchor=html.find('<style id="pf-quick-tools-style">')
    if anchor<0:anchor=html.index("</body>")
    return html[:anchor]+'<script id="pf-entry-guard">'+code+'</script>\n'+html[anchor:]
