from pathlib import Path
import re,json
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parent
START='/* PF_HTML_MANUALS_BEGIN */'
END='/* PF_HTML_MANUALS_END */'
def retirar_manuais_html(html):
    html=re.sub(re.escape(START)+r'[\s\S]*?'+re.escape(END)+r'\n?','',html)
    return re.sub(r'<style id="pf-html-manuals-style">[\s\S]*?</style>\n?','',html)
def aplicar_manuais_html(html):
    html=retirar_manuais_html(html)
    pattern=r'(<script id="pf-help-menu-logic">)([\s\S]*?)(</script>)'
    matches=list(re.finditer(pattern,html))
    if len(matches)!=1:raise ValueError('Leitor original dos manuais não encontrado uma única vez.')
    m=matches[0];body=m[2];at=body.rfind('})();')
    if at<0:raise ValueError('Escopo do leitor dos manuais não encontrado.')
    manifest=json.loads((ROOT/'manuais_manifesto.json').read_text(encoding='utf-8'))
    js=(ROOT/'manuais_html.js').read_text(encoding='utf-8').replace('__MANIFEST__',json.dumps(manifest,ensure_ascii=False))
    body=body[:at]+START+'\n'+js+'\n'+END+'\n'+body[at:]
    html=html[:m.start()]+m[1]+body+m[3]+html[m.end():]
    class HeadEnd(HTMLParser):
        position=None
        def handle_endtag(self,tag):
            if tag=='head' and self.position is None:self.position=self.getpos()
    parser=HeadEnd();parser.feed(html)
    if parser.position is None:raise ValueError('Head estrutural não encontrado.')
    line,column=parser.position
    at=sum(len(x) for x in html.splitlines(keepends=True)[:line-1])+column
    return html[:at]+'<style id="pf-html-manuals-style">'+(ROOT/'manuais_html.css').read_text(encoding='utf-8')+'</style>\n'+html[at:]
