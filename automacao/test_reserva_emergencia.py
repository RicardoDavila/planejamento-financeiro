import subprocess,tempfile,unittest
from pathlib import Path
import gerar
class ReservaEmergenciaTests(unittest.TestCase):
 def test_canais_gerados_e_dashboard(self):
  with tempfile.TemporaryDirectory() as target:
   gerar.build(Path(target),'V5.1.57')
   subprocess.run(['node',str(gerar.ROOT/'automacao/test_reserva_emergencia.cjs'),target],check=True)
