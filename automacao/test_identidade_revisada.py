from pathlib import Path
import unittest,re,json,subprocess
ROOT=Path(__file__).resolve().parents[1]
class RevisedIdentityTests(unittest.TestCase):
 def test_apenas_cores_sem_canvas_layout_fontes_ou_impressao(self):
  css=(ROOT/'automacao/paleta_projeto.css').read_text(encoding='utf-8').split('/* Identidade visual revisada',1)[1]
  self.assertNotIn('@media print',css);self.assertNotRegex(css,r'--(?:pf16-bg|bg|pa-bg|dash-bg)\s*:')
  allowed={'color','background-color','background-image','border-color','border-top-color','outline-color','fill','stroke'}
  css=re.sub(r'/\*[\s\S]*?\*/','',css)
  for block in re.findall(r'\{([^{}]*)\}',css):
   for declaration in block.split(';'):
    if ':'not in declaration:continue
    name=declaration.split(':',1)[0].strip()
    self.assertTrue(name.startswith('--')or name in allowed,name)
  self.assertIn('color-mix(in srgb,var(--pf16-v-module) 9%',css)
  self.assertIn(':not(.selected)',css);self.assertIn(':not(.total)',css)
 def test_contraste_AA_das_cores_essenciais_e_gradiente(self):
  def lum(h):
   c=[int(h[i:i+2],16)/255 for i in (1,3,5)];v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c];return sum(x*y for x,y in zip(v,[.2126,.7152,.0722]))
  for ink,bg in [('#F8FAFC','#131C31'),('#94A3B8','#131C31'),('#94A3B8','#162038'),('#94A3B8','#1B2940'),('#1E293B','#DCE7F3'),('#475569','#DBE7F3'),('#FFFFFF','#2563EB'),('#FFFFFF','#4F46E5'),('#BE123C','#FFE4E6')]:
   a,b=sorted([lum(ink),lum(bg)]);self.assertGreaterEqual((b+.05)/(a+.05),4.5,(ink,bg))
 def test_aviso_permissao_preserva_estado_e_texto(self):
  code=(ROOT/'automacao/notas_ui.js').read_text(encoding='utf-8');self.assertIn("$('pfnState').dataset.state=state;",code);self.assertIn("dataset.pfColorNotice=state==='error'&&/\\b42501\\b/.test(message)?'permission':state",code)
  self.assertIn("$('pfnState').textContent=message;",code)
  theme=(ROOT/'automacao/paleta_projeto.js').read_text(encoding='utf-8');self.assertIn("'border-top-color'",theme);self.assertNotIn('addEventListener',theme)
