"""Retira as interfaces antigas sem migrar o banco."""
import re

def aplicar_classificacao_despesas(html):
    for ident in ('pf-expense-criteria-style','pf-expense-criteria-script','pf-preclassification-script','pf-individual-criteria-script','pf-classification-browser-script','pf-classification-cloud-ui'):
        html=re.sub(r'<(script|style) id="'+ident+r'">[\s\S]*?</\1>\n?', '', html)
    return html
