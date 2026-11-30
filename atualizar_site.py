"""Importa o HTML completo do Claude e atualiza o frontend. Python 3, sem pacotes."""
from pathlib import Path
from html.parser import HTMLParser
from html import escape
from datetime import datetime
from urllib.parse import unquote_to_bytes
import argparse, base64, hashlib, json, re, shutil, tempfile, zipfile

ROOT = Path(__file__).resolve().parent

class Blocks(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.source=source; self.offsets=[0]+[m.end() for m in re.finditer('\n',source)]
        self.active=None; self.blocks=[]; self.templates=0
    def position_offset(self):
        row,col=self.getpos(); return self.offsets[row-1]+col
    def handle_starttag(self, tag, attrs):
        if tag=='template': self.templates+=1
        if tag in ('style','script') and not self.templates:
            self.active=(tag,attrs,self.position_offset(),self.position_offset()+len(self.get_starttag_text()))
    def handle_endtag(self, tag):
        if tag=='template': self.templates=max(0,self.templates-1)
        if self.active and tag==self.active[0]:
            self.blocks.append((*self.active,self.position_offset(),self.position_offset()+len(tag)+3))
            self.active=None

def slug(s):
    import unicodedata
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')[:64] or 'secao'

def write(root,name,text):
    p=root/name; p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(text,encoding='utf-8',newline='')

def fragments(root,body,folder,ext):
    # These are editable text sections; runtime files retain the original scope.
    pattern=r'(?m)^(?://[^\n]*|/\*[^\n]*\*/)[ \t]*(?:\n|$)'
    boundaries=[(0,'inicio')]
    for match in re.finditer(pattern,body):
        if match.start()>boundaries[-1][0]+300:
            title=match.group().strip().strip('/*= -\r\n')
            boundaries.append((match.start(),slug(title)))
    paths=[]
    for i,(start,title) in enumerate(boundaries):
        end=boundaries[i+1][0] if i+1<len(boundaries) else len(body)
        name=f'{folder}/{i+1:02d}-{title}.{ext}'
        write(root,name,body[start:end]); paths.append(name)
    assert ''.join((root/p).read_text(encoding='utf-8') for p in paths)==body
    return paths

def generate(source, dest):
    if not re.search(r'<html\b',source,re.I) or not re.search(r'</html\s*>',source,re.I):
        raise ValueError('Envie o HTML completo, incluindo <html> e </html>.')
    parser=Blocks(source); parser.feed(source)
    if parser.active: raise ValueError('Existe um bloco de estilo ou script sem fechamento.')
    images={}; reverse={}; replacements=[]; manifest={'version':1,'html':[],'runtime':{}}
    counters={'style':0,'script':0}
    def asset(uri):
        if uri not in images:
            header,payload=uri.split(',',1)
            mime=header.split(';')[0][5:]
            ext={'image/jpeg':'jpg','image/svg+xml':'svg','image/png':'png','image/webp':'webp','image/gif':'gif'}.get(mime)
            if not ext: return uri
            data=base64.b64decode(payload,validate=True) if ';base64' in header else unquote_to_bytes(payload)
            name='assets/imagens/'+('fundos/' if ext=='jpg' else 'icones/' if ext=='svg' else 'geral/')+hashlib.sha256(data).hexdigest()[:20]+'.'+ext
            p=dest/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data);images[uri]=name
        return images[uri]
    def css_images(body):
        def replace(m):
            uri=m.group(1);ref='../'+asset(uri)
            if ref=='../'+uri:return m.group()
            replacement='url("'+ref+'")'
            reverse[replacement]=m.group()
            return replacement
        return re.sub(r'url\(\s*[\"\x27]?(data:image/(?:jpeg|png|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+)[\"\x27]?\s*\)',replace,body)
    for tag,attrs,start,body_start,body_end,end in parser.blocks:
        ad=dict(attrs)
        if tag=='script' and ('src' in ad or ad.get('type','').lower() not in ('','text/javascript','application/javascript','module')):continue
        counters[tag]+=1;number=counters[tag]
        body=source[body_start:body_end]
        ext='css' if tag=='style' else 'js'
        name=slug(ad.get('id') or ('estilos' if tag=='style' else 'app'))
        runtime=f'{ext}/{number:02d}-{name}.{ext}'
        transformed=css_images(body) if tag=='style' else body
        write(dest,runtime,transformed)
        manifest['runtime'][runtime]=fragments(dest,transformed,f'{ext}/partes/{number:02d}-{name}',ext)
        # Preserve script execution attributes and style identifiers/media.
        preserved=''.join(' '+key+(('="'+escape(value,quote=True)+'"') if value is not None else '') for key,value in attrs if key not in ('src','href','rel'))
        replacement=f'<link rel="stylesheet" href="{runtime}"{preserved}>' if tag=='style' else f'<script src="{runtime}"{preserved}></script>'
        replacements.append((start,end,replacement,runtime,body))
    html=source
    for start,end,replacement,runtime,body in reversed(replacements):html=html[:start]+replacement+html[end:]
    # Export image copies for browsing, preserving JS data URIs used in messages/profiles.
    for m in re.finditer(r'data:image/(?:jpeg|png|webp|gif|svg\+xml);base64,[A-Za-z0-9+/=]+',source):asset(m.group())
    write(dest,'index.html',html)
    positions=[(0,'01-cabecalho')]
    bodymatch=re.search(r'<body\b',html,re.I)
    if bodymatch:positions.append((bodymatch.start(),'02-interface'))
    for m in re.finditer(r'<template\b',html,re.I):positions.append((m.start(),f'{len(positions)+1:02d}-template'))
    positions=sorted(set(positions))
    for i,(start,title) in enumerate(positions):
        end=positions[i+1][0] if i+1<len(positions) else len(html)
        p='html/'+title+'.html';write(dest,p,html[start:end]);manifest['html'].append(p)
    # Reconstruct the source to detect omissions or changes during extraction.
    restored=html
    for start,end,replacement,runtime,body in replacements:
        actual=(dest/runtime).read_text(encoding='utf-8')
        if runtime.endswith('.css'):
            for ref,uri in reverse.items():actual=actual.replace(ref,uri)
        assert actual==body, runtime
        restored=restored.replace(replacement,source[start:end],1)
    assert restored==source
    manifest['files']=sorted(str(p.relative_to(dest)).replace('\\','/') for p in dest.rglob('*') if p.is_file())
    manifest['source_sha256']=hashlib.sha256(source.encode('utf-8')).hexdigest()
    write(dest,'organizacao.json',json.dumps(manifest,ensure_ascii=False,indent=2))
    return counters,len(images),len(manifest['files'])

