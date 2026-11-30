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
