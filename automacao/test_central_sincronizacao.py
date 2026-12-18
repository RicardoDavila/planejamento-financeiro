from pathlib import Path
import subprocess,unittest,re
ROOT=Path(__file__).resolve().parents[1]
class CentralSyncTests(unittest.TestCase):
 def test_acesso_pc_celular_sem_gravacao_e_com_recuperacao(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_canais_canonicos_e_sem_transporte_paralelo(self):
  source=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  central=source[source.index('function openSynchronization()'):source.index('function personalCards(m)')]
  for forbidden in ['fetch(','.sync(','.change(','.setItem(', 'setInterval(']:self.assertNotIn(forbidden,central)
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   blocks=re.findall('<script id="pf-analysis-page-script">([\s\S]*?)</script>',(ROOT/n).read_text(encoding='utf-8'))
   self.assertEqual(blocks,[source])
