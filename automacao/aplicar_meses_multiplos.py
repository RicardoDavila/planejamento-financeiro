from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_meses_multiplos(html):
 anchors=['<script id="pf-desktop-clean-layout">','<script id="pf-desktop-approved-v413">','<script id="pf-dashboard-personal-script">']
 anchor=next((a for a in anchors if a in html),None)
 if not anchor:return html
 ident='pf-month-selection-script'
 html=re.sub(r'<script id="'+ident+r'">[\s\S]*?</script>\n?','',html)
 html=html.replace(anchor,'<script id="'+ident+'">'+(ROOT/'automacao/meses_multiplos.js').read_text(encoding='utf8')+'</script>\n'+anchor,1)
 # Narrow bridges into the existing native date filters, retaining every original condition.
 old='(opcoes.ignorarPeriodo || matchData)'
 unsafe="(opcoes.ignorarPeriodo || matchData && (window.PFMonthSelection?.nativeContains('filtroDataInicio',t.vencimento)??true))"
 new="(opcoes.ignorarPeriodo || matchData && (typeof window==='undefined'||(window.PFMonthSelection?.nativeContains('filtroDataInicio',t.vencimento)??true)))"
 html=html.replace(unsafe,new).replace(old,new)
 clear="window.PFMonthSelection?.clearNative('filtroDataInicio');"
 guarded="if(typeof window!=='undefined')"+clear
 for pattern in [r'function aplicarFiltroRapido\((\w+)\)\s*\{',r'function limparFiltros\(\)\s*\{']:
  full='('+pattern+')'+'(?:'+re.escape(guarded)+'|'+re.escape(clear)+')?'
  html=re.sub(full,lambda m:m[1]+guarded,html)
 old="function gRead(){return Object.fromEntries(Object.entries(gIds).map(([k,id])=>[k,$(id).value.trim()]));}"
 new="function gRead(){return {...Object.fromEntries(Object.entries(gIds).map(([k,id])=>[k,$(id).value.trim()])),months:window.PFMonthSelection?.nativeFilter('gFrom').months};}"
 html=html.replace(old,new)
 html=html.replace("function gFill(f){Object.entries(gIds).forEach(([k,id])=>$(id).value=f[k]??'');}","function gFill(f){Object.entries(gIds).forEach(([k,id])=>$(id).value=f[k]??'');window.PFMonthSelection?.setNative('gFrom','gTo',f);}")
 html=html.replace("range=all.filter(t=>t.vencimento>=f.from&&t.vencimento<=f.to)","range=all.filter(t=>t.vencimento>=f.from&&t.vencimento<=f.to&&(window.PFMonthSelection?.contains(f,t.vencimento)??true))")
 html=html.replace("(!t.vencimento||t.vencimento>=f.from&&t.vencimento<=f.to)&&(!t.vencimento||C.cents(t)===0)","(!t.vencimento||t.vencimento>=f.from&&t.vencimento<=f.to&&(window.PFMonthSelection?.contains(f,t.vencimento)??true))&&(!t.vencimento||C.cents(t)===0)")
 html=html.replace("!['from','to'].includes(k)&&v!==''","!['from','to','months'].includes(k)&&v!==''")
 # Native graphics export already prints gFiltersText; include selected months there too.
 old="function gFiltersText(){return br(gApplied.from)+' a '+br(gApplied.to)"
 new="function gFiltersText(){return (Array.isArray(gApplied.months)?'Meses selecionados: '+gApplied.months.join(' · ')+' · ':'')+br(gApplied.from)+' a '+br(gApplied.to)"
 html=html.replace(old,new)
 ident='pf-month-selection-style';html=re.sub(r'<style id="'+ident+r'">[\s\S]*?</style>\n?','',html)
 head,tail=html.rsplit('</body>',1)
 return head+'<style id="'+ident+'">'+(ROOT/'automacao/meses_multiplos.css').read_text(encoding='utf8')+'</style>\n</body>'+tail
