// ===== Arquivos (Explorer) e Lixeira =====
const FSD={a:[]},FSV=new Set(),RT={desk:'Área de Trabalho',docs:'Documentos',music:'Música',pics:'Imagens',vids:'Vídeos'},FSK='fs:'+(ACC||'_');let _fsv2=0;
const idb=(m,fn)=>new Promise(r=>{try{const q=indexedDB.open('aerochat_fs',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>{const tx=q.result.transaction('k',m),o=fn(tx.objectStore('k'));tx.oncomplete=()=>r(o&&o.result);tx.onerror=()=>r()};q.onerror=()=>r()}catch(e){r()}});
const fsSave=()=>{clearTimeout(_fsv2);_fsv2=setTimeout(()=>idb('readwrite',s=>s.put(FSD.a,FSK)),300)};
function fsChg(){const full=FSD.a.some(i=>i.x),ap=APPS.find(a=>a[0]==='trash');if(ap){const n=IMG(PNG[full?'binf':'bine']);if(ap[1]!==n){ap[1]=n;render()}}FSV.forEach(f=>f())}
const fsReady=idb('readonly',s=>s.get(FSK)).then(v=>{if(Array.isArray(v))FSD.a=v;fsChg()});
const fsAll=id=>{const o=[];FSD.a.filter(i=>i.p===id).forEach(i=>o.push(i,...fsAll(i.id)));return o},
 fsPath=id=>{const o=[];let i=FSD.a.find(q=>q.id===id);while(i){o.unshift(i);i=FSD.a.find(q=>q.id===i.p)}return o},
 fsRt=l=>RT[l]||/^(recent|pc|net|trash)$/.test(l)?l:(fsPath(l)[0]||{}).p,fid=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fileUrls=new WeakMap();
function fileUrl(data){
 if(typeof data==='string')return data;
 if(!fileUrls.has(data))fileUrls.set(data,URL.createObjectURL(data));
 return fileUrls.get(data);
}
function releaseFileUrl(data){if(data instanceof Blob&&fileUrls.has(data)){URL.revokeObjectURL(fileUrls.get(data));fileUrls.delete(data)}}
async function fsAdd(files,folder){
 await fsReady;
 for(const file of files){
  const image=/^image\//.test(file.type)||/\.(avif|bmp|gif|jpe?g|png|webp)$/i.test(file.name);
  FSD.a.push({id:fid(),p:folder,n:file.name,k:image?'i':'f',d:file,s:file.size,t:file.lastModified||Date.now(),x:0});
 }
 fsSave();fsChg();
}
function sendGalleryFile(item){if(!started)return toast('Entre em uma sala para enviar pelo chat.');
 if(item.d instanceof Blob&&item.d.size>MAXF)return toast('Arquivo grande demais para o MSN: '+item.n);
 if(typeof item.d==='string'){sendMsg(item.d);return}
 pend.push({file:new File([item.d],item.n,{type:item.d.type})});sendMsg();
}
function downloadLibraryItem(item){
 const link=E('a');link.href=fileUrl(item.d);link.download=item.n;link.click();
}
const isLibraryVideo=i=>i.k==='f'&&i.d&&(i.u?!!i.vid:(/^video\//.test(i.d.type||'')||/\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(i.n)));
function ctxm(x,y,arr){fmClose();const m=E('div','gdd');arr.forEach(([n,f])=>{if(!n){m.append(E('div','gds'));return}const d=E('div','gdi','<i></i>'),s=E('span');s.textContent=n;d.append(s);d.onclick=e=>{e.stopPropagation();fmClose();f()};m.append(d)});document.body.append(m);m.style.left=Math.max(4,Math.min(x,innerWidth-m.offsetWidth-4))+'px';m.style.top=Math.max(4,Math.min(y,innerHeight-m.offsetHeight-4))+'px';FM=m}
function trashWin(b,w){return filesWin(b,w,1)}
function filesWin(b,w,tr){b.style.cssText+=';padding:0;gap:0;align-items:stretch;justify-content:flex-start;background:#fff';b.tabIndex=0;
 let loc=tr?'trash':'pics',H=[loc],hi=0,sel=new Set(),q='',so='n',big=0;
 const top=E('div','ex-top'),cmd=E('div','ex-cmd'),mn=E('div','ex-main'),nav=E('div','ex-nav'),ct=E('div','ex-ct'),hd=E('div','ex-hd'),ch0=E('div','ex-ch'),pv=E('div','ex-pv'),gr=E('div','ex-gr'),st=E('div','ex-st'),
  bk=E('button','ex-nv nav-arrow','←'),fw=E('button','ex-nv nav-arrow','→'),ad=E('div','ex-ad'),sw=E('label','ex-srw','<i>'+MGL+'</i>'),sr=E('input'),hb=E('b'),sb=E('button'),up=E('input');
 bk.type=fw.type=sb.type='button';sr.type='text';sr.placeholder=tr?'Pesquisar Lixeira':'Pesquisar Arquivos';sw.prepend(sr);up.type='file';up.multiple=true;up.hidden=true;
 top.append(bk,fw,ad,sw);hd.append(hb,sb);[['n','Nome'],['t','Data de modificação'],['k','Tipo'],['','Tamanho'],['','Marcas']].forEach(([k,n])=>{const s=E('span');s.textContent=n;if(k)s.onclick=()=>{so=k;draw()};ch0.append(s)});ct.append(hd,ch0,gr);if(!tr)mn.append(nav);mn.append(ct,pv);b.append(top,cmd,mn,st,up);
 const nm=l=>RT[l]||(l==='recent'?'Locais Recentes':l==='pc'?'Computador':l==='net'?'Rede':l==='trash'?'Lixeira':(FSD.a.find(i=>i.id===l)||{}).n||'?'),
  cur=()=>/^(pc|net|recent|trash)$/.test(loc)?null:loc,sels=()=>FSD.a.filter(i=>sel.has(i.id)),ch=()=>{fsSave();fsChg()},
  go=l=>{loc=l;H=H.slice(0,hi+1).concat(l);hi++;sel.clear();q='';sr.value='';draw()},
  trashIt=l=>l.forEach(i=>{i.x=1;fsAll(i.id).forEach(z=>z.x=1)}),
  restore=l=>l.forEach(i=>{i.x=0;fsAll(i.id).forEach(z=>z.x=0);const pr=FSD.a.find(z=>z.id===i.p);if(!RT[i.p]&&(!pr||pr.x))i.p='docs'}),
  purge=l=>{const s=new Set();l.forEach(i=>{s.add(i.id);fsAll(i.id).forEach(z=>s.add(z.id))});FSD.a=FSD.a.filter(i=>{if(!s.has(i.id))return true;releaseFileUrl(i.d);return false})},
  open1=i=>{if(i.x)return toast('Restaure o item para abri-lo.');if(i.k==='d')return go(i.id);if(i.k==='i')return photoEd(i);if(isAud(i)||isLibraryVideo(i))return openIn('wmp',i);if(i.k==='f'&&i.d instanceof Blob&&NOTEX.test(i.n))return openIn('note',i);downloadLibraryItem(i)},
  delSel=()=>{const l=sels();if(!l.length)return;if(tr){if(confirm('Excluir permanentemente '+l.length+' item(ns)?')){purge(l);sel.clear();ch()}}else{trashIt(l);sel.clear();ch();toast('Movido para a Lixeira.')}},
  ren=()=>{const i=sels()[0];if(!i||tr)return;const n=prompt('Novo nome:',i.n);if(n&&n.trim()){i.n=n.trim().slice(0,60);ch()}},
  newF=()=>{const n=prompt('Nome da nova pasta:','Nova pasta');if(n&&n.trim()){FSD.a.push({id:fid(),p:cur(),n:n.trim().slice(0,40),k:'d',t:Date.now(),x:0});ch()}},
  chat1=()=>{if(!started)return toast('Entre em uma sala para enviar no chat.');const l=sels().filter(i=>i.k!=='d');if(!l.length)return toast('Selecione um arquivo.');l.forEach(sendGalleryFile)},
  slides=()=>{const L=gl().filter(i=>i.k==='i');if(!L.length)return toast('Não há imagens aqui.');let n=0;const s=()=>lbox(fileUrl(L[n++%L.length].d));s();const iv=setInterval(()=>{if($('lbx').hidden)clearInterval(iv);else s()},2500)},
  gl=()=>{let L=tr?FSD.a.filter(i=>{const p=FSD.a.find(z=>z.id===i.p);return i.x&&!(p&&p.x)}):loc==='recent'?FSD.a.filter(i=>!i.x&&i.k!=='d').sort((a,c)=>c.t-a.t).slice(0,20):/^(pc|net)$/.test(loc)?[]:FSD.a.filter(i=>i.p===loc&&!i.x);
   if(q)L=L.filter(i=>i.n.toLowerCase().includes(q));return L.sort((a,c)=>(c.k==='d')-(a.k==='d')||(so==='t'?c.t-a.t:so==='k'?a.k.localeCompare(c.k)||a.n.localeCompare(c.n):a.n.localeCompare(c.n)))},
  mark=()=>{gr.querySelectorAll('.ex-it').forEach(e=>e.classList.toggle('sel',sel.has(e.dataset.id)));stat()},
   stat=()=>{const n=gr.querySelectorAll('.ex-it').length,l=sels(),i=l[0];st.textContent='';pv.textContent='';
    if(l.length===1){const ty=i.k==='d'?'Pasta de arquivos':i.k==='i'?'Imagem':'Arquivo',sz=i.s?(i.s>1048576?(i.s/1048576).toFixed(1)+' MB':Math.max(1,Math.round(i.s/1024))+' KB'):'',im=E('img');im.src=i.k==='i'?fileUrl(i.d):i.k==='d'?PNG.folder:fico(i);st.append(im);
     const d=E('div','ex-di'),bb=E('b');bb.textContent=i.n;d.append(bb,E('span','',ty+(sz?' · '+sz:'')+' · '+new Date(i.t).toLocaleDateString('pt-BR')));st.append(d);
     if(i.k==='i'){const p=E('img');p.src=fileUrl(i.d);pv.append(p)}else pv.textContent='Nenhuma visualização disponível.'}
    else{const im=E('img');im.src=PNG.folder;st.append(im);const d=E('div','ex-di'),bb=E('b');bb.textContent=n+(n===1?' item':' itens')+(l.length>1?' · '+l.length+' selecionados':'');d.append(bb);st.append(d);pv.textContent='Selecione um arquivo para visualizá-lo.'}};
 function draw(){bk.disabled=hi<=0;fw.disabled=hi>=H.length-1;gr.style.setProperty('--ex',big?'170px':'120px');
  ad.textContent='';const cr=[];const r=fsRt(loc);if(!tr){if(/^(docs|music|pics|vids)$/.test(r))cr.push(['pics','Bibliotecas']);if(r)cr.push([r,nm(r)]);fsPath(loc).forEach(i=>cr.push([i.id,i.n]))}else cr.push(['trash','Lixeira']);
  cr.forEach(([id,n],k)=>{const s=E('span');s.textContent=n;s.onclick=()=>id!==loc&&!tr&&go(id);ad.append(E('i','','▸ '),s)});ad.append(E('i','','▸'));
  hb.textContent=tr?'Lixeira':RT[loc]&&/^(docs|music|pics|vids)$/.test(loc)?'Biblioteca '+nm(loc):nm(loc);sb.textContent='Organizar por: '+{n:'Nome',t:'Data',k:'Tipo'}[so]+' ▾';sb.hidden=/^(pc|net)$/.test(loc);
  nav.querySelectorAll('div').forEach(d=>d.classList.toggle('on',d.dataset.l===loc||d.dataset.l===fsRt(loc)));
  const L=gl();gr.textContent='';
  if(!L.length)gr.append(E('div','ex-em',loc==='pc'?'Os arquivos ficam salvos neste navegador.<br>Use <b>Adicionar arquivos</b> em qualquer pasta.':loc==='net'?'Conecte-se a uma sala para trocar arquivos pelo chat.':tr?'A Lixeira está vazia.':q?'Nenhum item corresponde à pesquisa.':'Esta pasta está vazia.<br>Clique em <b>Adicionar arquivos</b> ou arraste fotos para cá.'));
  L.forEach(i=>{const t=E('div','ex-it'+(sel.has(i.id)?' sel':''));t.dataset.id=i.id;let ic;
   if(i.k==='d'){const im=tr?[]:fsAll(i.id).filter(z=>z.k==='i'&&!z.x).slice(0,3);ic=im.length?E('div','stk',im.map((z,j)=>'<img decoding="async" loading="lazy" style="--j:'+j+'" src="'+fileUrl(z.d)+'">').join('')):E('div','ex-fd','<img src="'+PNG.folder+'">')}
   else if(i.k==='i')ic=E('div','ex-th','<img decoding="async" loading="lazy" src="'+fileUrl(i.d)+'">');else ic=E('div','ex-fl','<img src="'+fico(i)+'">');
   const s=E('span','ex-nm');s.textContent=i.n;s.title=i.n;t.append(ic,s);
   t.onclick=e=>{e.stopPropagation();if(e.ctrlKey||e.metaKey)sel.has(i.id)?sel.delete(i.id):sel.add(i.id);else{sel.clear();sel.add(i.id)}mark()};
   t.ondblclick=()=>open1(i);t.tabIndex=0;t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();open1(i)}};
   t.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();if(!sel.has(i.id)){sel.clear();sel.add(i.id);mark()}
    ctxm(e.clientX,e.clientY,tr?[['Restaurar',()=>{restore(sels());sel.clear();ch()}],['Excluir permanentemente',delSel]]:[['Abrir',()=>open1(i)],['Enviar no chat',chat1],[],['Renomear',ren],['Excluir',delSel]])};
   gr.append(t)});stat()}
 const cb=(n,f)=>{const x=E('button');x.type='button';x.textContent=n;x.onclick=f;cmd.append(x);return x};
 if(tr){cb('Esvaziar a Lixeira',()=>{const l=gl();if(!l.length)return;if(confirm('Excluir permanentemente todos os itens da Lixeira?')){purge(FSD.a.filter(i=>i.x));sel.clear();ch()}});cb('Restaurar todos os itens',()=>{restore(gl());sel.clear();ch()});cb('Restaurar selecionados',()=>{restore(sels());sel.clear();ch()})}
 else{cb('Organizar ▾',e=>{const r=e.target.getBoundingClientRect();ctxm(r.left,r.bottom,[['Selecionar tudo',()=>{gl().forEach(i=>sel.add(i.id));mark()}],['Renomear',ren],['Excluir',delSel]])});
  cb('Nova pasta',newF);cb('Compartilhar com ▾',e=>{const r=e.target.getBoundingClientRect();ctxm(r.left,r.bottom,[['Chat da sala',chat1]])});cb('Apresentação de slides',slides);
  const lb=E('label','btn','Adicionar arquivos');lb.append(up);cmd.append(lb);up.onchange=()=>{if(cur()||loc==='recent'){fsAdd([...up.files],cur()||'docs')}else toast('Abra uma pasta para adicionar arquivos.');up.value=''}}
 cmd.append(E('span','sp'));cb('Exibir ▾',()=>{big=!big;draw()}).title='Tamanho dos ícones';cb('?',()=>toast('Duplo clique abre · Delete exclui · botão direito mostra o menu · arraste arquivos para adicionar.'));
 if(!tr){[['g','star','Favoritos'],['desk','desk','Área de Trabalho'],['recent','recent','Locais Recentes'],['g','lib','Bibliotecas'],['docs','docs','Documentos'],['music','music','Música'],['pics','pics','Imagens'],['vids','vids','Vídeos'],['sp'],['pc','pc','Computador'],['net','net','Rede']].forEach(([l,k,n])=>{if(l==='sp'){nav.append(E('div','sp'));return}if(l==='g'){const g=E('div','gh',nic(k));g.append(document.createTextNode(n));nav.append(g);return}const d=E('div','',nic(k));d.dataset.l=l;d.append(document.createTextNode(n));d.onclick=()=>go(l);nav.append(d)})}
 bk.onclick=()=>{if(hi>0){loc=H[--hi];sel.clear();draw()}};fw.onclick=()=>{if(hi<H.length-1){loc=H[++hi];sel.clear();draw()}};
 sb.onclick=e=>{const r=sb.getBoundingClientRect();ctxm(r.left,r.bottom,[['Nome',()=>{so='n';draw()}],['Data',()=>{so='t';draw()}],['Tipo',()=>{so='k';draw()}]])};
 sr.oninput=()=>{q=sr.value.trim().toLowerCase();draw()};sr.onkeydown=e=>e.stopPropagation();
 gr.onclick=()=>{sel.clear();mark()};gr.ondragover=e=>e.preventDefault();gr.ondrop=e=>{e.preventDefault();if(!tr&&e.dataTransfer.files.length)fsAdd([...e.dataTransfer.files],cur()||'docs')};
 gr.oncontextmenu=e=>{e.preventDefault();if(!tr&&cur())ctxm(e.clientX,e.clientY,[['Nova pasta',newF],['Adicionar arquivos',()=>up.click()]])};
 b.onkeydown=e=>{if(e.key==='Delete')delSel();else if(e.key==='F2')ren();else if(e.key==='Backspace'&&hi>0){bk.click()}};
 FSV.add(draw);w.stop=()=>FSV.delete(draw);draw();
 if(!tr){
  APPH.files=item=>{go(item.p);sel.add(item.id);mark();[...gr.children].find(el=>el.dataset.id===item.id)?.scrollIntoView({block:'nearest'})};
  const stop=w.stop;w.stop=()=>{stop?.();delete APPH.files};
 }}
