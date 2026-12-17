from pathlib import Path
import subprocess,unittest,re
class PlanningBackupTests(unittest.TestCase):
 def test_interface_exportar_selecionar_cancelar_restaurar_e_posicao_anterior(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_planejamento_backup_ui.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_backup_integral_restauracao_transacional_e_guardas(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_interface_canonica_e_sem_transporte_financeiro(self):
  root=Path(__file__).resolve().parents[1]
  source=(root/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  for marker in ['data-pa-restore','data-pa-previous','engine.prepare(await file.text())','engine.cancel()','engine.apply()']:self.assertIn(marker,source)
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   text=(root/name).read_text(encoding='utf-8')
   for file,ident in [('planejamento_pessoal_store.js','pf-planning-store-script'),('analise_financeira.js','pf-analysis-page-script')]:
    matches=re.findall('<script id="'+ident+'">([\s\S]*?)</script>',text)
    self.assertEqual(len(matches),1);self.assertEqual(matches[0],(root/'automacao'/file).read_text(encoding='utf-8'))
