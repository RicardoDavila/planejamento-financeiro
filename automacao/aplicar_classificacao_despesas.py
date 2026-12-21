"""14-B: embed the official read-only criteria in the existing entry forms."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
def aplicar_classificacao_despesas(html):
    if 'id="formLancamento"' not in html:return html
    blocks=[]
    for tag,name,ident in [('style','classificacao_despesas_formulario.css','pf-expense-criteria-style'),('script','classificacao_despesas_formulario.js','pf-expense-criteria-script'),('script','preclassificacao.js','pf-preclassification-script'),('script','classificacao_individual.js','pf-individual-criteria-script')]:
        code=(ROOT/'automacao'/name).read_text(encoding='utf-8-sig')
        if name in ['classificacao_individual.js','preclassificacao.js'] and './isolamento.js' in html:code=code.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
        html=re.sub(r'<'+tag+' id="'+ident+r'">[\s\S]*?</'+tag+r'>\n?','',html)
        blocks.append('<'+tag+' id="'+ident+'">'+code+'</'+tag+'>\n')
    anchor=re.search(r'<script id="pf-quick-date-script">[\s\S]*?</script>\n?',html)
    if not anchor:raise ValueError('Ponto de integração da classificação ausente.')
    return html[:anchor.end()]+''.join(blocks)+html[anchor.end():]
