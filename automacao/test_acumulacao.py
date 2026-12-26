from pathlib import Path
import subprocess,unittest,re
class AccumulationTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60);self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_indicadores_fontes_filtros_deficit_e_ausencia(self):self.run_node('test_acumulacao_indicadores.cjs')
 def test_interface_cenario_unico_e_privacidade(self):self.run_node('test_acumulacao_ui.cjs')
 def test_idiomas(self):
  a=Path(__file__).resolve().parent;code="""const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');for(const lang of ['en','es']){const e={window:{localStorage:{getItem:()=>lang}},document:{readyState:'loading',addEventListener(){}}};vm.createContext(e);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),e);for(const t of ['Simulação de Economia e Acumulação de Dinheiro','Minha reserva financeira atualizada','Quando atingirei minha meta?','Simulação de acumulação de dinheiro','Orientações financeiras automáticas','Histórico de adicionais mensais','Evolução da minha reserva','Média mensal de receitas','Capacidade estimada antes dos aportes'])assert.notEqual(e.window.PFI18n.translate(t),t,lang+' '+t);}console.log('PASS idiomas acumulação.');"""
  r=subprocess.run(['node','-e',code,str(a/'idiomas.js')],capture_output=True,text=True,encoding='utf-8');self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_fontes_iguais_nos_tres_canais(self):
  a=Path(__file__).resolve().parent
  for page in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   s=(a.parent/page).read_text(encoding='utf-8')
   for name,ident in [('analise_financeira_core.js','pf-analysis-core-script'),('analise_financeira.js','pf-analysis-page-script')]:self.assertEqual(re.findall('<script id="'+ident+r'">(.*?)</script>',s,re.S),[(a/name).read_text(encoding='utf-8')],page)