window.openFriendWin=openFriendWin;
window._fwr=()=>{Object.keys(FW).forEach(t=>{const e=FW[t];if(e&&e.isConnected)fwFill(e,t);else delete FW[t]})};
window._fwclose=t=>{const e=FW[t];if(e){e.remove();delete FW[t]}};

const APPH={},isAud=i=>i.k==='f'&&i.d&&!i.x&&(i.u?!i.vid:(/^audio\//.test(i.d.type||'')||/\.(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/i.test(i.n)));
function openIn(id,it){const a=APPS.find(x=>x[0]===id);openApp(a);const h=APPH[id];h&&h(it)}

async function readMusicTags(blob){
 const metadata={},head=new Uint8Array(await blob.slice(0,10).arrayBuffer());
 const syncSize=(buf,i)=>((buf[i]&127)<<21)|((buf[i+1]&127)<<14)|((buf[i+2]&127)<<7)|(buf[i+3]&127);
 const latin=new TextDecoder('windows-1252'),names={TIT2:'title',TPE1:'artist',TALB:'album',TCON:'genre',TDRC:'year',TYER:'year',TCOM:'composer',TRCK:'number'};
 function decode(buf,encoding){
  const label=['windows-1252','utf-16le','utf-16be','utf-8'][encoding]||'utf-8';
  if(encoding===1&&buf[0]===254&&buf[1]===255)return new TextDecoder('utf-16be').decode(buf.subarray(2));
  return new TextDecoder(label).decode(buf);
 }
 if(head.length===10&&latin.decode(head.subarray(0,3))==='ID3'&&[3,4].includes(head[3])){
  const size=syncSize(head,6);
  if(size<=16*1024*1024){
   const bytes=new Uint8Array(await blob.slice(10,10+size).arrayBuffer()),data=new DataView(bytes.buffer);
   let i=(head[5]&64)&&bytes.length>=4?(head[3]===4?syncSize(bytes,0):4+data.getUint32(0)):0;
   while(i+10<=bytes.length){
    const id=latin.decode(bytes.subarray(i,i+4)),n=head[3]===4?syncSize(bytes,i+4):data.getUint32(i+4),flags=bytes[i+9];
    if(!/^[A-Z0-9]{4}$/.test(id)||!n||i+10+n>bytes.length)break;
    let frame=bytes.subarray(i+10,i+10+n);i+=10+n;
    if(flags&(head[3]===4?0x4d:0xe0))continue;
    if((head[5]&128)||(head[3]===4&&flags&2))frame=frame.filter((v,j)=>v!==0||frame[j-1]!==255);
    if(names[id])metadata[names[id]]=decode(frame.subarray(1),frame[0]).split('\0')[0].trim();
    if(id==='APIC'&&!metadata.cover){
     const end=frame.indexOf(0,1),mime=latin.decode(frame.subarray(1,end)),wide=[1,2].includes(frame[0]);
     if(end<2||!/^image\/(jpeg|png|webp|gif|bmp)$/.test(mime))continue;
     let j=end+2;for(;j<frame.length;j+=wide?2:1)if(!frame[j]&&(!wide||!frame[j+1]))break;
     if(j<frame.length-1)metadata.cover=new Blob([frame.subarray(j+(wide?2:1))],{type:mime});
    }
   }
  }
 }
 if(blob.size>=128&&(!metadata.title||!metadata.artist||!metadata.album||!metadata.year)){
  const tail=new Uint8Array(await blob.slice(-128).arrayBuffer());
  if(latin.decode(tail.subarray(0,3))==='TAG'){
   const field=(a,b)=>latin.decode(tail.subarray(a,b)).replace(/\0/g,'').trim();
   for(const [k,a,b] of [['title',3,33],['artist',33,63],['album',63,93],['year',93,97]])if(!metadata[k])metadata[k]=field(a,b);
  }
 }
 if(metadata.year)metadata.year=metadata.year.match(/\d{4}/)?.[0]||metadata.year;
 return metadata;
}
function wmp(b,w){
 const win=w.el,media=E('video','media-video'),clip=E('video','media-video');
 media.playsInline=clip.playsInline=true;media.preload='metadata';clip.preload='none';clip.muted=true;clip.hidden=true;
 b.classList.add('media-window');
 b.innerHTML=`<section class="media-shell">
  <header class="media-nav ex-top"><button class="ex-nv nav-arrow" data-action="back" aria-label="Voltar">&#8592;</button><button class="ex-nv nav-arrow" data-action="forward" aria-label="Avançar">&#8594;</button>
   <b class="media-location"></b><button data-action="queue">Fila</button><button data-action="compact" title="Alternar biblioteca e reprodução">▦</button>
  </header>
  <div class="media-tools ex-cmd"><button data-action="organize">Organizar ▾</button><button data-action="stream">Transmitir ▾</button><button data-action="playlists">Playlists ▾</button>
   <input type="search" placeholder="Buscar título, artista, álbum…" aria-label="Buscar mídia"></div>
  <div class="media-urlbar"><span>URL:</span><input type="url" inputmode="url" placeholder="Cole o endereço (URL) de uma música ou vídeo e aperte Enter…" aria-label="URL da mídia" autocomplete="off" spellcheck="false"><button data-action="urlplay" title="Adicionar à biblioteca e tocar">▶ Tocar</button><button data-action="urladd" title="Adicionar à biblioteca">+ Adicionar</button></div>
  <div class="media-library"><nav></nav><div class="media-results"></div></div>
  <div class="media-display"><div class="media-visual"><span class="media-note" aria-hidden="true">♪</span><img alt="Capa do álbum" hidden></div><div class="media-embed" hidden></div>
   <div class="media-now"><b>Nenhuma faixa</b><select aria-label="Visualização"><option value="note">Nota musical</option><option value="cover">Capa</option><option value="video">Videoclipe</option></select><button data-action="compact" title="Voltar à biblioteca" aria-label="Voltar à biblioteca">▦</button></div>
  </div>
  <aside class="media-queue"><header><b>Fila de reprodução</b><button data-action="clear">Limpar fila</button></header><div></div></aside>
  <footer class="media-footer">
   <div class="media-progress"><input type="range" min="0" max="1000" value="0" aria-label="Posição da faixa"><output>0:00</output></div>
   <div class="media-controls"><button data-action="shuffle" title="Aleatório">⤨</button><button data-action="repeat" title="Repetir">↻</button><button data-action="stop" title="Parar">■</button><button data-action="previous" title="Anterior">◀◀</button><button class="media-play" data-action="play" aria-label="Reproduzir">▶</button><button data-action="next" title="Próxima">▶▶</button><button data-action="mute" title="Silenciar">◖))</button><input type="range" min="0" max="100" value="80" aria-label="Volume"></div>
  </footer><input type="file" accept="audio/*,video/*" multiple hidden><input type="file" accept="image/*" hidden>
 </section>`;
 const q=x=>b.querySelector(x),shell=q('.media-shell'),nav=q('nav'),results=q('.media-results'),display=q('.media-visual'),cover=q('.media-visual img'),note=q('.media-note');
 const files=q('[accept^="audio"]'),art=q('[accept="image/*"]'),seek=q('.media-progress input'),volume=q('.media-controls input'),visual=q('select'),search=q('[type=search]');
 display.append(media,clip);
 const views={all:'Todas as músicas',artist:'Artistas',album:'Álbuns',genre:'Gêneros',year:'Anos',videos:'Vídeos',lists:'Playlists'};
 const records=new Map(),queue=[],history=[{view:'all',value:null}];
 const loadLists=()=>{try{const list=JSON.parse(LS.mediaLists||'[]');return Array.isArray(list)?list:[]}catch(e){return []}};
 let listData=loadLists(),historyIndex=0,current=null,mode='library',geometry=null,queueOpen=false,shuffle=false,repeat=false,coverAction,closed=false;
 const navigation=()=>history[historyIndex],labels={artist:'Artista desconhecido',album:'Álbum desconhecido',genre:'Gênero desconhecido',year:'Ano desconhecido'};
 const time=t=>Number.isFinite(t)?Math.floor(t/60)+':'+pad(Math.floor(t%60)):'—';
 const getTitle=r=>r.item.meta?.title||r.tags.title||r.title;
 const field=(r,key)=>r.item.meta?.[key]||r.tags[key]||r[key]||labels[key]||'';
 function sync(){
  const entries=FSD.a.filter(i=>!i.x&&(isAud(i)||isLibraryVideo(i))),live=new Set(entries.map(i=>i.id));
  for(const [id,r] of records)if(!live.has(id)){releaseFileUrl(r.tags.cover);records.delete(id)}
  for(const item of entries){
   if(records.has(item.id))continue;
   const name=item.n.replace(/\.[^.]+$/,''),parts=name.split(/\s+-\s+/),r={item,title:parts.length>1?parts.slice(1).join(' - '):name,artist:parts.length>1?parts[0]:'',tags:{},video:isLibraryVideo(item)};
   records.set(item.id,r);
   if(!r.video&&!item.u)readMusicTags(item.d).then(tags=>{if(records.get(item.id)!==r||closed)return;r.tags=tags;requestDraw()}).catch(()=>{});
  }
  if(current&&!records.has(current)){media.pause();media.removeAttribute('src');media.load();current=null}
  for(let i=queue.length-1;i>=0;i--)if(!records.has(queue[i]))queue.splice(i,1);
  draw();
 }
 let drawFrame=0;
 function requestDraw(){if(!drawFrame)drawFrame=requestAnimationFrame(()=>{drawFrame=0;draw()})}
 function navigate(view,value=null){
  if(navigation().view===view&&navigation().value===value)return;
  history.splice(historyIndex+1,Infinity,{view,value});historyIndex++;draw();
 }
 const visible=()=>{
  const {view,value}=navigation(),term=search.value.trim().toLocaleLowerCase(),list=listData.find(l=>l.id===value);
  const items=list?list.ids.map(id=>records.get(id)).filter(Boolean):[...records.values()];
  return items.filter(r=>{
   if(view==='videos'&&!r.video||!['videos','lists'].includes(view)&&r.video)return false;
   if(labels[view]&&value!==null&&field(r,view)!==value)return false;
   return !term||[getTitle(r),r.item.n,...Object.keys(labels).map(k=>field(r,k)),field(r,'composer')].join(' ').toLocaleLowerCase().includes(term);
  });
 };
 function showVisual(){
  const r=records.get(current),picture=r?.item.meta?.cover||r?.tags.cover;
  const paired=r&&!r.video&&records.get(r.item.meta?.clipId);
  const activeClip=visual.value==='video'&&paired&&!['mini','library'].includes(mode);
  if(activeClip){
   const src=fileUrl(paired.item.d);if(clip.getAttribute('src')!==src)clip.src=src;
   if(!media.paused&&clip.paused)clip.play().catch(()=>{});
  }else if(clip.hasAttribute('src')){clip.pause();clip.removeAttribute('src');clip.load()}
  clip.hidden=!activeClip;
  q('.media-now b').textContent=r?getTitle(r):embedTitle||'Nenhuma faixa';
  const playingVideo=visual.value==='video'&&r?.video,showCover=visual.value==='cover'&&picture;
  media.hidden=!playingVideo;cover.hidden=!showCover;note.hidden=!!playingVideo||!!showCover||!!activeClip;
  if(showCover){const src=fileUrl(picture);if(cover.getAttribute('src')!==src)cover.src=src}else cover.removeAttribute('src');
 }
 const saveLists=()=>{try{LS.mediaLists=JSON.stringify(listData)}catch(e){toast('Sem espaço para salvar playlists.')}};
 function createList(ids=[]){
  const name=prompt('Nome da playlist')?.trim().slice(0,70);if(!name)return;
  const list={id:fid(),name,ids:[...new Set(ids)]};listData.push(list);saveLists();navigate('lists',list.id);
 }
 function addToList(ids){
  const opts=listData.map(list=>[list.name,()=>{list.ids=[...new Set([...list.ids,...ids])];saveLists();draw()}]);
  return [['Nova playlist…',()=>createList(ids)],...opts];
 }
 const saveMeta=(list,values)=>{list.forEach(r=>Object.assign(r.item.meta||=( {}),values));fsSave();draw()};
 function editMeta(list){
  const r=list[0],values={},keys=list.length===1?['title','artist','album','genre','year','composer','number']:['artist','album','genre','year','composer'];
  const names={title:'Título',artist:'Artista',album:'Álbum',genre:'Gênero',year:'Ano',composer:'Compositor',number:'Número da faixa'};
  for(const key of keys){const val=prompt(names[key],key==='title'?getTitle(r):field(r,key));if(val===null)return;values[key]=val.trim().slice(0,160)}
  saveMeta(list,values);
 }
 const menu=(el,options)=>{const bounds=el.getBoundingClientRect();ctxm(bounds.left,bounds.bottom,options)};
 function trackMenu(event,list){
  event.preventDefault();const ids=list.map(r=>r.item.id),r=list[0],id=ids[0];
  ctxm(event.clientX,event.clientY,[
   ['Reproduzir',()=>playList(ids,id)],['Reproduzir a seguir',()=>{const at=queue.indexOf(current);queue.splice(at+1,0,...ids.filter(k=>!queue.includes(k)));drawQueue()}],
   ['Enviar para o Jukebox Party',()=>partyOfferTrack(r.item)],['Adicionar à playlist ▸',()=>ctxm(event.clientX,event.clientY,addToList(ids))],
   ['Salvar como playlist…',()=>createList(ids)],['Avaliar ▸',()=>ctxm(event.clientX,event.clientY,Array.from({length:6},(_,n)=>[n+' ★',()=>saveMeta(list,{rating:n})]))],
   ['Informações do álbum',()=>toast([field(r,'album'),field(r,'artist'),field(r,'year'),field(r,'genre')].join(' · '))],
   ['Colar capa do álbum',async()=>{try{for(const entry of await navigator.clipboard.read())for(const type of entry.types)if(type.startsWith('image/')){saveMeta(list,{cover:await entry.getType(type)});return}}catch(e){}toast('Nenhuma imagem disponível na área de transferência.')}],
   ['Associar videoclipe ▸',()=>{const videos=[...records.values()].filter(r=>r.video);ctxm(event.clientX,event.clientY,videos.length?[...videos.map(video=>[getTitle(video),()=>saveMeta(list,{clipId:video.item.id})]),['Desvincular vídeo',()=>saveMeta(list,{clipId:null})]]:[['Importar videoclipe…',()=>files.click()]])}],
   ['Escolher capa do álbum…',()=>{coverAction=blob=>saveMeta(list,{cover:blob});art.click()}],
   ['Editar informações…',()=>editMeta(list)],['Mover para a Lixeira',()=>{if(confirm('Mover '+list.length+' item(ns) para a Lixeira?')){list.forEach(r=>r.item.x=1);fsSave();fsChg()}}],
   ['Abrir local nos Arquivos',()=>openIn('files',r.item)]
  ]);
 }
 function drawQueue(){
  const panel=q('.media-queue>div');panel.replaceChildren();
  for(const id of queue){const r=records.get(id);if(!r)continue;const button=E('button',id===current?'on':'');
   const thumb=r.item.meta?.cover||r.tags.cover;if(thumb){const img=new Image();img.alt='';img.src=fileUrl(thumb);button.append(img)}else button.append(E('span','queue-note','♪'));
   const text=E('span');text.textContent=getTitle(r);const sub=E('small');sub.textContent=field(r,'artist');text.append(sub);
   button.append(text,E('small','',time(r.duration)));button.onclick=()=>playTrack(id);panel.append(button);
  }
  if(!queue.length)panel.append(E('p','','Fila vazia'));
 }
 function draw(){
  const {view,value}=navigation(),list=listData.find(l=>l.id===value),items=visible();
  q('.media-location').textContent='Biblioteca › '+(views[view]||view)+(value?' › '+(list?.name||value):'');
  q('[data-action=back]').disabled=historyIndex===0;q('[data-action=forward]').disabled=historyIndex===history.length-1;
  nav.replaceChildren();
  for(const [key,label] of Object.entries(views)){
   const button=E('button',key===view?'on':'');button.append(E('span','library-icon library-'+key),document.createTextNode(label));button.onclick=()=>navigate(key);nav.append(button);
  }
  results.replaceChildren();
  if(view==='lists'&&!value){
   for(const entry of listData){
    const button=E('button','media-group');button.textContent=entry.name+' · '+entry.ids.length;
    button.onclick=()=>navigate('lists',entry.id);button.oncontextmenu=e=>{e.preventDefault();ctxm(e.clientX,e.clientY,[['Reproduzir',()=>playList(entry.ids,entry.ids[0])],['Excluir playlist',()=>{listData=listData.filter(l=>l!==entry);saveLists();draw()}]])};results.append(button);
   }
   if(!listData.length)results.append(E('p','media-empty','Crie uma playlist para organizar suas músicas.'));
  }else if(labels[view]&&value===null){
   const groups=new Map();
   for(const r of items){const key=field(r,view);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)}
   for(const [key,tracks] of [...groups].sort((a,c)=>a[0].localeCompare(c[0]))){
    const button=E('button','media-group');button.textContent=key+' · '+tracks.length;button.onclick=()=>navigate(view,key);button.oncontextmenu=e=>trackMenu(e,tracks);results.append(button);
   }
  }else if(items.length){
   const table=E('table');table.innerHTML='<thead><tr><th>Álbum</th><th>#</th><th>Título</th><th>Duração</th><th>Avaliação</th><th>Artista</th><th>Ano</th><th>Gênero</th></tr></thead>';
   const rows=table.createTBody(),ids=items.map(r=>r.item.id);
   for(const r of items){const tr=rows.insertRow(),id=r.item.id;tr.classList.toggle('on',id===current);tr.tabIndex=0;
    for(const value of [field(r,'album'),field(r,'number'),getTitle(r),time(r.duration),'★'.repeat(r.item.meta?.rating||0),field(r,'artist'),field(r,'year'),field(r,'genre')])tr.insertCell().textContent=value;
    tr.onclick=()=>{rows.querySelector('.selected')?.classList.remove('selected');tr.classList.add('selected')};
    tr.ondblclick=()=>playList(ids,id);tr.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();playList(ids,id)}};
    tr.oncontextmenu=e=>trackMenu(e,[r]);
   }
   results.append(table);
  }
  if(!results.childElementCount)results.append(E('p','media-empty','Nenhuma mídia encontrada. Importe arquivos em Organizar.'));
  drawQueue();showVisual();
 }
 function setMode(next){
  if(mode===next)return;
  if(mode==='library'&&next!=='library'){
   geometry={width:win.style.width,height:win.style.height,left:win.style.left,top:win.style.top,max:win.classList.contains('mx')};
   win.classList.remove('mx');
  }
  mode=next;shell.dataset.mode=next;win.dataset.mediaMode=next;if(next==='library'){delete win.dataset.mnw;delete win.dataset.mnh}else{win.dataset.mnw=250;win.dataset.mnh=next==='compact'?215:200}showVisual();
  if(next==='library'&&geometry){
   const {max,...position}=geometry;Object.assign(win.style,position);win.classList.toggle('mx',max);geometry=null;
  }else if(next!=='library'){
   win.style.width=Math.min(next==='compact'?365:410,innerWidth-16)+'px';win.style.height=Math.min(next==='compact'?370:410,innerHeight-55)+'px';
   win.style.left=Math.max(4,Math.min(win.offsetLeft,innerWidth-parseFloat(win.style.width)-8))+'px';
   win.style.top=Math.max(4,Math.min(win.offsetTop,innerHeight-parseFloat(win.style.height)-44))+'px';
  }
 }
 const embedBox=q('.media-embed');let embedTitle='';
 function stopEmbed(){if(embedBox.hidden&&!embedTitle)return;embedBox.replaceChildren();embedBox.hidden=true;embedTitle='';showVisual()}
 function embedFor(url){
  const l=partyLink(url.href);
  if(l?.provider==='youtube')return {name:'YouTube',url:l.url,yt:1,src:'https://www.youtube.com/embed/'+(l.kind==='playlist'?(l.video||'videoseries'):l.id)+'?autoplay=1&rel=0&playsinline=1'+(l.kind==='playlist'?'&list='+encodeURIComponent(l.id):'')+(/^https?:$/.test(location.protocol)?'&origin='+encodeURIComponent(location.origin):'')};
  if(l?.provider==='spotify')return {name:'Spotify',url:l.url,src:'https://open.spotify.com/embed/'+l.kind+'/'+l.id};
  if(l?.provider==='apple')return {name:'Apple Music',url:l.url,src:'https://embed.music.apple.com'+l.id};
  const host=url.hostname.replace(/^www\./,'');
  if(host==='soundcloud.com'&&url.pathname.length>1)return {name:'SoundCloud',url:url.href,src:'https://w.soundcloud.com/player/?auto_play=true&url='+encodeURIComponent(url.href)};
  const vm=host==='vimeo.com'&&url.pathname.match(/^\/(\d+)/);
  if(vm)return {name:'Vimeo',url:url.href,src:'https://player.vimeo.com/video/'+vm[1]+'?autoplay=1'};
  return null;
 }
 function playEmbed(e){
  media.pause();embedBox.replaceChildren();embedTitle=e.name;
  const link=E('a','',('Abrir em '+e.name+' ↗'));link.href=e.url;link.target='_blank';link.rel='noopener noreferrer';
  if(e.yt&&!/^https?:$/.test(location.protocol))embedBox.append(E('small','','O YouTube só toca aqui dentro quando o AeroChat é aberto por um endereço https. Neste arquivo local, use o link abaixo.'),link);
  else{
   const f=E('iframe');f.title=e.name;f.src=e.src;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
   embedBox.append(f,link);
  }
  embedBox.hidden=false;setMode('compact');showVisual();
 }
 function playTrack(id){
  const r=records.get(id);if(!r)return;stopEmbed();
  if(media.ended&&current===id)media.currentTime=0;
  if(current!==id||!media.hasAttribute('src')){current=id;media.src=fileUrl(r.item.d);if(r.video)visual.value='video';else if(visual.value==='video')visual.value='note'}
  media.play().catch(()=>toast('Não foi possível reproduzir este formato.'));
  draw();
 }
 function playList(ids,id){
  const valid=ids.filter(key=>records.has(key));
  if(!valid.length)return;
  queue.splice(0,Infinity,...valid);playTrack(id&&valid.includes(id)?id:valid[0]);
 }
 function next(step,automatic=false){
  if(!queue.length)return;
  const i=queue.indexOf(current);
  if(shuffle&&queue.length>1){const options=queue.filter(id=>id!==current);return playTrack(options[Math.floor(Math.random()*options.length)])}
  if(automatic&&i===queue.length-1&&!repeat)return;
  playTrack(queue[(i+step+queue.length)%queue.length]);
 }
 function exportQueue(){
  if(!queue.length)return toast('A fila está vazia.');
  const content='#EXTM3U\n'+queue.map(id=>records.get(id)?.item.n).filter(Boolean).join('\n');
  const data=new Blob([content],{type:'audio/x-mpegurl'});downloadLibraryItem({d:data,n:'AeroChat.m3u'});setTimeout(()=>releaseFileUrl(data),2000);
 }
 const urlInput=q('.media-urlbar input');
 async function addUrl(play){
  const raw=urlInput.value.trim();if(!raw)return toast('Cole uma URL primeiro.');
  let url;try{url=new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw)?raw:'https://'+raw)}catch(e){return toast('URL inválida.')}
  if(!/^https?:$/.test(url.protocol))return toast('Use um endereço http:// ou https://.');
  if(url.protocol==='http:'&&/(^|\.)(youtube\.com|youtu\.be|spotify\.com|music\.apple\.com|soundcloud\.com|vimeo\.com)$/i.test(url.hostname))url.protocol='https:';
  if(location.protocol==='https:'&&url.protocol==='http:')return toast('Este navegador bloqueia mídia http:// numa página https://. Use um link https://.');
  const emb=embedFor(url);
  if(emb){
   if(!play)return toast(emb.name+' toca direto no player: use ▶ Tocar (ou Enter).');
   urlInput.value='';return playEmbed(emb);
  }
  await fsReady;
  const href=url.href,video=/\.(mp4|m4v|webm|ogv|mov|mkv)$/i.test(url.pathname);
  let item=FSD.a.find(i=>i.u&&i.d===href&&!i.x);
  if(!item){
   let base=url.pathname.split('/').filter(Boolean).pop()||'';try{base=decodeURIComponent(base)}catch(e){}
   base=base.replace(/[_+]+/g,' ').trim()||url.hostname;
   item={id:fid(),p:'music',n:/\.[a-z0-9]{2,5}$/i.test(base)?base:base+(video?'.mp4':'.mp3'),k:'f',d:href,u:1,vid:video?1:0,s:0,t:Date.now(),x:0};
   FSD.a.push(item);fsSave();fsChg();
  }
  urlInput.value='';
  if(!play)return toast('URL adicionada à biblioteca.');
  sync();if(item.vid){visual.value='video';setMode('compact')}
  playList([item.id],item.id);
 }
 urlInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addUrl(true)}};
 const actions={
  urlplay:()=>addUrl(true),urladd:()=>addUrl(false),
  back:()=>{historyIndex--;draw()},forward:()=>{historyIndex++;draw()},
  organize:button=>menu(button,[['Importar música e vídeos…',()=>files.click()],['Adicionar URL…',()=>urlInput.focus()],['Exportar fila (.m3u)',exportQueue]]),
  stream:button=>menu(button,[['Abrir Jukebox Party',showParty],['Compartilhar faixa atual',()=>{const r=records.get(current);if(r)partyOfferTrack(r.item);else toast('Selecione uma faixa.')}]]),
  playlists:button=>menu(button,[['Criar playlist…',()=>createList()],['Salvar fila como playlist…',()=>createList(queue)],['Mostrar playlists',()=>navigate('lists')]]),
  queue:()=>{queueOpen=!queueOpen;shell.classList.toggle('queue-open',queueOpen)},
  compact:()=>setMode(mode==='library'?'compact':'library'),
  clear:()=>{queue.length=0;drawQueue()},shuffle:button=>{shuffle=!shuffle;button.classList.toggle('on',shuffle)},
  repeat:button=>{repeat=!repeat;button.classList.toggle('on',repeat)},
  stop:()=>{stopEmbed();media.pause();if(media.readyState)media.currentTime=0},
  previous:()=>{if(media.currentTime>3)media.currentTime=0;else next(-1)},
  next:()=>next(1),
  play:()=>{if(!current){const ids=visible().map(r=>r.item.id);if(ids.length)playList(ids,ids[0]);else files.click()}
   else if(media.paused)media.play().catch(()=>toast('Não foi possível reproduzir.'));else media.pause()},
  mute:button=>{media.muted=!media.muted;button.classList.toggle('on',media.muted)}
 };
 b.querySelectorAll('[data-action]').forEach(button=>button.onclick=()=>actions[button.dataset.action](button));
 const add=selection=>{const files=[...selection].filter(file=>{const item={k:'f',d:file,n:file.name};return isAud(item)||isLibraryVideo(item)});if(files.length)fsAdd(files,'music');else toast('Selecione áudio ou vídeo.')};
 files.onchange=()=>{add(files.files);files.value=''};art.onchange=()=>{if(art.files.length)coverAction?.(art.files[0]);art.value=''};
 search.oninput=draw;visual.onchange=showVisual;
 b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();add(e.dataTransfer.files)};
 const playButton=q('[data-action=play]');
 function playStatus(){playButton.textContent=media.paused?'▶':'Ⅱ';playButton.setAttribute('aria-label',media.paused?'Reproduzir':'Pausar')}
 media.onplay=()=>{playStatus();if(!clip.hidden)clip.play().catch(()=>{})};
 media.onpause=()=>{playStatus();clip.pause()};media.onended=()=>{playStatus();next(1,true)};
 media.onloadedmetadata=()=>{const r=records.get(current);if(r){r.duration=media.duration;requestDraw()}};
 const syncClip=()=>{if(!clip.hidden&&Number.isFinite(clip.duration)&&Math.abs(media.currentTime-clip.currentTime)>.3)clip.currentTime=Math.min(clip.duration,media.currentTime)};
 clip.onloadedmetadata=syncClip;media.onseeked=syncClip;
 media.ontimeupdate=()=>{syncClip();seek.value=Number.isFinite(media.duration)&&media.duration?media.currentTime/media.duration*1000:0;q('output').textContent=time(media.currentTime)};
 seek.oninput=()=>{if(Number.isFinite(media.duration))media.currentTime=seek.value/1000*media.duration};
 volume.oninput=()=>media.volume=volume.value/100;volume.oninput();
 w.onMin=()=>{if(mode==='mini'||mode==='compact')return false;setMode('mini');return true};
 w.onMax=()=>{if(mode==='library')return false;setMode('library');return true};
 w.onRestore=()=>{if(mode==='mini')setMode('library')};
 FSV.add(sync);sync();
 APPH.wmp=item=>{sync();const id=item.id;if(records.has(id)){const r=records.get(id);visual.value=r.video?'video':'note';setMode('compact');const ids=[...records.values()].filter(t=>t.video===r.video).map(t=>t.item.id);playList(ids,id)}};
 w.stop=()=>{closed=true;cancelAnimationFrame(drawFrame);FSV.delete(sync);delete APPH.wmp;media.pause();media.removeAttribute('src');media.load();clip.pause();clip.removeAttribute('src');clip.load();for(const r of records.values())releaseFileUrl(r.tags.cover)};
}

