from pathlib import Path
import unittest,subprocess
class AccumulationScenarioTests(unittest.TestCase):
 def node(self,file):
  r=subprocess.run(['node',str(Path(__file__).with_name(file))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_e_meta_independente(self):self.node('test_cenario_acumulacao.cjs')
 def test_interface_recalculo_origem_e_isolamento(self):self.node('test_cenario_acumulacao_ui.cjs')
 def test_idiomas(self):
  a=Path(__file__).parent;code="""const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');for(const lang of ['en','es']){const e={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}}};vm.createContext(e);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),e);for(const t of ['Quanto já tenho guardado? (R$)','Quanto quero guardar por mês? (R$)','Restaurar valores do planejamento','Usar economia potencial do Card 01','Opções avançadas do cenário','Dinheiro próprio','Total projetado'])assert.notEqual(e.window.PFI18n.translate(t),t);}console.log('PASS idiomas cenário.');"""
  r=subprocess.run(['node','-e',code,str(a/'idiomas.js')],capture_output=True,text=True,encoding='utf-8');self.assertEqual(r.returncode,0,r.stdout+r.stderr)
