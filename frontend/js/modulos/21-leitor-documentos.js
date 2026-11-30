/* ===== leitor de documentos (txt/rtf/docx/odt/doc) ===== */
const u8=async b=>new Uint8Array(await b.arrayBuffer());
const dec=(a,enc)=>new TextDecoder(enc).decode(a);
const decText=a=>{
 if(a[0]===0xEF&&a[1]===0xBB&&a[2]===0xBF)return dec(a.subarray(3),'utf-8');
 if(a[0]===0xFF&&a[1]===0xFE)return dec(a.subarray(2),'utf-16le');
 if(a[0]===0xFE&&a[1]===0xFF)return dec(a.subarray(2),'utf-16be');
 try{return new TextDecoder('utf-8',{fatal:true}).decode(a)}catch(e){return dec(a,'windows-1252')}};
const xmlDoc=t=>{const d=new DOMParser().parseFromString(t,'application/xml');if(d.getElementsByTagName('parsererror').length)throw Error('Arquivo de documento corrompido.');return d};
const kids=(el,n)=>[...el.children].filter(c=>c.localName===n);
const unzip=async a=>{
 const dv=new DataView(a.buffer,a.byteOffset,a.byteLength);let e=-1;
 for(let i=a.length-22;i>=Math.max(0,a.length-66000);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw Error('Arquivo zip inválido.');
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const m=new Map();
 for(let i=0;i<n;i++){
  if(dv.getUint32(p,true)!==0x02014b50)break;
  const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true),nm=dec(a.subarray(p+46,p+46+nl),'utf-8');
  m.set(nm,async()=>{const ln=dv.getUint16(off+26,true),lx=dv.getUint16(off+28,true),st=off+30+ln+lx,d=a.subarray(st,st+csz);
   if(meth===0)return d;
   if(meth!==8)throw Error('Compressão de zip não suportada.');
   if(typeof DecompressionStream==='undefined')throw Error('Seu navegador não consegue abrir .docx. Atualize o navegador.');
   return new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())});
  p+=46+nl+xl+cl}
 return m};
