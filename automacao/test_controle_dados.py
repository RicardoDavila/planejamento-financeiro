from pathlib import Path
import subprocess,unittest
ROOT=Path(__file__).resolve().parents[1]
class SpendingDataTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(ROOT/'automacao'/name)],capture_output=True,text=True,encoding='utf-8',timeout=90)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_calculos_e_casos_limite(self):self.node('test_controle_dados.cjs')
 def test_interface_detalhes_atualizacao_e_filtros(self):self.node('test_controle_dados_ui.cjs')
