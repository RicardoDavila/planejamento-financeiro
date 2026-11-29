import unittest,subprocess,re,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class EntryClassificationTests(unittest.TestCase):
 def test_sugestoes_historico_ambiguidades_e_imutabilidade(self):
  subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
 def test_formulario_original_e_guardas_nas_tres_variantes(self):
  subprocess.run(['node',str(ROOT/'automacao/test_classificacao_formulario.cjs')],check=True)
 def test_modulos_catalogo_e_privacidade(self):
  files=[('script','pf-entry-classifier-core','classificacao_inteligente_core.js'),('style','pf-entry-classifier-style','classificacao_inteligente.css'),('script','pf-entry-classifier-ui','classificacao_inteligente.js')]
  for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
   html=(ROOT/rel).read_text(encoding='utf8')
   for tag,ident,file in files:self.assertEqual(re.findall('<'+tag+' id="'+ident+'">([\s\S]*?)</'+tag+'>',html),[(ROOT/'automacao'/file).read_text(encoding='utf8')])
   self.assertLess(html.index('id="pf-analysis-page-script"'),html.index('id="pf-entry-classifier-ui"'))
  ui=(ROOT/'automacao/classificacao_inteligente.js').read_text(encoding='utf8');core=(ROOT/'automacao/classificacao_inteligente_core.js').read_text(encoding='utf8');catalogue=(ROOT/'automacao/idiomas.js').read_text(encoding='utf8')
  for token in ['fetch(','localStorage','indexedDB','salvarLancamento(','salvarLocalStorage','transacoes.push','supabase.from']:
   self.assertNotIn(token,ui+core)
  for phrase in re.findall(r"label\('([^']+)'\)",ui):self.assertIn('"'+phrase+'"',catalogue)
  for notes in json.loads((ROOT/'automacao/notas_versao.json').read_text(encoding='utf8')).values():
   for note in notes:self.assertIn('"'+note+'"',catalogue)
 def test_identidade_canonica_respeita_autenticacao_e_dados_ocultos(self):
  subprocess.run(['node',str(ROOT/'automacao/test_classificacao_identidade.cjs')],check=True)

 def test_sugestoes_de_descricao_prefixos_erros_e_imutabilidade(self):
  subprocess.run(['node',str(ROOT/'automacao/test_descricoes_inteligentes.cjs')],check=True)
