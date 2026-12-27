from pathlib import Path
import subprocess,unittest
class PlanningFeedbackTests(unittest.TestCase):
 def test_retorno_sobrevive_a_troca_do_dom_sucesso_conflito_erro_e_conta(self):
  r=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_renderizacao_real_reaplica_estado_e_bloqueio_limpa(self):
  root=Path(__file__).resolve().parents[1];s=(root/'automacao/analise_financeira.js').read_text(encoding='utf-8')
  self.assertIn('restoreForms();F?.mount(root);window.PFPlanningCloudRuntime?.refreshUI?.();',s)
  clear=s[s.index('function privateClear(){'):s.index('\nfunction bindAuth(')]
  self.assertIn("spendingDrill=null;economyPercent=10;economyDrill=null;formRoute=null;routedFormHTML='';planRefresh=null;refreshError='';window.PFPlanningCloudRuntime?.clearUI?.();",clear)
  for reset in ['accumulationPickSlots=[]','accumulationContexts=new WeakMap()','accumulationSeeded=false','accumulationDirty=false',"accumulationSourceKey=''"]:
   self.assertIn(reset,clear)
  transport=(root/'automacao/planejamento_nuvem.js').read_text(encoding='utf-8');self.assertIn('if(inFlight)return;',transport)
  self.assertNotIn('setInterval(',transport);self.assertNotIn('setTimeout(',transport)
