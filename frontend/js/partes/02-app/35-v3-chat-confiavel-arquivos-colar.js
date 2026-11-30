// ===== v3: chat confiavel, arquivos, colar =====
function reconn(){if(isHost||!peer||window._rc)return;window._rc=1;setTimeout(()=>window._rc=0,3000);try{if(peer.disconnected)peer.reconnect()}catch(e){}if(hostConn&&hostConn.open)return;
 try{hostConn=peer.connect('aerochat-'+room,{reliable:true});hostConn.on('open',()=>{hostConn.send({t:'hello',name:me.name,avatar:AV(),prof:getProf(),uid:ACC,voice:!!mic,muted:!!me.muted,deaf:!!me.deaf,cam:!!camStream});lastPong=Date.now();toast('Reconectado ✔')});hostConn.on('data',onGuest);hostConn.on('close',()=>{partyBridge.receive?.({op:'state',state:null});setTimeout(reconn,2000)})}catch(e){}}
function gsend(m){outq[m.id]={m,t:0};tryq(m.id)}
function tryq(id){const o=outq[id];if(!o)return;if(o.t++>=4){const e=document.querySelector('.msg[data-id="'+id+'"]');e&&e.classList.add('fail');return}
 if(hostConn&&hostConn.open){try{hostConn.send({t:'msg',m:o.m})}catch(e){}}else reconn();setTimeout(()=>tryq(id),4000)}
$('msgs').addEventListener('click',e=>{const x=e.target.closest('.msg.fail');if(x&&outq[x.dataset.id]){x.classList.remove('fail');outq[x.dataset.id].t=0;tryq(x.dataset.id)}});
wInt(()=>{if(!started)return;if(isHost)Object.values(conns).forEach(c=>{if(c.ls&&Date.now()-c.ls>90000)try{c.close()}catch(e){}});else if(hostConn&&hostConn.open){try{hostConn.send({t:'ping'})}catch(e){}if(Date.now()-lastPong>60000){try{hostConn.close()}catch(e){}reconn()}}else reconn()},8000);
document.addEventListener('click',()=>{if(micCtx&&micCtx.state==='suspended')micCtx.resume()});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),fsz=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.ceil(n/1e3)+' KB';
async function relay(m,ex){for(const[k,c]of Object.entries(conns)){if(k===ex||!c.open)continue;while(c.dataChannel&&c.dataChannel.bufferedAmount>1e6)await sleep(40);try{c.send(m)}catch(e){}}}
async function sendFile(id,f){const n=Math.max(1,Math.ceil(f.size/CH));for(let i=0;i<n;i++){const m={t:'fc',id,i,n,d:new Uint8Array(await f.slice(i*CH,(i+1)*CH).arrayBuffer())};
 if(isHost)await relay(m);else{while(hostConn.open&&hostConn.dataChannel&&hostConn.dataChannel.bufferedAmount>1e6)await sleep(40);if(!hostConn.open)return toast('Conexão caiu durante o envio do arquivo.');hostConn.send(m)}}}
function onFC(d){const r=FR[d.id]||(FR[d.id]={p:[],c:0});if(!r.p[d.i]){r.p[d.i]=d.d;r.c++}const u=FUI[d.id];
 if(r.c>=d.n){FB[d.id]={blob:new Blob(r.p)};delete FR[d.id];u&&u()}else if(u)u(Math.round(r.c/d.n*100))}
