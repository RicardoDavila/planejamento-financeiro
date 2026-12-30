"""Prévia de recorrência após os componentes existentes, sem alterar o salvamento normal."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_recorrencia(html):
 if 'id="formLancamento"'not in html:return html
 blocks=[]
 for tag,name,ident in [('style','recorrencia_mensal.css','pf-monthly-repeat-style'),('script','recorrencia_previa.js','pf-monthly-preview'),('script','recorrencia_mensal_core.js','pf-monthly-core'),('script','recorrencia_mensal.js','pf-monthly-ui')]:
  html=re.sub('<'+tag+' id="'+ident+r'">[\s\S]*?</'+tag+'>\n?','',html)
  code=(ROOT/'automacao'/name).read_text(encoding='utf-8')
  if './isolamento.js'in html:code=code.replace('localStorage','pfdLocal')
  blocks.append('<'+tag+' id="'+ident+'">'+code+'</'+tag+'>\n')
 # Os atalhos e Voltar ao topo formam o último bloco do aplicativo.
 anchor=html.find('<style id="pf-quick-tools-style">')
 if anchor<0:anchor=html.find('<style id="pf-back-top-style">')
 if anchor>=0:return html[:anchor]+''.join(blocks)+html[anchor:]
 head,tail=html.rsplit('</body>',1)
 return head+''.join(blocks)+'</body>'+tail
