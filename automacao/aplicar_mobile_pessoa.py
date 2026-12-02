from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_mobile_pessoa(html):
 pattern=r'(<script id="pf-mobile-approved-layout">)([\s\S]*?)(</script>)'
 def patch(m):
  s=m[2]
  if '// Extra02:' not in s:
   anchor=" const logo=el('logo');"
   assert anchor in s,'Mobile installation anchor missing'
   s=s.replace(anchor,(ROOT/'automacao/mobile_pessoa.js').read_text(encoding='utf8')+anchor,1)
   s=s.replace("const stateIds=['filtroTipo'","const stateIds=['desktop-person','filtroTipo'",1)
   s=s.replace("id==='filtroRubrica'?'Todas'","['filtroRubrica','desktop-person'].includes(id)?'Todas'")
   s=s.replace("statusFilter='';select.value='';limparFiltros();","statusFilter='';select.value='';personSelect.value='Todas';limparFiltros();")
  s=s.replace("esc(original(id).value)", "esc(id==='desktop-person'?personSelect.options[personSelect.selectedIndex].text:original(id).value)")
  s=re.sub(r' // Extra02:[\s\S]*?(?= const logo=el)',lambda _: (ROOT/'automacao/mobile_pessoa.js').read_text(encoding='utf8'),s,count=1)
  s=s.replace("rows.filter(r=>(!query", "rows.filter(r=>window.PFPersonScope.matches(r)&&(!query")
  return m[1]+s+m[3]
 html=re.sub(pattern,patch,html)
 html=re.sub(r'<style id="pf-mobile-person-style">[\s\S]*?</style>\n?','',html)
 if 'id="pf-mobile-approved-layout"' in html:
  html=html.replace('<script id="pf-mobile-approved-layout">','<style id="pf-mobile-person-style">'+(ROOT/'automacao/mobile_pessoa.css').read_text(encoding='utf8')+'</style>\n<script id="pf-mobile-approved-layout">',1)
 return html
