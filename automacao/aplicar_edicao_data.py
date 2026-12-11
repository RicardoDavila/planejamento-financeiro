"""Integra somente a célula Dt Pg original, preservando a edição completa e os demais campos."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]


def aplicar_edicao_data(html):
    if 'function atualizarCampoInline(' not in html:return html
    old='''<td class="p-2.5"><input type="date" value="${t.dataPg || ''}" oninput="atualizarCampoInline(${t.id}, 'dataPg', this.value)" class="border border-gray-300 rounded px-1.5 py-1 text-xs bg-white"></td>'''
    previous='''<td class="p-2.5" data-pf-pay-cell="${escaparHtmlMobile(String(t.id))}"><button type="button" class="pf-pay-open" data-pf-pay-id="${escaparHtmlMobile(String(t.id))}" aria-label="Editar data de pagamento"><span data-pf-i18n-skip>${t.dataPg ? escaparHtmlMobile(String(t.dataPg).split('-').reverse().join('/')) : '—'}</span><small>Editar data</small></button></td>'''
    new='''<td class="p-2.5" data-pf-pay-cell="${escaparHtmlMobile(String(t.id))}"><input type="date" class="pf-pay-open" data-pf-pay-id="${escaparHtmlMobile(String(t.id))}" aria-label="Data de pagamento" value="${escaparHtmlMobile(t.dataPg || '')}"><span class="pf-pay-print" data-pf-i18n-skip>${t.dataPg ? escaparHtmlMobile(String(t.dataPg).split('-').reverse().join('/')) : '—'}</span></td>'''
    if html.count(previous)==1:html=html.replace(previous,new,1)
    if 'data-pf-pay-cell=' not in html:
        if html.count(old)!=1:raise ValueError('Célula original Dt Pg não reconhecida; geração bloqueada.')
        html=html.replace(old,new,1)
    elif html.count(new)!=1:raise ValueError('Célula Dt Pg integrada divergente; revisar antes de gerar.')
    distribution='./isolamento.js' in html
    blocks=[]
    for tag,file,ident in [('style','edicao_data_pagamento.css','pf-quick-date-style'),('script','edicao_data_pagamento.js','pf-quick-date-script')]:
        code=(ROOT/'automacao'/file).read_text(encoding='utf-8-sig')
        if distribution:code=code.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
        block='<'+tag+' id="'+ident+'">'+code+'</'+tag+'>\n'
        html=re.sub('<'+tag+' id="'+ident+'">[\s\S]*?</'+tag+'>\n?','',html)
        blocks.append(block)
    anchor=re.search(r'<script id="pf-analysis-page-script">[\s\S]*?</script>\n?',html)
    if not anchor:raise ValueError('Ponto de integração do editor de data ausente.')
    return html[:anchor.end()]+''.join(blocks)+html[anchor.end():]
