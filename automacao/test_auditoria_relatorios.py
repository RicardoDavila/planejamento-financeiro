from pathlib import Path
import subprocess,unittest
class RelatoriosAuditoriaTests(unittest.TestCase):
 def test_relatorios_historico_filtros_guardas_e_exportacao(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
