from pathlib import Path
import subprocess,unittest,re
from aplicar_auditoria_banco import aplicar_auditoria_banco
class AuditoriaBancoTests(unittest.TestCase):
 def test_comparacao_editor_e_revisao_referencias(self):self.run_node('test_auditoria_revisao.cjs')
 def test_nove_grupos_cobertura_e_fontes_auxiliares(self):self.run_node('test_auditoria_grupos.cjs')
 def run_node(self,name):
  r=subprocess.run(['node',str(Path(__file__).with_name(name))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(r.returncode,0,r.stdout+r.stderr)
 def test_regras_fotografia_permissoes_e_imutabilidade(self):self.run_node('test_auditoria_banco.cjs')
 def test_interface_exportacoes_e_guardas(self):self.run_node('test_auditoria_banco_ui.cjs')
 def test_previa_sem_gravacao(self):self.run_node('test_auditoria_previa.cjs')
 def test_interface_previa_sem_gravacao(self):self.run_node('test_auditoria_previa_ui.cjs')
 def test_comparacao_nuvem(self):self.run_node('test_auditoria_nuvem.cjs')
 def test_transporte_nuvem_somente_get(self):self.run_node('test_auditoria_nuvem_transporte.cjs')
 def test_demonstracao_e_comparacao_interface(self):self.run_node('test_auditoria_fechamento_ui.cjs')
 def test_integracao_canonica_tres_canais(self):
  root=Path(__file__).resolve().parents[1]
  for app in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(root/app).read_text(encoding='utf-8-sig');self.assertEqual(aplicar_auditoria_banco(html),html);self.assertEqual(html.count('id="pf-bank-audit-open"'),1)
   for tag,name,ident in [('script','auditoria_banco_core.js','pf-bank-audit-core'),('script','auditoria_banco.js','pf-bank-audit-ui'),('script','auditoria_nuvem.js','pf-bank-audit-cloud'),('style','auditoria_banco.css','pf-bank-audit-style')]:
    blocks=re.findall('<'+tag+' id="'+ident+'">([\s\S]*?)</'+tag+'>',html);self.assertEqual(len(blocks),1);source=(root/'automacao'/name).read_text(encoding='utf-8-sig')
    if app!='index.html':source=source.replace('localStorage','pfdLocal').replace('sessionStorage','pfdSession')
    self.assertEqual(blocks[0].strip(),source.strip())
