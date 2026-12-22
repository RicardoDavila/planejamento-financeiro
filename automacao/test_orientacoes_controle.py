from pathlib import Path
import re,subprocess,unittest
class SpendingGuidanceTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_dicas_grafico_relatorio_e_totais(self):self.run_node('test_orientacoes_controle.cjs')
 def test_navegacao_filtros_e_atualizacao(self):self.run_node('test_orientacoes_controle_ui.cjs')
 def test_offline_sincronizacao_e_conflito_simulados(self):self.run_node('test_orientacoes_controle_nuvem.cjs')
 def test_fontes_e_controles_nos_tres_canais(self):
  a=Path(__file__).resolve().parent;p=a.parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(p/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira_core.js','pf-analysis-core-script'),('analise_financeira.js','pf-analysis-page-script')]:self.assertEqual(re.findall('<script id="'+ident+'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
