from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_voltar_topo(html):
 # Only complete app pages; never rewrite strings that generate report documents.
 if not re.match(r'\s*<!doctype\s+html',html,re.I) or not re.search(r'<body\b',html,re.I) or not re.search(r'</body>\s*</html>\s*$',html,re.I):return html
 blocks=[]
 if 'id="modalCalculadora"' in html and 'id="modalCalendarioFinanceiro"' in html:
  blocks.extend([('style','ferramentas_auxiliares.css','pf-quick-tools-style'),('script','ferramentas_auxiliares.js','pf-quick-tools-script')])
 for tag,name,ident in blocks+[('style','voltar_topo.css','pf-back-top-style'),('script','voltar_topo.js','pf-back-top-script')]:
  html=re.sub(r'<'+tag+' id="'+ident+r'">[\s\S]*?</'+tag+'>\n?','',html)
  head,tail=html.rsplit('</body>',1)
  html=head+'<'+tag+' id="'+ident+'">'+(ROOT/'automacao'/name).read_text(encoding='utf8')+'</'+tag+'>\n</body>'+tail
 return html
