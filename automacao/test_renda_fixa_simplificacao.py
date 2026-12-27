from pathlib import Path
import unittest,subprocess,re
class FixedIncomeSimplificationTests(unittest.TestCase):
 def node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_sem_confirmacao_e_validacoes(self):self.node('test_renda_fixa_simplificacao.cjs')
 def test_cards_resultado_invalido_e_reset(self):self.node('test_renda_fixa_simplificacao_ui.cjs')
 def test_tres_canais_e_impressao(self):
  a=Path(__file__).resolve().parent
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/rel).read_text(encoding='utf-8')
   for n,ident in [('renda_fixa.js','pf-fixed-income-script'),('indices_oficiais.js','pf-official-rates-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/n).read_text(encoding='utf-8')],rel)
  self.node('test_renda_fixa_impressao.cjs')
 def test_idiomas(self):
  a=Path(__file__).parent;code="""const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');for(const lang of ['en','es']){const e={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}}};vm.createContext(e);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),e);for(const t of ['Ajustar taxas','Atualizar taxas','Resultado da simulação','Informações sobre os cálculos','Taxas anuais usadas','Valores ou taxas alterados. Clique em Calcular para atualizar o resultado.'])assert.notEqual(e.window.PFI18n.translate(t),t);}console.log('PASS idiomas renda fixa.');"""
  r=subprocess.run(['node','-e',code,str(a/'idiomas.js')],capture_output=True,text=True,encoding='utf-8');self.assertEqual(r.returncode,0,r.stdout+r.stderr)
