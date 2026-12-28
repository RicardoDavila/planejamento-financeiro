from pathlib import Path
import unittest,subprocess,re
class FixedIncomeRatesValuesTests(unittest.TestCase):
 def test_taxas_fontes_e_atualizacao_real_do_controlador(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_idiomas_das_taxas_compostas_e_origens(self):
  code="""const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');for(const lang of ['en','es']){const e={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}}};vm.createContext(e);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),e);for(const t of ['Taxa não informada · Indisponível','14% ao ano · Referência consultada','5% ao ano (IPCA histórico) + juro real não informado · Indisponível','Capital livre para investir não cadastrado; zero é uma hipótese editável.','Aporte mensal para investimentos não cadastrado; zero é uma hipótese editável.','Valor personalizado apenas nesta simulação.','Última referência obtida: 27/12/2026, 10:30:00 · Atualização pendente ou incompleta.']){const result=e.window.PFI18n.translate(t);assert.notEqual(result,t,t);assert(!result.includes('ao ano')&&!result.includes('não cadastrado')&&!result.includes('juro real não informado'),result);}}"""
  r=subprocess.run(['node','-e',code,str(Path(__file__).with_name('idiomas.js'))],capture_output=True,text=True,encoding='utf-8');self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_canais_e_contrato(self):
  a=Path(__file__).parent
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/rel).read_text(encoding='utf-8')
   for n,ident in [('renda_fixa.js','pf-fixed-income-script'),('indices_oficiais.js','pf-official-rates-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/n).read_text(encoding='utf-8')])
  s=(a/'renda_fixa.js').read_text(encoding='utf-8');self.assertNotIn('getItem',s);self.assertNotIn('setItem',s);self.assertNotIn('reserve.current',s)