(()=>{const st=document.createElement('style');st.textContent=`
.gl{flex:1;min-height:0;display:flex;flex-direction:column;font:12px "Segoe UI",Tahoma,sans-serif;color:#1e2b3c;background:#fff;user-select:none;position:relative}
.gl img{display:block;-webkit-user-drag:none}
.gl-nav{height:32px;flex:none;display:flex;align-items:center;padding:0 8px 0 4px;background:linear-gradient(#f1f6fc,#e1ebf6);border-bottom:1px solid #c4d3e4}
.gl-nav>span{padding:3px 9px;color:#1f2d3f;cursor:default;border:1px solid transparent;border-radius:3px;white-space:nowrap}
.gl-nav>span:hover:not(.d){background:rgba(255,255,255,.7);border-color:#b8cbe0}.gl-nav .d{color:#9cabbc}
.gl-nav small{font-size:7px;margin-left:4px}.gl-nav .o{margin-right:12px}.gl-nav .sp{flex:1}.gl-nav .sg{border-left:1px solid #c4d3e4;margin-left:6px;padding-left:12px}
.gl-bd{flex:1;min-height:0;display:flex}
.gl-pn{width:178px;flex:none;overflow:auto;padding:12px 4px;background:#fff;border-right:1px solid #e1e9f1}
.gl-r{display:flex;align-items:center;height:20px;margin:0 0 1px;position:relative;white-space:nowrap;cursor:default}
.gl-r .tr{position:absolute;left:3px;font-size:7px;font-style:normal;color:#6b7c90}
.gl-r.t0{padding-left:20px}.gl-r.t1{padding-left:32px}.gl-r.t1 .tr{left:15px}
.gl-r span{display:inline-block;padding:1px 4px;margin-left:4px;border:1px solid transparent;border-radius:2px}
.gl-r img{width:17px;height:17px;flex:none}
.gl-r.on span,.gl-r.ch span{background:#e4f0fb;border-color:#a9c8e8}.gl-r.on span{background:#d4e7f8}
.gl-r.ad span{font-style:italic;color:#6b7c90;padding-left:0;border:0;background:none}
.gl-r.sh{margin-top:14px}.gl-r.sh span{color:#33475f}
.gl-mn{flex:1;min-width:0;display:flex;flex-direction:column}
.gl-top{height:36px;flex:none;display:flex;align-items:center;gap:16px;padding:0 14px 0 14px;color:#6b7c93;border-bottom:1px solid #e3e9f0;box-shadow:0 2px 3px rgba(150,170,195,.35)}
.gl-top b{font-weight:400;cursor:default}.gl-top small{font-size:7px;margin-left:4px}.gl-top .sp{flex:1}
.gl-top .fl{display:flex;align-items:center;gap:5px}
.gl-top .sr{position:relative;width:195px;height:24px;border:1px solid #b9c7d8;border-radius:3px;background:#fff}
.gl-top .sr input{border:0;outline:0;width:100%;height:22px;padding:0 24px 0 6px;font:italic 12px "Segoe UI",sans-serif;background:transparent;user-select:text}
.gl-top .sr img{position:absolute;right:7px;top:6px}
.gl-sc{flex:1;overflow:auto;padding:8px 8px 14px 14px;--z:1}
.gl-gh{margin:12px 0 10px;color:#1e395b;font-size:14px;white-space:nowrap}.gl-gh i{font-size:7px;font-style:normal;color:#444;margin-right:7px;vertical-align:2px}.gl-gh small{color:#8794a5;font-size:12px}
.gl-g{display:flex;flex-wrap:wrap}
.gl-c{width:calc(112px*var(--z));height:calc(103px*var(--z));display:flex;align-items:center;justify-content:center;border:1px solid transparent;border-radius:2px}
.gl-c:hover{background:#eef5fc;border-color:#d3e3f3}.gl-c.on{background:#d8e9f9;border-color:#8fb8e0}
.gl-th{width:calc(87px*var(--z));height:calc(65px*var(--z));display:flex;align-items:center;justify-content:center}
.gl-th img{max-width:100%;max-height:100%;box-shadow:1px 2px 4px rgba(0,0,0,.45)}
.gl-vd{background:#2d3b4a;border:3px solid #8392a3;border-top-width:6px;border-bottom-width:6px;box-shadow:1px 2px 4px rgba(0,0,0,.45);color:#fff;font-size:20px;text-align:center;line-height:50px}
.gl-em{padding:60px 20px;text-align:center;color:#6b7c90;line-height:1.7}
.gl-st{height:28px;flex:none;display:flex;align-items:center;padding:0 12px 0 12px;gap:14px;background:linear-gradient(#f0f5fb,#e0eaf5);border-top:1px solid #c4d3e4;color:#33475f}
.gl-st .sp{flex:1}.gl-st i{width:1px;height:18px;background:#c4d3e4}.gl-st .b{opacity:.55;cursor:default}.gl-st .b.a{opacity:1}
.gl-st input{width:70px;margin:0}
.gl-ss{position:fixed;inset:0;background:#000;z-index:99999;display:flex;align-items:center;justify-content:center}.gl-ss img{max-width:100%;max-height:100%}
`;document.head.appendChild(st)})();
function galApp(b,w){
 b.classList.add('gallery-window');
 b.innerHTML=`<div class="gl">
  <div class="gl-nav ex-cmd">
   <button class="ex-nv nav-arrow" data-nav="-1" title="Voltar" aria-label="Voltar">&#8592;</button>
   <button class="ex-nv nav-arrow" data-nav="1" title="Avançar" aria-label="Avançar">&#8594;</button>
   <button data-act="file">Arquivo ▾</button><button data-act="edit">Editar</button>
   <button data-act="info">Informações</button><button data-act="share">Compartilhar ▾</button>
   <button data-act="print">Imprimir</button><button data-act="slide">Apresentação</button>
   <button data-act="extras">Ferramentas ▾</button><div class="sp"></div>
   <button data-act="account" title="Perfil">Perfil</button>
  </div>
  <div class="gl-bd"><nav class="gl-pn" aria-label="Pastas e marcas"></nav><div class="gl-mn">
   <div class="gl-top"><label>Organizar <select class="group"><option value="folder">Pasta</option><option value="date">Ano</option><option value="name">Nome</option></select></label>
    <button data-act="sort" title="Alternar ordem">↑</button><div class="sp"></div>
    <label>Avaliação <select class="rating"><option value="0">Todas</option><option value="1">1★ ou mais</option><option value="2">2★ ou mais</option><option value="3">3★ ou mais</option><option value="4">4★ ou mais</option><option value="5">5★</option></select></label>
    <input type="search" placeholder="Localizar foto ou vídeo" aria-label="Buscar na galeria">
   </div><div class="gl-sc"></div>
  </div></div>
  <div class="gl-st"><span class="cn" aria-live="polite"></span><div class="sp"></div>
   <button data-act="left" title="Girar à esquerda">↶</button><button data-act="right" title="Girar à direita">↷</button>
   <button data-act="delete" title="Mover para a Lixeira">✕</button><button data-act="details" title="Alternar nomes">▤</button>
   <button data-act="smaller" aria-label="Reduzir miniaturas">−</button><input type="range" min="60" max="180" value="115" aria-label="Tamanho das miniaturas"><button data-act="larger" aria-label="Ampliar miniaturas">+</button>
  </div>
  <input type="file" accept="image/*,video/*" multiple hidden>
 </div>`;
 const q=x=>b.querySelector(x),nav=q('nav'),grid=q('.gl-sc'),file=q('[type=file]'),zoom=q('[type=range]');
 const group=q('.group'),rating=q('.rating'),search=q('[type=search]'),sel=new Set(),history=['all'];
 let index=0,ascending=true,stopSlideshow,visibleCount=0;
 const scope=()=>history[index],year=i=>new Date(i.t).getFullYear();
 const items=()=>FSD.a.filter(i=>!i.x&&(i.k==='i'||isLibraryVideo(i)));
 const selected=()=>items().filter(i=>sel.has(i.id));
 const photo=()=>selected().find(i=>i.k==='i');
 const folderName=id=>RT[id]||FSD.a.find(i=>i.id===id)?.n||'Outras pastas';
 const matchesScope=i=>{
  const key=scope();if(key==='all')return true;
  if(key==='pics')return i.k==='i';
  if(key==='vids')return isLibraryVideo(i);
  if(key==='untagged')return !i.tags?.length;
  if(key.startsWith('folder:'))return i.p===key.slice(7)||fsPath(i.p).some(n=>n.id===key.slice(7));
  if(key.startsWith('year:'))return year(i)===Number(key.slice(5));
  return !!i.tags?.includes(key.slice(4));
 };
 const view=()=>items().filter(i=>matchesScope(i)&&(i.rating||0)>=+rating.value&&[i.n,...(i.tags||[])].join(' ').toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase()))
  .sort((a,c)=>(ascending?1:-1)*(group.value==='date'?a.t-c.t:a.n.localeCompare(c.n)));
 const navigate=key=>{if(key===scope())return;history.splice(index+1,Infinity,key);index++;sel.clear();draw()};
 function tree(){
  nav.replaceChildren();
  const row=(label,key,parent=nav)=>{const button=E('button','gallery-tree'+(scope()===key?' on':''));button.append(E('span','library-icon library-'+(key==='vids'?'videos':key==='all'?'all':key.startsWith('year:')?'year':key.startsWith('tag:')?'genre':'folder')),document.createTextNode(label));button.onclick=()=>navigate(key);parent.append(button)};
  const section=label=>{const details=E('details');details.open=true;const summary=E('summary');summary.textContent=label;details.append(summary);nav.append(details);return details};
  row('Todas as fotos e vídeos','all');row('▧  Fotos','pics');row('▸  Vídeos','vids');
  const folders=section('Pastas'),dates=section('Data'),tags=section('Marcas');
  const media=items();
  for(const id of new Set(['pics','vids',...media.flatMap(i=>[fsRt(i.p),...fsPath(i.p).map(f=>f.id)])].filter(Boolean)))row(folderName(id),'folder:'+id,folders);
  for(const y of [...new Set(media.map(year))].sort((a,c)=>c-a))row(String(y),'year:'+y,dates);
  for(const tag of new Set(media.flatMap(i=>i.tags||[])))row(tag,'tag:'+tag,tags);
  row('Sem marcas','untagged',tags);
 }
 function mark(){
  grid.querySelectorAll('[data-id]').forEach(el=>el.classList.toggle('on',sel.has(el.dataset.id)));
  const list=selected();
  q('.cn').textContent=visibleCount+' itens · '+list.length+' selecionados';
  for(const action of ['edit','print','left','right'])q('[data-act='+action+']').disabled=!photo();
  for(const action of ['info','delete','share'])q('[data-act='+action+']').disabled=!list.length;
 }
 function draw(){
  tree();grid.replaceChildren();const groups=new Map(),entriesInView=view();visibleCount=entriesInView.length;
  for(const i of entriesInView){
   const key=group.value==='folder'?folderName(i.p):group.value==='date'?String(year(i)):(i.n[0]||'#').toLocaleUpperCase();
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(i);
  }
  if(!groups.size)grid.append(E('p','gl-em','Nenhuma mídia encontrada. Use Arquivo para importar fotos e vídeos.'));
  for(const [label,entries] of groups){
   const title=E('h3','gl-gh');title.textContent=label+' ('+entries.length+')';
   const list=E('div','gl-g');
   for(const i of entries){
    const card=E('button','gl-c');card.type='button';card.dataset.id=i.id;card.title=i.n;
    const thumb=E('span','gl-th');
    if(i.k==='i'){const img=new Image();img.loading='lazy';img.decoding='async';img.src=fileUrl(i.d);img.alt='';img.style.rotate=(i.rotation||0)*90+'deg';thumb.append(img)}
    else thumb.append(E('span','gallery-video-symbol','▶'));
    const name=E('span','gallery-name');name.textContent=i.n;card.append(thumb,name);
    card.onclick=e=>{if(!e.ctrlKey&&!e.metaKey)sel.clear();if(sel.has(i.id))sel.delete(i.id);else sel.add(i.id);mark()};
    card.ondblclick=()=>show(i);card.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();show(i)}};
    list.append(card);
   }
   grid.append(title,list);
  }
  q('[data-nav="-1"]').disabled=index===0;q('[data-nav="1"]').disabled=index===history.length-1;mark();
 }
 function show(i){if(i.k==='i')photoEd(i);else openIn('wmp',i)}
 function slide(){
  const photos=view().filter(i=>i.k==='i');if(!photos.length)return toast('Nenhuma foto nesta seleção.');
  stopSlideshow?.();const panel=E('div','gl-ss'),image=new Image();let cursor=0;
  const next=step=>{cursor=(cursor+step+photos.length)%photos.length;image.src=fileUrl(photos[cursor].d);image.style.rotate=(photos[cursor].rotation||0)*90+'deg'};
  const key=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight')next(1);else if(e.key==='ArrowLeft')next(-1);else return;e.preventDefault();e.stopPropagation()};
  const timer=setInterval(()=>next(1),3500);function close(){clearInterval(timer);panel.remove();removeEventListener('keydown',key,true);stopSlideshow=null}
  next(0);panel.append(image);panel.onclick=close;document.body.append(panel);addEventListener('keydown',key,true);stopSlideshow=close;
 }
 const menu=(button,options)=>{const r=button.getBoundingClientRect();ctxm(r.left,r.bottom,options)};
 const modify=f=>{const list=selected();if(!list.length)return toast('Selecione fotos ou vídeos.');list.forEach(f);fsSave();draw()};
 const resizeThumbs=()=>grid.style.setProperty('--thumb',zoom.value+'px');
 const actions={
  file:button=>menu(button,[['Importar fotos e vídeos…',()=>file.click()],['Baixar seleção',()=>selected().forEach(downloadLibraryItem)]]),
  edit:()=>photoEd(photo()),info:()=>{const item=selected()[0];toast([item.n,fsz(item.s||0),new Date(item.t).toLocaleDateString('pt-BR'),...(item.tags||[])].join(' · '))},
  share:button=>menu(button,[['Enviar no chat',()=>selected().forEach(sendGalleryFile)],['Compartilhar arquivo…',async()=>{const item=selected()[0],source=item.d instanceof Blob?item.d:await (await fetch(item.d)).blob(),files=[new File([source],item.n,{type:source.type})];if(navigator.canShare?.({files})){try{await navigator.share({files})}catch(e){if(e.name!=='AbortError')toast('Não foi possível compartilhar.')}}else downloadLibraryItem(item)}],['Enviar por e-mail',()=>{const item=selected()[0];downloadLibraryItem(item);location.href='mailto:?subject='+encodeURIComponent(item.n)}]]),
  print:()=>{const item=photo(),frame=E('iframe','gallery-print');document.body.append(frame);const image=frame.contentDocument.createElement('img');image.style.cssText='max-width:100%;max-height:90vh;object-fit:contain;rotate:'+((item.rotation||0)*90)+'deg';image.onload=()=>{frame.contentWindow.print();frame.remove()};image.onerror=()=>frame.remove();frame.contentDocument.body.append(image);image.src=fileUrl(item.d)},
  slide,extras:button=>menu(button,[['Adicionar marca…',()=>{const name=prompt('Nome da marca')?.trim().slice(0,60);if(name)modify(i=>i.tags=[...new Set([...(i.tags||[]),name])])}],['Remover marcas',()=>modify(i=>i.tags=[])],...Array.from({length:6},(_,i)=>[i?i+' ★':'Remover avaliação',()=>modify(item=>item.rating=i)])]),
  account:()=>started?openProf(me,1):toast('Entre no MSN para abrir seu perfil.'),
  sort:button=>{ascending=!ascending;button.textContent=ascending?'↑':'↓';draw()},
  left:()=>modify(i=>{if(i.k==='i')i.rotation=((i.rotation||0)+3)%4}),
  right:()=>modify(i=>{if(i.k==='i')i.rotation=((i.rotation||0)+1)%4}),
  delete:()=>{modify(i=>i.x=1);sel.clear();fsChg()},
  details:()=>grid.classList.toggle('show-names'),
  smaller:()=>{zoom.value=+zoom.value-10;resizeThumbs()},larger:()=>{zoom.value=+zoom.value+10;resizeThumbs()}
 };
 b.querySelectorAll('[data-act]').forEach(button=>button.onclick=()=>actions[button.dataset.act](button));
 b.querySelectorAll('[data-nav]').forEach(button=>button.onclick=()=>{index+=Number(button.dataset.nav);sel.clear();draw()});
 const filter=()=>{sel.clear();draw()};search.oninput=filter;group.onchange=draw;rating.onchange=filter;zoom.oninput=resizeThumbs;resizeThumbs();
 const add=files=>{
  const photos=[],videos=[];
  for(const f of files){if(/^image\//.test(f.type)||/\.(avif|bmp|gif|jpe?g|png|webp)$/i.test(f.name))photos.push(f);else if(isLibraryVideo({k:'f',d:f,n:f.name}))videos.push(f)}
  if(photos.length)fsAdd(photos,'pics');if(videos.length)fsAdd(videos,'vids');
  if(!photos.length&&!videos.length)toast('Escolha fotos ou vídeos.');
 };
 file.onchange=()=>{add(file.files);file.value=''};b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();add(e.dataTransfer.files)};
 grid.onclick=e=>{if(!e.target.closest('[data-id]')){sel.clear();mark()}};
 b.onkeydown=e=>{if(e.key==='Delete'&&e.target!==search&&sel.size){e.preventDefault();actions.delete()}};
 FSV.add(draw);draw();APPH.gal=show;
 w.stop=()=>{FSV.delete(draw);delete APPH.gal;stopSlideshow?.()};
}

