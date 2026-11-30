from pathlib import Path
import re,subprocess,unittest,json
ROOT=Path(__file__).resolve().parents[1]
class AssistantResponsesTests(unittest.TestCase):
 def test_indicadores_exportacao_erros_e_limite(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_modulos_incorporados_e_seguranca(self):
  js=(ROOT/'automacao/assistente_respostas.js').read_text('utf8');css=(ROOT/'automacao/assistente_respostas.css').read_text('utf8')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/app).read_text('utf8')
   for tag,id,value in [('script','pf-assistant-responses-script',js),('style','pf-assistant-responses-style',css)]:self.assertEqual(re.findall('<'+tag+' id="'+id+'">([\s\S]*?)</'+tag+'>',s),[value])
   self.assertLess(s.index('<script id="pf-assistant-responses-script">'),s.index('<script id="pf-assistente-local-ui">'))
  for token in ['fetch(','localStorage','indexedDB','innerHTML','PFGemini.query']:self.assertNotIn(token,js)
  for token in ['ia-answer-kpis','focus-visible','max-width:580px','#pfIaMessages .ia-answer-heading p{color:#475569!important}']:self.assertIn(token,css)
 def test_traducoes_e_cota_nao_presumida(self):
  catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for value in ['Copiar resposta','Exportar PDF / Imprimir','Resposta copiada.','Usar cálculo local','Respostas recebidas nesta sessão: {quantidade}. Cota diária utilizada e restante: não informadas pelo servidor.']:
   self.assertIn(json.dumps(value,ensure_ascii=False),catalogue)
