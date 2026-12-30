import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
OUT = ROOT / 'client.js'

parts = [
    '00_header.js',
    '10_data.js',
    '20_scene.js',
    '30_render_core.js',
    '35_backdrop.js',
    '36_buildings.js',
    '37_life.js',
    '38_props.js',
    '50_ui_icons.js',
    '52_ui_widgets.js',
    '55_ui_panels.js',
    '58_ui_app.js',
    '99_footer.js',
]

china_path = (ROOT / 'assets' / 'china-path.txt').read_text(encoding='utf-8').strip()
css = (SRC / 'style.css').read_text(encoding='utf-8')

body = '\n'.join((SRC / name).read_text(encoding='utf-8') for name in parts)
body = body.replace('__CHINA_PATH__', china_path).replace('__CSS__', css)
OUT.write_text(body, encoding='utf-8', newline='\n')
print(f'wrote {OUT} ({len(body)} bytes)')
