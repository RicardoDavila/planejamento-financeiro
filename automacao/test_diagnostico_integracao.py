from pathlib import Path
import subprocess,unittest,re
class DiagnosisIntegrationTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_filtros_reserva_e_capacidade(self):self.run_node('test_diagnostico_integracao.cjs')
 def test_interface_atualizacao_e_ausencia_de_gravacao(self):self.run_node('test_diagnostico_integracao_ui.cjs')
 def test_transporte_offline_e_atualizacao_simulados(self):self.run_node('test_diagnostico_integracao_nuvem.cjs')
 def test_fontes_nos_tres_canais(self):
  a=Path(__file__).resolve().parent;p=a.parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(p/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira_core.js','pf-analysis-core-script'),('analise_financeira.js','pf-analysis-page-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