function chatMedia(file){
 const type=String(file.type||'').toLowerCase(),ext=(file.name||'').split('.').pop().toLowerCase();
 const types={gif:'image/gif',mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',mov:'video/quicktime',ogv:'video/ogg',mp3:'audio/mpeg',wav:'audio/wav',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',opus:'audio/ogg',flac:'audio/flac'};
 return type==='image/gif'||/^(audio|video)\//.test(type)?type:types[ext]||'';
}
function fileEl(m){
 const e=document.createElement('div'),f=m.file,type=chatMedia(f);
 e.className='fil';
 const update=progress=>{
  e.textContent='📎 '+f.name+' ('+fsz(f.size)+') ';
  const entry=FB[m.id];if(!entry?.blob){e.append(progress==null?'— recebendo...':'— '+progress+'%');return}
  if(!entry.url)entry.url=URL.createObjectURL(type&&entry.blob.type!==type?new Blob([entry.blob],{type}):entry.blob);
  if(type==='image/gif'){
   const image=new Image();image.className='pic chat-gif';image.src=entry.url;image.alt=f.name;image.onclick=()=>lbox(entry.url);e.append(image);
  }else if(type){
   const media=document.createElement(type.startsWith('video/')?'video':'audio');
   media.className='chat-attachment';media.controls=true;media.playsInline=true;media.preload='metadata';media.src=entry.url;
   media.addEventListener('error',()=>{media.hidden=true;const tip=document.createElement('small');tip.textContent='Formato indisponível neste navegador. ';e.prepend(tip)},{once:true});
   e.append(media);
  }
  const link=document.createElement('a');link.href=entry.url;link.download=f.name;link.textContent='⬇ Baixar';e.append(link);
 };
 FUI[m.id]=update;update();
 setTimeout(()=>{if(!FB[m.id]&&!FR[m.id])e.textContent='📎 '+f.name+' — indisponível (enviado antes de você entrar)'},10000);return e;
}
function renderPend(){const b=$('pend');b.textContent='';b.hidden=!pend.length;pend.forEach((f,i)=>{const c=document.createElement('span');c.className='pc';if(f.img){const im=new Image;im.src=f.img;c.append(im)}else c.append('📎 '+f.file.name+' ('+fsz(f.file.size)+') ');const x=document.createElement('u');x.textContent='✕';x.onclick=()=>{pend.splice(i,1);renderPend()};c.append(x);b.append(c)})}
async function addFiles(fl){for(const f of fl){if(/^image\/(png|jpe?g|webp|bmp)$/.test(f.type))pend.push({img:await resize(f,1280,.85)});else if(f.size>MAXF)toast('Arquivo grande demais (máx. 30 MB): '+f.name);else pend.push({file:f})}renderPend();$('txt').focus()}
document.addEventListener('paste',e=>{const fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(fs.length&&started&&!e.target.closest('textarea')){e.preventDefault();addFiles(fs)}});
$('chat').addEventListener('dragover',e=>e.preventDefault());$('chat').addEventListener('drop',e=>{e.preventDefault();addFiles([...e.dataTransfer.files])});
async function copyImg(src){try{const i=new Image;i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);const b=await new Promise(r=>c.toBlob(r,'image/png'));await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);toast('Imagem copiada! Cole com Ctrl+V.')}catch(e){toast('Não deu para copiar. Clique com o botão direito na imagem e escolha "Copiar imagem".')}}
function lbox(src){
 const box=$('lbx'),image=new Image(),stage=document.createElement('div'),tools=document.createElement('div');
 box._close?.();box.replaceChildren();stage.className='lightbox-stage';image.src=src;stage.append(image);
 let zoom=1;
 const button=(title,fn)=>{const btn=document.createElement('button');btn.textContent=title;btn.onclick=fn;tools.append(btn)};
 const setZoom=multiplier=>{zoom=Math.max(.5,Math.min(8,multiplier?zoom*multiplier:1));image.style.transform='scale('+zoom+')'};
 const close=()=>{box.hidden=true;box._close=null;removeEventListener('keydown',keys,true)};
 const keys=e=>{if(e.key==='Escape')close();else if((e.ctrlKey||e.metaKey)&&['+','=','-','0'].includes(e.key))setZoom(e.key==='0'?0:e.key==='-'?1/1.25:1.25);else return;e.preventDefault();e.stopPropagation()};
 stage.onwheel=e=>{e.preventDefault();setZoom(e.deltaY<0?1.15:1/1.15)};
 button('−',()=>setZoom(1/1.25));button('+',()=>setZoom(1.25));button('📋 Copiar',()=>copyImg(src));
 button('💾 Salvar',()=>{const a=document.createElement('a');a.href=src;a.download='imagem.jpg';a.click()});button('Fechar',close);
 box._close=close;box.append(stage,tools);box.hidden=false;box.onclick=e=>{if(e.target===box||e.target===stage)close()};
 addEventListener('keydown',keys,true);
}
