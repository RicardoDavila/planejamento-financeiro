from pathlib import Path
import unittest,subprocess,re
class FixedIncomeClosingTests(unittest.TestCase):
 def test_resultado_atual_e_calculo_independente(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_impressao_localizada_e_canais(self):
  a=Path(__file__).parent;s=(a/'analise_financeira.js').read_text(encoding='utf-8');self.assertIn('F?.validatePrint?.(root)',s);self.assertIn('[data-pa-section="fixed-income"] thead{display:table-header-group}',s);self.assertIn('[data-pa-section="fixed-income"] tr{break-inside:avoid}',s)
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   h=(a.parent/rel).read_text(encoding='utf-8');self.assertEqual(re.findall('<script id="pf-fixed-income-script">(.*?)</script>',h,re.S),[(a/'renda_fixa.js').read_text(encoding='utf-8')]);self.assertIn('F?.validatePrint?.(root)',h)
 def test_idiomas(self):
  code="""const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');for(const lang of ['en','es']){const e={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}}};vm.createContext(e);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),e);for(const t of ['Simulação calculada em','Calcule a renda fixa com os valores atuais antes de imprimir.'])assert.notEqual(e.window.PFI18n.translate(t),t);}console.log('PASS idiomas111.');"""
  r=subprocess.run(['node','-e',code,str(Path(__file__).with_name('idiomas.js'))],capture_output=True,text=True,encoding='utf-8');self.assertEqual(r.returncode,0,r.stdout+r.stderr)
