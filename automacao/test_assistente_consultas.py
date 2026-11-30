from pathlib import Path
import re,subprocess,unittest,json
ROOT=Path(__file__).resolve().parents[1]
class AssistantQueriesTests(unittest.TestCase):
 def test_consultas_numeros_periodos_e_fluxo(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_integracao_grade_unica_e_modulos(self):
  js=(ROOT/'automacao/assistente_consultas.js').read_text('utf8');css=(ROOT/'automacao/assistente_consultas.css').read_text('utf8')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/app).read_text('utf8')
   for tag,id,value in [('script','pf-assistant-queries-script',js),('style','pf-assistant-queries-style',css)]:self.assertEqual(re.findall('<'+tag+' id="'+id+'">([\s\S]*?)</'+tag+'>',s),[value])
   self.assertLess(s.index('<script id="pf-assistant-queries-script">'),s.index('<script id="pf-assistente-local-ui">'))
   ui=re.search('<script id="pf-assistente-local-ui">([\s\S]*?)</script>',s)[1]
   self.assertEqual(ui.count('id="pfIaQuickGrid"'),1);self.assertNotIn('ia-examples',ui);self.assertIn('referencePeriod(reference.question,reference.month)',ui)
  for token in ['fetch(','localStorage','indexedDB','innerHTML','PFGemini.query']:self.assertNotIn(token,js)
  for token in ['repeat(3,minmax(0,1fr))','repeat(2,minmax(0,1fr))','focus-visible','max-width:420px']:self.assertIn(token,css)
 def test_traducoes_das_consultas_e_respostas(self):
  catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for text in ['Consultas rápidas locais','Consultas rápidas com Gemini','Maiores despesas','Mostre as variações por rubrica','Quais meses tiveram saldo negativo?','Mostre a evolução anual','Simule uma redução de 10% nas despesas do período','Período analisado: {periodo}.']:
   self.assertIn(json.dumps(text,ensure_ascii=False),catalogue)
  self.assertIn('PFAssistantQueries?.recognizes?.(question)',catalogue)