def rebuild(front):
    m=json.loads((front/'organizacao.json').read_text(encoding='utf-8'))
    for runtime,parts in m['runtime'].items():write(front,runtime,''.join((front/p).read_text(encoding='utf-8') for p in parts))
    write(front,'index.html',''.join((front/p).read_text(encoding='utf-8') for p in m['html']))

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('html',nargs='?',default=str(ROOT/'entrada/site.html'))
    ap.add_argument('--recompor',action='store_true',help='Junta edicoes manuais feitas nas partes, sem importar o HTML.')
    args=ap.parse_args();front=ROOT/'frontend'
    sourcepath=Path(args.html).resolve()
    if not args.recompor:
        if not sourcepath.is_file():raise ValueError('HTML nao encontrado: '+str(sourcepath))
        source=sourcepath.read_text(encoding='utf-8-sig')
    with tempfile.TemporaryDirectory(prefix='aerochat-') as temp:
        stage=Path(temp)/'frontend';stage.mkdir()
        if args.recompor:
            if not front.is_dir():raise ValueError('Importe o HTML antes de recompor.')
            shutil.copytree(front,stage,dirs_exist_ok=True);rebuild(stage);result=None
        else:result=generate(source,stage)
        if front.exists():
            backup=ROOT/'backups';backup.mkdir(exist_ok=True)
            name=backup/('site-'+datetime.now().strftime('%Y%m%d-%H%M%S-%f')+'.zip')
            with zipfile.ZipFile(name,'w',zipfile.ZIP_DEFLATED) as z:
                for p in front.rglob('*'):
                    if p.is_file():z.write(p,'frontend/'+str(p.relative_to(front)))
            print('Backup criado em backups/'+name.name)
        # Overwrite generated files only; do not remove unrelated project files.
        front.mkdir(exist_ok=True)
        shutil.copytree(stage,front,dirs_exist_ok=True)
    if result:
        counts,images,files=result
        print(f"Atualizado: {counts['style']} CSS, {counts['script']} scripts, {images} imagens exportadas.")
        print('Conferencia: codigo original reconstruido sem diferencas.')
    print('Abra frontend/index.html. Revise as alteracoes no VS Code antes de fazer commit e push.')

if __name__=='__main__':
    try:main()
    except (OSError,ValueError,AssertionError) as exc:
        print('ERRO: '+str(exc));raise SystemExit(1)
