from pathlib import Path
import subprocess,unittest,re
class AccumulationReportTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_documento_fontes_cenario_filtros_e_idiomas(self):self.node('test_acumulacao_relatorio.cjs')
 def test_impressao_atual_rascunho_e_privacidade(self):self.node('test_acumulacao_relatorio_ui.cjs')
 def test_fontes_iguais_nos_tres_canais(self):
  a=Path(__file__).resolve().parent
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/rel).read_text(encoding='utf-8')
   for n,ident in [('relatorios_pessoais.js','pf-personal-reports-script'),('analise_financeira.js','pf-analysis-page-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/n).read_text(encoding='utf-8')],rel)
