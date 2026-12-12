from pathlib import Path
import re,subprocess,unittest
from aplicar_protecao_auditoria import aplicar_protecao_auditoria
ROOT=Path(__file__).resolve().parents[1]
class AuditoriaProtecaoTests(unittest.TestCase):
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_adaptador_nativo_simulado(self):self.run_node('test_auditoria_protecao.cjs')
 def test_interface_sem_leitura_financeira(self):self.run_node('test_auditoria_protecao_ui.cjs')
 def test_coordenacao_e_rollback_com_gravadores_reais(self):self.run_node('test_auditoria_coordenacao.cjs')
 def test_pre_carga_canonica_e_ordenada(self):
  source=(ROOT/'automacao/auditoria_protecao_boot.js').read_text(encoding='utf-8-sig')
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(ROOT/name).read_text(encoding='utf-8-sig');self.assertEqual(aplicar_protecao_auditoria(html),html)
   blocks=re.findall(r'<script id="pf-audit-protection-boot">([\s\S]*?)</script>',html);self.assertEqual(len(blocks),1);self.assertEqual(blocks[0],source)
   position=html.index('<script id="pf-audit-protection-boot">');self.assertLess(html.index('<meta charset='),position)
   for tag,code in re.findall(r'(<script\b[^>]*>)([\s\S]*?)</script>',html[:position]):
    if 'src=' in tag:self.assertTrue('./isolamento.js' in tag or './teste-guard.js' in tag,tag)
    else:
     if 'pf-chart-percent-script' not in tag:self.assertEqual(code.strip(),'window.PF_IA_CONFIG={teste:true,demo:!!window.parent.PF_IA_DEMO};')
     self.assertNotRegex(code,r'Storage|setItem|removeItem|fetch\(')
   self.assertEqual(html.count('/* pf-audit-preload-guard */'),1)
   self.assertLess(html.index('/* pf-audit-preload-guard */'),html.index('const CHAVE_PROTECAO_ACESSO'))
   self.assertLess(html.index('/* pf-audit-preload-guard */'),html.index('let transacoes = carregarTransacoes();'))

 def test_acesso_direto_fora_boot_continua_bloqueado(self):
  import copy,json,gerar
  source=gerar.read(ROOT/'index.html');config=json.loads(gerar.read(ROOT/'automacao/adaptacoes.json'));config=copy.deepcopy(config)
  config['patches'][0]['replacement']+='<script>localStorage.getItem("fora_do_boot");</script>'
  with self.assertRaisesRegex(ValueError,'acesso direto ao armazenamento'):gerar.generate(source,config,'V5.1.77')