const zread=async(z,k)=>z.has(k)?dec(await z.get(k)(),'utf-8'):'';
const dataUrl=(bytes,mime)=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([bytes],{type:mime}))});
const HLC={yellow:'#ffff00',green:'#00ff00',cyan:'#00ffff',magenta:'#ff00ff',blue:'#0000ff',red:'#ff0000',darkBlue:'#000080',darkCyan:'#008080',darkGreen:'#008000',darkMagenta:'#800080',darkRed:'#800000',darkYellow:'#808000',darkGray:'#808080',lightGray:'#c0c0c0'};
const docx=async z=>{
 const xml=await zread(z,'word/document.xml');if(!xml)throw Error('Documento Word vazio ou inválido.');
 const rels={},imgs={};
 (await zread(z,'word/_rels/document.xml.rels')).replace(/<Relationship\b[^>]*>/g,t=>{const i=/\bId="([^"]*)"/.exec(t),g=/\bTarget="([^"]*)"/.exec(t);if(i&&g)rels[i[1]]=g[1];return t});
 for(const id of Object.keys(rels)){
  const mt=/\.(png|jpe?g|gif|bmp|webp)$/i.exec(rels[id]);if(!mt)continue;
  const k=rels[id].replace(/^\//,'').replace(/^(?!word\/)/,'word/'),f=z.get(k)||z.get(rels[id].replace(/^\//,''));
  if(f){const e=mt[1].toLowerCase();try{imgs[id]=await dataUrl(await f(),'image/'+(e==='jpg'?'jpeg':e))}catch(x){}}}
 const numMap={},lvl={},nx=await zread(z,'word/numbering.xml');
 if(nx){const N=xmlDoc(nx);
  [...N.getElementsByTagName('w:abstractNum')].forEach(a=>{const id=a.getAttribute('w:abstractNumId');[...a.getElementsByTagName('w:lvl')].forEach(l=>{const f=l.getElementsByTagName('w:numFmt')[0];lvl[id+'-'+l.getAttribute('w:ilvl')]=f?f.getAttribute('w:val'):'bullet'})});
  [...N.getElementsByTagName('w:num')].forEach(n=>{const a=n.getElementsByTagName('w:abstractNumId')[0];if(a)numMap[n.getAttribute('w:numId')]=a.getAttribute('w:val')})}
 const D=xmlDoc(xml),body=D.getElementsByTagName('w:body')[0];if(!body)throw Error('Documento Word vazio ou inválido.');
 const at=(e,n)=>e?e.getAttribute('w:'+n):null;
 const sty={},sx=await zread(z,'word/styles.xml');
 if(sx)[...xmlDoc(sx).getElementsByTagName('w:style')].forEach(s=>{const pp=kids(s,'pPr')[0];sty[s.getAttribute('w:styleId')]={name:at(kids(s,'name')[0],'val')||'',based:at(kids(s,'basedOn')[0],'val'),np:pp?kids(pp,'numPr')[0]:null}});
 const sres=id=>{const o={hl:0,np:null};let g=0;while(id&&sty[id]&&g++<10){const s=sty[id];if(!o.hl){const m=/^(?:heading|t[ií]tulo)\s*([1-6])$/i.exec(s.name);if(m)o.hl=+m[1];else if(/^title$/i.test(s.name))o.hl=1}if(!o.np&&s.np)o.np=s.np;id=s.based}return o};
 const run=r=>{
  const pr=kids(r,'rPr')[0];let t='';
  [...r.children].forEach(c=>{const n=c.localName;
   if(n==='t')t+=esc(c.textContent);
   else if(n==='tab')t+='&emsp;';
   else if(n==='noBreakHyphen')t+='-';
   else if(n==='br'||n==='cr')t+=at(c,'type')==='page'?'<div style="page-break-after:always;border-top:1px dashed #99a;margin:14px 0"></div>':'<br>';
   else if(n==='drawing'||n==='pict'){const b=c.getElementsByTagName('a:blip')[0],v=c.getElementsByTagName('v:imagedata')[0],id=b?b.getAttribute('r:embed'):v?v.getAttribute('r:id'):null;if(id&&imgs[id])t+='<img src="'+imgs[id]+'" style="max-width:100%">'}});
  if(!t)return '';
  if(pr){
   const on=n=>{const e=kids(pr,n)[0];return e&&!/^(0|false|off)$/i.test(at(e,'val')||'1')};
   if(on('b'))t='<b>'+t+'</b>';if(on('i'))t='<i>'+t+'</i>';if(on('strike')||on('dstrike'))t='<s>'+t+'</s>';
   const u=kids(pr,'u')[0];if(u&&at(u,'val')!=='none')t='<u>'+t+'</u>';
   const va=at(kids(pr,'vertAlign')[0],'val');if(va==='superscript')t='<sup>'+t+'</sup>';else if(va==='subscript')t='<sub>'+t+'</sub>';
   let css='';
   const cv=at(kids(pr,'color')[0],'val');if(cv&&/^[0-9a-f]{6}$/i.test(cv)&&cv.toLowerCase()!=='000000')css+='color:#'+cv+';';
   const sz=+at(kids(pr,'sz')[0],'val');if(sz)css+='font-size:'+sz/2+'pt;';
   const ff=at(kids(pr,'rFonts')[0],'ascii');if(ff)css+='font-family:\''+ff.replace(/[^\w \-]/g,'')+'\',sans-serif;';
   const hl=at(kids(pr,'highlight')[0],'val');if(hl&&HLC[hl])css+='background:'+HLC[hl]+';';
   const sh=kids(pr,'shd')[0],fill=at(sh,'fill');if(fill&&/^[0-9a-f]{6}$/i.test(fill)&&!hl)css+='background:#'+fill+';';
   if(css)t='<span style="'+css+'">'+t+'</span>'}
  return t};
 const inl=el=>{let o='';
  [...el.children].forEach(c=>{const n=c.localName;
   if(n==='r')o+=run(c);
   else if(n==='hyperlink'){const h=rels[c.getAttribute('r:id')],x=inl(c);o+=h&&/^(https?:|mailto:)/i.test(h)?'<a href="'+esc(h)+'" target="_blank" rel="noopener">'+x+'</a>':x}
   else if(n==='ins'||n==='smartTag'||n==='fldSimple'||n==='sdtContent'||n==='sdt')o+=inl(c)});
  return o};
 const para=p=>{
  const pr=kids(p,'pPr')[0];let tag='p',css='',li=null;
  if(pr){
   const ps=at(kids(pr,'pStyle')[0],'val')||'',sr=sres(ps),hm=/^(?:Heading|T[ií]tulo|Ttulo)\s*([1-6])$/i.exec(ps);
   if(sr.hl)tag='h'+Math.min(3,sr.hl);else if(hm)tag='h'+Math.min(3,+hm[1]);else if(/^(Title|T[ií]tulo|Ttulo)$/i.test(ps))tag='h1';
   const jc=at(kids(pr,'jc')[0],'val');if(jc)css+='text-align:'+({center:'center',right:'right',end:'right',both:'justify',distribute:'justify'}[jc]||'left')+';';
   const ind=kids(pr,'ind')[0],il=+(at(ind,'left')||at(ind,'start')||0);if(il&&tag==='p')css+='margin-left:'+Math.round(il/15)+'px;';
   const np=kids(pr,'numPr')[0]||sr.np;
   if(np){const id=at(kids(np,'numId')[0],'val'),lv=at(kids(np,'ilvl')[0],'val')||'0';
    if(id&&id!=='0'){const f=lvl[numMap[id]+'-'+lv];li=(f==='bullet'||f==='none'||!f)?'ul':'ol';css+='margin-left:'+(24+(+lv)*24)+'px;'}}}
  const h=inl(p),st=css?' style="'+css+'"':'';
  if(li)return{li,html:'<li'+st+'>'+(h||'<br>')+'</li>'};
  return{li:null,html:'<'+tag+st+'>'+(h||'<br>')+'</'+tag+'>'}};
 const tbl=t=>{let o='<table style="border-collapse:collapse;width:100%">';
  kids(t,'tr').forEach(r=>{o+='<tr>';kids(r,'tc').forEach(c=>{const pr=kids(c,'tcPr')[0],gs=+at(kids(pr||c,'gridSpan')[0],'val')||1;o+='<td style="border:1px solid #666;padding:4px;vertical-align:top"'+(gs>1?' colspan="'+gs+'"':'')+'>'+(blocks(c)||'<br>')+'</td>'});o+='</tr>'});
  return o+'</table><p><br></p>'};
 const blocks=el=>{let o='',cur=null;const fl=()=>{if(cur){o+='<'+cur.t+'>'+cur.h+'</'+cur.t+'>';cur=null}};
  [...el.children].forEach(c=>{const n=c.localName;
   if(n==='p'){const r=para(c);if(r.li){if(!cur||cur.t!==r.li){fl();cur={t:r.li,h:''}}cur.h+=r.html}else{fl();o+=r.html}}
   else if(n==='tbl'){fl();o+=tbl(c)}
   else if(n==='sdt'){const sc=kids(c,'sdtContent')[0];if(sc){fl();o+=blocks(sc)}}});
  fl();return o};
 return blocks(body)};
const odt=async z=>{
 const x=await zread(z,'content.xml');if(!x)throw Error('Documento OpenDocument vazio.');
 const D=xmlDoc(x),tx=D.getElementsByTagName('office:text')[0];if(!tx)throw Error('Documento OpenDocument vazio.');
 const inl=el=>{let o='';el.childNodes.forEach(c=>{
   if(c.nodeType===3)o+=esc(c.nodeValue);
   else if(c.nodeType===1){const n=c.localName;
    if(n==='s')o+='&nbsp;'.repeat(+c.getAttribute('text:c')||1);else if(n==='tab')o+='&emsp;';else if(n==='line-break')o+='<br>';
    else if(n==='a'){const h=c.getAttribute('xlink:href')||'';o+=/^(https?:|mailto:)/i.test(h)?'<a href="'+esc(h)+'" target="_blank" rel="noopener">'+inl(c)+'</a>':inl(c)}
    else if(n==='span')o+=inl(c)}});return o};
 const blk=el=>{let o='';[...el.children].forEach(c=>{const n=c.localName;
   if(n==='h')o+='<h'+Math.min(3,+c.getAttribute('text:outline-level')||1)+'>'+inl(c)+'</h'+Math.min(3,+c.getAttribute('text:outline-level')||1)+'>';
   else if(n==='p')o+='<p>'+(inl(c)||'<br>')+'</p>';
   else if(n==='list')o+='<ul>'+[...c.children].map(i=>'<li>'+(blk(i).replace(/^<p>|<\/p>$/g,'')||'<br>')+'</li>').join('')+'</ul>';
   else if(n==='table'){o+='<table style="border-collapse:collapse;width:100%">';c.getElementsByTagName('table:table-row').length&&[...c.getElementsByTagName('table:table-row')].forEach(r=>{o+='<tr>';[...r.children].filter(k=>k.localName==='table-cell').forEach(k=>{o+='<td style="border:1px solid #666;padding:4px">'+(blk(k)||'<br>')+'</td>'});o+='</tr>'});o+='</table><p><br></p>'}
   else if(n==='section')o+=blk(c)});return o};
 return blk(tx)};
const rtf=s=>{
 let out='',i=0,d=0,skip=-1,uc=1,skipN=0;const stack=[],cp=new TextDecoder('windows-1252'),
  DST=/^\\\*|^\\(?:fonttbl|colortbl|stylesheet|info|pict|header|footer|headerl|headerr|footerl|footerr|object|themedata|colorschememapping|latentstyles|datastore|listtable|listoverridetable|rsidtbl|generator|xmlnstbl|private)\b/;
 const put=c=>{if(skip>=0)return;if(skipN>0){skipN--;return}out+=c};
 while(i<s.length){const c=s[i];
  if(c==='{'){stack.push(uc);d++;i++;if(skip<0&&DST.test(s.slice(i,i+30)))skip=d;continue}
  if(c==='}'){if(d===skip)skip=-1;if(stack.length)uc=stack.pop();d--;i++;continue}
  if(c==='\\'){
   const nx=s[i+1];
   if(nx==="'"){const h=s.substr(i+2,2);i+=4;if(skip<0){if(skipN>0)skipN--;else out+=cp.decode(new Uint8Array([parseInt(h,16)||63]))}continue}
   if(/[a-zA-Z]/.test(nx||'')){
    const m=/^\\([a-zA-Z]+)(-?\d+)?[ ]?/.exec(s.slice(i,i+40));if(!m){i++;continue}
    i+=m[0].length;const w=m[1],v=m[2]==null?null:+m[2];
    if(skip>=0)continue;
    if(w==='par'||w==='line'||w==='sect'||w==='page')out+='\n';
    else if(w==='tab'||w==='cell')out+='\t';
    else if(w==='row')out+='\n';
    else if(w==='u'&&v!=null){const cc=v<0?v+65536:v;out+=cc>=0xF000&&cc<=0xF0FF?'•':String.fromCharCode(cc);skipN=uc}
    else if(w==='uc'&&v!=null)uc=v;
    else if(w==='emdash')out+='—';else if(w==='endash')out+='–';else if(w==='bullet')out+='•';
    else if(w==='lquote')out+='‘';else if(w==='rquote')out+='’';else if(w==='ldblquote')out+='“';else if(w==='rdblquote')out+='”';
    continue}
   if(nx==='*'){i+=2;continue}
   if(nx==='\n'||nx==='\r'){if(skip<0)out+='\n';i+=2;continue}
   if(nx==='~'){put('\u00a0');i+=2;continue}
   if(nx==='-'||nx==='_'){i+=2;continue}
   put(nx);i+=2;continue}
  if(c==='\r'||c==='\n'){i++;continue}
  put(c);i++}
 return out};
/* .doc binário antigo (Word 97-2003): leitura do texto pela tabela de pedaços */
const binDoc=a=>{
 const dv=new DataView(a.buffer,a.byteOffset,a.byteLength),ss=1<<dv.getUint16(0x1E,true),ms=1<<dv.getUint16(0x20,true),cut=dv.getUint32(0x38,true);
 const sec=n=>a.subarray(512+n*ss,512+(n+1)*ss);
 const fat=[],difat=[];for(let i=0;i<109;i++){const v=dv.getUint32(0x4C+i*4,true);if(v<0xFFFFFFFA)difat.push(v)}
 let dn=dv.getUint32(0x44,true),dc=dv.getUint32(0x48,true);
 while(dc-->0&&dn<0xFFFFFFFA){const b=512+dn*ss;for(let i=0;i<ss/4-1;i++){const v=dv.getUint32(b+i*4,true);if(v<0xFFFFFFFA)difat.push(v)}dn=dv.getUint32(b+ss-4,true)}
 difat.forEach(n=>{const b=512+n*ss;for(let i=0;i<ss/4;i++)fat.push(dv.getUint32(b+i*4,true))});
 const chain=(st,tab,get,sz)=>{const o=[];let n=st,g=0;while(n<0xFFFFFFFA&&g++<1e6){o.push(get(n));n=tab[n]}const r=new Uint8Array(o.length*sz);o.forEach((x,i)=>r.set(x,i*sz));return r};
 const dir=chain(dv.getUint32(0x30,true),fat,sec,ss),ents=[];
 for(let p=0;p+128<=dir.length;p+=128){const dd=new DataView(dir.buffer,dir.byteOffset+p,128),nl=dd.getUint16(64,true);if(!nl)continue;let nm='';for(let k=0;k<nl/2-1;k++)nm+=String.fromCharCode(dd.getUint16(k*2,true));ents.push({nm,t:dd.getUint8(66),st:dd.getUint32(116,true),sz:dd.getUint32(120,true)})}
 const root=ents.find(e=>e.t===5);if(!root)throw Error('Arquivo .doc inválido.');
 const mini=chain(root.st,fat,sec,ss),mfatRaw=chain(dv.getUint32(0x3C,true),fat,sec,ss),mfat=[];
 for(let i=0;i+4<=mfatRaw.length;i+=4)mfat.push(new DataView(mfatRaw.buffer,mfatRaw.byteOffset+i,4).getUint32(0,true));
 const stream=e=>{if(!e)return null;const r=e.sz<cut?chain(e.st,mfat,n=>mini.subarray(n*ms,(n+1)*ms),ms):chain(e.st,fat,sec,ss);return r.subarray(0,e.sz)};
 const wd=stream(ents.find(e=>e.nm==='WordDocument'));if(!wd)throw Error('Este arquivo não parece ser um documento do Word.');
 const f=new DataView(wd.buffer,wd.byteOffset,wd.byteLength);
 if(f.getUint16(0,true)!==0xA5EC)throw Error('Este arquivo não parece ser um documento do Word.');
 const fl=f.getUint16(0x0A,true);if(fl&0x0100)throw Error('Documento Word protegido por senha: não é possível abrir.');
 const tb=stream(ents.find(e=>e.nm===((fl&0x0200)?'1Table':'0Table')));if(!tb)throw Error('Não foi possível ler este .doc.');
 const csw=f.getUint16(32,true),cslw=f.getUint16(34+csw*2,true),lwo=36+csw*2,ccp=f.getUint32(lwo+3*4,true),fo=lwo+cslw*4+2,fcClx=f.getUint32(fo+33*8,true),lcb=f.getUint32(fo+33*8+4,true);
 const T=new DataView(tb.buffer,tb.byteOffset,tb.byteLength);let p=fcClx;const end=fcClx+lcb;
 while(p<end&&tb[p]===1){p+=3+T.getUint16(p+1,true)}
 if(tb[p]!==2)throw Error('Não foi possível ler o texto deste .doc.');
 const plc=p+5,n=(T.getUint32(p+1,true)-4)/12;let txt='';
 for(let i=0;i<n;i++){
  const c0=T.getUint32(plc+i*4,true),c1=T.getUint32(plc+(i+1)*4,true),pc=plc+(n+1)*4+i*8,raw=T.getUint32(pc+2,true),comp=!!(raw&0x40000000),fc=raw&0x3FFFFFFF;
  const cnt=Math.min(c1,ccp)-c0;if(cnt<=0)break;
  txt+=comp?dec(wd.subarray(fc/2,fc/2+cnt),'windows-1252'):dec(wd.subarray(fc,fc+cnt*2),'utf-16le')}
 txt=txt.replace(/\x13[^\x14\x15]*\x14/g,'').replace(/[\x01\x08\x13\x14\x15]/g,'').replace(/\x07\x07/g,'\n').replace(/\x07/g,'\t').replace(/[\x0B\x0C]/g,'\n').replace(/\r/g,'\n');
 return txt.split('\n').map(l=>'<p>'+(esc(l)||'<br>')+'</p>').join('')};
const txtHtml=t=>t.split(/\r?\n/).map(l=>'<p>'+(esc(l)||'<br>')+'</p>').join('');
const cleanHtml=t=>{const d=new DOMParser().parseFromString(t,'text/html');d.querySelectorAll('script,style,meta,link,iframe,object,embed').forEach(e=>e.remove());d.body.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(a=>{if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))e.removeAttribute(a.name)}));return d.body.innerHTML};
const load=async(blob,n)=>{
 try{
  const a=typeof blob==='string'?new TextEncoder().encode(blob):await u8(blob),nm=n||name,sig=(...b)=>b.every((x,i)=>a[i]===x);
  let html=null,conv=0;
  if(sig(0x50,0x4B)){
   const z=await unzip(a);
   if(z.has('word/document.xml')){html=await docx(z);conv=1}
   else if(z.has('content.xml')&&/opendocument\.text/.test(await zread(z,'mimetype'))){html=await odt(z);conv=1}
   else throw Error('Este arquivo não é um documento de texto (.docx ou .odt).')}
  else if(sig(0xD0,0xCF,0x11,0xE0)){html=binDoc(a);conv=1}
  else if(sig(0x25,0x50,0x44,0x46))throw Error('PDF não pode ser aberto no Bloco de Notas.');
  else{
   const t=decText(a);
   if(/^\s*\{\\rtf/.test(t)){html=txtHtml(rtf(t));conv=1}
   else if(/\.html?$/i.test(nm)||/^\s*<(!doctype|html)/i.test(t)||(/\.doc$/i.test(nm)&&/<\s*(html|body|p|div|table|br)\b/i.test(t)))html=cleanHtml(t);
   else{if(/\0/.test(t.slice(0,2000)))throw Error('Formato não suportado. Use .txt, .rtf, .html, .doc, .docx ou .odt.');html=txtHtml(t)}}
  name=conv?nm.replace(/\.[^.]+$/,'')+'.html':nm;saved=conv?0:1;setDoc(html);
  if(conv)toast('Aberto: '+nm+' (salve para criar uma cópia .html editável)')
 }catch(e){toast(e&&e.message?e.message:'Não foi possível abrir o arquivo.')}};
const pick=async()=>{await fsReady;const l=FSD.a.filter(i=>!i.x&&i.k==='f'&&i.d instanceof Blob&&NOTEX.test(i.n)),o=E('div','nov'),bx=E('div','bx','<b>Abrir documento</b><br><br>');l.forEach(i=>{const x=E('button','nbt');x.textContent=i.n;x.onclick=()=>{o.remove();load(i.d,i.n)};bx.append(x)});if(!l.length)bx.append('Nenhum documento de texto (.txt, .docx, .doc, .rtf...) encontrado. Salve um com 💾.');const c=E('button','nbt','Cancelar');c.onclick=()=>o.remove();bx.append(c);o.append(bx);b.append(o)};
P.Arquivo=[bt('📄 Novo','Novo documento',()=>{if(confirm('Descartar o documento atual?')){saved=0;name='Documento.html';setDoc('','','')}}),bt('📂 Abrir...','Abrir do computador (.txt .docx .doc .rtf .odt .html .md)',()=>op.click()),bt('🗂 Abrir dos Arquivos','Abrir da pasta Documentos',pick),sp(),bt('💾 Salvar','Salvar nos Documentos (Ctrl+S)',save),sl('Baixar como',[['html','Página Web (.html)'],['doc','Word (.doc)'],['txt','Texto (.txt)']],dl),bt('🖨 Imprimir / PDF','Imprimir ou salvar como PDF (Ctrl+P)',prt)];
P['Início']=[bt('↶','Desfazer (Ctrl+Z)',()=>X('undo')),bt('↷','Refazer (Ctrl+Y)',()=>X('redo')),sp(),bt('✂','Recortar',()=>X('cut')),bt('⧉','Copiar',()=>X('copy')),bt('📋','Colar',async()=>{try{X('insertText',await navigator.clipboard.readText())}catch(e){toast('Use Ctrl+V para colar.')}}),sp(),sl('Fonte',fonts,v=>X('fontName',v)),sl('Tamanho',sizes,fs),sp(),
bt('<b>N</b>','Negrito (Ctrl+B)',()=>X('bold'),'bold'),bt('<i>I</i>','Itálico (Ctrl+I)',()=>X('italic'),'italic'),bt('<u>S</u>','Sublinhado (Ctrl+U)',()=>X('underline'),'underline'),bt('<s>ab</s>','Tachado',()=>X('strikeThrough'),'strikeThrough'),bt('x₂','Subscrito',()=>X('subscript'),'subscript'),bt('x²','Sobrescrito',()=>X('superscript'),'superscript'),
sl('Aa',[['u','MAIÚSCULAS'],['l','minúsculas'],['t','Cada Palavra']],v=>{const t=sg().toString();if(t)X('insertText',v==='u'?t.toUpperCase():v==='l'?t.toLowerCase():t.toLowerCase().replace(/(^|\s)\S/g,m=>m.toUpperCase()))}),
co('A','Cor da fonte',v=>X('foreColor',v),'#ff0000'),co('🖍','Cor de realce',v=>X('hiliteColor',v),'#ffff00'),bt('⌫A','Limpar formatação',()=>{X('removeFormat');X('formatBlock','P')}),sp(),
bt('☰','Alinhar à esquerda',()=>X('justifyLeft'),'justifyLeft'),bt('≡','Centralizar',()=>X('justifyCenter'),'justifyCenter'),bt('☷','Alinhar à direita',()=>X('justifyRight'),'justifyRight'),bt('▤','Justificar',()=>X('justifyFull'),'justifyFull'),sp(),
bt('•','Marcadores',()=>X('insertUnorderedList'),'insertUnorderedList'),bt('1.','Numeração',()=>X('insertOrderedList'),'insertOrderedList'),bt('⇤','Diminuir recuo',()=>X('outdent')),bt('⇥','Aumentar recuo',()=>X('indent')),
sl('Espaçamento',[['1','1,0'],['1.15','1,15'],['1.5','1,5'],['2','2,0'],['3','3,0']],v=>blk(e=>e.style.lineHeight=v)),
sl('Estilos',[['P','Normal'],['H1','Título 1'],['H2','Título 2'],['H3','Título 3'],['BLOCKQUOTE','Citação'],['PRE','Código']],v=>X('formatBlock',v)),sp(),
bt('🔍','Localizar e substituir (Ctrl+F)',()=>{FI.hidden=!FI.hidden;if(!FI.hidden)fq.focus()})];
P.Inserir=[bt('▦ Tabela','Inserir tabela',()=>{const r=+prompt('Linhas:','3'),c=+prompt('Colunas:','3');if(!r||!c)return;X('insertHTML','<table style="width:100%">'+('<tr>'+'<td><br></td>'.repeat(c)+'</tr>').repeat(r)+'</table><p><br></p>')}),
bt('+Linha','Inserir linha abaixo',()=>tc((c,r)=>{const n=r.cloneNode(true);n.querySelectorAll('td,th').forEach(x=>x.innerHTML='<br>');r.after(n)})),bt('+Coluna','Inserir coluna à direita',()=>tc((c,r,t,i)=>[...t.rows].forEach(q=>{q.insertCell(i+1).innerHTML='<br>'}))),
bt('−Linha','Excluir linha',()=>tc((c,r)=>r.remove())),bt('−Coluna','Excluir coluna',()=>tc((c,r,t,i)=>[...t.rows].forEach(q=>q.deleteCell(i)))),bt('✖Tabela','Excluir tabela',()=>tc((c,r,t)=>t.remove())),
bt('Mesclar →','Mesclar com a célula da direita',()=>tc((c)=>{const n=c.nextElementSibling;if(!n)return;c.colSpan=(c.colSpan||1)+(n.colSpan||1);if(n.innerHTML!=='<br>')c.innerHTML+=' '+n.innerHTML;n.remove()})),sp(),
bt('🖼 Imagem','Inserir imagem',()=>img.click()),bt('🔗 Link','Inserir hiperlink',()=>{const u=prompt('Endereço do link:','https://');if(u)X('createLink',u)}),bt('Remover link','Remover hiperlink',()=>X('unlink')),sp(),
bt('― Linha','Linha horizontal',()=>X('insertHorizontalRule')),bt('⤓ Quebra','Quebra de página',()=>X('insertHTML','<div style="page-break-after:always;border-top:1px dashed #99a;margin:14px 0"></div><p><br></p>')),bt('📅 Data','Data e hora',()=>X('insertText',new Date().toLocaleString('pt-BR'))),
sl('Ω Símbolo',[...'©®™€£¥°±×÷≠≈≤≥∞π√∑µ½¼¾²³•→←↑↓♥★✓§¶'].map(c=>[c,c]),v=>X('insertText',v))];
P.Layout=[sl('Margens',[['48','Estreita'],['96','Normal'],['144','Larga']],v=>{mg=+v;lay();upd()}),sl('Orientação',[['0','Retrato'],['1','Paisagem']],v=>{ori=+v;lay();upd()}),sl('Tamanho',[['a4','A4'],['lt','Carta']],v=>{sz=v;lay();upd()}),
sl('Colunas',[['1','Uma'],['2','Duas'],['3','Três']],v=>{ED.style.columnCount=v;ED.style.columnGap='30px'}),sl('Após parágrafo',[['0','0 pt'],['8pt','8 pt'],['16pt','16 pt']],v=>blk(e=>e.style.marginBottom=v)),co('▭','Cor da página',v=>PG.style.background=v,'#ffffff')];
P['Revisão']=[bt('🔢 Contar palavras','Contagem (da seleção ou do texto todo)',()=>{const t=(sg().toString()||ED.innerText).trim();toast('Palavras: '+(t?t.split(/\s+/).length:0)+' · Caracteres: '+t.length+' · Parágrafos: '+ED.querySelectorAll('p,div,h1,h2,h3,li').length)}),
bt('✔ Ortografia','Ligar/desligar verificação ortográfica',()=>{ED.spellcheck=!ED.spellcheck;ED.blur();ED.focus();toast('Verificação ortográfica '+(ED.spellcheck?'ativada':'desativada'))}),
bt('💬 Comentário','Comentar o texto selecionado',()=>{const t=sg().toString();if(!t)return toast('Selecione um texto.');const c=prompt('Comentário:');if(c)X('insertHTML','<span class="ncm" title="'+esc(c)+'" style="background:#fff3a0;border-bottom:2px solid #e8c200">'+esc(t)+'</span>')}),
bt('Remover comentários','Remover todos os comentários',()=>{ED.querySelectorAll('.ncm').forEach(e=>e.replaceWith(...e.childNodes));upd()})];
P.Exibir=[sl('Zoom',[50,75,100,125,150,200].map(z=>[z,z+'%']),v=>{PG.style.zoom=v/100}),bt('⛶ Tela cheia','Maximizar a janela',()=>w.el.classList.toggle('mx')),bt('📖 Leitura','Alternar leitura/edição',()=>{const r=ED.contentEditable!=='true';HD.contentEditable=FT.contentEditable=ED.contentEditable=r;toast(r?'Modo de edição':'Modo leitura')})];
const show=k=>{[...T.children].forEach(s=>s.classList.toggle('on',s.textContent===k));RB.textContent='';P[k].forEach(x=>RB.append(x))};
Object.keys(P).forEach(k=>{const s=E('span');s.textContent=k;s.onclick=()=>show(k);T.append(s)});
FI.append(fq,bt('Próximo','Localizar próximo',()=>{rs();if(fq.value&&!window.find(fq.value,false,false,true))toast('Não encontrado.')}),fr,bt('Substituir','Substituir',()=>{rs();if(fq.value&&sg().toString().toLowerCase()===fq.value.toLowerCase())X('insertText',fr.value);window.find(fq.value,false,false,true)}),
bt('Todos','Substituir tudo',()=>{if(!fq.value)return;let n=0;const wk=document.createTreeWalker(ED,4),a=[];while(wk.nextNode())a.push(wk.currentNode);const re=new RegExp(fq.value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');a.forEach(t=>{t.nodeValue=t.nodeValue.replace(re,()=>(n++,fr.value))});toast(n+' substituição(ões).');upd()}),bt('✕','Fechar',()=>FI.hidden=true));
ED.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();X(e.shiftKey?'outdent':'indent')}};
R.addEventListener('keydown',e=>{if(!e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase();if(k==='s'){e.preventDefault();save()}else if(k==='f'){e.preventDefault();FI.hidden=false;fq.focus()}else if(k==='p'){e.preventDefault();prt()}});
ED.onpaste=e=>{const f=[...(e.clipboardData?.files||[])].find(f=>/^image\//.test(f.type));if(f){e.preventDefault();putImg(f)}};
ED.oninput=HD.oninput=FT.oninput=upd;ED.onkeyup=ED.onmouseup=refresh;
b.append(img,op);setDoc(LS.notedoc,LS.notehd,LS.noteft);lay();show('Início');R.addEventListener('dragover',e=>{if([...(e.dataTransfer?.types||[])].includes('Files'))e.preventDefault()});R.addEventListener('drop',e=>{const f=e.dataTransfer?.files[0];if(!f)return;e.preventDefault();/^image\//.test(f.type)?putImg(f):load(f,f.name)});
APPH.note=item=>load(item.d,item.n);
const st=w.stop;w.stop=()=>{st?.();clearTimeout(sv);LS.notedoc=ED.innerHTML;LS.notehd=HD.innerHTML;LS.noteft=FT.innerHTML;document.removeEventListener('selectionchange',onSel);delete APPH.note}}
function paint(b,w){b.style.cssText+=';align-items:stretch;justify-content:flex-start;padding:0;gap:0;background:#c0c0c0;font:11px Tahoma,"Segoe UI",sans-serif;color:#000';
 const TI={er:'<path d="M2 10l5-6 6 4-4 5H5z" fill="#f4a0b0" stroke="#000"/>',fl:'<path d="M3 8l5-5 5 5-5 5z" fill="#fff" stroke="#000"/><path d="M13 9c1.5 2 1 3.5 0 3.5S11.5 11 13 9z" fill="#08f" stroke="#000" stroke-width=".6"/>',pk:'<path d="M10 2l4 4-2 1-1-1-5 5-2 .5.5-2 5-5-1-1z" fill="#ddd" stroke="#000"/>',zm:'<circle cx="6.5" cy="6.5" r="4" fill="#cfe8ff" stroke="#000"/><path d="M9.5 9.5l5 5" stroke="#000" stroke-width="2"/>',pn:'<path d="M3 13l1-3 8-8 2 2-8 8z" fill="#ffd34d" stroke="#000"/>',br:'<path d="M13 2l1 1-5 6-2-2z" fill="#a66" stroke="#000"/><path d="M7 7l2 2c0 3-3 4-6 4 2-1 2-3 4-6z" fill="#e22" stroke="#000"/>',ab:'<rect x="2" y="7" width="6" height="7" fill="#ddd" stroke="#000"/><path d="M8 8h3M8 10h2" stroke="#000"/><circle cx="12" cy="4" r=".7"/><circle cx="14" cy="6" r=".7"/><circle cx="13" cy="8" r=".7"/><circle cx="11" cy="6" r=".7"/>',tx:'<text x="4" y="13" font-family="serif" font-weight="bold" font-size="13">A</text>',ln:'<path d="M2 14L14 2" stroke="#000" stroke-width="1.5"/>',rc:'<rect x="2.5" y="4.5" width="11" height="8" fill="none" stroke="#000"/>',el:'<ellipse cx="8" cy="8" rx="6" ry="4.5" fill="none" stroke="#000"/>',rr:'<rect x="2.5" y="4.5" width="11" height="8" rx="3" fill="none" stroke="#000"/>'},
 TN={er:'Borracha',fl:'Preencher com cor',pk:'Selecionar cor',zm:'Ampliação',pn:'Lápis',br:'Pincel',ab:'Aerógrafo',tx:'Texto',ln:'Linha',rc:'Retângulo',el:'Elipse',rr:'Retângulo arredondado'};
 const PAL='000000 808080 800000 808000 008000 008080 000080 800080 808040 004040 0080ff 004080 4000ff 804000 ffffff c0c0c0 ff0000 ffff00 00ff00 00ffff 0000ff ff00ff ffff80 00ff80 80ffff 8080ff ff0080 ff8040'.split(' ').map(h=>'#'+h);
 const mb=E('div','pm'),pr=E('div','pr'),pl=E('div','pl'),tg=E('div','pt2'),po=E('div','po'),pcw=E('div','pcw'),c=E('canvas'),pf=E('div','pf'),cb=E('div','pcb'),pal=E('div','pal2'),stat=E('div','ps','Para obter Ajuda, clique em Ajuda no menu.');
 let CW=520,CH=300,man=0;c.width=CW;c.height=CH;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,CW,CH);
 let fg='#000000',bgc='#ffffff',tool='pn',sz=1,dn=0,st,sn,cur,undo=[],zoom=1,last,abi;
 const rs=(w,h)=>{w=Math.max(60,Math.min(4000,w|0));h=Math.max(60,Math.min(4000,h|0));if(w===CW&&h===CH)return;const o=x.getImageData(0,0,CW,CH);CW=w;CH=h;c.width=w;c.height=h;x.fillStyle='#fff';x.fillRect(0,0,w,h);x.putImageData(o,0,0);c.style.width=CW*zoom+'px';c.style.height=CH*zoom+'px'};
 const save=()=>{undo.push(x.getImageData(0,0,CW,CH));if(undo.length>25)undo.shift()};
 const P=e=>{const q=c.getBoundingClientRect();return[Math.round((e.clientX-q.left)*CW/q.width),Math.round((e.clientY-q.top)*CH/q.height)]};
 const fgE=E('i','pfg'),bgE=E('i','pbg');cb.append(bgE,fgE);const setc=(r,h)=>{if(r)bgc=h;else fg=h;(r?bgE:fgE).style.background=h};setc(0,fg);setc(1,bgc);
 [['Novo',()=>{save();x.fillStyle='#fff';x.fillRect(0,0,CW,CH)}],['Abrir',()=>fi.click()],['Salvar',()=>c.toBlob(bl=>{const a=E('a');a.href=URL.createObjectURL(bl);a.download='imagem.png';a.click()})],['Desfazer',()=>{const u=undo.pop();if(u){rs(u.width,u.height);x.putImageData(u,0,0)}}]].forEach(m=>{const s=E('span','',m[0]);s.onclick=m[1];mb.append(s)});
 const fi=E('input');fi.type='file';fi.accept='image/*';fi.hidden=true;fi.onchange=()=>{const f=fi.files[0];if(!f)return;const im=new Image();im.onload=()=>{save();x.fillStyle='#fff';x.fillRect(0,0,CW,CH);const k=Math.min(1,CW/im.width,CH/im.height);x.drawImage(im,0,0,im.width*k,im.height*k)};im.src=URL.createObjectURL(f)};mb.append(fi);
 Object.keys(TI).forEach(k=>{const t=E('button','pt'+(k===tool?' on':''),'<svg viewBox="0 0 16 16" width="16" height="16">'+TI[k]+'</svg>');t.title=TN[k];t.onclick=()=>{tool=k;tg.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===t))};tg.append(t)});
 [1,3,5,8].forEach(n=>{const o=E('div','pz'+(n===sz?' on':''),'<i style="height:'+n+'px"></i>');o.onclick=()=>{sz=n;po.querySelectorAll('.pz').forEach(y=>y.classList.toggle('on',y===o))};po.append(o)});
 PAL.slice(0,14).concat(PAL.slice(14)).forEach(h=>{const s=E('b');s.style.background=h;s.onclick=()=>setc(0,h);s.oncontextmenu=e=>{e.preventDefault();setc(1,h)};pal.append(s)});
 function fill(px,py,col){const im=x.getImageData(0,0,CW,CH),D=im.data,i0=(py*CW+px)*4,o=[D[i0],D[i0+1],D[i0+2]],n=[1,3,5].map(k=>parseInt(col.substr(k,2),16));if(o.every((v,k)=>v===n[k]))return;const S=[[px,py]];while(S.length){const[a,b2]=S.pop();if(a<0||b2<0||a>=CW||b2>=CH)continue;const i=(b2*CW+a)*4;if(D[i]!==o[0]||D[i+1]!==o[1]||D[i+2]!==o[2])continue;D[i]=n[0];D[i+1]=n[1];D[i+2]=n[2];S.push([a+1,b2],[a-1,b2],[a,b2+1],[a,b2-1])}x.putImageData(im,0,0)}
 c.oncontextmenu=e=>e.preventDefault();
 c.onpointerdown=e=>{e.preventDefault();const r=e.button===2,col=r?bgc:fg,p=P(e);c.setPointerCapture(e.pointerId);
  if(tool==='fl'){save();fill(p[0],p[1],col);return}
  if(tool==='pk'){const d=x.getImageData(p[0],p[1],1,1).data;setc(r,'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''));return}
  if(tool==='zm'){zoom=zoom===1?2:1;c.style.width=CW*zoom+'px';c.style.height=CH*zoom+'px';return}
  if(tool==='tx'){const t=prompt('Texto:');if(t){save();x.fillStyle=col;x.font=(10+sz*4)+'px Arial';x.textBaseline='top';x.fillText(t,p[0],p[1])}return}
  dn=1;st=last=p;save();sn=x.getImageData(0,0,CW,CH);cur=col;x.lineJoin='round';x.lineCap=tool==='er'?'square':'round';
  if(tool==='pn'||tool==='br'||tool==='er'){x.strokeStyle=tool==='er'?bgc:col;x.lineWidth=tool==='er'?sz*4+4:tool==='br'?sz*2+2:sz;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+.01,p[1]);x.stroke();x.beginPath();x.moveTo(p[0],p[1])}
  if(tool==='ab'){const sp=()=>{if(!dn)return clearInterval(abi);x.fillStyle=cur;for(let i=0;i<14;i++){const a=Math.random()*6.283,d=Math.random()*(sz*4+4);x.fillRect(last[0]+Math.cos(a)*d,last[1]+Math.sin(a)*d,1,1)}};clearInterval(abi);abi=setInterval(sp,16)}};
 c.onpointermove=e=>{const p=P(e);stat.textContent=p[0]+', '+p[1];if(!dn)return;last=p;
  if(tool==='pn'||tool==='br'||tool==='er'){x.lineTo(p[0],p[1]);x.stroke();x.beginPath();x.moveTo(p[0],p[1])}
  else if(tool!=='ab'){x.putImageData(sn,0,0);x.strokeStyle=cur;x.lineWidth=sz;x.beginPath();
   if(tool==='ln'){x.moveTo(st[0],st[1]);x.lineTo(p[0],p[1])}else if(tool==='rc')x.rect(st[0],st[1],p[0]-st[0],p[1]-st[1]);else if(tool==='rr')x.roundRect(Math.min(st[0],p[0]),Math.min(st[1],p[1]),Math.abs(p[0]-st[0]),Math.abs(p[1]-st[1]),12);else x.ellipse((st[0]+p[0])/2,(st[1]+p[1])/2,Math.abs(p[0]-st[0])/2,Math.abs(p[1]-st[1])/2,0,0,7);x.stroke()}};
 c.onpointerup=c.onpointercancel=()=>{dn=0;clearInterval(abi)};
 pl.append(tg,po);const cvw=E('div','pcv');cvw.append(c);['e','s','se'].forEach(d=>{const hd=E('i','pgh pgh-'+d);hd.title='Arraste para mudar o tamanho da área de desenho';hd.onpointerdown=e=>{e.preventDefault();e.stopPropagation();hd.setPointerCapture(e.pointerId);const sx=e.clientX,sy=e.clientY,w0=CW,h0=CH;save();man=1;hd.onpointermove=ev=>rs(d.includes('e')?w0+(ev.clientX-sx)/zoom:CW,d.includes('s')?h0+(ev.clientY-sy)/zoom:CH);hd.onpointerup=()=>{hd.onpointermove=null}};cvw.append(hd)});
  w.pfit=()=>{if(man)return;const nw=Math.floor((pcw.clientWidth-16)/zoom),nh=Math.floor((pcw.clientHeight-16)/zoom);if(nw>CW||nh>CH)rs(Math.max(CW,nw),Math.max(CH,nh))};
  pcw.append(cvw);pr.append(pl,pcw);pf.append(cb,pal);b.append(mb,pr,pf,stat);w.stop=()=>clearInterval(abi)}
function snake(b,w){
 b.classList.add('pico-cart');
 const frame=E('iframe');frame.title='AeroSnake · PICO-8';frame.setAttribute('sandbox','allow-scripts allow-pointer-lock');
 frame.allow='fullscreen; autoplay';frame.allowFullscreen=true;
 const mount=()=>{const bytes=Uint8Array.from(atob($('aerosnake-export').content.textContent.trim()),c=>c.charCodeAt(0));frame.srcdoc=new TextDecoder().decode(bytes)};
 const tools=E('div','pico-tools'),restart=E('button','','Reiniciar cartucho');
 restart.onclick=mount;tools.append(restart);b.append(tools,frame);mount();
 let hidden=false;const update=()=>{const next=document.hidden||w.el.style.display==='none';if(next===hidden)return;hidden=next;frame.contentWindow?.postMessage({type:'aerosnake-visibility',hidden},'*')};
 const observer=new MutationObserver(update);observer.observe(w.el,{attributes:true,attributeFilter:['style']});document.addEventListener('visibilitychange',update);
 w.stop=()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);frame.remove()};
}

function dama(b,w){const[d,s]=board(b);b.classList.add('dm');const m=E('div','dmw'),Lt=E('small','','Sua vez'),L=E('div','dl','<b>Branco</b><div class="gp w" style="width:62px;height:62px;font-size:0"></div>'),R=E('div','dr','<button>Desistir</button><button>Virar</button><button>Deslocar</button><b>Vermelho</b>');L.append(Lt);const rb=R.querySelectorAll('button');rb[0].onclick=()=>{turn='x';s.textContent='Você perdeu!';gS('over');draw()};rb[1].onclick=()=>d.classList.toggle('fl');rb[2].onclick=()=>{s.textContent='';init();gS('start')};m.append(L,d,R);b.append(m,s);b.prepend(gbar('dama',{game:()=>[['Novo jogo',()=>{s.textContent='';init();gS('start')}]],onDiff:()=>{s.textContent='';init();gS('start')},help:'Você joga com as peças vermelhas. Capturar é obrigatório. Escolha o nível no menu Dificuldade.'}));let B,sel,turn,lock,aiTimer;w.stop=()=>clearTimeout(aiTimer);const inb=(r,c)=>r>=0&&c>=0&&r<8&&c<8,own=(p,k)=>p&&p.toLowerCase()===k;
function init(){clearTimeout(aiTimer);B=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>(r+c)%2?(r<3?'b':r>4?'r':''):''));sel=null;turn='r';lock=null;draw()}
function mv(r,c,jump){const p=B[r][c],k=p===p.toUpperCase(),o=[];const ds=k?[[1,1],[1,-1],[-1,1],[-1,-1]]:p==='r'?[[-1,1],[-1,-1]]:[[1,1],[1,-1]];ds.forEach(([a,e])=>{const R=r+a,C=c+e;if(!inb(R,C))return;if(!B[R][C]&&!jump)o.push([R,C]);else if(B[R][C]&&B[R][C].toLowerCase()!==p.toLowerCase()&&inb(R+a,C+e)&&!B[R+a][C+e])o.push([R+a,C+e,R,C])});return o}
const all=(k)=>{const o=[];B.forEach((row,r)=>row.forEach((p,c)=>{if(own(p,k))mv(r,c).forEach(m=>o.push([r,c,...m]))}));const j=o.filter(m=>m[4]!=null);return j.length?j:o};
function go(m){const[r,c,R,C,xr,xc]=m;let p=B[r][c];B[r][c]='';B[R][C]=p;if(xr!=null)B[xr][xc]='';if(p==='r'&&R===0)B[R][C]='R';if(p==='b'&&R===7)B[R][C]='B';if(xr!=null&&mv(R,C,1).some(q=>q[2]!=null)){lock=[R,C];return 1}lock=null}
const dcl=Bd=>Bd.map(r=>r.slice());
function wB(Bd,fn){const o=B,ol=lock;B=Bd;lock=null;try{return fn()}finally{B=o;lock=ol}}
function dap(Bd,q){return wB(Bd,()=>{let again=go(q),g=0;while(again&&g++<8){const j=mv(lock[0],lock[1],1).filter(y=>y[2]!=null);if(!j.length)break;again=go([lock[0],lock[1],...j[0]])}return B})}
const dev=Bd=>{let v=0;Bd.forEach((row,r)=>row.forEach(p=>{if(!p)return;const k=p===p.toUpperCase(),b=p.toLowerCase()==='b',val=k?3:1+(b?r:7-r)*.06;v+=b?val:-val}));return v};
function dmm(Bd,d,k,al,be){const ms=wB(Bd,()=>all(k));if(!ms.length)return k==='b'?-100:100;if(!d)return dev(Bd);let bv=k==='b'?-1e9:1e9;for(const q of ms){const v=dmm(dap(dcl(Bd),q),d-1,k==='b'?'r':'b',al,be);if(k==='b'){if(v>bv)bv=v;if(bv>al)al=bv}else{if(v<bv)bv=v;if(bv<be)be=bv}if(be<=al)break}return bv}
function dbest(m,d){let bv=-1e9,bm=[];m.forEach(q=>{const v=dmm(dap(dcl(B),q),d-1,'r',-1e9,1e9)+Math.random()*.04;if(v>bv+1e-9){bv=v;bm=[q]}else if(Math.abs(v-bv)<=1e-9)bm.push(q)});return bm[Math.random()*bm.length|0]||m[0]}
function ai(){if(turn!=='b')return;const m=all('b');if(!m.length){turn='x';s.textContent='Você venceu!';gS('win');draw();return}const df=gdf('dama'),q=df===1?m[Math.random()*m.length|0]:dbest(m,df===2?2:4);let again=go(q);gS(q[4]!=null?'cap':'move');let g=0;while(again&&g++<8){const j=mv(lock[0],lock[1],1).filter(y=>y[2]!=null);if(!j.length)break;again=go([lock[0],lock[1],...j[0]])}lock=null;turn='r';if(!all('r').length){turn='x';s.textContent='Você perdeu!';gS('over')}draw()}
function draw(){d.innerHTML='';Lt.textContent=turn==='r'?'Sua vez':'Vez do adversário';if(!/venceu|perdeu/.test(s.textContent))s.textContent='Você está jogando como Vermelho. Nível: '+GDFN[gdf('dama')];const pm=sel?mv(sel[0],sel[1]):[];const al=lock?mv(...lock,1).map(m=>[...lock,...m]):all('r');for(let r=0;r<8;r++)for(let c=0;c<8;c++){const i=E('i',(r+c)%2?'d':'l'),p=B[r][c];if(sel&&sel[0]===r&&sel[1]===c)i.classList.add('s');if(sel&&pm.some(m=>m[0]===r&&m[1]===c)&&al.some(m=>m[0]===sel[0]&&m[1]===sel[1]&&m[2]===r&&m[3]===c))i.classList.add('m');if(p){const h=E('div','gp '+(p.toLowerCase()==='r'?'r':'w'),p===p.toUpperCase()?'♛':'');i.append(h)}i.onclick=()=>{if(turn!=='r')return;const m=sel&&al.find(q=>q[0]===sel[0]&&q[1]===sel[1]&&q[2]===r&&q[3]===c);if(m){gS(m[4]!=null?'cap':'move');const ag=go(m);sel=ag?[lock[0],lock[1]]:null;if(!ag){turn='b';aiTimer=setTimeout(ai,450)}draw()}else if(own(p,'r')&&(!lock||lock[0]===r&&lock[1]===c)){sel=[r,c];gS('sel');draw()}};d.append(i)}}init()}
function xad(b,w){const[d,s]=board(b);b.classList.add('xz');const G={r:'♜\uFE0E',n:'♞\uFE0E',b:'♝\uFE0E',q:'♛\uFE0E',k:'♚\uFE0E',p:'♟\uFE0E',R:'♜\uFE0E',N:'♞\uFE0E',B:'♝\uFE0E',Q:'♛\uFE0E',K:'♚\uFE0E',P:'♟\uFE0E'},V={p:1,n:3,b:3,r:5,q:9,k:99};let B,sel,end,thinking=false,aiTimer;w.stop=()=>clearTimeout(aiTimer);const W=p=>p&&p===p.toUpperCase(),inb=(r,c)=>r>=0&&c>=0&&r<8&&c<8;
function init(){clearTimeout(aiTimer);thinking=false;B='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'.split('/').map(l=>[...l.replace(/\d/g,n=>'.'.repeat(n))].map(x=>x==='.'?'':x));sel=null;end=0;draw()}
function gen(r,c){const p=B[r][c],w=W(p),t=p.toLowerCase(),o=[],push=(R,C)=>{if(!inb(R,C))return 0;const q=B[R][C];if(q&&W(q)===w)return 0;o.push([R,C]);return!q},sl=ds=>ds.forEach(([a,e])=>{let R=r+a,C=c+e;while(push(R,C)){R+=a;C+=e}});
if(t==='p'){const a=w?-1:1;if(inb(r+a,c)&&!B[r+a][c]){o.push([r+a,c]);if(r===(w?6:1)&&!B[r+2*a][c])o.push([r+2*a,c])}[-1,1].forEach(e=>{if(inb(r+a,c+e)&&B[r+a][c+e]&&W(B[r+a][c+e])!==w)o.push([r+a,c+e])})}
else if(t==='n')[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(([a,e])=>push(r+a,c+e));else if(t==='k')[-1,0,1].forEach(a=>[-1,0,1].forEach(e=>(a||e)&&push(r+a,c+e)));
if('rq'.includes(t))sl([[1,0],[-1,0],[0,1],[0,-1]]);if('bq'.includes(t))sl([[1,1],[1,-1],[-1,1],[-1,-1]]);return o}
function mov(a,b2,c,e){const t=B[c][e];B[c][e]=B[a][b2];B[a][b2]='';if(B[c][e]==='P'&&c===0)B[c][e]='Q';if(B[c][e]==='p'&&c===7)B[c][e]='q';if(t.toLowerCase()==='k'){end=1;s.textContent=W(t)?'Xeque-mate: você perdeu!':'Você venceu!';gS(W(t)?'over':'win')}}
const xcl=Bd=>Bd.map(r=>r.slice());
function xg(Bd,w){const o=B;B=Bd;try{const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=Bd[r][c];if(p&&W(p)===w)gen(r,c).forEach(([R,C])=>out.push([r,c,R,C]))}return out}finally{B=o}}
function xa(Bd,q){const n=xcl(Bd),p=n[q[0]][q[1]];n[q[0]][q[1]]='';n[q[2]][q[3]]=p;if(p==='P'&&q[2]===0)n[q[2]][q[3]]='Q';if(p==='p'&&q[2]===7)n[q[2]][q[3]]='q';return n}
function xe(Bd){let v=0,kw=0,kb=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=Bd[r][c];if(!p)continue;const t=p.toLowerCase();if(t==='k'){if(W(p))kw=1;else kb=1;continue}let a=V[t]*10;if(t==='p')a+=(W(p)?6-r:r-1)*.4;else a+=(3.5-Math.abs(3.5-c))*.15+(3.5-Math.abs(3.5-r))*.15;v+=W(p)?-a:a}if(!kw)return 10000;if(!kb)return -10000;return v}
function xm(Bd,d,w,al,be){const ms=xg(Bd,w);if(!d||!ms.length)return xe(Bd);const e0=xe(Bd);if(Math.abs(e0)>=10000)return e0;ms.sort((a,b)=>(Bd[b[2]][b[3]]?1:0)-(Bd[a[2]][a[3]]?1:0));let bv=w?1e9:-1e9;for(const q of ms){const v=xm(xa(Bd,q),d-1,!w,al,be);if(w){if(v<bv)bv=v;if(bv<be)be=bv}else{if(v>bv)bv=v;if(bv>al)al=bv}if(be<=al)break}return bv}
function ai(){if(end)return;thinking=false;const df=gdf('xad'),ms=xg(B,false);if(!ms.length){end=true;s.textContent='Empate: o adversário não tem movimentos.';draw();return}let q;
 if(df===1){q=ms.map(m=>[m,Math.random()*10+(B[m[2]][m[3]]?3:0)]).sort((a,b)=>b[1]-a[1])[0][0]}
 else if(df===2){q=ms.map(m=>{const t=B[m[2]][m[3]],g=t?V[t.toLowerCase()]*10:0,nb=xa(B,m),pv=V[B[m[0]][m[1]].toLowerCase()]*10,risk=xg(nb,true).some(x=>x[2]===m[2]&&x[3]===m[3])?pv:0;return[m,g-risk*.9+Math.random()*2]}).sort((a,b)=>b[1]-a[1])[0][0]}
 else{let bv=-1e9,bm=[];ms.forEach(m=>{const v=xm(xa(B,m),2,true,-1e9,1e9)+Math.random()*.3;if(v>bv+1e-9){bv=v;bm=[m]}else if(Math.abs(v-bv)<1e-9)bm.push(m)});q=bm[Math.random()*bm.length|0]}
 gS(B[q[2]][q[3]]?'cap':'move');mov(...q);if(!end&&!xg(B,true).length){end=true;s.textContent='Empate: você não tem movimentos.'}draw()}
function draw(){d.innerHTML='';if(!end)s.textContent=thinking?'Vez do adversário':'Sua vez (brancas) · Nível: '+GDFN[gdf('xad')];const pm=sel?gen(...sel):[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=B[r][c],i=E('i',(r+c)%2?'d':'l',p?'<b class="'+(W(p)?'w':'k')+'">'+G[p]+'</b>':'');if(sel&&sel[0]===r&&sel[1]===c)i.classList.add('s');if(pm.some(m=>m[0]===r&&m[1]===c))i.classList.add('m');i.onclick=()=>{if(end||thinking)return;if(sel&&pm.some(m=>m[0]===r&&m[1]===c)){gS(B[r][c]?'cap':'move');mov(sel[0],sel[1],r,c);sel=null;if(!end){thinking=true;aiTimer=setTimeout(ai,350)}draw()}else if(B[r][c]&&W(B[r][c])){sel=[r,c];gS('sel');draw()}};d.append(i)}}b.prepend(gbar('xad',{game:()=>[['Novo jogo',()=>{init();gS('start')}]],onDiff:()=>{init();gS('start')},help:'Você joga com as brancas. Capture o rei adversário. Escolha o nível no menu Dificuldade.'}));init()}
function sol(b,w){b.style.padding='0';b.style.justifyContent='flex-start';const S=E('div','sol klondike'),mn=gbar('sol',{game:()=>[['Novo jogo',()=>{init();gS('start')}],['Comprar uma carta',()=>{LS.gd_sol='1';init()}],['Comprar três cartas',()=>{LS.gd_sol='2';init()}],['Desfazer  (Ctrl+Z)',()=>undo(),0,H.length>0&&!won]],onDiff:()=>{init();gS('start')},help:'Fácil: compra 1 carta. Médio: compra 3. Difícil: compra 3, só 2 recomposições do baralho e 3 desfazer.'}),sb=E('div','gsb','<span>Tempo: <b>0</b></span><span>Pontuação: <b>0</b></span>');b.append(mn,S,sb);b.style.alignItems='stretch';let st,wa,fd,tb,sel,dragSource,sc=0,T0=0,won=0,dead=0,H=[],uc=0,df=gdf('sol'),pass=0;const ub=E('button','gundo','↶ Desfazer');mn.append(ub);ub.onclick=e=>{e.stopPropagation();undo()};
const snap=()=>{H.push(JSON.stringify({st,wa,fd,tb,sc,T0,pass}));if(H.length>300)H.shift()};
function undo(){if(won||!H.length){gS('err');return}if(df===3&&uc>=3){gS('err');toast('Nível Difícil: só 3 desfazer por jogo.');return}const o=JSON.parse(H.pop());st=o.st;wa=o.wa;fd=o.fd;tb=o.tb;sc=o.sc;T0=o.T0;pass=o.pass;[st,wa,...fd,...tb].forEach(a=>a.forEach(c=>{delete c._px;delete c._py;delete c._pu;delete c._d;delete c.sel}));if(df===3)uc++;sel=null;gS('undo');draw()}
const tk=setInterval(()=>{sb.firstChild.lastChild.textContent=T0?Math.floor((Date.now()-T0)/1000):0;sb.lastChild.lastChild.textContent=sc},500);const kz=e=>{if((e.ctrlKey||e.metaKey)&&String(e.key).toLowerCase()==='z'&&w.el&&w.el.style.display!=='none'&&+w.el.style.zIndex===z&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName)){e.preventDefault();undo()}};addEventListener('keydown',kz);w.stop=()=>{clearInterval(tk);dead=1;removeEventListener('keydown',kz)};
const anim=(c,e,x,y)=>{if(c._px!=null&&(c._px!==x||c._py!==y)){e.style.translate=(c._px-x)+'px '+(c._py-y)+'px';e.style.zIndex=50;const d=c._d||0;c._d=0;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='translate .32s cubic-bezier(.2,.8,.25,1) '+d+'ms';e.style.translate='0 0';setTimeout(()=>e.style.zIndex='',360+d)}))}if(c._pu===0&&c.u===1)e.style.animation='cflip .32s ease-out';c._px=x;c._py=y;c._pu=c.u};
function win(){won=1;gS('win');const cv=E('canvas'),q=S.getBoundingClientRect(),Wd=Math.round(q.width/(+S.style.zoom||1.3)),Hd=Math.round(q.height/(+S.style.zoom||1.3));cv.width=Wd;cv.height=Hd;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';S.append(cv);const g=cv.getContext('2d'),cs=[];for(let k=12;k>=0;k--)for(let f=0;f<4;f++)cs.push([fd[f][k],220+f*70]);let L=[],i=0,n=0;
 const sp=(c,X,Y)=>{g.fillStyle='#fff';g.strokeStyle='#6d7683';g.beginPath();g.roundRect(X,Y,56,78,5);g.fill();g.stroke();g.fillStyle=red(c)?'#c00':'#111';g.font='bold 15px Arial';g.fillText(rk(c.r),X+4,Y+16);g.fillText(SU[c.s],X+4,Y+32);g.font='26px Arial';g.fillText(SU[c.s],X+16,Y+56)};
 const tick=()=>{if(dead||!cv.isConnected)return;if(n++%12===0&&i<cs.length){const[c,X]=cs[i++];L.push({c,x:X,y:10,vx:(Math.random()<.5?-1:1)*(1.5+Math.random()*3),vy:-3})}
  L.forEach(o=>{o.vy+=.4;o.x+=o.vx;o.y+=o.vy;if(o.y>Hd-78){o.y=Hd-78;o.vy*=-.8}sp(o.c,o.x,o.y)});L=L.filter(o=>o.x>-60&&o.x<Wd+60);
  if(i<cs.length||L.length)requestAnimationFrame(tick);else{const m=E('div','','🎉 Você ganhou!<br><small style="font:14px Segoe UI">Clique para jogar de novo</small>');m.style.cssText='position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:bold 36px Segoe UI;color:#fff;text-shadow:0 2px 6px #000;background:#0006;cursor:pointer';m.onclick=init;S.append(m)}};tick()}const SU='♠♥♦♣',red=c=>c.s===1||c.s===2,rk=r=>'A234567891JQK'[r-1]==='1'?'10':'A234567891JQK'[r-1];
