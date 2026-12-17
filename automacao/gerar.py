from aplicar_gate_auditoria import aplicar_gate_auditoria
from aplicar_protecao_auditoria import aplicar_protecao_auditoria
from aplicar_manuais_html import aplicar_manuais_html, retirar_manuais_html
from aplicar_dashboard import aplicar_dashboard, aplicar_botoes, aplicar_segunda_tela_boot
"""Gera as duas versões públicas sem ler bancos, sessões ou senhas de usuários."""
from correcao_distribuicao import corrigir_distribuicao
from correcao_sincronizacao import corrigir_sincronizacao
from correcao_atualizacoes import corrigir_atualizacoes
from notas_publicacao import carregar_notas
from aplicar_idiomas import aplicar_idiomas
from aplicar_moedas import aplicar_moedas
from aplicar_modo_claro import aplicar_modo_claro
from aplicar_dimensoes import aplicar_dimensoes
from aplicar_notas_pessoais import aplicar_notas_pessoais
from verificar_recursos_aprovados import validate_tree
from correcao_rodape import corrigir_rodape
import argparse, hashlib, json, os, pathlib, re, shutil, subprocess, tempfile
from html.parser import HTMLParser
ROOT = pathlib.Path(__file__).resolve().parents[1]

def versao_publicacao():
    """Versão declarada do projeto; não depende da contagem de execuções do GitHub."""
    value = json.loads(read(ROOT/'automacao/versao_publicacao.json')).get('version')
    if not isinstance(value,str) or not re.fullmatch(r'V[0-9]+(?:\.[0-9]+){2}',value):
        raise ValueError('Informe uma versão válida em automacao/versao_publicacao.json.')
    return value

def normalize(text):
    text = text.replace('\r\n', '\n').lstrip('\ufeff')
    text = text.replace('localStorage', 'pfdLocal').replace('sessionStorage', 'pfdSession')
    text = re.sub(r"const CURRENT_VERSION='V[0-9.]+';", "const CURRENT_VERSION='__PF_VERSION__';", text)
    return re.sub(r'<!-- Distribuição V[0-9.]+:.*?-->', '<!-- Distribuição: versão gerada automaticamente. -->', text)

def read(path):
    return path.read_text(encoding='utf-8-sig')

def validate_distribution_entry(html):
    class Entry(HTMLParser):
        def __init__(self):
            super().__init__(); self.ids={}; self.scripts=[]
        def handle_starttag(self,tag,attrs):
            attrs=dict(attrs)
            if attrs.get('id'): self.ids[attrs['id']]=(tag,attrs)
            if tag=='script': self.scripts.append(attrs.get('src','').split('?')[0])
    entry=Entry(); entry.feed(html)
    if 'telaProtecaoAcesso' in entry.ids or 'authSetupView' in entry.ids:
        raise ValueError('Publicação bloqueada: distribuicao/index.html contém a versão pessoal. Restaure a tela de entrada com e-mail e senha; o index.html pessoal pertence à raiz.')
    for field,tag,kind in [('pfdForm','form',None),('pfdEmail','input','email'),('pfdPassword','input','password')]:
        actual,attrs=entry.ids.get(field,('',{}))
        if actual!=tag or (kind and attrs.get('type')!=kind):
            raise ValueError('Publicação bloqueada: tela de entrada da distribuição inválida; falta '+field+'.')
    if './conta.js' not in entry.scripts and 'conta.js' not in entry.scripts:
        raise ValueError('Publicação bloqueada: a tela de entrada da distribuição não carrega conta.js.')

