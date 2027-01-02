from pathlib import Path
import unittest

HERE = Path(__file__).resolve().parent


class TemaCompartilhado(unittest.TestCase):
    def test_destaque_sem_movimento(self):
        palette = (HERE / "paleta_projeto.css").read_text(encoding="utf8")
        dashboard = (HERE / "dashboard_referencia.css").read_text(encoding="utf8")
        self.assertNotIn(".pf-dash-card:hover{transform:", dashboard)
        self.assertIn("--pf-nav-edge:var(--pf16-v-hover", palette)
        self.assertIn(":is(#pfDashboardHome .pf-dash-card,#pfPersonalDashboard .pdp-navigation-card):not(:disabled):is(:hover,:focus-visible)", palette)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count("--pf-nav-glow:"), 1, page)
            self.assertEqual(html.count("box-shadow:var(--pf-nav-glow)!important"), 1, page)
            self.assertNotIn(".pf-dash-card:hover{transform:translateY", html, page)

    def test_faixas_indicadores(self):
        css = (HERE / "dashboard_pessoal.css").read_text(encoding="utf8")
        js = (HERE / "dashboard_pessoal.js").read_text(encoding="utf8")
        self.assertIn("window.PFSemanticPalette?.classify?.(name)", js)
        colors = {"income": "blue", "expense": "red", "overdue": "red",
                  "investment": "purple", "today": "orange", "upcoming": "orange"}
        for kind, color in colors.items():
            rule = css.split(f'[data-pdp-tone="{kind}"]', 1)[1].split("}", 1)[0]
            self.assertIn(f"var(--pf16-v-{color})", rule)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count(".pdp-kpi[data-pdp-tone]::before"), 1, page)
            self.assertEqual(html.count("window.PFSemanticPalette?.classify?.(name)"), 1, page)

    def test_faixas_lancamentos(self):
        css = (HERE / "painel_lancamentos.css").read_text(encoding="utf8")
        js = (HERE / "painel_lancamentos.js").read_text(encoding="utf8")
        self.assertIn("data-pf34-kind=", js)
        self.assertIn("box-shadow:var(--pf-nav-glow,", css)
        for kind, color in (("income", "green"), ("expense", "red")):
            selector = f'#pf-entries-kpis .pf-entry-kpi[data-pf34-kind="{kind}"]'
            self.assertIn(selector + "{--pf-entry-edge:var(--pf16-v-" + color + ")}", css)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count("#pf-entries-kpis .pf-entry-kpi::before"), 1, page)

    def test_atalhos_cadastro(self):
        css = (HERE / "cadastro_formularios.css").read_text(encoding="utf8")
        base = "#pfCadastroPage>.pf-dash-grid>[data-cadastro-open"
        self.assertIn(base + "]{position:relative;--pf-cadastro-edge:var(--pf16-v-cyan)}", css)
        self.assertIn(base + '="abrirGerenciarCadastros"]{--pf-cadastro-edge:var(--pf16-v-orange)}', css)
        self.assertIn(base + "]:not(:disabled):is(:hover,:focus-visible)", css)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count(base + "]::before"), 1, page)
            self.assertEqual(html.count(css.strip()), 1, page)

    def test_graficos_visao_geral(self):
        # Uma regra mais específica anulava as três cores nos dois temas.
        self.assertNotIn("--pfgo-edge:var(--pf16-v-purple)", (HERE / "graficos_visao_geral.css").read_text(encoding="utf8"))
        css = (HERE / "graficos_visao_geral.css").read_text(encoding="utf8")
        self.assertIn("#pfGraphicsPage .pfgo-section{color:var(--pf16-v-purple)", css)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count(css.strip()), 1, page)
            for tone, color, count in (("expense", "red", 1), ("range", "cyan", 1),
                                       ("recurring", "orange", 0)):
                attr = f'data-pfgo-tone="{tone}"'
                self.assertEqual(html.count("<button " + attr), count, page)
                self.assertIn(attr + "]){--pfgo-edge:var(--pf16-v-" + color + ")}", css)

    def test_alertas_analise(self):
        import subprocess
        css = (HERE / "analise_financeira.css").read_text(encoding="utf8")
        self.assertIn(".pa-section-head>h2{color:var(--pf16-v-purple)", css)
        self.assertIn('p[role="alert"]{color:var(--pf16-v-red)', css)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count(".pa-card[data-pa-overdue]::before"), 1, page)
            card = html.split("const pendingCard=", 1)[1].split("\n };", 1)[0]
            subprocess.run(["node", "-"], input="""
const assert=require("assert/strict"),today=()=>"2026-01-10",C={valid:()=>true,sum:r=>r.length},cash=String,fmtDate=String,hit=()=>"";
const pendingCard=""" + card + """};
for(const kind of ["overdue","payable"])for(const rows of [[],[{vencimento:"2026-01-05"}]]){
 const html=pendingCard(kind,"Teste",rows);
 assert.equal(html.includes("data-pa-overdue"),kind==="overdue" && rows.length>0);
 assert.equal(html.includes("Ver contas"),rows.length>0);
}
""", encoding="utf8", check=True)

    def test_cores_dos_atalhos_por_area(self):
        css = (HERE / "areas_cards.css").read_text(encoding="utf8")
        js = (HERE / "areas_cards.js").read_text(encoding="utf8")
        for view, color in (("tools", "orange"), ("security", "red"), ("help", "blue")):
            self.assertIn(f"view:'{view}'", js)
            selector = f'body[data-pf-dash-view="{view}"] #pfAreaCardsPage'
            self.assertIn(selector + "{--pf-area-edge:var(--pf16-v-" + color + ")}", css)
        self.assertIn(".pf-area-card:not(:disabled):is(:hover,:focus-visible)", css)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            self.assertEqual(html.count(css.strip()), 1, page)
            self.assertEqual(html.count("background:var(--pf-area-edge,transparent)"), 1, page)

    def test_legenda_da_media_mensal(self):
        import subprocess
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            expr = html.split("média/mês · '+", 1)[1].split("+'</text>", 1)[0]
            subprocess.run(["node", "-"], input="""
const label = m => """ + expr + """;
for(const [meanMonths,expected] of [[1,"1 mês"],[2,"2 meses"],[12,"12 meses"]]){
 require("assert/strict").equal(label({meanMonths}),expected);
}
""", encoding="utf8", check=True)

    def test_legibilidade_movel(self):
        claro = (HERE / "modo_claro_legivel.css").read_text(encoding="utf8")
        mobile = (HERE / "mobile_legibilidade.css").read_text(encoding="utf8")
        self.assertIn("#pm-menu, #pm-cloud, #pm-theme, #pm-notices", claro)
        self.assertIn(".balance #pm-toggleValues", claro)
        self.assertIn("minmax(min(100%, 9rem),1fr)", mobile)
        for page in ("index.html", "distribuicao/app.html", "teste-gemini/app.html"):
            html = (HERE.parent / page).read_text(encoding="utf8")
            for source in (claro, mobile):
                self.assertEqual(html.count(source.strip()), 1, page)

    def test_barra_movel_estreita(self):
        claro = (HERE / "modo_claro_legivel.css").read_text(encoding="utf8")
        mobile = (HERE / "mobile_legibilidade.css").read_text(encoding="utf8")
        self.assertIn("#pm-notices, #pfNotasBtn", claro)
        self.assertIn('#pfMobileShell>header.bar{', mobile)
        self.assertIn('"cloud cloud notices notices" "notes notes theme theme"', mobile)
        self.assertRegex(mobile, r'#pm-person-label\s*\{[^}]*padding-inline-end:56px')