(()=>{const st=document.createElement('style');st.textContent=`
.wp-nav .ex-nv,.gl-nav .ex-nv{flex:none;width:30px;height:30px;padding:0;margin:0 -2px 0 0;border:0;border-radius:50%;background:none;box-shadow:none;display:grid;place-items:center;cursor:pointer;min-width:0}
.wp-nav .ex-nv img,.gl-nav .ex-nv img{width:28px;height:28px;pointer-events:none}.wp-nav .ex-nv{margin-right:4px}.gl-nav .ex-nv{margin-right:4px}
.wp-nav .ex-nv:disabled img,.gl-nav .ex-nv:disabled img{filter:grayscale(.75) brightness(1.08) opacity(.6)}.wp-nav .ex-nv:disabled,.gl-nav .ex-nv:disabled{cursor:default}
.pe{position:fixed;inset:0;z-index:99998;display:flex;flex-direction:column;background:#dfe9f5;font:13px "Segoe UI",Tahoma,sans-serif;color:#1e2b3c;user-select:none}
.pe-tb{height:44px;flex:none;display:flex;align-items:center;gap:8px;padding:0 10px;background:linear-gradient(#f4f8fd,#d9e6f4);border-bottom:1px solid #a9bfd6}
.pe-tb b{flex:1;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pe-tb .ex-nv{width:32px;height:32px;border:0;background:none;padding:0;cursor:pointer}.pe-tb .ex-nv img{width:30px;height:30px}
.pe button.pb{padding:4px 12px;border:1px solid #8ea8c3;border-radius:3px;background:linear-gradient(#fafcff,#d5e3f2);color:#1e2b3c;cursor:pointer;font:inherit}.pe button.pb:hover{background:linear-gradient(#fff,#e4f0fc);border-color:#5b8fc4}.pe button.pg{background:linear-gradient(#b8f0a0,#4cb83a);border-color:#2f8a24;color:#073}
.pe-bd{flex:1;min-height:0;display:flex}.pe-st{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(#33445c,#121a26)}.pe-st canvas{max-width:100%;max-height:100%;box-shadow:0 4px 18px #000a;background:#fff}
.pe-pn{width:260px;flex:none;overflow:auto;padding:10px 14px;background:#f6f9fd;border-left:1px solid #a9bfd6}.pe-pn h4{margin:12px 0 6px;color:#1c3d73;font-size:13px;font-weight:600}.pe-pn h4:first-child{margin-top:0}
.pe-pn label{display:flex;align-items:center;gap:6px;margin:6px 0}.pe-pn label span{width:76px}.pe-pn input[type=range]{flex:1;min-width:0}.pe-r{display:flex;flex-wrap:wrap;gap:5px}
@media(max-width:700px){.pe-bd{flex-direction:column}.pe-pn{width:auto;height:44%;border-left:0;border-top:1px solid #a9bfd6}}
`;document.head.appendChild(st)})();
function photoEd(it){if(!it||it.k!=='i')return;document.querySelectorAll('.pe').forEach(x=>x.closeEditor());
 const o=E('div','pe'),im=new Image(),cv=E('canvas'),F0={br:100,co:100,sa:100,gr:0,se:0,bl:0};let rot=it.rotation||0,fl=0,ar=0,F={...F0},zoom=1,frame=0;
 const draw=(c,mx)=>{const w=im.naturalWidth,h=im.naturalHeight,a=ar&&(rot%2?1/ar:ar);let cw=w,ch=h;if(a){if(w/h>a)cw=Math.round(h*a);else ch=Math.round(w/a)}
  const sw=rot%2?ch:cw,sh=rot%2?cw:ch,k=mx?Math.min(1,mx/Math.max(sw,sh)):1;c.width=Math.max(1,Math.round(sw*k));c.height=Math.max(1,Math.round(sh*k));
  const x=c.getContext('2d');x.filter='brightness('+F.br+'%) contrast('+F.co+'%) saturate('+F.sa+'%) grayscale('+F.gr+'%) sepia('+F.se+'%) blur('+(F.bl*k)+'px)';
  x.translate(c.width/2,c.height/2);x.rotate(rot*Math.PI/2);if(fl)x.scale(-1,1);x.drawImage(im,(w-cw)/2,(h-ch)/2,cw,ch,-cw*k/2,-ch*k/2,cw*k,ch*k)};
 function resized(){
  if(!cv.width||!cv.height)return;
  const fit=Math.min((stg.clientWidth-24)/cv.width,(stg.clientHeight-24)/cv.height,1);
  cv.style.width=Math.max(1,Math.round(cv.width*fit*zoom))+'px';
  cv.style.height=Math.max(1,Math.round(cv.height*fit*zoom))+'px';
  zoomLabel.textContent=Math.round(zoom*100)+'%';
 }
 const show=()=>{if(frame||!im.naturalWidth)return;frame=requestAnimationFrame(()=>{frame=0;draw(cv,4096);resized()})};
 const changeZoom=multiplier=>{zoom=Math.max(.5,Math.min(8,multiplier?zoom*multiplier:1));resized()};
 const close=()=>{cancelAnimationFrame(frame);observe.disconnect();o.remove();removeEventListener('keydown',kd,true)};
 const kd=e=>{if(e.key==='Escape')close();
  else if((e.ctrlKey||e.metaKey)&&['+','=','-','0'].includes(e.key))changeZoom(e.key==='0'?0:e.key==='-'?1/1.25:1.25);
  else return;e.preventDefault();e.stopPropagation()};
 o.closeEditor=close;
 const exportCanvas=()=>{const c=E('canvas');draw(c);return c};
 const url=()=>{const c=E('canvas');draw(c,1800);return c.toDataURL('image/jpeg',.92)};
 const bt=(t,f,c)=>{const b=E('button','pb'+(c?' '+c:''));b.type='button';b.textContent=t;b.onclick=f;return b};
 const tb=E('div','pe-tb'),back=E('button','ex-nv nav-arrow','←');back.type='button';back.title='Voltar';back.onclick=close;
 const t=E('b');t.textContent=it.n;
 const save=copy=>{if(!im.naturalWidth)return;exportCanvas().toBlob(blob=>{
  if(!blob)return toast('Não foi possível salvar a foto.');
  if(copy)FSD.a.push({id:fid(),p:it.p,n:it.n.replace(/(\.[^.]+)?$/,' (editada).png'),k:'i',d:blob,s:blob.size,t:Date.now(),x:0});
  else{releaseFileUrl(it.d);Object.assign(it,{d:blob,n:it.n.replace(/(\.[^.]+)?$/,'.png'),s:blob.size,rotation:0})}
  fsSave();fsChg();toast(copy?'Cópia salva.':'Foto salva.');
 },'image/png')};
 const zoomLabel=E('span','photo-zoom','100%');
 tb.append(back,t,bt('−',()=>changeZoom(1/1.25)),zoomLabel,bt('+',()=>changeZoom(1.25)),
  bt('Salvar',()=>save(false),'pg'),bt('Salvar cópia',()=>save(true)),bt('Enviar no chat',()=>{if(!started)return toast('Entre em uma sala para enviar no chat.');if(im.naturalWidth)sendMsg(url())}),bt('Fechar',close));
 const pn=E('div','pe-pn'),bd=E('div','pe-bd'),stg=E('div','pe-st');stg.append(cv);
 const observe=new ResizeObserver(resized);observe.observe(stg);
 stg.addEventListener('wheel',e=>{e.preventDefault();changeZoom(e.deltaY<0?1.15:1/1.15)},{passive:false});
 const H=n=>{const h=E('h4');h.textContent=n;pn.append(h)},RW=()=>{const r=E('div','pe-r');pn.append(r);return r};
 H('Girar e espelhar');{const r=RW();r.append(bt('⟲ Esquerda',()=>{rot=(rot+3)%4;show()}),bt('⟳ Direita',()=>{rot=(rot+1)%4;show()}),bt('⇋ Espelhar',()=>{fl=!fl;show()}))}
 H('Cortar');{const r=RW();[['Original',0],['1:1',1],['4:3',4/3],['16:9',16/9],['3:4',3/4]].forEach(([n,v])=>r.append(bt(n,()=>{ar=v;show()})))}
 H('Ajustar');const sl=[];[['Brilho','br',0,200],['Contraste','co',0,200],['Saturação','sa',0,200],['Preto e branco','gr',0,100],['Sépia','se',0,100],['Desfoque','bl',0,8]].forEach(([n,k,a,b])=>{const l=E('label'),s=E('span'),i=E('input');s.textContent=n;i.type='range';i.min=a;i.max=b;i.value=F[k];i.oninput=()=>{F[k]=+i.value;show()};sl.push([k,i]);l.append(s,i);pn.append(l)});
 {const r=RW();r.style.marginTop='10px';r.append(bt('Desfazer tudo',()=>{rot=it.rotation||0;fl=0;ar=0;F={...F0};sl.forEach(([k,i])=>i.value=F[k]);show()}))}
 bd.append(stg,pn);o.append(tb,bd);document.body.append(o);addEventListener('keydown',kd,true);
 im.onload=show;im.onerror=()=>{toast('Não foi possível abrir a foto.');close()};im.src=fileUrl(it.d)}

