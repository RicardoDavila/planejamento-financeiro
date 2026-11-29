import unittest,subprocess,re,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class CashForecastTests(unittest.TestCase):
 def test_calculos_cenarios_e_preservacao(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_modulos_e_impressao_nas_tres_variantes(self):
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(ROOT/rel).read_text(encoding='utf8')
   for tag,ident,file in [('script','pf-cash-forecast-script','previsao_financeira.js'),('style','pf-cash-forecast-style','previsao_financeira.css')]:
    self.assertEqual(re.findall('<'+tag+' id="'+ident+'">([\s\S]*?)</'+tag+'>',html),[(ROOT/'automacao'/file).read_text(encoding='utf8')])
   self.assertLess(html.index('id="pf-analysis-core-script"'),html.index('id="pf-cash-forecast-script"'))
   self.assertLess(html.index('id="pf-cash-forecast-script"'),html.index('id="pf-analysis-page-script"'))
  for name,method in [('analise_financeira.js','function print('),('dashboard_pessoal.js','function printDashboard(')]:
   code=(ROOT/'automacao'/name).read_text(encoding='utf8').split(method,1)[1].split('function ',1)[0]
   self.assertIn("$('pf-cash-forecast-style')",code);self.assertIn('.pf-forecast-settings',code)
 def test_privacidade_traducoes_e_escopo(self):
  ui=(ROOT/'automacao/previsao_financeira.js').read_text(encoding='utf8');core=(ROOT/'automacao/analise_financeira_core.js').read_text(encoding='utf8')
  for token in ['fetch(','localStorage.setItem','indexedDB','transacoes.push','supabase.from']:
   self.assertNotIn(token,ui+core)
  catalogue=(ROOT/'automacao/idiomas.js').read_text(encoding='utf8')
  for phrase in re.findall(r"(?:tr|label)\('([^']+)'\)",ui):self.assertIn('"'+phrase+'"',catalogue)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text(encoding='utf8')).values():
   for phrase in notes:self.assertIn('"'+phrase+'"',catalogue)
  code=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf8')
  self.assertIn("from:anchor,to:anchor,basis:'realizado'",code);self.assertIn("+forecastView(m)+detail('cash',m)",code)
  self.assertIn("signature:JSON.stringify([filter,opening])",code)
