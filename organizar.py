from pathlib import Path
import json
root=Path(__file__).resolve().parent
front=root/'frontend'
m=json.loads((root/'organizacao.json').read_text(encoding='utf-8'))
def combine(files):return ''.join((front/p).read_text(encoding='utf-8') for p in files)
(front/'js/app.js').write_text(combine(m['javascript']),encoding='utf-8',newline='')
(front/'css/base.css').write_text(combine(m['css']).replace('../../assets/','../assets/'),encoding='utf-8',newline='')
(front/'index.html').write_text(combine(m['html']),encoding='utf-8',newline='')
print('Arquivos atualizados. Abra frontend/index.html.')
