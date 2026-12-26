from pathlib import Path
import subprocess,unittest,re
class DiagnosisGuidanceTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_prioridades_fontes_ausencia_zero_e_filtros(self):self.run_node('test_diagnostico_orientacoes.cjs')
 def test_personalizacao_no_questionario_original(self):self.run_node('test_diagnostico_personalizacao.cjs')
 def test_interface_atalhos_e_privacidade(self):self.run_node('test_diagnostico_orientacoes_ui.cjs')
 def test_fontes_iguais_nos_tres_canais(self):
  a=Path(__file__).resolve().parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira_core.js','pf-analysis-core-script'),('analise_financeira.js','pf-analysis-page-script'),('assistente_planejamento.js','pf-planning-guide-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
