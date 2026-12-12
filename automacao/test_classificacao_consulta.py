from pathlib import Path
import subprocess, unittest, re
class ClassificacaoConsultaTests(unittest.TestCase):
 def test_catalogo_e_filtros_sem_gravacao(self):
  result=subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],capture_output=True,text=True,encoding='utf-8',timeout=60)
  self.assertEqual(result.returncode,0,result.stdout+result.stderr)
 def test_modulo_canonico_tres_canais(self):
  root=Path(__file__).resolve().parents[1];source=(root/'automacao/classificacao_consulta.js').read_text(encoding='utf-8-sig')
  for name in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(root/name).read_text(encoding='utf-8-sig');blocks=re.findall(r'<script id="pf-classification-browser-script">([\s\S]*?)</script>',html)
   self.assertEqual(len(blocks),1);self.assertEqual(blocks[0].strip(),source.strip());self.assertIn('data-pa-classification-browser',html)
