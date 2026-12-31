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
