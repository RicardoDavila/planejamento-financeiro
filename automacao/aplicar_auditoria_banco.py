from aplicar_protecao_auditoria import aplicar_protecao_auditoria
"""04-A2: shared read-only audit assets and the eighth original Security action."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]

def aplicar_auditoria_banco(html):
    if 'id="formLancamento"' not in html:return html
    button='<button type="button" id="pf-bank-audit-open" class="botao-acao" onclick="abrirAuditoriaBanco()" title="Analisar sem alterar lançamentos."><i class="fa-solid fa-list-check"></i>Auditoria do banco</button>'
    if 'id="pf-bank-audit-open"' not in html:
        anchor=re.search(r'<button type="button" class="botao-acao" onclick="verificarEabrirSegurancaAcesso\(event\)"[^>]*>[\s\S]*?</button>',html)
        if not anchor:raise ValueError('Ação original de Segurança não localizada para a auditoria.')
        html=html[:anchor.end()]+'\n'+button+html[anchor.end():]
    if html.count('id="pf-bank-audit-open"')!=1:raise ValueError('Ação de auditoria duplicada.')
    start=html.find('        function abrirSegurancaBanco(');end=html.find('        function fecharSegurancaBanco(',start)
    if start<0 or end<0:raise ValueError('Renderizador original de lixeira/histórico ausente.')
    block=html[start:end]
    for old,new in [('${h.item.id}','${escaparHtml(h.item.id)}'),("${h.item.descricao || ''}","${escaparHtml(h.item.descricao || '')}"),('${h.acao}','${escaparHtml(h.acao)}'),('${h.id}','${escaparHtml(h.id)}'),('${h.detalhes}','${escaparHtml(h.detalhes)}'),('onclick="recuperarDaLixeira(${i})"', 'onclick="recuperarDaLixeira(${i},${escaparHtml(JSON.stringify(h.auditoriaOperacao || \'\'))})"')]:
        block=block.replace(old,new)
    html=html[:start]+block+html[end:]
    blocks=[]
    for tag,name,ident in [('style','auditoria_banco.css','pf-bank-audit-style'),('script','auditoria_banco_core.js','pf-bank-audit-core'),('script','auditoria_nuvem.js','pf-bank-audit-cloud'),('script','auditoria_banco.js','pf-bank-audit-ui')]:
        code=(ROOT/'automacao'/name).read_text(encoding='utf-8-sig')
        if name=='auditoria_banco.js' and './isolamento.js' in html:code=code.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
        html=re.sub(r'<'+tag+' id="'+ident+r'">[\s\S]*?</'+tag+r'>\n?','',html)
        blocks.append('<'+tag+' id="'+ident+'">'+code+'</'+tag+'>\n')
    anchor=re.search(r'<script id="pf-individual-criteria-script">[\s\S]*?</script>\n?',html)
    if not anchor:raise ValueError('Ponto de integração dos ativos da auditoria não localizado.')
    return aplicar_protecao_auditoria(html[:anchor.end()]+''.join(blocks)+html[anchor.end():])