def generate(source, config, version):
    source=retirar_manuais_html(source)
    source = normalize(aplicar_dashboard(aplicar_notas_pessoais(aplicar_dimensoes(aplicar_modo_claro(aplicar_moedas(aplicar_idiomas(source)))))))
    # Reaplicada após os patches, como os demais ativos do cabeçalho.
    source=re.sub(r'\n?<script id="pf-audit-decisions">[\s\S]*?</script>\n?','',source)
    source=re.sub(r'\n?<script id="pf-audit-mutations">[\s\S]*?</script>\n?','',source)
    source=re.sub(r'\n?<script id="pf-audit-transaction-engine">[\s\S]*?</script>\n?','',source)
    source=re.sub(r'\n?<script id="pf-audit-protection-boot">[\s\S]*?</script>\n*','\n',source)
    # A adaptação de acesso confere o head histórico byte a byte. A transição
    # visual é reaplicada após os patches, sem alterar ou dispensar essas guardas.
    for tag,ident in [('script','pf-second-screen-boot-script'),('style','pf-second-screen-boot-style'),('script','pf-chart-percent-script'),('style','pf-chart-percent-style')]:
        source=re.sub(r'<'+tag+r' id="'+ident+r'">[\s\S]*?</'+tag+'>\n?','',source)
    source=re.sub(r'(<meta\b[^>]*charset[^>]*>)\n*',r'\1\n',source,count=1,flags=re.I)
    if not re.search(r'const dadosPadraoCompletos\s*=\s*\[\s*\]\s*;', source):
        raise ValueError('Publicação bloqueada: a base embutida precisa estar vazia. Não publique lançamentos pessoais no HTML.')
    for region in config['protectedRegions']:
        start = source.find(region['start'])
        end = source.find(region['end'], start)
        if start < 0 or end < 0 or hashlib.sha256(source[start:end].encode()).hexdigest() != region['sha256']:
            raise ValueError('Publicação bloqueada: mudou a região protegida '+region['start'].strip()+'. Revise a adaptação de acesso/dados antes de publicar.')
    patches = config['patches']
    for patch in patches:
        if source.count(patch['context']) != 1:
            raise ValueError('Publicação bloqueada: conflito no adaptador próximo da linha '+str(patch['line'])+'. A versão publicada será mantida.')
    for patch in patches:
        source = source.replace(patch['context'], patch['replacement'], 1)
    source = corrigir_distribuicao(source)
    source = corrigir_sincronizacao(source, distribuicao=True)
    source = corrigir_atualizacoes(source, distribuicao=True)
    source = corrigir_rodape(source)
    source = source.replace('__PF_VERSION__', version)
    source=aplicar_protecao_auditoria(source)
    # Exceção limitada ao bootstrap canônico: IO nativo privado do diário, limitado ao escopo financeiro validado.
    boot=re.search(r'<script id="pf-audit-protection-boot">([\s\S]*?)</script>',source)
    expected_boot=read(ROOT/'automacao/auditoria_protecao_boot.js')
    if not boot or boot[1]!=expected_boot:raise ValueError('Proteção inicial canônica ausente ou alterada.')
    storage_checked=source[:boot.start()]+source[boot.end():]
    if re.search(r'\b(?:localStorage|sessionStorage)\b', storage_checked):
        raise ValueError('Publicação bloqueada: acesso direto ao armazenamento no painel distribuído.')
    for required in ['<script src="./isolamento.js"></script>', 'window.parent.pfdConfirmPassword(senha)', 'window.parent.pfdUser', 'pfdLocal.getItem', 'user_id=eq.', "setTimeout(() => { if(typeof window.pfCheckUpdates"]:
        if required not in source:
            raise ValueError('Verificação de distribuição falhou: '+required)
    return aplicar_manuais_html(aplicar_segunda_tela_boot(source))

class InlineScripts(HTMLParser):
    def __init__(self):
        super().__init__(); self.scripts=[]; self.current=None
    def handle_starttag(self, tag, attrs):
        if tag=='script':
            attrs=dict(attrs)
            self.current=[] if not attrs.get('src') and attrs.get('type','') not in ['application/json','application/ld+json'] else None
    def handle_data(self,data):
        if self.current is not None: self.current.append(data)
    def handle_endtag(self,tag):
        if tag=='script' and self.current is not None:
            self.scripts.append(''.join(self.current)); self.current=None

def check_scripts(html, directory):
    parser=InlineScripts(); parser.feed(html)
    data={'inline':parser.scripts, 'files':[str(directory/name) for name in ['conta.js','isolamento.js','service-worker.js']]}
    command="const fs=require('fs'),vm=require('vm');const x=JSON.parse(fs.readFileSync(0,'utf8'));for(const [i,s] of x.inline.entries())new vm.Script(s,{filename:'app-inline-'+i});for(const p of x.files)new vm.Script(fs.readFileSync(p,'utf8'),{filename:p});"
    subprocess.run(['node','-e',command],input=json.dumps(data),text=True,check=True)

