from pathlib import Path
import subprocess,unittest,re
class PlanningConsumerTests(unittest.TestCase):
 def test_ciclo_consumidores_desktop_mobile_revisao_erro_conta(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_usa_rotina_existente_e_fontes_canonicos(self):
  root=Path(__file__).resolve().parents[1];source=(root/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  self.assertEqual(source.count('setInterval(sync,800)'),1);self.assertNotIn('setInterval(refreshPlan',source)
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   text=(root/n).read_text(encoding='utf-8');blocks=re.findall('<script id="pf-analysis-page-script">([\s\S]*?)</script>',text);self.assertEqual(len(blocks),1);self.assertEqual(blocks[0],source)