const SV=(b,v)=>'<svg viewBox="'+(v||'0 0 16 16')+'">'+b+'</svg>',
 ARL=SV('<path d="M9.5 3.5L5 8l4.5 4.5M5.5 8H13" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
 ARR=SV('<path d="M6.5 3.5L11 8l-4.5 4.5M10.5 8H3" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
 MGL=SV('<circle cx="6.5" cy="6.5" r="4.3" fill="none" stroke="#5b7ea6" stroke-width="1.7"/><path d="M9.8 9.8L14 14" stroke="#5b7ea6" stroke-width="2" stroke-linecap="round"/>'),
 DOCI='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64"><path d="M6 2h26l12 12v48H6z" fill="#fff" stroke="#8d99aa" stroke-width="1.5"/><path d="M32 2v12h12" fill="#e3e9f1" stroke="#8d99aa" stroke-width="1.5"/><path d="M12 24h24M12 31h24M12 38h24M12 45h16" stroke="#b6c1d0" stroke-width="2"/></svg>'),
 NIC={star:'<path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.8 3.6 14.4l1.1-4.9L.9 6.1l5-.5z" fill="#f7cd47" stroke="#c28a00" stroke-width=".8"/>',
 desk:'<rect x="1.5" y="2.5" width="13" height="9" rx="1" fill="#5aa0e0" stroke="#2d5f9a"/><rect x="5" y="12.5" width="6" height="1.6" fill="#8aa3bf"/>',
 recent:'<path d="M1 4h5l1.5 1.5H15V13H1z" fill="#f2d675" stroke="#b58a24" stroke-width=".8"/><circle cx="11" cy="10" r="3.2" fill="#fff" stroke="#3b6fb0"/><path d="M11 8.2V10l1.2.8" fill="none" stroke="#3b6fb0"/>',
 lib:'<rect x="2" y="2" width="3" height="12" fill="#6fa3d8" stroke="#2d5f9a" stroke-width=".7"/><rect x="6" y="3" width="3" height="11" fill="#8fbbe8" stroke="#2d5f9a" stroke-width=".7"/><rect x="10" y="2" width="3.5" height="12" fill="#5a93cf" stroke="#2d5f9a" stroke-width=".7" transform="rotate(8 11 8)"/>',
 docs:'<path d="M3 1h7l3 3v11H3z" fill="#fff" stroke="#7d8da3"/><path d="M5 7h6M5 9.5h6M5 12h4" stroke="#9fb0c6"/>',
 music:'<path d="M6 11V3l7-1.5v8" fill="none" stroke="#2d6bb8" stroke-width="1.6"/><ellipse cx="4.7" cy="11.6" rx="2.2" ry="1.6" fill="#3a82d4"/><ellipse cx="11.7" cy="10" rx="2.2" ry="1.6" fill="#3a82d4"/>',
 pics:'<rect x="1.5" y="2.5" width="13" height="11" fill="#bfe0fa" stroke="#4d7fb5"/><path d="M2 13l4-5 3 3 2-2 3.500 4z" fill="#4aa14a"/><circle cx="11" cy="5.5" r="1.4" fill="#ffd54a"/>',
 vids:'<rect x="1.5" y="2.5" width="13" height="11" fill="#33415a" stroke="#1d2638"/><path d="M6.500 5.500l4 2.500-4 2.500z" fill="#fff"/><path d="M3 4v1M3 7v1M3 10v1M13 4v1M13 7v1M13 10v1" stroke="#9fb0cc" stroke-width="1.2"/>',
 pc:'<rect x="1.5" y="2" width="13" height="8.500" rx="1" fill="#8fbbe8" stroke="#2d5f9a"/><rect x="5" y="11.500" width="6" height="1.500" fill="#8aa3bf"/><rect x="3" y="13" width="10" height="1.500" fill="#b4c3d6"/>',
 net:'<circle cx="8" cy="8" r="6.300" fill="#7cc0ef" stroke="#2d6aa8"/><path d="M1.700 8h12.600M8 1.700c-3 3-3 9.600 0 12.600M8 1.700c3 3 3 9.600 0 12.600" fill="none" stroke="#2d6aa8" stroke-width=".8"/>'},
 nic=k=>'<img src="'+NICP[k]+'" alt="" draggable="false">';
