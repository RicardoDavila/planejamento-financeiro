from pathlib import Path
import re,subprocess,unittest
ROOT=Path(__file__).resolve().parents[1]
class SpendingControlLayoutTests(unittest.TestCase):
 def test_seis_destinos_e_formulario_preservados(self):
  r=subprocess.run(['node',str(ROOT/'automacao/test_controle_gastos_ui.cjs')],capture_output=True,text=True,encoding='utf-8',timeout=90)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fonte_unica_e_classes_existentes(self):
  source=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   self.assertEqual(re.findall('<script id="pf-analysis-page-script">([\s\S]*?)</script>',(ROOT/name).read_text(encoding='utf-8')),[source])
  fragment=source[source.index('function budgetSection('):source.index('function budgetComparison(')]
  self.assertNotRegex(fragment,r'localStorage|\.change\(|\.replace\(|fetch\(|setInterval')
  self.assertIn("innerCards('budget',items)",fragment)
