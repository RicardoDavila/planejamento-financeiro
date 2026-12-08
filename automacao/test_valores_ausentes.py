"""Valida seletores e adaptações de carga sem gravar HTMLs ou dados financeiros."""
from pathlib import Path
from html.parser import HTMLParser
import hashlib
import json
import re
import subprocess
import unittest

from aplicar_valores_validos import aplicar_valores_validos
from aplicar_dashboard import aplicar_dashboard

ROOT = Path(__file__).resolve().parents[1]


class Scripts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = False
        self.parts = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            attrs = dict(attrs)
            self.active = not attrs.get('src') and attrs.get('type', '') not in ['application/json', 'application/ld+json']
            self.parts = []

    def handle_data(self, value):
        if self.active:
            self.parts.append(value)

    def handle_endtag(self, tag):
        if tag == 'script' and self.active:
            self.scripts.append(''.join(self.parts))
            self.active = False


class ValoresAusentesTests(unittest.TestCase):
    def test_seletores_carga_validacao_formato_e_canais(self):
        payload = {'channels': [], 'inlineScripts': []}
        config = json.loads((ROOT/'automacao/adaptacoes.json').read_text(encoding='utf-8'))
        for name in ['index.html', 'distribuicao/app.html', 'teste-gemini/app.html']:
            original = (ROOT/name).read_text(encoding='utf-8-sig')
            adapted = aplicar_valores_validos(original)
            self.assertEqual(aplicar_valores_validos(adapted), adapted)
            for region in config['protectedRegions']:
                def protected(text):
                    start = text.index(region['start'])
                    end = text.index(region['end'], start)
                    return hashlib.sha256(text[start:end].encode()).hexdigest()
                self.assertEqual(protected(original), protected(adapted))
            declarations = list(re.finditer(r'^        (?:async )?function (\w+)\s*\(', adapted, re.M))
            functions = []
            for function in ['normalizarTransacoes', 'validarValorLancamento', 'formatarMoeda', 'salvarLancamento', 'atualizarCampoInline']:
                i = next(i for i, match in enumerate(declarations) if match[1] == function)
                functions.append(adapted[declarations[i].start():declarations[i+1].start()])
            payload['channels'].append({'name': name, 'functions': functions})
            in_memory = aplicar_dashboard(original)
            parser = Scripts()
            parser.feed(in_memory)
            payload['inlineScripts'].extend(parser.scripts)
            self.assertIn('pf-valor-ausente-normalizacao-d05', in_memory)
        result = subprocess.run(
            ['node', str(Path(__file__).with_suffix('.cjs')), '--native-input'],
            input=json.dumps(payload), capture_output=True, text=True, encoding='utf-8', timeout=60,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('PASS D-05:', result.stdout)
        print(result.stdout.strip())

    def test_adaptador_bloqueia_fonte_desconhecido(self):
        source = (ROOT/'index.html').read_text(encoding='utf-8-sig')
        if 'pf-valor-ausente-normalizacao-d05' in source:
            self.assertIn('const valorLido = item.valor;', source)
            with self.assertRaisesRegex(ValueError, 'incompleto'):
                aplicar_valores_validos(source.replace('const valorLido = item.valor;', 'const valorLido = regraDesconhecida(item.valor);'))
        else:
            self.assertIn('item.valor = Number(item.valor) || 0;', source)
            with self.assertRaisesRegex(ValueError, 'não reconhecido'):
                aplicar_valores_validos(source.replace('item.valor = Number(item.valor) || 0;', 'item.valor = regraDesconhecida(item.valor);'))
        adapted = aplicar_valores_validos(source)
        with self.assertRaisesRegex(ValueError, 'incompleto'):
            aplicar_valores_validos(adapted.replace('const valorLido = item.valor;', 'const valorLido = 0;'))

    def test_adaptador_compativel_com_distribuicao(self):
        import gerar
        config = json.loads((ROOT/'automacao/adaptacoes.json').read_text(encoding='utf-8'))
        result = gerar.generate((ROOT/'index.html').read_text(encoding='utf-8-sig'), config, gerar.versao_publicacao())
        self.assertIn('pf-valor-ausente-normalizacao-d05', result)
        self.assertIn('pf-valor-ausente-validacao-d05', result)
        self.assertIn('hasKnownAmount', result)
        gerar.check_scripts(result, ROOT/'distribuicao')


if __name__ == '__main__':
    unittest.main()
