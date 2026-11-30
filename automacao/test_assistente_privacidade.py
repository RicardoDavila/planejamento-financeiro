from pathlib import Path
import unittest,subprocess,re,json
ROOT=Path(__file__).resolve().parents[1]
class AssistantPrivacyTests(unittest.TestCase):
 def test_consentimento_revogacao_e_races_nas_tres_variantes(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_integracao_css_e_rotulos(self):
  css=(ROOT/'automacao/assistente_privacidade.css').read_text('utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text('utf8')
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/app).read_text('utf8');self.assertEqual(re.findall(r'<style id="pf-assistant-privacy-style">([\s\S]*?)</style>',s),[css]);self.assertEqual(s.count('id="pfIaAccept"'),1)
   for label in ['Gemini autorizado','Gemini não autorizado','Privacidade e limites','Revogar autorização']:self.assertTrue(json.dumps(label,ensure_ascii=False) in catalogue,label)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text('utf8')).values():
   for note in notes:self.assertTrue(json.dumps(note,ensure_ascii=False) in catalogue,note)
