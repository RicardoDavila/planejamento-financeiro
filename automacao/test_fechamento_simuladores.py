from pathlib import Path
import subprocess,unittest
class SimulatorIntegrationClosingTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_calculos_relatorios_e_isolamento(self):self.run_node('test_fechamento_simuladores.cjs')
 def test_fluxo_cruzado_pc_celular_e_atualizacao(self):self.run_node('test_fechamento_simuladores_ui.cjs')