def build(output, version):
    if not re.fullmatch(r'V\d+\.\d+\.\d+',version): raise ValueError('Versão inválida.')
    validate_distribution_entry(read(ROOT/'distribuicao/index.html'))
    config=json.loads(read(ROOT/'automacao/adaptacoes.json'))
    for name,expected in config['protectedFiles'].items():
        if hashlib.sha256(read(ROOT/'distribuicao'/name).replace('\r\n','\n').encode()).hexdigest()!=expected:
            raise ValueError('Arquivo de acesso alterado: '+name+'. Revise as verificações antes de publicar.')
    app=generate(read(ROOT/'index.html'), config, version)
    notes=carregar_notas(ROOT)
    with tempfile.TemporaryDirectory() as temporary:
        staging=pathlib.Path(temporary)/'site'; staging.mkdir()
        for name in ['index.html','graficos.html','version.json','manifest.webmanifest','service-worker.js','sw.js','icon-192.png','icon-512.png']:
            path=ROOT/name
            if path.exists(): shutil.copy2(path,staging/name)
        pessoal=aplicar_notas_pessoais(aplicar_dimensoes(aplicar_modo_claro(corrigir_rodape(corrigir_atualizacoes(corrigir_sincronizacao(aplicar_moedas(aplicar_idiomas(read(ROOT/'index.html')))))))))
        pessoal=re.sub(r"const CURRENT_VERSION='V[0-9.]+';","const CURRENT_VERSION='"+version+"';",pessoal)
        (staging/'index.html').write_text(aplicar_manuais_html(aplicar_dashboard(pessoal)),encoding='utf-8')
        (staging/'version.json').write_text(json.dumps({'version':version,'name':version,'channel':'pessoal','notes':notes['pessoal']},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        for worker_name in ['service-worker.js','sw.js']:
            worker_path=staging/worker_name
            if worker_path.exists():
                worker_path.write_text(aplicar_gate_auditoria(re.sub(r'planejamento-financeiro-v[0-9-]+', 'planejamento-financeiro-'+version.lower().replace('.','-'),read(worker_path))),encoding='utf-8')
        if (ROOT/'CNAME').exists(): shutil.copy2(ROOT/'CNAME',staging/'CNAME')
        (staging/'.nojekyll').write_text('')
        dist=staging/'distribuicao';dist.mkdir()
        for name in ['index.html','graficos.html','conta.js','isolamento.js','manifest.webmanifest','service-worker.js','icon-192.png','icon-512.png']:
            shutil.copy2(ROOT/'distribuicao'/name,dist/name)
        (dist/'app.html').write_text(app,encoding='utf-8')
        index=re.sub(r'Versão de distribuição V[0-9.]+', 'Versão de distribuição '+version, aplicar_idiomas(read(dist/'index.html'),container=True))
        (dist/'index.html').write_text(index,encoding='utf-8')
        worker=re.sub(r"const CACHE='pf-distribuicao-v[^']+';", "const CACHE='pf-distribuicao-"+version.lower().replace('.','-')+"';", read(dist/'service-worker.js'))
        (dist/'service-worker.js').write_text(aplicar_gate_auditoria(worker),encoding='utf-8')
        (dist/'version.json').write_text(json.dumps({'version':version,'name':version,'channel':'distribuicao','notes':notes['distribuicao']},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        check_scripts(app,dist)
        check_scripts(pessoal,dist)
        for charts_path in [staging/'graficos.html',dist/'graficos.html']:
            charts_path.write_text(aplicar_idiomas(read(charts_path),graficos=True),encoding='utf-8')
        check_scripts(read(staging/'graficos.html'),dist)
        # Publica somente os arquivos estáticos conhecidos da cópia opcional.
        gemini_source=ROOT/'teste-gemini'
        if gemini_source.exists():
            validate_distribution_entry(read(gemini_source/'index.html'))
            gemini_target=staging/'teste-gemini';gemini_target.mkdir()
            for name in ['index.html','graficos.html','app.html','conta.js','isolamento.js','teste-guard.js','demonstracao.html','preview-celular.html','icon-192.png','icon-512.png']:
                shutil.copy2(gemini_source/name,gemini_target/name)
            (gemini_target/'index.html').write_text(aplicar_idiomas(read(gemini_target/'index.html'),container=True),encoding='utf-8')
            (gemini_target/'app.html').write_text(aplicar_dashboard(aplicar_notas_pessoais(aplicar_dimensoes(aplicar_modo_claro(aplicar_moedas(aplicar_idiomas(read(gemini_target/'app.html'))))))),encoding='utf-8')
            (gemini_target/'app.html').write_text(re.sub(r"const CURRENT_VERSION='V[0-9.]+';","const CURRENT_VERSION='"+version+"';",read(gemini_target/'app.html')),encoding='utf-8')
            (gemini_target/'graficos.html').write_text(aplicar_idiomas(read(gemini_target/'graficos.html'),graficos=True),encoding='utf-8')
            check_scripts(read(gemini_target/'app.html'),dist)

        if gemini_source.exists():
            gp=gemini_target/'app.html'
            gp.write_text(aplicar_manuais_html(read(gp)),encoding='utf-8')

        # Do not replace the published site if an approved feature disappeared.
        # A aparência de botões inclui as páginas de entrada e HTMLs auxiliares.
        for page in staging.rglob('*.html'):
            page.write_text(aplicar_botoes(read(page)),encoding='utf-8')
        validate_tree(staging)
        # Nada é alterado no repositório nem em armazenamento do navegador.
        if output.exists() and any(output.iterdir()): raise ValueError('Escolha uma pasta de saída vazia.')
        shutil.copytree(staging,output,dirs_exist_ok=True)
    print('Geração concluída: '+version+' em '+str(output))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--output',type=pathlib.Path,default=ROOT/'build/site')
    parser.add_argument('--version',default=versao_publicacao())
    args=parser.parse_args()
    build(args.output,args.version)
