from pathlib import Path
import subprocess,unittest,re
ROOT=Path(__file__).resolve().parents[1]
class ContextFormsTests(unittest.TestCase):
 def test_sete_destinos_sem_duplicacao_ou_gravacao_pc_mobile(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_canonicos_nos_tres_canais(self):
  source=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   blocks=re.findall('<script id="pf-analysis-page-script">([\s\S]*?)</script>',(ROOT/n).read_text(encoding='utf-8'))
   self.assertEqual(blocks,[source])
