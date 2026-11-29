import unittest, subprocess, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class ExpensePatternTests(unittest.TestCase):
    def test_estatistica_limites_duplicidade_e_privacidade(self):
        subprocess.run(['node',str(Path(__file__).with_suffix('.cjs'))],check=True)
    def test_integracao_nas_tres_variantes(self):
        for rel in ['index.html','distribuicao/app.html','teste-gemini/app.html']:
            html=(ROOT/rel).read_text(encoding='utf8')
            for tag,ident,file in [('script','pf-expense-pattern-script','despesas_fora_padrao.js'),('style','pf-expense-pattern-style','despesas_fora_padrao.css')]:
                blocks=re.findall('<'+tag+' id="'+ident+'">([\s\S]*?)</'+tag+'>',html)
                self.assertEqual(blocks,[(ROOT/'automacao'/file).read_text(encoding='utf8')])
            self.assertLess(html.index('id="pf-analysis-core-script"'),html.index('id="pf-expense-pattern-script"'))
            self.assertLess(html.index('id="pf-expense-pattern-script"'),html.index('id="pf-analysis-page-script"'))
        for file in ['despesas_fora_padrao.js','analise_financeira_core.js']:
            code=(ROOT/'automacao'/file).read_text(encoding='utf8')
            for mutation in ['fetch(', 'localStorage.setItem','indexedDB','transacoes.push','supabase.from']:
                self.assertNotIn(mutation,code)
    def test_rotulos_traduzidos_e_contexto_das_paginas(self):
        ui=(ROOT/'automacao/despesas_fora_padrao.js').read_text(encoding='utf8')
        catalogue=(ROOT/'automacao/idiomas.js').read_text(encoding='utf8')
        for phrase in re.findall(r"(?:tr|label)\('([^']+)'\)",ui):
            self.assertIn('"'+phrase+'"',catalogue)
        dashboard=(ROOT/'automacao/dashboard_pessoal.js').read_text(encoding='utf8')
        analysis=(ROOT/'automacao/analise_financeira.js').read_text(encoding='utf8')
        self.assertIn('scope:m.scope,rows:m.expense',dashboard)
        self.assertIn('delete auto.from;delete auto.to',analysis)
        self.assertIn("includePending:filter.basis==='previsto'",analysis)
        self.assertIn("expenseReview(m)+detail('insights',m)",analysis)

    def test_estilos_e_controles_na_impressao(self):
        for name,method in [('analise_financeira.js','function print('),('dashboard_pessoal.js','function printDashboard(')]:
            code=(ROOT/'automacao'/name).read_text(encoding='utf8').split(method,1)[1].split('function ',1)[0]
            self.assertIn("$('pf-expense-pattern-style')",code)
            self.assertIn('.pf-expense-settings',code)
