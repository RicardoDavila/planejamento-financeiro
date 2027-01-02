from pathlib import Path
import unittest,subprocess,re
ROOT=Path(__file__).resolve().parents[1]
class MonthlyRepeatTests(unittest.TestCase):
 def test_formulario_duplo_envio_permissao_e_salvamento_normal(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_recorrencia_formulario.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_previa_prazos_ajustes_selecao_cancelamento(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_recorrencia_previa.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_motor_protegido_falhas_conflito_e_recarga(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=120)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_canais_integracao_estavel_e_namespace(self):
  from aplicar_recorrencia import aplicar_recorrencia
  for n in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(ROOT/n).read_text(encoding='utf-8');self.assertEqual(aplicar_recorrencia(s),s)
   for ident in ('pf-monthly-preview','pf-monthly-core','pf-monthly-ui','desktop-edit-recurring'):
    self.assertNotIn('id="'+ident+'"',s)
   self.assertEqual(re.findall(r'<script id="pf-entry-guard">([\s\S]*?)</script>',s),[(ROOT/'automacao/cadastro_simples.js').read_text(encoding='utf-8')])
