from pathlib import Path
import subprocess,unittest,re
class DiagnosisReportTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_documento_fontes_filtros_ausencia_zero_e_immutabilidade(self):self.run_node('test_diagnostico_relatorios.cjs')
 def test_idiomas_valores_e_privacidade(self):self.run_node('test_diagnostico_relatorios_idiomas.cjs')
 def test_exportacao_real_desktop_mobile_e_sessao(self):self.run_node('test_diagnostico_relatorios_ui.cjs')
 def test_fontes_iguais_canais_e_retorno_topo_preservado(self):
  a=Path(__file__).resolve().parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira_core.js','pf-analysis-core-script'),('analise_financeira.js','pf-analysis-page-script'),('relatorios_pessoais.js','pf-personal-reports-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
   self.assertEqual(s.count('id="pf-back-top-script"'),1)
