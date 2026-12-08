"""Aplica na geração a distinção entre valor monetário ausente e zero explícito."""


def aplicar_valores_validos(html):
    if 'function normalizarTransacoes(' not in html:
        return html
    changes = [
        (
            'item.valor = Number(item.valor) || 0;',
            '''/* pf-valor-ausente-normalizacao-d05 */
                const valorLido = item.valor;
                const temValor = valorLido !== null && valorLido !== undefined && !(typeof valorLido === 'string' && valorLido.trim() === '');
                const numeroValor = temValor ? Number(valorLido) : NaN;
                item.valor = Number.isFinite(numeroValor) ? numeroValor : null;''',
            '/* pf-valor-ausente-normalizacao-d05 */',
        ),
        (
            "function validarValorLancamento(valor) {\n            if (Number(valor) < 0)",
            '''function validarValorLancamento(valor) {
            /* pf-valor-ausente-validacao-d05 */
            if (!window.PFAnalysisMath.hasKnownAmount({valor})) {
                alert('Informe um valor válido; zero pode ser informado.');
                return false;
            }
            if (Number(valor) < 0)''',
            '/* pf-valor-ausente-validacao-d05 */',
        ),
        (
            "if (!valor || isNaN(valor)) valor = 0;\n            return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });",
            '''/* pf-valor-ausente-formato-d05 */
            if (valor === null || valor === undefined || (typeof valor === 'string' && valor.trim() === '') || !Number.isFinite(Number(valor))) return 'Não informado';
            return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });''',
            '/* pf-valor-ausente-formato-d05 */',
        ),
    ]
    html = html.replace('\r\n', '\n')
    for old, new, marker in changes:
        if marker in html:
            if html.count(marker) != 1 or new not in html:
                raise ValueError('Bloco de valores ausentes incompleto: ' + marker)
            continue
        if html.count(old) != 1:
            raise ValueError('Fonte de valores ausentes não reconhecido: ' + marker)
        html = html.replace(old, new, 1)
    return html
