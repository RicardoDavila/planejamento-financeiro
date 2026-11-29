import pathlib,subprocess,unittest
class Cards39Tests(unittest.TestCase):
 def test_cards_desktop_e_shell_mobile(self):
  subprocess.run(['node',str(pathlib.Path(__file__).with_suffix('.cjs'))],check=True)
