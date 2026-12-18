from pathlib import Path
import subprocess,unittest,re
ROOT=Path(__file__).resolve().parents[1]
class EconomyTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(ROOT/'automacao'/name)],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_calculos_filtros_comparacao_ausencia_e_nao_gravacao(self):self.run_node('test_economia.cjs')
 def test_cinco_secoes_drilldown_percentual_e_cenarios_pc_mobile(self):self.run_node('test_economia_ui.cjs')
 def test_fontes_e_relatorio_canonicos(self):
  for file,ident in [('analise_financeira.js','pf-analysis-page-script'),('analise_financeira_core.js','pf-analysis-core-script')]:
   source=(ROOT/'automacao'/file).read_text(encoding='utf-8')
   for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
    self.assertEqual(re.findall('<script id="'+ident+'">([\s\S]*?)</script>',(ROOT/name).read_text(encoding='utf-8')),[source])
  ui=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  self.assertIn("copy.querySelectorAll('[data-pa-inner-panel^=\"economy:\"]').forEach(n=>n.hidden=false)",ui)
  self.assertIn("copy.querySelectorAll('#pa-economy-percent').forEach(n=>n.remove())",ui)
  self.assertIn('economyPercent=10;economyDrill=null;',ui)
