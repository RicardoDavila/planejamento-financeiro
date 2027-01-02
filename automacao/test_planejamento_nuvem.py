from pathlib import Path
import subprocess,unittest,re
class PlanningCloudTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_duas_copias_conflito_backup_recarga_e_offline(self):self.run_node('test_planejamento_nuvem.cjs')
 def test_transporte_integral_coerencia_e_preservacao(self):self.run_node('test_planejamento_nuvem_transporte.cjs')
 def test_modulos_canonicos_e_controles_existentes(self):
  root=Path(__file__).resolve().parents[1]
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   text=(root/page).read_text(encoding='utf-8')
   for name,ident in [('planejamento_nuvem_core.js','pf-planning-cloud-core'),('planejamento_nuvem.js','pf-planning-cloud-ui')]:
    blocks=re.findall('<script id="'+ident+'">([\s\S]*?)</script>',text);self.assertEqual(len(blocks),1)
    source=(root/'automacao'/name).read_text(encoding='utf-8')
    if page!='index.html':source=source.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
    self.assertEqual(blocks[0].strip(),source.strip())
   for key in ['data-planning-sync','data-planning-resolve','data-reserve-sync']:self.assertIn(key,text)
   self.assertNotIn('data-classification-sync',text)