function init(){H=[];uc=0;pass=0;df=gdf('sol');let dk=[];for(let s=0;s<4;s++)for(let r=1;r<14;r++)dk.push({s,r,u:0});for(let i=dk.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[dk[i],dk[j]]=[dk[j],dk[i]]}tb=[];for(let i=0;i<7;i++){tb.push(dk.splice(0,i+1));tb[i][i].u=1}st=dk;wa=[];fd=[[],[],[],[]];sel=null;sc=0;T0=0;won=0;let q=0;for(let i=0;i<7;i++)for(let j=i;j<7;j++){const c=tb[j][i];c._px=10;c._py=10;c._d=q++*55}draw()}
const ok=(c,t)=>t?(red(c)!==red(t)&&t.r===c.r+1):c.r===13,fok=(c,f)=>f.length?(f[f.length-1].s===c.s&&c.r===f[f.length-1].r+1):c.r===1;
function take(){const[k,i,j]=sel;return k==='w'?wa.splice(wa.length-1):k==='t'?tb[i].splice(j):fd[i].splice(fd[i].length-1)}
function put(k,i){const cs=k==='t'?(sel[0]==='t'?tb[sel[1]].slice(sel[2]):sel[0]==='w'?[wa[wa.length-1]]:[fd[sel[1]][fd[sel[1]].length-1]]):(sel[0]==='t'?tb[sel[1]].slice(sel[2]):sel[0]==='w'?[wa[wa.length-1]]:[fd[sel[1]][fd[sel[1]].length-1]]);if(!cs[0])return 0;
if(sel[0]===k&&sel[1]===i)return 0;if(k==='t'){const t=tb[i][tb[i].length-1];if(!ok(cs[0],t))return 0}else{if(cs.length>1||!fok(cs[0],fd[i]))return 0}snap();const m=take();(k==='t'?tb[i]:fd[i]).push(...m);if(sel[0]==='t'){const t=tb[sel[1]];if(t.length)t[t.length-1].u=1}sc+=k==='f'?10:5;if(!T0)T0=Date.now();gS(k==='f'?'found':'move');return 1}
function markCards(){for(const el of S.children){
 const source=el._source;
 el.classList.toggle('sl',!!(sel&&source&&source[0]===sel[0]&&source[1]===sel[1]&&(sel[0]!=='t'||source[2]>=sel[2])));
 }}
 function draw(){if(won)return;ub.disabled=!H.length;ub.textContent='↶ Desfazer'+(df===3?' ('+(3-uc)+')':'');S.innerHTML='';const card=(c,x,y,f)=>{const e=E('div','cd'+(c.u?'':' dn'),c.u?`<span style="color:${red(c)?'#c00':'#111'}">${rk(c.r)}<br>${SU[c.s]}</span><i class="cs" style="color:${red(c)?'#c00':'#111'}">${SU[c.s]}</i>`:'');e.style.left=x+'px';e.style.top=y+'px';anim(c,e,x,y);if(c.u&&c.sel)e.classList.add('sl');e.onclick=ev=>{ev.stopPropagation();f()};e.ondblclick=ev=>{ev.stopPropagation()};S.append(e);return e},ph=(x,y,f,t)=>{const e=E('div','ph',t||'');e.style.left=x+'px';e.style.top=y+'px';e.onclick=f;S.append(e)};
const dr=()=>{if(!st.length&&!wa.length)return;snap();if(!T0)T0=Date.now();if(st.length){const n=df===1?1:3;for(let i=0;i<n&&st.length;i++){const c=st.pop();c._px=10;c._py=10;c._pu=0;c.u=1;wa.push(c)}gS('flip')}else{if(df===3&&pass>=2){H.pop();gS('err');toast('Nível Difícil: só 2 recomposições do baralho.');return}pass++;st=wa.reverse();st.forEach(c=>c.u=0);wa=[];gS('flip')}sel=null;draw()};
ph(10,10,dr,'↻');st.length&&card({u:0},10,10,dr);
if(wa.length){const WK=df>1?Math.min(2,wa.length-1):0;for(let j=WK;j>=1;j--)card(wa[wa.length-1-j],80+(WK-j)*18,10,()=>{});const c=wa[wa.length-1];c.sel=sel&&sel[0]==='w';card(c,80+WK*18,10,()=>{sel=sel&&sel[0]==='w'?null:['w'];markCards()}).ondblclick=ev=>{ev.stopPropagation();sel=['w'];for(let i=0;i<4;i++)if(put('f',i))break;sel=null;draw()}}
fd.forEach((f,i)=>{ph(220+i*70,10,()=>{if(sel&&put('f',i)){sel=null;draw()}},SU[i]);if(f.length)card(f[f.length-1],220+i*70,10,()=>{if(sel&&put('f',i)){sel=null;draw();return}sel=['f',i];markCards()})});
tb.forEach((t,i)=>{ph(10+i*80,110,()=>{if(sel&&put('t',i)){sel=null;draw()}});t.forEach((c,j)=>{c.sel=sel&&sel[0]==='t'&&sel[1]===i&&j>=sel[2];card(c,10+i*80,110+j*22,()=>{if(!c.u)return;if(sel&&!(sel[0]==='t'&&sel[1]===i)&&put('t',i)){sel=null;draw();return}sel=['t',i,j];gS('sel');markCards()})})});
const stackTargets=[...S.children];
 for(const el of stackTargets){
  const x=parseInt(el.style.left),y=parseInt(el.style.top);
  const target=x>=220&&y===10?['f',Math.round((x-220)/70)]:y>=110?['t',Math.round((x-10)/80)]:null;
  if(target)el._drop=target;
  if(!el.classList.contains('cd')||el.classList.contains('dn'))continue;
  const wasteX=80+(df>1?Math.min(2,wa.length-1):0)*18;
  const source=target?.[0]==='t'?['t',target[1],Math.round((y-110)/22)]:target?.[0]==='f'?target:y===10&&x===wasteX?['w']:null;
  if(!source)continue;
  el._source=source;el.draggable=true;
  el.ondragstart=e=>{dragSource=source;e.dataTransfer.setData('text/plain','klondike');e.dataTransfer.effectAllowed='move'};
  el.ondragend=()=>dragSource=null;
  el.ondblclick=e=>{e.stopPropagation();if(source[0]==='f')return;sel=source;for(let i=0;i<4;i++)if(put('f',i))break;sel=null;draw()};
 }
 if(fd.every(f=>f.length===13))win()}
S.ondragover=e=>{if(dragSource&&e.target.closest('.cd,.ph')?._drop){e.preventDefault();e.dataTransfer.dropEffect='move'}};
S.ondrop=e=>{const to=e.target.closest('.cd,.ph')?._drop;if(!to||!dragSource)return;e.preventDefault();sel=dragSource;dragSource=null;put(...to);sel=null;draw()};
S.onclick=()=>{sel=null;markCards()};init()}

