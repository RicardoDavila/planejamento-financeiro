from pathlib import Path
import unittest,subprocess,json,hashlib,re
ROOT=Path(__file__).resolve().parents[1]
class AssistantWindowTests(unittest.TestCase):
 def test_navegacao_dimensoes_e_preservacao_dos_nos(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_integracao_temas_scroll_e_traducoes(self):
  js=(ROOT/'automacao/assistente_janela.js').read_text('utf8');css=(ROOT/'automacao/assistente_janela.css').read_text('utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/app).read_text('utf8')
   for tag,id,text in [('script','pf-assistant-window-script',js),('style','pf-assistant-window-style',css)]:self.assertEqual(re.findall('<'+tag+' id="'+id+'">([\s\S]*?)</'+tag+'>',s),[text])
  for text in ['Maximizar assistente','Restaurar assistente','Área de consultas e respostas']:self.assertTrue(json.dumps(text,ensure_ascii=False) in catalogue,text)
  for token in ['fetch(','localStorage','indexedDB','PFGemini','innerHTML','replaceChildren','form.submit']:self.assertNotIn(token,js)
  for token in ['minmax(0,1fr)','min-height:0','overflow-y:auto','data-short=true','safe-area-inset-bottom','safe-area-inset-left']:self.assertIn(token,css)
 def test_nucleo_consultas_envio_e_consentimento_originais(self):
  baseline=json.loads((ROOT/'automacao/assistente_janela_preservacao.json').read_text('utf8'))
  for app,blocks in baseline.items():
   s=(ROOT/app).read_text('utf8')
   for id,digest in blocks.items():self.assertEqual(hashlib.sha256(re.search('<script id="'+id+'">([\s\S]*?)</script>',s)[1].encode()).hexdigest(),digest,(app,id))
