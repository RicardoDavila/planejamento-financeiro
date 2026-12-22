from pathlib import Path
import subprocess,unittest,re
class DiagnosisLayoutTests(unittest.TestCase):
 def test_cards_acessos_filtros_e_preservacao(self):
  r=subprocess.run(['node',str(Path(__file__).with_name('test_diagnostico_layout_ui.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_tres_canais_e_questionario_original(self):
  a=Path(__file__).resolve().parent;p=a.parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(p/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira.js','pf-analysis-page-script'),('assistente_planejamento.js','pf-planning-guide-script')]:
    if name=='assistente_planejamento.js':self.assertIn((a/name).read_text(encoding='utf-8'),s,page)
    else:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
  guide=(a/'assistente_planejamento.js').read_text(encoding='utf-8');self.assertIn("'Revisão e confirmação'",guide);self.assertIn('Gemini do cabeçalho permanece disponível separadamente',guide)
