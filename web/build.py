"""Monta index.html (raiz) a partir de pagina/index.html + shim.js. Uso: python3 web/build.py"""
import pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
pagina = (raiz / 'pagina' / 'index.html').read_text(encoding='utf-8')
shim = (raiz / 'web' / 'shim.js').read_text(encoding='utf-8')
html = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Weekly Comercial × Sourcing</title>
<script src="web/d3.min.js"></script>
<style>
:root{{--cds-font-size-caption:.78rem;--cds-gap-sm:8px;--cds-gap-md:14px;--cds-gap-lg:22px;--cds-pad-lg:22px;--cds-pad-xl:34px}}
html,body{{margin:0;background:#fff;color:#000315;font-family:Montserrat,system-ui,sans-serif}}
.dash-skeleton{{opacity:.6}}
[hidden]{{display:none!important}}
</style>
</head>
<body>
<div id="dash-root">
{pagina}
</div>
<script>
{shim}
</script>
</body>
</html>'''
# o shim precisa rodar antes do script da página: reordena
html = html.replace('<div id="dash-root">', '<script>\n' + shim + '\n</script>\n<div id="dash-root">', 1)
tail = '<script>\n' + shim + '\n</script>\n</body>'
html = html.replace(tail, '</body>')
(raiz / 'index.html').write_text(html, encoding='utf-8')
print('ok', len(html))
