
const REAL=window.localStorage,ACC=sessionStorage.acc||REAL.ac_keep||'',SEEN=new Set();
if(REAL.ac_v!=='2'){Object.keys(REAL).filter(k=>!/^ac_|^u:/.test(k)).forEach(k=>REAL.removeItem(k));REAL.ac_v='2'}
const PFX=ACC?'u:'+ACC+':':'_:';
const LS=new Proxy({},{get:(t,k)=>REAL.getItem(PFX+String(k)),set:(t,k,v)=>{try{REAL.setItem(PFX+String(k),v)}catch(e){}return true},deleteProperty:(t,k)=>{REAL.removeItem(PFX+String(k));return true}});
let GC={};try{GC=JSON.parse(LS.gc||'{}')}catch(e){}
const PC={config:{iceCandidatePoolSize:4,iceServers:[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun2.l.google.com:19302'},{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]}};
let lastPong=Date.now();const outq={},FB={},FR={},FUI={},pend=[],CH=48000,MAXF=30e6;
const $=id=>document.getElementById(id);
const DEF=$('myav').src;const AV=()=>me.avatar===DEF?'':me.avatar;
let me={name:LS.n||'',avatar:LS.a||DEF,id:''},peer,isHost=false,hostConn,conns={},users={},hist=[],mic=null,calls={},screenStream=null,screenCalls={},audios={},vol={},room='',started=false;
$('name').value=me.name||ACC;$('myav').src=me.avatar;$('room').value=LS.r||'';
let camStream=null,camCalls={},hovRow=null,hovT=0;
const P=(()=>{try{return JSON.parse(LS.p||'{}')}catch(e){return{}}})();
me.bio=P.bio||'';me.st=P.st||'';me.banner=P.banner||'';me.color=P.color||'#3c7fb1';me.mu=P.mu||'';me.nc=P.nc||'';me.sc=P.sc||'0';
const STL={on:'Online',aw:'Ausente',bz:'Não perturbe',off:'Offline'},SKL=['on','aw','bz','off'],SK=s=>SKL.includes(s)?s:(SBASE[s]||'on'),SBASE={on:'on',aw:'aw',bz:'bz',be:'aw',ph:'bz',lu:'aw',off:'off'},stc=s=>'s-'+SBASE[SK(s)];me.stat=SK(P.stat);const lfr=()=>{$('myav').parentNode.className='fr big '+stc(me.stat)};lfr();
const getProf=()=>({bio:me.bio,st:me.st,banner:me.banner,color:me.color,stat:me.stat,mu:me.mu,nc:me.nc,sc:String(me.sc),name:me.name,tag:me.tag||''});
const okImg=x=>/^data:image\//.test(x||''),okCol=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#3c7fb1';
function pick(q){const o={};['bio','st','banner','color','stat','mu','nc','sc','name','tag'].forEach(k=>{if(q&&typeof q[k]==='string')if(k==='banner'){if(q[k].length<=200000)o[k]=q[k]}else o[k]=q[k].slice(0,300)});if(o.tag!==undefined&&!/^[a-z0-9._-]{3,24}$/.test(o.tag))delete o.tag;if(o.name!==undefined){o.name=o.name.trim().slice(0,20);if(!o.name)delete o.name}return o}
function saveProf(){try{LS.p=JSON.stringify(getProf())}catch(e){}
 if(started&&users[me.id]){Object.assign(users[me.id],getProf(),{avatar:AV()});isHost?pushUsers():(hostConn.send({t:'profile',avatar:AV(),prof:getProf()}),renderUsers())}
 updMe();presPush()}
function updMe(){const s=SK(me.stat),a=act({voice:!!mic,muted:me.muted,deaf:me.deaf,cam:!!camStream});$('mest').textContent=a||'('+(me.st||STL[s])+')';$('mest').title=$('mest').textContent;['meav'].forEach(i=>{const f=$(i).parentNode;if(f)f.className='fr '+stc(s)})}
function markStat(){document.querySelectorAll('#pstat .ow').forEach(w=>w.classList.toggle('sel',w.dataset.s===SK(me.stat)))}
let _sc=0;const SCN=[['Padrão',''],['Céu','#4cb4f4,#e6f7ff'],['Aurora','#2ad6a0,#7a6cf0'],['Praia','#ffd27a,#3cc4e8'],['Pôr do sol','#ff7a59,#8a4fd6'],['Noite','#0b1f4a,#4b6bb8'],['Rosa','#ff8fc2,#fff0f7'],['Floresta','#2f9e44,#c7f0a8']],okNC=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'',bgOf=(c,sc)=>{sc=+sc||0;return sc>0&&SCN[sc]?'linear-gradient(135deg,'+SCN[sc][1]+')':'linear-gradient(135deg,'+okCol(c)+',#fff8)'};
function setBanner(b,c){$('pbn').style.background=bgOf(c,_sc);const i=$('pbimg');if(okImg(b)){i.src=b;i.hidden=false}else i.hidden=true}
let _ptag='';
function openProf(u,own){_ptag='';if(!own&&u&&u.tag){_ptag=u.tag;try{const f=fget(u.tag);if(f&&!okImg(u.banner)){const b=finfo(f).banner;if(b)u=Object.assign({},u,{banner:b})}presFull(u.tag)}catch(e){}}
 $('ptt').textContent=own?'Meu perfil':'Perfil de '+u.name;const c=okCol(u.color);_sc=+(u.sc||0);setBanner(u.banner,c);$('pav').src=u.avatar||DEF;$('pfr').className='fr big '+stc(u.stat);
 $('pnm').textContent=u.name;$('pnm').style.color=okNC(u.nc);$('pmu').textContent=u.mu?'♫ '+u.mu:'';$('pmu').hidden=!u.mu;$('ptag').textContent=u.tag?'#'+u.tag:'';$('ptag').hidden=!u.tag;$('pst').textContent=STL[SK(u.stat)]+(u.st?' — '+u.st:'');$('pbio').textContent=u.bio||(own?'Escreva algo sobre você abaixo ↓':'Sem descrição.');$('pedit').hidden=!own;$('pstat').hidden=!own;if(own)markStat();
 if(own){$('est').value=me.st;$('ebio').value=me.bio;$('eco').value=okCol(me.color);$('enm').value=me.name;$('emu').value=me.mu;$('enc').value=okNC(me.nc)||'#000000';$('enc').dataset.on=okNC(me.nc)?'1':'';markScn()}$('profm').hidden=false}
$('pcl').onclick=()=>$('profm').hidden=true;$('profm').onclick=e=>{if(e.target===$('profm'))$('profm').hidden=true};
$('ebn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){const out=await cropImage(f,{w:700,h:230,max:110000,title:'Recortar banner'});if(out){me.banner=out;setBanner(me.banner,$('eco').value)}}};
$('eav').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){await setAvatar(f);$('pav').src=me.avatar}};
$('ebnx').onclick=()=>{me.banner='';setBanner('',$('eco').value)};$('eco').oninput=()=>{if(!me.banner)setBanner('',$('eco').value)};
$('esv').onclick=()=>{const nn=$('enm').value.trim().slice(0,20);if(nn&&nn!==me.name){me.name=nn;LS.n=nn;$('mename').textContent=nn;$('name').value=nn}me.mu=$('emu').value.trim().slice(0,60);me.nc=$('enc').dataset.on==='1'?$('enc').value:'';me.sc=String(_sc);me.st=$('est').value.trim().slice(0,40);me.bio=$('ebio').value.trim().slice(0,200);me.color=$('eco').value;saveProf();$('profm').hidden=true;toast('Perfil atualizado!')};
$('me').onclick=()=>openProf(me,1);
// ===== perfil estilo MSN: galeria de imagens, cenas, cor do nome =====
const profileTiles='assets/imagens/fundos/imagem-014.webp';
{const gl=$('egal');gl.style.setProperty('--profile-tiles','url('+profileTiles+')');for(let i=0;i<96;i++){
 const btn=document.createElement('button');btn.type='button';btn.title='Usar imagem '+(i+1);btn.setAttribute('aria-label',btn.title);
 const pos=[i%14*90,Math.floor(i/14)*90];
 btn.style.backgroundPosition=(-pos[0]*.6)+'px '+(-pos[1]*.6)+'px';
 btn.onclick=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=90;c.getContext('2d').drawImage(im,...pos,90,90,0,0,90,90);setAvatarUrl(c.toDataURL('image/jpeg',.88));$('pav').src=me.avatar};im.src=profileTiles};gl.append(btn);
}}
function markScn(){document.querySelectorAll('#escn button').forEach((b,i)=>b.classList.toggle('sel',i===_sc))}
{const sb=$('escn');SCN.forEach((sc,i)=>{const b=document.createElement('button');b.type='button';b.title=sc[0];b.style.background=i?'linear-gradient(135deg,'+sc[1]+')':'linear-gradient(135deg,#3c7fb1,#fff8)';b.onclick=()=>{_sc=i;markScn();setBanner(me.banner,$('eco').value)};sb.append(b)})}
$('enc').oninput=()=>{$('enc').dataset.on='1'};$('encx').onclick=()=>{$('enc').dataset.on='';$('enc').value='#000000'};

const FONTS=['Segoe UI','Tahoma','Arial','Verdana','Comic Sans MS','Georgia','Times New Roman','Courier New','Trebuchet MS','Impact'];
function MF(){try{const f=JSON.parse(LS.mf||'null');if(!f||typeof f!=='object')return null;return{f:f.f,s:f.s,c:f.c,b:f.b?1:0,i:f.i?1:0}}catch(e){return null}}
function fontSty(el,f){if(!f||typeof f!=='object')return;if(FONTS.includes(f.f))el.style.fontFamily='"'+f.f+'",sans-serif';const n=+f.s;if(n>=10&&n<=26)el.style.fontSize=n+'px';if(/^#[0-9a-f]{6}$/i.test(f.c||''))el.style.color=f.c;if(f.b)el.style.fontWeight='700';if(f.i)el.style.fontStyle='italic'}
function toast(t){$('st').textContent=t;const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(e.t);e.t=setTimeout(()=>e.style.display='none',Math.max(3500,t.length*80))}
function resize(file,max,q){return new Promise(r=>{const i=new Image;i.onload=()=>{const s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',q))};i.src=URL.createObjectURL(file)})}
// click sound
let ac;function blip(){try{ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.type='sine';g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.12);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}catch(e){}}

// profile
function setAvatarUrl(u){me.avatar=u;LS.a=me.avatar;$('myav').src=me.avatar;$('meav').src=me.avatar;if(started&&users[me.id]){users[me.id].avatar=me.avatar;isHost?pushUsers():hostConn.send({t:'profile',avatar:AV()});renderUsers()}presPush()}
// ===== recorte de imagem (foto de perfil e banner) =====
function cropImage(file,o){return new Promise(res=>{
 const url=URL.createObjectURL(file),img=new Image();
 img.onerror=()=>{URL.revokeObjectURL(url);toast('Não consegui abrir essa imagem.');res(null)};
 img.onload=()=>{
  const SW=Math.max(220,Math.min(440,innerWidth-48)),SH=Math.max(190,Math.min(300,innerHeight-210));
  const fw=Math.min(SW-30,(SH-30)*o.w/o.h),fh=fw*o.h/o.w,fx=(SW-fw)/2,fy=(SH-fh)/2;
  const iw=img.naturalWidth,ih=img.naturalHeight,min=Math.max(fw/iw,fh/ih);
  let s=min,ox=fx+(fw-iw*s)/2,oy=fy+(fh-ih*s)/2;
  const mkd=c=>{const e=document.createElement('div');e.className=c;return e},ov=mkd('crop-ov'),win=mkd('xw crop-win');
  win.innerHTML='<div class="tb"><span>✂ '+o.title+'</span><i class="wb"><u class="x" title="Cancelar"></u></i></div><div class="crop-body"><canvas></canvas><div class="crop-ctl"><span>–</span><input type="range" min="0" max="100" value="0" aria-label="Zoom"><span>+</span></div><small>Arraste para posicionar. Use o controle ou a roda do mouse para o zoom.</small><div class="crop-act"><button type="button" class="cx">Cancelar</button><button type="button" class="cok">Usar recorte</button></div></div>';
  ov.append(win);document.body.append(ov);
  const cv=win.querySelector('canvas'),dpr=Math.min(2,devicePixelRatio||1),g=cv.getContext('2d'),zr=win.querySelector('input');
  cv.width=SW*dpr;cv.height=SH*dpr;cv.style.width=SW+'px';cv.style.height=SH+'px';
  const clamp=()=>{ox=Math.min(fx,Math.max(fx+fw-iw*s,ox));oy=Math.min(fy,Math.max(fy+fh-ih*s,oy))};
  const draw=()=>{clamp();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,SW,SH);g.drawImage(img,ox,oy,iw*s,ih*s);
   g.fillStyle='rgba(6,16,28,.6)';g.beginPath();g.rect(0,0,SW,SH);g.rect(fx,fy,fw,fh);g.fill('evenodd');
   g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();for(let i=1;i<3;i++){g.moveTo(fx+fw*i/3,fy);g.lineTo(fx+fw*i/3,fy+fh);g.moveTo(fx,fy+fh*i/3);g.lineTo(fx+fw,fy+fh*i/3)}g.stroke();
   g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(fx,fy,fw,fh)};
  const zoomTo=v=>{const cx=(fx+fw/2-ox)/s,cy=(fy+fh/2-oy)/s;s=min*(1+3*v/100);ox=fx+fw/2-cx*s;oy=fy+fh/2-cy*s;draw()};
  zr.oninput=()=>zoomTo(+zr.value);
  cv.onwheel=e=>{e.preventDefault();zr.value=Math.max(0,Math.min(100,+zr.value-Math.sign(e.deltaY)*6));zoomTo(+zr.value)};
  let drag=null;
  cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,ox,oy};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drag)return;const k=SW/cv.getBoundingClientRect().width;ox=drag.ox+(e.clientX-drag.x)*k;oy=drag.oy+(e.clientY-drag.y)*k;draw()};
  cv.onpointerup=cv.onpointercancel=()=>{drag=null};
  const done=v=>{document.removeEventListener('keydown',key,true);ov.remove();URL.revokeObjectURL(url);res(v)};
  const key=e=>{if(e.key==='Escape'){e.stopPropagation();done(null)}else if(e.key==='Enter'){e.stopPropagation();ok()}};
  document.addEventListener('keydown',key,true);
  const ok=()=>{
   const sx=(fx-ox)/s,sy=(fy-oy)/s,sw=fw/s;let ow=Math.max(32,Math.min(o.w,Math.round(sw))),out='';
   for(let t=0;t<5;t++){
    const oh=Math.round(ow*o.h/o.w),c=document.createElement('canvas');c.width=ow;c.height=oh;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,ow,oh);x.drawImage(img,sx,sy,sw,fh/s,0,0,ow,oh);
    for(let q=.88;q>=.45;q-=.08){out=c.toDataURL('image/jpeg',q);if(out.length<=o.max)break}
    if(out.length<=o.max)break;ow=Math.round(ow*.8)}
   done(out.length<=o.max?out:null)};
  win.querySelector('.cok').onclick=ok;win.querySelector('.cx').onclick=win.querySelector('.wb .x').onclick=()=>done(null);
  ov.onpointerdown=e=>{if(e.target===ov)done(null)};
  draw();
 };img.src=url})}
async function setAvatar(f){if(!f)return;const out=await cropImage(f,{w:128,h:128,max:70000,title:'Recortar foto de perfil'});if(out)setAvatarUrl(out)}
$('avfile').onchange=e=>{const f=e.target.files[0];e.target.value='';setAvatar(f)};
// connect
const partyBridge={};
$('go').onclick=()=>{me.name=$('name').value.trim()||'Anônimo';LS.n=me.name;room=($('room').value.trim().toLowerCase().replace(/\W/g,''))||'sala';LS.r=room;
 if(typeof Peer==='undefined')return toast('Ainda carregando ou sem internet. Espere 5 segundos e clique de novo.');
 $('go').disabled=true;$('st').style.color='#0a5a9c';$('st').textContent='Conectando...';setTimeout(()=>{if(!started){$('st').style.color='#a02020';toast('Sem resposta do servidor. Verifique a internet ou o antivírus/firewall e tente de novo.');$('go').disabled=false}},15000);const hid='aerochat-'+room;let p=new Peer(hid,PC);let fallback=false;
 p.on('call',onCall);p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
 p.on('open',id=>{isHost=true;peer=p;me.id=id;users[id]={name:me.name,avatar:AV(),voice:false,...getProf()};try{hist=JSON.parse(LS['h_'+room]||'[]')}catch(e){}p.on('connection',c=>c.on('data',d=>onHost(c,d)));begin();hist.forEach(addMsg)});
 p.on('error',e=>{if(e.type==='unavailable-id'&&!fallback){fallback=true;const g=new Peer(undefined,PC);peer=g;g.on('call',onCall);g.on('disconnected',()=>{try{g.reconnect()}catch(e){}});g.on('error',x=>toast('Erro: '+x.type));
   g.on('open',id=>{me.id=id;hostConn=g.connect(hid,{reliable:true});setTimeout(()=>{if(!started){toast('Não consegui entrar na sala. Se alguém acabou de fechar o app, espere 1 minuto e tente de novo.');$('go').disabled=false}},10000);hostConn.on('open',()=>{hostConn.send({t:'hello',name:me.name,avatar:AV(),prof:getProf(),uid:ACC,voice:!!mic,muted:!!me.muted,deaf:!!me.deaf,cam:!!camStream});begin()});hostConn.on('data',onGuest);hostConn.on('close',()=>{partyBridge.receive?.({op:'state',state:null});toast('Conexão perdida. Reconectando...');setTimeout(reconn,1500)})})}
  else if(!fallback){toast('Erro: '+e.type);$('go').disabled=false}})};
function begin(){started=true;play('online');$('meav').src=me.avatar;$('mename').textContent=me.name;updMe();$('st').textContent='';$('login').hidden=true;$('app').hidden=false;applyWin();placeChat();syncChat();$('roomname').textContent=room;renderUsers()}
function bcast(d,ex){Object.entries(conns).forEach(([k,c])=>k!==ex&&c.open&&c.send(d))}
function pushUsers(){bcast({t:'users',users});renderUsers()}
function onHost(c,d){c.ls=Date.now();if(d.t==='party'){if(conns[c.peer]===c)partyBridge.hostReceive?.(c.peer,d);return}if(d.t==='ping')return c.send({t:'pong'});if(d.t==='scl'){if(d.to===me.id)sclApply(c.peer,d.on);else if(conns[d.to]&&conns[d.to].open)conns[d.to].send({t:'scl',from:c.peer,on:d.on});return}if(d.t==='fc'){relay(d,c.peer);return onFC(d)}
 if(d.t==='hello'){Object.entries(users).forEach(([k,u])=>{if(k!==c.peer&&k!==me.id&&d.uid&&u.uid===d.uid){try{conns[k]&&conns[k].close()}catch(e){}delete conns[k];delete users[k]}});const ol=conns[c.peer];if(ol&&ol!==c){try{ol.close()}catch(e){}}conns[c.peer]=c;users[c.peer]={...pick(d.prof),name:d.name,avatar:d.avatar,voice:!!d.voice,muted:!!d.muted,deaf:!!d.deaf,cam:!!d.cam,uid:d.uid};c.on('close',()=>{if(conns[c.peer]!==c)return;delete conns[c.peer];delete users[c.peer];partyBridge.hostReceive?.(c.peer,{op:'leave'});pushUsers()});c.send({t:'hist',msgs:hist});partyBridge.sendState?.(c.peer);pushUsers()}
 else if(d.t==='msg'){if(!(d.m.id&&SEEN.has(d.m.id))){handleMsg(d.m);play('msg');bcast({t:'msg',m:d.m},c.peer)}c.send({t:'ack',id:d.m.id})}
 else if(d.t==='typing'){setTyping(c.peer);bcast({t:'typing',id:c.peer},c.peer)}
 else if(d.t==='voice'&&users[c.peer]){users[c.peer].voice=d.on;pushUsers()}
 else if(d.t==='profile'&&users[c.peer]){Object.assign(users[c.peer],pick(d.prof));if(d.avatar)users[c.peer].avatar=d.avatar;pushUsers()}else if(d.t==='sc_off'){detach(c.peer,'screen');bcast({t:'sc_off',id:c.peer})}else if(d.t==='cam_off'){detach(c.peer,'cam');bcast({t:'cam_off',id:c.peer},c.peer)}else if(d.t==='act'&&users[c.peer]){users[c.peer].muted=!!d.muted;users[c.peer].deaf=!!d.deaf;users[c.peer].cam=!!d.cam;pushUsers()}}
function onGuest(d){lastPong=Date.now();if(d.t==='party'){partyBridge.receive?.(d);return}if(d.t==='pong')return;if(d.t==='scl')return sclApply(d.from,d.on);if(d.t==='fc')return onFC(d);if(d.t==='ack'){delete outq[d.id];const e=document.querySelector('.msg[data-id="'+d.id+'"]');e&&e.classList.remove('fail');return}
 if(d.t==='users'){users=d.users;if(mic&&users[me.id]&&!users[me.id].voice){try{hostConn.send({t:'voice',on:true})}catch(e){}}renderUsers()}
 else if(d.t==='hist')d.msgs.forEach(addMsg);
 else if(d.t==='msg'){addMsg(d.m);if(d.m.n!==me.name)play('msg')}else if(d.t==='typing')setTyping(d.id);else if(d.t==='sc_off')detach(d.id,'screen');else if(d.t==='cam_off')detach(d.id,'cam')}
// chat
function handleMsg(m){hist.push(m);hist=hist.slice(-40);hist.forEach((q,i)=>{if(q.img&&i<hist.length-4){q.img=null;q.txt=q.txt||'📷 imagem'}});const sv=()=>JSON.stringify(hist.map(q=>q.img?{...q,img:null,txt:q.txt||'📷 imagem'}:q));try{LS['h_'+room]=sv()}catch(e){hist=hist.slice(-15);try{LS['h_'+room]=sv()}catch(x){}}addMsg(m)}
function addMsg(m){if(m.id){if(SEEN.has(m.id))return;SEEN.add(m.id)}Object.keys(typing).forEach(i=>{if(users[i]&&users[i].name===m.n)delete typing[i]});updateTyping();const d=document.createElement('div');d.className='msg';if(m.id)d.dataset.id=m.id;const a=document.createElement('img');a.className='av';a.src=m.a||DEF;const b=document.createElement('div');b.className='bub';
 const n=document.createElement('b');n.textContent=m.n+' ';const t=document.createElement('time');t.textContent=new Date(m.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});b.append(n,t);
 if(m.txt){const p=document.createElement('div');p.append(emoNode(m.txt));fontSty(p,m.f);b.append(p)}
 if(m.img){const i=document.createElement('img');i.className='pic';i.src=m.img;i.onclick=()=>lbox(m.img);b.append(i);const cb=document.createElement('button');cb.className='cpy';cb.textContent='📋 Copiar';cb.onclick=()=>copyImg(m.img);b.append(cb)}if(m.file)b.append(fileEl(m));
 d.append(a,b);const box=$('msgs');box.append(d);while(box.children.length>150)box.firstChild.remove();box.scrollTop=box.scrollHeight;popMsg(m)}
function sendMsg(extra){const txt=$('txt').value.trim(),at=pend.splice(0);if(!txt&&!extra&&!at.length)return;$('txt').value='';renderPend();
 const mk=o=>({id:me.id+'-'+Date.now()+Math.random().toString(36).slice(2,6),n:me.name,a:AV(),txt:'',img:null,ts:Date.now(),f:MF(),...o}),out=[];
 if(txt||extra)out.push([mk({txt,img:extra||null})]);at.forEach(f=>out.push(f.img?[mk({img:f.img})]:[mk({file:{name:f.file.name,size:f.file.size,type:f.file.type}}),f.file]));
 out.forEach(([m,fl])=>{if(fl)FB[m.id]={blob:fl};if(isHost){handleMsg(m);bcast({t:'msg',m})}else{addMsg(m);gsend(m)}if(fl)sendFile(m.id,fl)})}
$('send').onclick=()=>sendMsg();$('txt').onkeydown=e=>{if(e.key==='Enter')sendMsg()};
$('imgfile').onchange=async e=>{await addFiles([...e.target.files]);e.target.value=''};
// users list
const typing={};
function updateTyping(){const now=Date.now(),nm=[];Object.entries(typing).forEach(([id,t])=>{if(t<now)delete typing[id];else if(users[id])nm.push(users[id].name)});
 document.querySelectorAll('#users .user').forEach(r=>r.classList.toggle('typing',!!r.dataset.id&&!!typing[r.dataset.id]));
 $('typing').textContent=nm.length?nm.join(', ')+(nm.length>1?' estão escrevendo uma mensagem...':' está escrevendo uma mensagem...'):'\u00a0'}
function setTyping(id){typing[id]=Date.now()+3500;updateTyping()}
setInterval(updateTyping,1000);
let lastT=0;$('txt').addEventListener('input',()=>{const n=Date.now();if(n-lastT<2500||!$('txt').value||!started)return;lastT=n;if(isHost)bcast({t:'typing',id:me.id});else if(hostConn&&hostConn.open)hostConn.send({t:'typing'})});
$('find').oninput=()=>renderUsers();
// ===== amigos (#) e presenca =====
const TAGRE=/^[a-z0-9._-]{3,24}$/;
const MYTAG=(()=>{if(!ACC)return '';if(ACC.startsWith('g:')){const t=LS.tag||'';return TAGRE.test(t)?t:''}return TAGRE.test(ACC)?ACC:''})();
me.tag=MYTAG;
let FRL=[];try{FRL=JSON.parse(LS.friends||'[]');if(!Array.isArray(FRL))FRL=[]}catch(e){FRL=[]}
FRL=FRL.filter(f=>f&&typeof f.t==='string'&&TAGRE.test(f.t)).slice(0,200).map(f=>({t:f.t,n:typeof f.n==='string'?f.n.slice(0,20):'',p:f.p&&typeof f.p==='object'?f.p:{},a:okImg(f.a)?f.a:'',ls:+f.ls||0,ad:+f.ad||0}));
const FS={},FCN={},WATCH=new Set();let idp=null,presReady=false,_fc=0,_fsv=0;
const fget=t=>FRL.find(f=>f.t===t);
function fsave(){clearTimeout(_fsv);_fsv=setTimeout(()=>{try{LS.friends=JSON.stringify(FRL.map(f=>({t:f.t,n:f.n,a:f.a,p:f.p,ls:f.ls,ad:f.ad})))}catch(e){}},400)}
function fchg(){clearTimeout(_fc);_fc=setTimeout(()=>{try{if(started)renderUsers()}catch(e){}try{window._cwr&&window._cwr()}catch(e){}try{window._fwr&&window._fwr()}catch(e){}},60)}
function finfo(f){const s=FS[f.t]||{},r=Object.values(users).find(u=>u&&u.tag===f.t&&u!==users[me.id]),p=Object.assign({},f.p||{},s.p||{},r?pick(r):{});
 const on=(!!s.on||!!r)&&SK(p.stat)!=='off';
 return{tag:f.t,alias:f.n||p.name||f.t,real:p.name||'',avatar:(r&&okImg(r.avatar)?r.avatar:'')||s.a||f.a||'',on,p,ls:s.ts||f.ls||0,ad:f.ad||0,banner:okImg(p.banner)?p.banner:''}}
const fAgo=ts=>{if(!ts)return 'nunca visto';const s=(Date.now()-ts)/1000;if(s<60)return 'agora há pouco';if(s<3600)return 'há '+Math.floor(s/60)+' min';if(s<86400)return 'há '+Math.floor(s/3600)+' h';return new Date(ts).toLocaleDateString('pt-BR')};
function mePkt(full){const pf=getProf();if(!full)delete pf.banner;pf.tag=MYTAG;return{t:'me',tag:MYTAG,name:me.name||ACC,avatar:AV(),prof:pf}}
function presPush(){try{if(!MYTAG)return;WATCH.forEach(c=>{if(c.open)try{c.send(mePkt(0))}catch(e){}})}catch(e){}}
function presFull(tag){const c=FCN[tag];if(c&&c.open)try{c.send({t:'who',tag:MYTAG,full:1})}catch(e){}}
function pgot(d,hint){if(!d||typeof d!=='object')return;const t=String(d.tag||'');if(!TAGRE.test(t)||(hint&&hint!==t))return;const f=fget(t);if(!f)return;
 const prev=FS[t]||{},was=!!prev.on,p=pick(d.prof||{});if(p.banner&&!okImg(p.banner))delete p.banner;
 FS[t]={on:true,p:Object.assign({},prev.p||{},p),a:okImg(d.avatar)&&d.avatar.length<80000?d.avatar:'',ts:Date.now()};
 if(_ptag===t&&!$('profm').hidden&&okImg(FS[t].p.banner))setBanner(FS[t].p.banner,okCol(FS[t].p.color));
 const q=Object.assign({},FS[t].p);delete q.banner;f.p=q;if(FS[t].a)f.a=FS[t].a;f.ls=FS[t].ts;fsave();
 if(!was&&presReady){play('online');toast(finfo(f).alias+' ficou online')}
 fchg()}
function poff(t){const s=FS[t];if(s&&s.on){s.on=false;const f=fget(t);if(f){f.ls=Date.now();fsave()}if(presReady)play('offline');fchg()}}
function pdata(c,d,hint){if(!d||typeof d!=='object')return;
 if(d.t==='who'){try{c.send(mePkt(d.full))}catch(e){}WATCH.add(c);if(typeof d.tag==='string'&&TAGRE.test(d.tag)&&fget(d.tag))pconn(d.tag);return}
 if(d.t==='me')pgot(d,hint)}
function pconn(tag){if(!idp||idp.destroyed||!idp.open||!TAGRE.test(tag))return;const old=FCN[tag];
 if(old){if(old.open){const s=FS[tag];if(s&&Date.now()-s.ts>70000){try{old.close()}catch(e){}delete FCN[tag];poff(tag)}else try{old.send({t:'who',tag:MYTAG})}catch(e){}return}if(old._t&&Date.now()-old._t<9000)return}
 let c;try{c=idp.connect('aerochat-u-'+tag,{reliable:true})}catch(e){return}
 c._t=Date.now();FCN[tag]=c;const gone=()=>{if(FCN[tag]===c){delete FCN[tag];poff(tag)}};
 c.on('open',()=>{try{c.send({t:'who',tag:MYTAG,full:!(FS[tag]&&FS[tag].p&&okImg(FS[tag].p.banner))})}catch(e){}});c.on('data',d=>pdata(c,d,tag));c.on('close',gone);c.on('error',gone);
 setTimeout(()=>{if(FCN[tag]===c&&!c.open){try{c.close()}catch(e){}gone()}},9000)}
function presPoll(){FRL.forEach(f=>pconn(f.t))}
function presBoot(){if(!ACC||!MYTAG||window._pb)return;
 if(typeof Peer==='undefined'){presBoot.n=(presBoot.n||0)+1;if(presBoot.n<60)setTimeout(presBoot,500);return}
 window._pb=1;
 const hook=(p,anon)=>{idp=p;
  p.on('open',()=>{setTimeout(()=>{presReady=true},9000);presPoll()});
  p.on('connection',c=>{c.on('data',d=>pdata(c,d));c.on('close',()=>WATCH.delete(c));c.on('error',()=>WATCH.delete(c))});
  p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
  p.on('error',e=>{
   if(e.type==='unavailable-id'&&!anon){try{p.destroy()}catch(_){}toast('Sua # (#'+MYTAG+') já está online em outro lugar. Aqui você vê seus contatos, mas eles não veem você.');hook(new Peer(undefined,PC),true);return}
   if(e.type==='peer-unavailable'){const m=/aerochat-u-([a-z0-9._-]+)/.exec(e.message||'');if(m){const t=m[1],c=FCN[t];if(c&&!c.open){delete FCN[t];try{c.close()}catch(_){}}poff(t)}}})};
 hook(new Peer('aerochat-u-'+MYTAG,PC),false);
 wInt(presPoll,20000)}
function tagFree(t){return new Promise(res=>{if(typeof Peer==='undefined')return res(true);let done=0,p;const fin=v=>{if(done)return;done=1;try{p&&p.destroy()}catch(e){}res(v)};
 try{p=new Peer('aerochat-u-'+t,PC)}catch(e){return res(true)}p.on('open',()=>fin(true));p.on('error',e=>fin(e.type==='unavailable-id'?false:true));setTimeout(()=>fin(true),6000)})}
function parseFr(v){v=(v||'').trim();let m=/^.*[-–—]\s*#([A-Za-z0-9._-]+)\s*$/.exec(v),n='',t='';
 if(m){t=m[1]}else{m=/^#?([A-Za-z0-9._-]+)$/.exec(v);if(!m)return null;t=m[1]}
 t=t.toLowerCase();if(!TAGRE.test(t))return{err:'A # deve ter de 3 a 24 caracteres (letras, números, ponto, traço ou _).'};return{n:n.slice(0,20),t}}
function addFriend(v){const r=parseFr(v);if(!r)return{err:'Digite a # do seu amigo (ex.: #AeroChat)'};if(r.err)return r;
 if(!MYTAG)return{err:'Entre em uma conta para adicionar contatos.'};if(r.t===MYTAG)return{err:'Essa é a sua própria #.'};
 if(fget(r.t))return{err:'Esse contato já foi adicionado.'};if(FRL.length>=200)return{err:'Limite de 200 contatos.'};
 FRL.push({t:r.t,n:r.n,p:{},a:'',ls:0,ad:Date.now()});fsave();pconn(r.t);fchg();return{ok:1,t:r.t}}
function copyTag(t){const x='#'+t,ok=()=>toast('Copiado: '+x);try{navigator.clipboard.writeText(x).then(ok,()=>toast('Sua # é '+x))}catch(e){toast('Sua # é '+x)}}
function renFriend(t){const f=fget(t);if(!f)return;const v=prompt('Nome de exibição para #'+t+' (só você vê):',f.n||finfo(f).alias);if(v===null)return;f.n=v.trim().slice(0,20);fsave();fchg()}
function delFriend(t){const f=fget(t);if(!f)return;if(!confirm('Remover '+finfo(f).alias+' (#'+t+') dos seus contatos?'))return;
 FRL=FRL.filter(x=>x.t!==t);const c=FCN[t];if(c){try{c.close()}catch(e){}delete FCN[t]}delete FS[t];fsave();try{window._fwclose&&window._fwclose(t)}catch(e){}fchg()}
function openAdd(){if(!MYTAG)return toast('Entre em uma conta para adicionar contatos.');$('afme').textContent='#'+MYTAG;$('afst').textContent='';$('afin').value='';$('afm').hidden=false;setTimeout(()=>$('afin').focus(),50)}
$('addFr').onclick=openAdd;$('afcl').onclick=()=>$('afm').hidden=true;$('afm').onclick=e=>{if(e.target===$('afm'))$('afm').hidden=true};$('afcp').onclick=()=>copyTag(MYTAG);
$('afin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('afgo').click()};
$('afgo').onclick=async()=>{const st=$('afst');st.style.color='#a02020';const r=addFriend($('afin').value);if(r.err){st.textContent=r.err;return}
 st.style.color='#0a5a9c';st.textContent='Procurando #'+r.t+'...';$('afin').value='';
 for(let n=0;n<16;n++){await sleep(500);const f=fget(r.t);if(!f||finfo(f).on)break}
 const f=fget(r.t);if(!f)return;const i=finfo(f);st.style.color=i.on?'#1a7a1a':'#9a5a00';
 st.textContent=i.on?'✔ '+i.alias+' (#'+r.t+') adicionado — está online!':'✔ #'+r.t+' adicionado. Não está online agora (ou a # está errada); aparece quando entrar.'};
function row(id,u,on){const d=document.createElement('div');d.className='user'+(on?'':' off');d.dataset.id=id;
 const f=document.createElement('span');f.className='fr '+(on?stc(u.stat):'s-off');const a=document.createElement('img');a.className='av';a.src=u.avatar||DEF;f.append(a);
 const w=document.createElement('div');w.style.flex=1;const n=document.createElement('b');n.textContent=u.name+(id===me.id?' (você)':'');n.style.color=okNC(u.nc);
 const st=document.createElement('small');st.className='st';st.textContent=on?(act(u)||u.st||(u.mu?'♫ '+u.mu:'')||STL[SK(u.stat)]):'Offline';st.title=st.textContent;
 const tp=document.createElement('small');tp.className='tp';tp.textContent='✎ digitando...';w.append(n,st,tp);
 if(on&&id!==me.id&&u.voice){const r=document.createElement('input');r.type='range';r.min=0;r.max=1;r.step=.01;r.value=vol[id]??1;r.title='Volume';r.onclick=e=>e.stopPropagation();r.oninput=()=>{vol[id]=+r.value;if(audios[id])audios[id].volume=vol[id]};w.append(r)}
 d._p=id===me.id?me:u;d._on=on;d._own=id===me.id;d.onclick=()=>{if(id!==me.id&&u.tag&&window.openFriendWin)return window.openFriendWin(u.tag);openProf(id===me.id?me:u,id===me.id)};d.append(f,w);return d}
function renderUsers(){const box=$('users'),q=($('find').value||'').toLowerCase();box.innerHTML='';
 const items=[];
 if(users[me.id]&&(me.name||'').toLowerCase().includes(q))items.push({id:me.id,u:users[me.id],on:SK(users[me.id].stat)!=='off'});
 FRL.map(f=>({f,fi:finfo(f)})).sort((x,y)=>x.fi.alias.localeCompare(y.fi.alias)).forEach(({f,fi})=>{
  if(q&&!(fi.alias.toLowerCase().includes(q)||f.t.includes(q)||fi.real.toLowerCase().includes(q)))return;
  const r=Object.entries(users).find(([i,u])=>u&&u.tag===f.t&&i!==me.id);
  const u=Object.assign({},fi.p,r?r[1]:{},{name:fi.alias,avatar:fi.avatar,tag:f.t});
  items.push({id:r?r[0]:'',u,on:!!r||fi.on})});
 const known=new Set(FRL.map(f=>f.t));
 const guests=Object.entries(users).filter(([id,u])=>id!==me.id&&!known.has(u.tag)&&(!q||[u.name,u.tag].some(value=>String(value||'').toLowerCase().includes(q))));
 guests.sort(([,a],[,b])=>String(a.name||'').localeCompare(String(b.name||''))).forEach(([id,u])=>items.push({id,u,on:true}));
 if(users[me.id]){const vs={};items.forEach(x=>{if(x.id&&x.id!==me.id)vs[x.u.name]=!!x.u.voice});if(window.prevV)Object.keys(vs).forEach(n=>{if(prevV[n]!==undefined&&vs[n]!==prevV[n])play(vs[n]?'call':'offline')});window.prevV=vs}
 const on=items.filter(x=>x.on),off=items.filter(x=>!x.on);
 const gh=(k,n)=>{const g=document.createElement('div');g.className='grp';g.style.cursor='pointer';g.textContent=(GC[k]?'▸ ':'▾ ')+(k==='on'?'Online':'Offline')+' ('+n+')';g.onclick=()=>{GC[k]=!GC[k];LS.gc=JSON.stringify(GC);renderUsers()};box.append(g)};
 gh('on',on.length);if(!GC.on)on.forEach(x=>box.append(row(x.id,x.u,true)));
 if(off.length){gh('off',off.length);if(!GC.off)off.forEach(x=>box.append(row(x.id,x.u,false)))}
 if(!FRL.length&&!guests.length){const h=document.createElement('div');h.className='fhint';h.textContent='Você ainda não tem contatos. Clique em ➕ e digite a # do amigo, por exemplo:  #AeroChat';box.append(h)}
 updateTyping();
 if(screenStream)Object.keys(users).forEach(id=>{if(id!==me.id&&!screenCalls[id])shareTo(id)});if(mic)Object.keys(users).forEach(id=>{if(id!==me.id&&users[id].voice&&!calls['voice'+id])reg(peer.call(id,mic,{metadata:{kind:'voice'}}),'voice')});
  if(camStream)Object.keys(users).forEach(id=>{if(id!==me.id&&!camCalls[id])camTo(id)});refreshCard()}
// calls
function reg(c,kind,inc){const k=(inc?'in':'')+kind+c.peer,id=c.peer;calls[k]=c;if(inc)c.on('stream',s=>attach(id,kind,s));
 const g=()=>{if(calls[k]!==c)return;delete calls[k];if(inc)detach(id,kind,true)};c.on('close',g);c.on('error',g);if(!inc&&kind==='voice'){const rd=()=>setTimeout(()=>{if(mic&&users[id]&&users[id].voice&&!calls['voice'+id])reg(peer.call(id,mic,{metadata:{kind:'voice'}}),'voice')},1500);c.on('close',rd);c.on('error',rd)}
 if(!inc&&kind==='voice')watch(c,()=>calls[k]===c&&mic,()=>{try{c.close()}catch(e){}delete calls[k];setTimeout(()=>{if(mic&&users[id]&&users[id].voice&&!calls['voice'+id])reg(peer.call(id,mic,{metadata:{kind:'voice'}}),'voice')},600)})}
function watch(c,ok,redo){let n=0;const iv=setInterval(()=>{if(!ok()){clearInterval(iv);return}const st=c.peerConnection&&c.peerConnection.iceConnectionState;if(st==='connected'||st==='completed'){n=0;return}if(++n>=3||st==='failed'){clearInterval(iv);redo()}},3000)}
function onCall(c){const k=c.metadata?.kind;if(k==='party')return partyBridge.answer?.(c);if(!['voice','screen','cam'].includes(k)){c.close();return}if(k==='voice'&&!mic){try{c.close()}catch(e){}return}const old=calls['in'+k+c.peer];if(old&&old!==c){try{old.close()}catch(e){}}reg(c,k,1);c.answer()}
function attach(id,kind,s){if(kind==='screen'){const ex=$('sc_'+id),ev=ex&&ex.querySelector('video');if(ev&&ev.srcObject===s)return}detach(id,kind,true);const nm=(users[id]||{}).name||'Amigo';
 if(kind==='voice'){const a=document.createElement('audio');a.autoplay=true;a.srcObject=s;a.volume=vol[id]??1;$('audios').append(a);audios[id]=a;a.play().catch(()=>{const f=()=>{a.play().catch(()=>{});document.removeEventListener('click',f)};document.addEventListener('click',f);toast('Clique em qualquer lugar da página para liberar o áudio 🔊')})}
 else{const t=document.createElement('div');t.className='tile';t.id='sc_'+id;const h=document.createElement('div');h.innerHTML='<b></b> ';h.firstChild.textContent='🖥 Tela de '+nm;
  const v=document.createElement('video');v.autoplay=true;v.playsInline=true;v.srcObject=s;v.onloadedmetadata=()=>v.play().catch(()=>{v.muted=true;v.play().catch(()=>{});toast('Clique no vídeo para ativar o som 🔊')});v.onclick=()=>{if(v.muted){v.muted=false;v.volume=+r.value}};const r=document.createElement('input');r.type='range';r.min=0;r.max=1;r.step=.01;r.value=1;r.oninput=()=>v.volume=r.value;
  const go=fsTile(t,v);h.append(r,lvBtn(id));t.append(h,v,fsOverlay(go));t.append(fsPop(t,v));$('screens').append(t)}}
function detach(id,kind,keep){if(kind==='voice'){if(audios[id]){audios[id].remove();delete audios[id]}}else{const t=$('sc_'+id);if(t)t.remove()}if(!keep)delete calls[kind+id]}
// voice
function setVoice(on){users[me.id].voice=on;isHost?pushUsers():(hostConn.send({t:'voice',on}),renderUsers());updMe()}
$('voiceBtn').onclick=async()=>{
 if(!mic){try{mic=await getMic()}catch(e){return toast('Permita o uso do microfone.')}
  $('voiceBtn').textContent='📞 Sair da voz';$('voiceBtn').className='red';$('muteBtn').hidden=false;$('deafBtn').hidden=false;$('camBtn').hidden=false;$('screenBtn').hidden=false;play('call');setVoice(true);
  Object.keys(users).forEach(id=>{if(id!==me.id&&users[id].voice&&!calls['voice'+id])reg(peer.call(id,mic,{metadata:{kind:'voice'}}),'voice')})}
 else{stopShare();$('screenBtn').hidden=true;mic.getTracks().forEach(t=>t.stop());if(micRaw)micRaw.getTracks().forEach(t=>t.stop());if(micCtx)micCtx.close().catch(()=>{});micRaw=micCtx=mgNode=null;mic=null;Object.keys(calls).filter(k=>/^(in)?voice/.test(k)).forEach(k=>{calls[k].close();delete calls[k]});
  Object.keys(audios).forEach(i=>detach(i,'voice'));$('voiceBtn').textContent='🎤 Entrar na voz';$('voiceBtn').className='green';$('muteBtn').hidden=true;$('deafBtn').hidden=true;$('camBtn').hidden=true;stopCam();me.muted=me.deaf=false;applyDeaf();
   Object.keys(calls).filter(k=>/^(in)?cam/.test(k)).forEach(k=>{try{calls[k].close()}catch(e){}delete calls[k]});document.querySelectorAll('.tile.cam:not(#cam_me)').forEach(t=>t.remove());
   $('muteBtn').textContent='🔇 Mutar';deafLabel(false);$('deafBtn').className='';play('offline');setVoice(false);sendAct()}};
$('muteBtn').onclick=()=>{const t=mic.getAudioTracks()[0];t.enabled=!t.enabled;me.muted=!t.enabled;$('muteBtn').textContent=t.enabled?'🔇 Mutar':'🎤 Desmutar';sendAct()};
// screen
const Q={fhd:{w:1920,h:1080,f:30,br:5000000,ch:'motion'},fhd60:{w:1920,h:1080,f:60,br:7000000,ch:'motion'},hd:{w:1280,h:720,f:30,br:2500000,ch:'motion'},eco:{w:854,h:480,f:15,br:900000,ch:'motion'}};try{$('quality').value=Q[LS.q]?LS.q:'hd'}catch(e){}$('quality').onchange=()=>{LS.q=$('quality').value};let curQ=Q.hd;
function limitBR(c){let n=0;const t=setInterval(()=>{n++;try{const ss=c.peerConnection.getSenders().filter(x=>x.track&&x.track.kind==='video');let ok=ss.length>0;ss.forEach(x=>{const p=x.getParameters();if(!p.encodings||!p.encodings.length){ok=false;return}p.encodings[0].maxBitrate=curQ.br;p.encodings[0].maxFramerate=curQ.f;p.degradationPreference='maintain-framerate';x.setParameters(p).catch(()=>{})});if(ok||n>15)clearInterval(t)}catch(e){if(n>15)clearInterval(t)}},1000)}
function shareTo(id){if(NOSH.has(id)||!peer?.open||!screenStream)return;
 let c;try{c=peer.call(id,screenStream,{metadata:{kind:'screen'}})}catch(e){return}
 if(!c)return;screenCalls[id]=c;limitBR(c);c.on('close',()=>{if(screenCalls[id]===c){delete screenCalls[id];setTimeout(()=>{if(screenStream&&users[id]&&!screenCalls[id])shareTo(id)},1500)}});watch(c,()=>screenCalls[id]===c&&screenStream,()=>{try{c.close()}catch(e){}delete screenCalls[id];if(screenStream&&users[id])shareTo(id)})}
function stopShare(){if(!screenStream)return;screenStream.getTracks().forEach(t=>t.stop());screenStream=null;Object.values(screenCalls).forEach(c=>c.close());screenCalls={};const lp=$('sc_me');if(lp)lp.remove();isHost?bcast({t:'sc_off',id:me.id}):hostConn.send({t:'sc_off'});$('screenBtn').textContent='🖥 Compartilhar tela';$('screenBtn').className=''}
$('screenBtn').onclick=async()=>{if(screenStream)return stopShare();if(!navigator.mediaDevices?.getDisplayMedia)return toast('Compartilhamento de tela indisponível neste navegador.');curQ=Q[$('quality').value]||Q.hd;
 const vid={width:{ideal:curQ.w},height:{ideal:curQ.h},frameRate:{ideal:curQ.f,max:curQ.f}},wantA=$('shareAudio').checked;
  try{screenStream=await navigator.mediaDevices.getDisplayMedia({video:vid,audio:wantA?{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:2,restrictOwnAudio:true}:false,systemAudio:'include',suppressLocalAudioPlayback:true})}
  catch(e){if(e.name==='NotAllowedError'||e.name==='AbortError')return toast('Compartilhamento cancelado ou bloqueado pelo navegador.');try{screenStream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:wantA})}catch(x){return toast('Compartilhamento cancelado.')}}
  const track=screenStream.getVideoTracks()[0];if(!track){stopShare();return toast('Nenhuma tela foi capturada.')}const ds=track.getSettings().displaySurface;if(wantA&&ds==='monitor'&&screenStream.getAudioTracks().length)setTimeout(()=>toast('⚠ Tela INTEIRA com som: a voz de quem está na chamada volta como eco para eles. Para evitar, compartilhe uma ABA (marcando "Compartilhar áudio da guia") ou desmarque "Enviar som da tela".'),700);
  if(wantA&&!screenStream.getAudioTracks().length)setTimeout(()=>toast('⚠ Sua tela está SEM som. Na janela do Chrome marque "Compartilhar áudio do sistema" (tela inteira, Windows) ou escolha uma ABA e marque "Compartilhar áudio da guia".'),700);
 screenStream.getVideoTracks()[0].onended=stopShare;try{screenStream.getVideoTracks()[0].contentHint=curQ.ch}catch(e){}$('screenBtn').textContent='⏹ Parar de compartilhar';$('screenBtn').className='red';
 localPreview(screenStream);const o=Object.keys(users).filter(id=>id!==me.id);o.forEach(id=>shareTo(id));toast(o.length?'Compartilhando com '+o.length+' pessoa(s).':'Você está sozinho na sala por enquanto. Seus amigos verão a tela quando entrarem.')};
function localPreview(s){const t=document.createElement('div');t.className='tile';t.id='sc_me';const h=document.createElement('div');h.innerHTML='<b></b> ';h.firstChild.textContent='🖥 Sua tela (prévia)';const v=document.createElement('video');v.autoplay=true;v.muted=true;v.playsInline=true;v.srcObject=s;const go=fsTile(t,v);h.append(lvBtn(0));t.append(h,v,fsOverlay(go));t.append(fsPop(t,v));$('screens').append(t)}
// sair de uma tela compartilhada (e voltar depois)
const NOSH=new Set(),LEFT={};
function lvBtn(id){const b=document.createElement('button');b.className='lvs';b.type='button';b.textContent=id?'⏏ Sair da tela':'⏹ Parar';b.title=id?'Sair desta tela compartilhada':'Parar de compartilhar';b.onclick=e=>{e.stopPropagation();id?leaveScr(id):stopShare()};return b}
function sclSend(id,on){if(isHost){const c=conns[id];c&&c.open&&c.send({t:'scl',from:me.id,on})}else hostConn&&hostConn.open&&hostConn.send({t:'scl',to:id,on})}
function sclApply(from,on){if(on){NOSH.add(from);const c=screenCalls[from];if(c){delete screenCalls[from];try{c.close()}catch(e){}}}else{NOSH.delete(from);if(screenStream&&users[from])shareTo(from)}}
function leaveScr(id){if(LEFT[id])return;const nm=(users[id]||{}).name||'Amigo';sclSend(id,1);const c=calls['inscreen'+id];try{c&&c.close()}catch(e){}detach(id,'screen',true);
  const b=document.createElement('button');b.className='green';b.textContent='🖥 Entrar na tela de '+nm;b.onclick=()=>{sclSend(id,0);b.remove();delete LEFT[id]};LEFT[id]=b;$('top').append(b);toast('Você saiu da tela de '+nm+'.')}
// emoticons do MSN (os 60 da planilha, na mesma ordem)
const EI=["assets/imagens/emoticons/imagem-015.png", "assets/imagens/emoticons/imagem-016.png", "assets/imagens/emoticons/imagem-017.png", "assets/imagens/emoticons/imagem-018.png", "assets/imagens/emoticons/imagem-019.png", "assets/imagens/emoticons/imagem-020.png", "assets/imagens/emoticons/imagem-021.png", "assets/imagens/emoticons/imagem-022.png", "assets/imagens/emoticons/imagem-023.png", "assets/imagens/emoticons/imagem-024.png", "assets/imagens/emoticons/imagem-025.png", "assets/imagens/emoticons/imagem-026.png", "assets/imagens/emoticons/imagem-027.png", "assets/imagens/emoticons/imagem-028.png", "assets/imagens/emoticons/imagem-029.png", "assets/imagens/emoticons/imagem-030.png", "assets/imagens/emoticons/imagem-031.png", "assets/imagens/emoticons/imagem-032.png", "assets/imagens/emoticons/imagem-033.png", "assets/imagens/emoticons/imagem-034.png", "assets/imagens/emoticons/imagem-035.png", "assets/imagens/emoticons/imagem-036.png", "assets/imagens/emoticons/imagem-037.png", "assets/imagens/emoticons/imagem-038.png", "assets/imagens/emoticons/imagem-039.png", "assets/imagens/emoticons/imagem-040.png", "assets/imagens/emoticons/imagem-041.png", "assets/imagens/emoticons/imagem-042.png", "assets/imagens/emoticons/imagem-043.png", "assets/imagens/emoticons/imagem-044.png", "assets/imagens/emoticons/imagem-045.png", "assets/imagens/emoticons/imagem-046.png", "assets/imagens/emoticons/imagem-047.png", "assets/imagens/emoticons/imagem-048.png", "assets/imagens/emoticons/imagem-049.png", "assets/imagens/emoticons/imagem-050.png", "assets/imagens/emoticons/imagem-051.png", "assets/imagens/emoticons/imagem-052.png", "assets/imagens/emoticons/imagem-053.png", "assets/imagens/emoticons/imagem-054.png", "assets/imagens/emoticons/imagem-055.png", "assets/imagens/emoticons/imagem-056.png", "assets/imagens/emoticons/imagem-057.png", "assets/imagens/emoticons/imagem-058.png", "assets/imagens/emoticons/imagem-059.png", "assets/imagens/emoticons/imagem-060.png", "assets/imagens/emoticons/imagem-061.png", "assets/imagens/emoticons/imagem-062.png", "assets/imagens/emoticons/imagem-063.png", "assets/imagens/emoticons/imagem-064.png", "assets/imagens/emoticons/imagem-065.png", "assets/imagens/emoticons/imagem-066.png", "assets/imagens/emoticons/imagem-067.png", "assets/imagens/emoticons/imagem-068.png", "assets/imagens/emoticons/imagem-069.png", "assets/imagens/emoticons/imagem-070.png", "assets/imagens/emoticons/imagem-071.png", "assets/imagens/emoticons/imagem-072.png", "assets/imagens/emoticons/imagem-073.png", "assets/imagens/emoticons/imagem-074.png"];
const EC=[[":)", ":-)", "🙂", "😊"], [":D", ":-D", "😀", "😃", "😄"], [";)", ";-)", "😉"], [":O", ":-O", "😮", "😲"], [":P", ":-P", "😛", "😜"], ["(H)", "😎"], [":@", "😡", "😠"], [":S", ":-S"], [":$", "😳"], [":(", ":-(", "😞", "🙁"], [":'(", "😢", "😭"], [":|", "😐"], ["(st)", "🌧"], ["8o|"], ["8-|", "🤓"], ["+o(", "🤒"], ["<:o)", "🥳"], ["(yawn)", "🥱"], ["|-)", "😴"], [":-#", "🤐"], ["(eek)"], ["^o)"], ["8-)", "🙄"], ["(L)", "<3", "❤️", "❤"], ["(U)", "💔"], ["(D)", "🍸"], ["(B)", "🍺"], ["(@)", "🐱"], ["(&)", "🐶"], ["(sn)", "🐌"], ["(bah)", "🐑"], ["(S)", "🌙"], ["(*)", "⭐"], ["(#)", "☀️", "☀"], ["(R)", "🌈"], ["({)"], ["(})"], ["(K)", "💋"], ["(F)", "🌹"], ["(W)", "🥀"], ["(O)", "🕐"], ["(G)", "🎁"], ["(^)", "🎂"], ["(P)"], ["(I)", "💡"], ["(C)", "☕"], ["(T)", "📞"], ["(mp)", "📱"], ["(au)", "🚗"], ["(ap)", "✈️", "✈"], ["(pc)", "💻"], ["(mo)", "💰"], ["(~)"], ["(8)", "🎵"], ["(pi)", "🍕"], ["(so)", "⚽"], ["(E)", "✉️", "✉"], ["(Z)"], ["(X)"], ["(ip)", "🏝"]];
const EMO={};EC.forEach((a,i)=>a.forEach(k=>EMO[k.toLowerCase()]=i));
const ER=new RegExp('('+Object.keys(EMO).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');
function emoNode(t){const f=document.createDocumentFragment();t.split(ER).forEach((x,i)=>{if(i%2){const im=document.createElement('img');im.className='emo';im.src=EI[EMO[x.toLowerCase()]];im.alt=x;im.title=x;f.append(im)}else if(x){x.split(/(https?:\/\/[^\s<>"']+)/g).forEach((y,j)=>{if(j%2){const m=y.match(/[).,;:!?]+$/),tail=m?m[0]:'',u=tail?y.slice(0,-tail.length):y,a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.className='lnk';a.textContent=u;f.append(a);const hk=window.partyChatLink&&window.partyChatLink(u);if(hk)f.append(' ',hk);if(tail)f.append(document.createTextNode(tail))}else if(y)f.append(document.createTextNode(y))})}});return f}
EC.forEach((a,i)=>{const m=document.createElement('img');m.src=EI[i];m.title=a[0];m.onclick=()=>{const t=$('txt'),q=t.selectionStart??t.value.length;t.value=t.value.slice(0,q)+a[0]+' '+t.value.slice(q);t.focus();$('emoPop').classList.remove('open')};$('emoPop').append(m)});
$('emoBtn').innerHTML='<img src="'+EI[0]+'">';
$('emoBtn').onclick=e=>{e.stopPropagation();$('emoPop').classList.toggle('open')};
document.addEventListener('click',e=>{if(!e.target.closest('#emoPop'))$('emoPop').classList.remove('open')});
// tema
{const T=LS.theme||'claro';document.documentElement.dataset.theme=T;$('theme').value=T;$('theme').onchange=e=>{document.documentElement.dataset.theme=e.target.value;LS.theme=e.target.value}}

// sons estilo MSN (se existirem msg.mp3, online.mp3, offline.mp3 ao lado do arquivo, usa eles)
const snd={};['msg','online','offline','call'].forEach(k=>{const a=new Audio(k+'.mp3');a.preload='auto';a.onerror=()=>a.bad=true;a.oncanplaythrough=()=>a.ok=true;snd[k]=a});
function tone(f,t0,d,v){const n=ac.currentTime+t0;[[1,1],[2.76,.28],[5.4,.1]].forEach(([m,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime((v||.3)*a,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+d/Math.pow(m,.3));o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d+.05)})}
function synth(k){try{ac=ac||new AudioContext;ac.resume();
 if(k==='msg'){tone(1319,0,.22);tone(1760,.1,.5,.26)}
 else if(k==='online'){[784,988,1175].forEach((f,i)=>tone(f,i*.11,.4));tone(1568,.33,.9,.28)}
 else{tone(1175,0,.25);tone(880,.12,.25);tone(659,.24,.6,.26)}}catch(e){}}
function play(k){if(me.stat==='bz'||me.stat==='ph'||!$('sndOn').checked)return;const cu=k==='call'&&LS.sndcall;if(cu){new Audio(cu).play().catch(()=>synth('online'));return}const a=snd[k],sk=k==='call'?'online':k;if(a&&a.ok&&!a.bad){a.currentTime=0;a.play().catch(()=>synth(sk))}else synth(sk)}
{const c=$('sndOn');c.checked=LS.snd!=='0';c.onchange=()=>{LS.snd=c.checked?'1':'0'}}
// tela cheia por video
let focusFS=false;
const floatingCams=document.createElement('aside');
floatingCams.id='floatingCams';floatingCams.hidden=true;floatingCams.setAttribute('aria-label','Câmeras na tela cheia');document.body.append(floatingCams);
const floatingSources=new Map();
function syncFloatingCams(){
 const focused=document.querySelector('.tile.focus:not(.cam)'),sources=focused?[...document.querySelectorAll('.tile.cam:not(#cam_me)')]:[];
 const live=new Set(sources.map(t=>t.id));
 for(const [id,item] of floatingSources)if(!live.has(id)){item.video.srcObject=null;item.el.remove();floatingSources.delete(id)}
 for(const tile of sources){
  const stream=tile.querySelector('video')?.srcObject;if(!stream)continue;
  if(!floatingSources.has(tile.id)){
   const el=document.createElement('figure'),caption=document.createElement('figcaption'),video=document.createElement('video');
   caption.textContent=tile.querySelector('b')?.textContent||'Câmera';video.autoplay=true;video.playsInline=true;video.muted=true;
   el.append(video,caption);floatingCams.append(el);floatingSources.set(tile.id,{el,video});
  }
  const {video}=floatingSources.get(tile.id);if(video.srcObject!==stream)video.srcObject=stream;
  if(video.paused)video.play().catch(()=>{});
 }
 floatingCams.hidden=!floatingSources.size;
}

function lblFocus(){document.querySelectorAll('.tile').forEach(x=>{const b=x.firstChild&&x.firstChild.querySelector&&x.firstChild.querySelector('button');if(b)b.textContent=x.classList.contains('focus')?'🗗 Sair da tela cheia':'⛶ Tela cheia'})}
function unfocus(){document.querySelectorAll('.tile.focus').forEach(x=>x.classList.remove('focus'));$('app').classList.remove('focus');if(focusFS&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});focusFS=false;lblFocus();syncFloatingCams()}
function fsTile(t,v){const go=()=>{if(t.classList.contains('focus'))return unfocus();
  document.querySelectorAll('.tile.focus').forEach(x=>x.classList.remove('focus'));t.classList.add('focus');$('app').classList.add('focus');lblFocus();syncFloatingCams();
  if(!document.fullscreenElement){focusFS=true;try{document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}else focusFS=false};
 v.ondblclick=go;v.style.cursor='zoom-in';return go}
function fsOverlay(go){const b=document.createElement('button');b.className='fsv';b.textContent='⛶';b.title='Tela cheia';b.onclick=go;return b}

// faz o codificador de video comecar ja em bitrate alto (sem isso a imagem demora a "abrir")
function sdpBR(sdp,kb){try{return sdp.replace(/m=video[\s\S]*?(?=\r?\nm=|$)/,sec=>{
 const add='x-google-start-bitrate='+Math.round(kb*.6)+';x-google-min-bitrate='+Math.round(kb*.25)+';x-google-max-bitrate='+kb;
 [...sec.matchAll(/a=rtpmap:(\d+) (VP8|VP9|H264|AV1)\//g)].forEach(m=>{const pt=m[1],re=new RegExp('a=fmtp:'+pt+' ([^\\r\\n]*)');
  if(re.test(sec))sec=sec.replace(re,(x,a)=>'a=fmtp:'+pt+' '+a+';'+add);
  else sec=sec.replace(new RegExp('(a=rtpmap:'+pt+' [^\\r\\n]*)'),x=>x+'\r\na=fmtp:'+pt+' '+add)});
 return sec})}catch(e){return sdp}}
// brilho que segue o mouse nos botoes (estilo Windows 7)
{let hb=null,hr=null,hx=0,hy=0,hq=0;document.addEventListener('mousemove',e=>{const b=e.target.closest&&e.target.closest('button,label.btn');if(!b){hb=null;return}if(b!==hb){hb=b;hr=b.getBoundingClientRect()}hx=e.clientX-hr.left;hy=e.clientY-hr.top;if(hq)return;hq=requestAnimationFrame(()=>{hq=0;if(!hb)return;hb.style.setProperty('--mx',hx+'px');hb.style.setProperty('--my',hy+'px')})},{passive:true})}
// tela cheia
function toggleFS(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('Não deu para entrar em tela cheia aqui. Aperte F11.'))}
$('fsMin').onclick=toggleFS;$('tb').ondblclick=toggleFS;

try{if(window.top!==window.self)$('warn').hidden=false}catch(e){$('warn').hidden=false}

// mini janela estilo MSN dentro da tela cheia
function fsPop(t,v){const own=t.id==='sc_me',mk=(a,c)=>{const e=document.createElement(a);if(c)e.className=c;return e};
 const p=mk('div','fsp'),tb=mk('div','tb'),ti=mk('span'),w=mk('i','wb'),mn=mk('u'),xx=mk('u','x');
 ti.textContent='✦ '+(own?'Sua tela':t.querySelector('b').textContent.replace('🖥 ',''));mn.textContent='–';mn.title='Minimizar';xx.textContent='✕';xx.title='Sair da tela cheia';w.append(mn,xx);tb.append(ti,w);
 const bd=mk('div','bd'),r1=mk('div','row'),lg=mk('div','fsm'),tx=mk('input');tx.type='text';tx.placeholder='Escreva uma mensagem...';
 if(!own){const sl=mk('input');sl.type='range';sl.min=0;sl.max=1;sl.step=.01;sl.value=v.volume;sl.oninput=()=>{v.muted=false;v.volume=+sl.value};const mu=mk('button');mu.innerHTML=v.muted?SPK_MUTE:SPK_HI;mu.title='Silenciar esta tela';mu.onclick=()=>{v.muted=!v.muted;mu.innerHTML=v.muted?SPK_MUTE:SPK_HI};r1.append(mu,sl);bd.append(r1)}
 tx.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&tx.value.trim()){$('txt').value=tx.value;tx.value='';sendMsg()}};
 bd.append(lg,tx);{const lv=mk('button');lv.textContent=own?'⏹ Parar de compartilhar':'⏏ Sair da tela';lv.onclick=()=>{unfocus();own?stopShare():leaveScr(t.id.slice(3))};bd.append(lv)}p.append(tb,bd);mn.onclick=()=>{p.classList.toggle('min');p.classList.remove('new')};xx.onclick=()=>unfocus();return p}
function popMsg(m){document.querySelectorAll('.fsp').forEach(p=>{const l=p.querySelector('.fsm'),d=document.createElement('div'),b=document.createElement('b');b.textContent=m.n+': ';d.append(b,emoNode(m.txt||(m.img?'📷 imagem':'')));l.append(d);while(l.children.length>30)l.firstChild.remove();l.scrollTop=l.scrollHeight;if(p.classList.contains('min')&&m.n!==me.name)p.classList.add('new')})}
// audio da tela em estereo e bitrate alto (musica/jogo)
function sdpAu(sdp){try{return sdp.replace(/m=audio[\s\S]*?(?=\r?\nm=|$)/,sec=>{const m=sec.match(/a=rtpmap:(\d+) opus\//);if(!m)return sec;return sec.replace(new RegExp('(a=fmtp:'+m[1]+' [^\\r\\n]*)'),'$1;stereo=1;sprop-stereo=1;maxaveragebitrate=128000')})}catch(e){return sdp}}

// microfone com ganho ajustavel + compressor (amigo te ouve mais alto)
let micRaw=null,micCtx=null,mgNode=null;
$('micGain').value=LS.mg||1.8;$('micGain').oninput=e=>{LS.mg=e.target.value;if(mgNode)mgNode.gain.value=+e.target.value};
async function getMic(){micRaw=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:{ideal:true},noiseSuppression:{ideal:true},autoGainControl:{ideal:false},channelCount:{ideal:1},googEchoCancellation:true,googNoiseSuppression:true,googHighpassFilter:true,googAutoGainControl:false}});
 try{micCtx=new AudioContext();await Promise.race([micCtx.resume(),new Promise(r=>setTimeout(r,800))]);if(micCtx.state!=='running'){micCtx.close().catch(()=>{});micCtx=null;return micRaw}const src=micCtx.createMediaStreamSource(micRaw);mgNode=micCtx.createGain();mgNode.gain.value=+$('micGain').value;
  const hp=micCtx.createBiquadFilter();hp.type='highpass';hp.frequency.value=100;const cp=micCtx.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=12;cp.ratio.value=3;cp.attack.value=.005;cp.release.value=.25;
  const d=micCtx.createMediaStreamDestination();src.connect(hp);hp.connect(mgNode);mgNode.connect(cp);cp.connect(d);return d.stream}catch(e){mgNode=null;return micRaw}}

const wInt=(f,ms)=>setInterval(f,ms);
async function fixMic(){try{const oc=micCtx;micCtx=null;mgNode=null;try{oc&&oc.close()}catch(e){}const n=await getMic(),nt=n.getAudioTracks()[0];nt.enabled=!me.muted;mic=n;Object.entries(calls).forEach(([k,c])=>{if(/^voice/.test(k)){const s=c.peerConnection&&c.peerConnection.getSenders().find(x=>x.track&&x.track.kind==='audio');s&&s.replaceTrack(nt).catch(()=>{})}});toast('Microfone reconectado 🎤')}catch(e){toast('Microfone desconectado. Saia da voz e entre de novo.')}}
wInt(()=>{if(!mic)return;try{if(micCtx&&micCtx.state!=='running'&&micCtx.state!=='closed')micCtx.resume()}catch(e){}const k=micRaw&&micRaw.getAudioTracks()[0];if(k&&k.readyState==='ended'&&!window._rm){window._rm=1;fixMic().then(()=>window._rm=0,()=>window._rm=0)}},3000);
// ===== janela redimensionavel (fora da tela cheia) =====
const WK='aero_win',MINW=260,MINH=220,COMPACT_W=600;let W={};try{W=JSON.parse(LS[WK]||'{}')}catch(e){}
const saveW=()=>{try{LS[WK]=JSON.stringify(W)}catch(e){}};
const AH=()=>innerHeight-(isFS()?0:40);
// F11 (tela cheia do navegador) NAO conta: o site inteiro continua normal (barra de tarefas, janelas, MSN). So a tela cheia pedida pelo proprio app (API) conta.
function isFS(){return !!document.fullscreenElement}
function applyWin(){const a=$('app'),win=!isFS()&&innerWidth>=700;$('fsMin').textContent=isFS()?'▭':'□';$('fsMin').title=isFS()?'Sair da tela cheia':'Tela cheia';a.classList.toggle('win',win);
 if(!win){a.style.left=a.style.top=a.style.width=a.style.height='';updCompact();return}
 let w=W.w||260,h=W.h||486;
 w=Math.min(Math.max(MINW,w),innerWidth);h=Math.min(Math.max(MINH,h),AH());
 let x=W.x??Math.round(innerWidth*.19),y=W.y??Math.round(innerHeight*.14);
 x=Math.min(Math.max(0,x),innerWidth-w);y=Math.min(Math.max(0,y),AH()-h);
 Object.assign(a.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});updCompact()}
function dragWin(e,fn){e.preventDefault();const up=()=>{removeEventListener('pointermove',fn);removeEventListener('pointerup',up);saveW()};addEventListener('pointermove',fn);addEventListener('pointerup',up)}
$('tb').addEventListener('pointerdown',e=>{const a=$('app');if(!a.classList.contains('win')||e.button||e.target.closest('.wb'))return;
 const r=a.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
 dragWin(e,ev=>{W={...W,x:Math.min(Math.max(0,ev.clientX-dx),innerWidth-r.width),y:Math.min(Math.max(0,ev.clientY-dy),AH()-r.height),w:r.width,h:r.height};applyWin()})});
['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;
 g.addEventListener('pointerdown',e=>{if(e.button)return;const r=$('app').getBoundingClientRect();
  dragWin(e,ev=>{const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;let x=r.left,y=r.top,w=r.width,h=r.height;
   if(d.includes('e'))w=r.width+dx;if(d.includes('s'))h=r.height+dy;
   if(d.includes('w')){w=r.width-dx;x=r.left+dx}if(d.includes('n')){h=r.height-dy;y=r.top+dy}
   if(w<MINW){if(d.includes('w'))x-=MINW-w;w=MINW}if(h<MINH){if(d.includes('n'))y-=MINH-h;h=MINH}
   if(x<0){w+=x;x=0}if(y<0){h+=y;y=0}w=Math.min(w,innerWidth-x);h=Math.min(h,AH()-y);
   W={...W,x,y,w,h};applyWin()})});$('app').append(g)});
addEventListener('resize',applyWin);document.addEventListener('fullscreenchange',()=>setTimeout(applyWin,50));

// ===== status (bolinhas no perfil) =====
$('pstat').onclick=e=>{const w=e.target.closest('.ow');if(!w)return;me.stat=SK(w.dataset.s);saveProf();markStat();
 $('pfr').className='fr big '+stc(me.stat);lfr();$('pst').textContent=STL[me.stat]+(me.st?' — '+me.st:'')};

// ===== configuracoes =====
$('setBtn').onclick=e=>{e.stopPropagation();$('setm').hidden=false};
$('scl').onclick=()=>$('setm').hidden=true;$('setm').onclick=e=>{if(e.target===$('setm'))$('setm').hidden=true};



// ===== conversa: janela separada, redimensionavel, sem X =====
function rzify(el,mw,mh){['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;g.addEventListener('pointerdown',e=>{if(e.button||el.classList.contains('mx')||el.classList.contains('min'))return;e.preventDefault();const r=el.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;let f=0,v;
 const mv=ev=>{v=ev;if(f)return;f=requestAnimationFrame(()=>{f=0;const dx=v.clientX-sx,dy=v.clientY-sy;let x=r.left,y=r.top,w=r.width,h=r.height;if(d.includes('e'))w+=dx;if(d.includes('s'))h+=dy;if(d.includes('w')){w-=dx;x+=dx}if(d.includes('n')){h-=dy;y+=dy}
  const MW=+el.dataset.mnw||mw,MH=+el.dataset.mnh||mh;if(w<MW){if(d.includes('w'))x-=MW-w;w=MW}if(h<MH){if(d.includes('n'))y-=MH-h;h=MH}if(y<0){if(d.includes('n'))h+=y;y=0}
  Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up)});el.append(g)})}
function placeChat(){const c=$('chat'),a=$('app').getBoundingClientRect(),w=Math.min(360,innerWidth-16),h=Math.min(430,innerHeight-70);if(c.dataset.placed)return;c.dataset.placed=1;
 let x=a.left-w-14;if(x<8)x=a.right+14;if(x+w>innerWidth-8)x=Math.max(8,innerWidth-w-16);
 Object.assign(c.style,{left:x+'px',top:Math.max(8,Math.min(a.top+20,innerHeight-h-52))+'px',width:w+'px',height:h+'px'})}
let chatFR=false,chatGeo=null;
function syncChat(){const A=$('app'),c=$('chat'),cl=A.classList,m=$('main');
 if(A.hidden||cl.contains('appoff'))chatFR=false;
 const off=A.hidden||cl.contains('appoff')||cl.contains('chatoff'),mn=cl.contains('appmin');
 
 const mode=off?'none':chatFR?'float':mn?'none':'dock';
 c.hidden=mode==='none';if(mode==='none')return;
 if(mode==='float'){if(c.parentNode!==document.body)document.body.append(c);c.classList.add('pw');c.classList.remove('dk');
  if(c._m!=='float'){Object.assign(c.style,chatGeo||{left:'20px',top:'60px',width:Math.min(360,innerWidth-16)+'px',height:Math.min(430,innerHeight-58)+'px'});c.classList.remove('min')}}
 else{if(c.classList.contains('pw')&&c.style.left)chatGeo={left:c.style.left,top:c.style.top,width:c.style.width,height:c.style.height};
  ['left','top','width','height'].forEach(k=>c.style[k]='');c.classList.remove('pw');c.classList.add('dk');if(c.parentNode!==m)m.append(c);
  c.classList.remove('min')}
 $('cMin').title=mode==='float'?(mn?'Ocultar conversa':'Encaixar conversa'):'Separar conversa';c._m=mode}
function chatMin(){const A=$('app');if(A.classList.contains('appmin')&&chatFR){closeChat();return}
 chatFR=!chatFR;syncChat();$('ctb').classList.remove('new')}
{const c=$('chat'),tb=$('ctb');rzify(c,260,170);c.addEventListener('pointerdown',()=>{c.style.zIndex=54});
 tb.addEventListener('pointerdown',e=>{
  if(e.button||e.target.closest('.wb'))return;
  const initial=c.getBoundingClientRect(),startX=e.clientX,startY=e.clientY;
  const distanceX=startX-initial.left,distanceY=startY-initial.top;
  pdrag(e,event=>{
   if(Math.hypot(event.clientX-startX,event.clientY-startY)<6&&!chatFR)return;
   if(!chatFR){
    const app=$('app').getBoundingClientRect();
    if(event.clientX>=app.left&&event.clientX<=app.right&&event.clientY>=app.top&&event.clientY<=app.bottom)return;
    chatGeo={width:Math.min(initial.width,470,innerWidth-16)+'px',height:Math.min(initial.height,430,AH()-20)+'px'};
    chatFR=true;syncChat();c.style.zIndex=8850;
   }
   c.style.left=Math.max(0,Math.min(event.clientX-Math.min(distanceX,c.offsetWidth-20),innerWidth-c.offsetWidth))+'px';
   c.style.top=Math.max(0,Math.min(event.clientY-distanceY,AH()-38))+'px';
  });
 });
 $('cMin').onclick=e=>{e.stopPropagation();chatMin(1)};
 const _pm=popMsg;popMsg=function(m){_pm(m);if(c.classList.contains('min')&&m.n!==me.name)tb.classList.add('new')};
 new MutationObserver(syncChat).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
 addEventListener('resize',()=>{if(c.hidden||!c.classList.contains('pw'))return;const r=c.getBoundingClientRect();c.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';c.style.top=Math.max(0,Math.min(r.top,innerHeight-70))+'px'})}

// tela cheia do compartilhamento: sai do foco se o navegador saiu da tela cheia ou o video sumiu
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('app').classList.contains('focus')){focusFS=false;unfocus()}});
new MutationObserver(()=>{if(!document.querySelector('.tile.focus')){$('app').classList.remove('focus');if(focusFS&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});focusFS=false}}).observe($('screens'),{childList:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.tile.focus'))unfocus()});

// ===== modo compacto (minimizar) =====
let autoPop=false;
function syncMinBtn(){const c=$('app').classList.contains('compact'),b=$('winMin');b.textContent=c?'▭':'–';b.title=c?'Restaurar tamanho':'Minimizar (modo compacto)'}
function updCompact(){const a=$('app');if(a.hidden||!a.offsetWidth)return;const c=a.classList.contains('win')&&a.offsetWidth<COMPACT_W;
 if(c===a.classList.contains('compact'))return;a.classList.toggle('compact',c);hostMedia();
  if(false){}

 syncMinBtn()}
$('winMin').onclick=()=>{
 const go=()=>{const a=$('app');if(!a.classList.contains('win'))return toast('Saia da tela cheia para minimizar a janela.');
  const r=a.getBoundingClientRect();
  if(a.classList.contains('compact')){const p=W.prev||{w:Math.round(innerWidth*.82),h:Math.round(innerHeight*.84)};W={...W,x:r.left,y:r.top,w:p.w,h:p.h}}
  else W={...W,x:r.left,y:r.top,w:260,h:380,prev:{w:r.width,h:r.height}};
  applyWin();saveW()};
 if(document.fullscreenElement)document.exitFullscreen().then(()=>setTimeout(go,150)).catch(go);else go()};

// ===== atividade: voz / mutado / sem audio / camera (aparece ao lado do perfil) =====
function act(u){if(!u||!u.voice)return '';const a=[];if(u.muted)a.push('🔇 mutado');if(u.deaf)a.push('🔈 sem áudio');if(!a.length)a.push('🎤 na voz');if(u.cam)a.push('📹 câmera');return a.join(' · ')}
function sendAct(){const u=users[me.id];if(u){u.muted=!!me.muted;u.deaf=!!me.deaf;u.cam=!!camStream}
  isHost?pushUsers():(hostConn&&hostConn.open&&hostConn.send({t:'act',muted:!!me.muted,deaf:!!me.deaf,cam:!!camStream}),renderUsers());updMe()}

// ===== silenciar o audio de toda a chamada (voz de todos + som das telas) =====
function applyDeaf(){const d=!!me.deaf;Object.values(audios).forEach(a=>a.muted=d);
  document.querySelectorAll('.tile[id^=sc_]:not(#sc_me) video').forEach(v=>{if(d){if(!v.muted){v.muted=true;v._dm=1}}else if(v._dm){v.muted=false;v._dm=0}})}
const SPK='<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" style="vertical-align:-2px"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/>',SPK_LOW=SPK+'<path d="M10.2 6a3 3 0 0 1 0 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',SPK_HI=SPK+'<path d="M10.2 6a3 3 0 0 1 0 4M11.9 4.2a5.6 5.6 0 0 1 0 7.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const SPK_MUTE=SPK+'<path d="M10.4 5.8l4 4.4M14.4 5.8l-4 4.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
function deafLabel(on){const b=$('deafBtn'),t=on?'Ativar áudio da chamada':'Silenciar chamada';b.innerHTML='<span class="ic">'+(on?SPK_HI:SPK_LOW)+'</span><span class="tx"> '+t+'</span>';b.dataset.auto='1';b.title=t}
deafLabel(false);
$('deafBtn').onclick=()=>{me.deaf=!me.deaf;applyDeaf();deafLabel(me.deaf);$('deafBtn').className=me.deaf?'red':'';sendAct()};
document.addEventListener('click',e=>{if(me.deaf&&e.target.tagName==='VIDEO'&&e.target.closest('.tile[id^=sc_]:not(#sc_me)'))e.stopImmediatePropagation()},true);
{const _at=attach,_dt=detach;
 attach=function(id,kind,s){if(kind==='cam')return attachCam(id,s);const had=kind==='screen'&&!!$('sc_'+id);_at(id,kind,s);applyDeaf();if(kind==='screen'&&!had&&LS.scsnd!=='0')play('call')};
 detach=function(id,kind,keep){if(kind==='cam'){const t=$('cam_'+id);if(t){t.querySelector('video')?._cameraEvents?.abort();t.remove()}if(!keep)delete calls['cam'+id];return}_dt(id,kind,keep)}}

// ===== camera =====
function recoverCamera(video,stream){
 const track=stream.getVideoTracks()[0];if(!track)return;
 const tile=video.closest('.tile'),events=new AbortController();video._cameraEvents=events;
 const retry=()=>{if(video.isConnected&&video.srcObject===stream&&track.readyState==='live')video.play().catch(()=>{})};
 const onFrame=()=>tile?.classList.remove('camera-waiting','camera-ended');
 video.addEventListener('loadeddata',()=>{onFrame();retry()},{signal:events.signal});
 video.addEventListener('canplay',retry,{signal:events.signal});video.addEventListener('click',retry,{signal:events.signal});
 const waiting=setTimeout(()=>{
  if(!video.isConnected||video.readyState>=2||track.readyState!=='live')return;
  tile?.classList.add('camera-waiting');
  if(!track.muted){video.srcObject=null;video.srcObject=stream;retry()}
 },4500);
 events.signal.addEventListener('abort',()=>clearTimeout(waiting),{once:true});
 track.addEventListener('unmute',retry,{signal:events.signal});
 track.addEventListener('ended',()=>{if(video.isConnected)video.closest('.tile')?.classList.add('camera-ended')},{signal:events.signal});
 retry();
}
function attachCam(id,s){
 const old=$('cam_'+id)?.querySelector('video');
 if(old?.srcObject===s){old.play().catch(()=>{});return}
 if(!s.getVideoTracks().length)return;
 detach(id,'cam',true);const t=document.createElement('div');t.className='tile cam';t.id='cam_'+id;
  const h=document.createElement('div');h.innerHTML='<b></b>';h.firstChild.textContent='📹 '+((users[id]||{}).name||'Amigo');
  const v=document.createElement('video');v.autoplay=true;v.muted=true;v.playsInline=true;v.srcObject=s;v.onloadedmetadata=()=>v.play().catch(()=>{});
  const go=fsTile(t,v);t.append(h,v,fsOverlay(go));$('cams').append(t);recoverCamera(v,s)}
function camPreview(){const t=document.createElement('div');t.className='tile cam';t.id='cam_me';
  const h=document.createElement('div');h.innerHTML='<b></b>';h.firstChild.textContent='📹 Sua câmera';
  const v=document.createElement('video');v.autoplay=true;v.muted=true;v.playsInline=true;v.srcObject=camStream;v.play().catch(()=>{});
  const go=fsTile(t,v);t.append(h,v,fsOverlay(go));$('cams').prepend(t);v.play().catch(()=>{})}
function camTo(id){try{const c=peer.call(id,camStream,{metadata:{kind:'cam'}});if(!c)return;camCalls[id]=c;
  const retry=()=>setTimeout(()=>{if(camStream&&users[id]&&!camCalls[id]&&peer?.open)camTo(id)},1500);
 const gone=()=>{if(camCalls[id]!==c)return;delete camCalls[id];retry()};c.on('close',gone);c.on('error',gone);
 watch(c,()=>camCalls[id]===c&&!!camStream&&!!users[id],()=>{if(camCalls[id]!==c)return;delete camCalls[id];c.close();retry()})}catch(e){}}
function stopCam(){if(!camStream)return;camStream.getTracks().forEach(t=>t.stop());camStream=null;
  Object.values(camCalls).forEach(c=>{try{c.close()}catch(e){}});camCalls={};
  const t=$('cam_me');if(t)t.remove();
  isHost?bcast({t:'cam_off',id:me.id}):(hostConn&&hostConn.open&&hostConn.send({t:'cam_off'}));
  $('camBtn').textContent='📹 Ligar câmera';$('camBtn').className='';sendAct()}
$('camBtn').onclick=async()=>{if(camStream)return stopCam();
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw{name:'Unsupported'};try{camStream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}},audio:false})}catch(e1){if(e1.name==='NotAllowedError'||e1.name==='SecurityError')throw e1;camStream=await navigator.mediaDevices.getUserMedia({video:true,audio:false})}}
  catch(e){camStream=null;return toast(({NotAllowedError:'Permita o uso da câmera (cadeado na barra de endereço).',SecurityError:'Permita o uso da câmera (cadeado na barra de endereço).',NotFoundError:'Nenhuma câmera encontrada.',NotReadableError:'A câmera está em uso por outro app ou aba. Feche-o e tente de novo.',Unsupported:'Este navegador não permite câmera aqui. Abra o arquivo no Chrome ou Edge.'})[e.name]||('Erro na câmera: '+(e.name||e)))}
  camStream.getVideoTracks()[0].onended=stopCam;try{camPreview()}catch(e){console.error(e)}
  $('camBtn').textContent='📷 Desligar câmera';$('camBtn').className='red';
  sendAct();Object.keys(users).forEach(id=>{if(id!==me.id&&!camCalls[id])camTo(id)})};

// ===== previa do perfil: abre so com o botao direito, fica aberta e da pra passar o mouse nela =====
let cardKey=null;
function fillCard(r){const p=r._p;if(!p)return;const id=r.dataset.id,on=r._on,own=r._own,ud=(id&&users[id])||p,box=$('hcard');
  const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  box.textContent='';
  const hb=mk('div','hb');hb.style.background=bgOf(p.color,p.sc);if(okImg(p.banner)){const i=mk('img');i.src=p.banner;hb.append(i)}
  const hd=mk('div','hd'),f=mk('span','fr big '+(on?stc(p.stat):'s-off')),a=mk('img','av');a.src=okImg(p.avatar)?p.avatar:DEF;f.append(a);
  hd.append(f,(()=>{const h=mk('h3','',p.name+(own?' (você)':''));h.style.color=okNC(p.nc);return h})(),mk('div','hs',on?STL[SK(p.stat)]+(p.st?' — '+p.st:''):'Offline'));
  const ac=on?act(own?{voice:!!mic,muted:me.muted,deaf:me.deaf,cam:!!camStream}:ud):'';if(ac)hd.append(mk('div','ha',ac));if(on&&p.mu)hd.append(mk('div','ha','♫ '+p.mu));
  if(on||p.bio)hd.append(mk('div','hbio',p.bio||'Sem descrição.'));
  const bt=mk('button','','Ver perfil completo');bt.onclick=()=>{hideCard();openProf(p,own)};hd.append(bt);
  if(!own&&p.tag&&typeof MYTAG!=='undefined'&&MYTAG&&p.tag!==MYTAG&&!fget(p.tag)){const ab=mk('button','green');ab.innerHTML='<svg class="pls" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="plg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ffc0"/><stop offset=".5" stop-color="#7fdc52"/><stop offset=".51" stop-color="#36a824"/><stop offset="1" stop-color="#5fcf3c"/></linearGradient></defs><path d="M6 1.5h4v4.5h4.5v4H10v4.5H6V10H1.5V6H6z" fill="url(#plg)" stroke="#24731a" stroke-width="1" stroke-linejoin="round"/><path d="M6.8 2.4h2.4v4.4h4.4" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-linecap="round"/></svg>Adicionar aos contatos';ab.style.marginLeft='6px';ab.onclick=()=>{const r=addFriend(p.tag);hideCard();toast(r.err||('Contato adicionado: #'+p.tag))};hd.append(ab)}
  box.append(hb,hd)}
function clampCard(x,y){const b=$('hcard'),w=b.offsetWidth,h=b.offsetHeight;
  b.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';b.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'}
function openCard(r,x,y){const b=$('hcard'),was=b.classList.contains('show');
  cardKey={id:r.dataset.id||'',own:!!r._own,name:r._p&&r._p.name};fillCard(r);clampCard(x,y);
  if(!was)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(cardKey)b.classList.add('show')}))}
function hideCard(){cardKey=null;$('hcard').classList.remove('show')}
function refreshCard(){if(!cardKey)return;let r=null;
  if(cardKey.own){r=$('me');r._p=me;r._own=true;r._on=true}
  else r=[...$('users').querySelectorAll('.user')].find(x=>x._p&&x._p.name===cardKey.name&&(x.dataset.id||'')===cardKey.id);
  if(!r)return hideCard();fillCard(r);const b=$('hcard');clampCard(parseFloat(b.style.left)||8,parseFloat(b.style.top)||8)}
$('users').addEventListener('contextmenu',e=>{const r=e.target.closest('.user');if(!r)return;e.preventDefault();openCard(r,e.clientX+2,e.clientY+2)});
$('me').addEventListener('contextmenu',e=>{e.preventDefault();const r=$('me');r._p=me;r._own=true;r._on=true;openCard(r,e.clientX+2,e.clientY+2)});
document.addEventListener('pointerdown',e=>{if(cardKey&&!e.target.closest('#hcard'))hideCard()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideCard()});
$('users').addEventListener('scroll',hideCard);addEventListener('blur',hideCard);addEventListener('resize',hideCard);

// ===== botoes da barra: separa icone e texto (minimizado = so o icone, com dica ao passar o mouse) =====
function splitBtn(b){if(b.childNodes.length!==1||b.firstChild.nodeType!==3)return;const t=b.textContent.trim(),i=t.indexOf(' ');if(i<1)return;
  const ic=document.createElement('span'),tx=document.createElement('span');ic.className='ic';ic.textContent=t.slice(0,i);tx.className='tx';tx.textContent=' '+t.slice(i+1);
  b.textContent='';b.append(ic,tx);if(!b.title||b.dataset.auto){b.title=t.slice(i+1);b.dataset.auto='1'}}
{const top=$('top'),run=()=>top.querySelectorAll('button').forEach(splitBtn);run();new MutationObserver(run).observe(top,{childList:true,subtree:true})}

// ===== Aero: icone de cada botao da barra de titulo (minimizar / maximizar / restaurar / fechar) =====
function glyph(){document.querySelectorAll('.wb u').forEach(u=>{const t=u.textContent.trim(),g=u.classList.contains('x')?'x':t==='–'?'min':t==='□'?'max':t==='▭'?'res':'';if(g&&u.dataset.g!==g)u.dataset.g=g})}
glyph();
new MutationObserver(records=>{
 for(const record of records){
  if(record.target.nodeName==='U'&&record.target.parentElement?.matches('.wb')){glyph();return}
  for(const node of record.addedNodes)if(node.nodeType===1&&(node.matches('.wb u')||node.querySelector('.wb u'))){glyph();return}
 }
}).observe(document.body,{childList:true,subtree:true});

// ===== pop-ups separados de telas e cameras (abrem so quando o app principal esta minimizado) =====
const PW={scr:$('pwScr'),cam:$('pwCam')},PMW=260,PMH=170;
const shareWindows=new Map(),shareLayout=$('shareLayout'),group=PW.scr;
let groupHidden=false,shareZ=8600,lastDocked=false;
const unpinnedTiles=new Set();
const PIN_SVG='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 1.5h6l-.8 1.3v3.2l2 2.6H3.8l2-2.6V2.8z" fill="#5ea6ea" stroke="#1d4f91" stroke-linejoin="round"/><path d="M5.6 3h2" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M8 8.7v5.8" stroke="#4d6b94" stroke-width="1.5" stroke-linecap="round"/></svg>';
const UNPIN_SVG='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="8" rx="1" fill="#dcebfa" stroke="#1d4f91"/><path d="M1.5 2.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1V4h-9z" fill="#5ea6ea" stroke="#1d4f91"/><rect x="6.5" y="6.5" width="8" height="8" rx="1" fill="#fff" stroke="#1d4f91"/><path d="M6.5 7.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V9h-8z" fill="#5ea6ea" stroke="#1d4f91"/></svg>';
function setTileUnpinned(id,v){if(v)unpinnedTiles.add(id);else unpinnedTiles.delete(id);const e=shareWindows.get(id);if(e)e.hidden=false;arrangeShareWindows()}
shareLayout.value=LS.shareLayout==='split'?'split':'group';
shareLayout.onchange=()=>{LS.shareLayout=shareLayout.value;groupHidden=false;arrangeShareWindows()};
const allShares=()=>['screens','cams'].flatMap(id=>[...$(id).children].filter(t=>t.classList.contains('tile')));
function clampPW(pw){const r=pw.getBoundingClientRect();pw.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';pw.style.top=Math.max(0,Math.min(r.top,AH()-r.height))+'px'}
function moveShareWindow(el,bar,raise){
 bar.onpointerdown=e=>{
  if(e.button||e.target.closest('button,.wb')||el.classList.contains('mx'))return;
  const r=el.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  pdrag(e,v=>{el.style.left=Math.max(0,Math.min(innerWidth-r.width,v.clientX-dx))+'px';el.style.top=Math.max(0,Math.min(AH()-32,v.clientY-dy))+'px'});
 };
 el.addEventListener('pointerdown',raise,true);
}
function createShareWindow(tile,source){
 const el=document.createElement('section'),bar=document.createElement('div'),title=document.createElement('span'),controls=document.createElement('i');
 const maximize=document.createElement('u'),hide=document.createElement('u');
 el.className='xw share-source';el.dataset.kind=source==='screens'?'screen':'camera';bar.className='tb';controls.className='wb';
 maximize.dataset.g='max';maximize.title='Maximizar ou restaurar';hide.className='x';hide.title='Ocultar janela';
 title.textContent=tile.querySelector('b')?.textContent||'Transmissão';const pin=document.createElement('u');pin.className='pinw';pin.textContent='🗖';pin.title='Fixar esta tela dentro do app';pin.onclick=()=>setTileUnpinned(tile.id,false);controls.append(pin,maximize,hide);bar.append(title,controls);el.append(bar,tile);tile.style.display='';
 const n=shareWindows.size%9,width=Math.min(innerWidth-16,source==='screens'?620:410),height=Math.min(AH()-16,source==='screens'?390:300);
 Object.assign(el.style,{width:width+'px',height:height+'px',left:Math.max(4,Math.min(30+n*28,innerWidth-width-6))+'px',top:Math.max(4,Math.min(45+n*26,AH()-height-6))+'px',zIndex:++shareZ});
 const entry={el,tile,source,hidden:false,observer:null};
 shareWindows.set(tile.id,entry);
 entry.observer=new MutationObserver(()=>{if(!el.contains(tile)){entry.observer.disconnect();shareWindows.delete(tile.id);unpinnedTiles.delete(tile.id);el.remove();if(tile.classList.contains('focus'))unfocus();arrangeShareWindows()}});
 entry.observer.observe(el,{childList:true});
 maximize.onclick=()=>el.classList.toggle('mx');bar.ondblclick=e=>{if(!e.target.closest('.wb'))maximize.click()};
 hide.onclick=()=>{if(tile.classList.contains('focus'))unfocus();if(lastDocked&&unpinnedTiles.has(tile.id)){setTileUnpinned(tile.id,false);return}entry.hidden=true;arrangeShareWindows()};
 moveShareWindow(el,bar,()=>el.style.zIndex=++shareZ);rzify(el,200,145);document.body.append(el);
 const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
}
function arrangeShareWindows(){
 const app=$('app'),active=!app.hidden&&!app.classList.contains('appoff');
 const docked=active&&!focusFS&&!app.classList.contains('appmin');lastDocked=docked;
 const split=!docked&&shareLayout.value==='split';
 const destination=docked?$('main'):group.querySelector('.pbody');
 if($('screens').parentNode!==destination){
  if(docked)destination.prepend($('screens'),$('cams'));else destination.append($('screens'),$('cams'));
 }
 if(split){
  for(const tile of allShares())createShareWindow(tile,tile.parentElement.id);
 }else if(docked){
  for(const [id,{el,tile,source,observer}] of [...shareWindows]){
   if(unpinnedTiles.has(id))continue;
   observer.disconnect();if(el.contains(tile))$(source).append(tile);el.remove();shareWindows.delete(id);
   const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
  }
  for(const tile of allShares())if(unpinnedTiles.has(tile.id))createShareWindow(tile,tile.parentElement.id);
 }else if(shareWindows.size){
  for(const {el,tile,source,observer} of shareWindows.values()){
   observer.disconnect();if(el.contains(tile))$(source).append(tile);el.remove();
   const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
  }
  shareWindows.clear();
 }
 group.hidden=docked||split||!active||groupHidden||!allShares().length;
 for(const entry of shareWindows.values())entry.el.hidden=!active||entry.hidden;
 $('reoScr').hidden=docked?![...shareWindows.values()].some(w=>w.hidden):split?![...shareWindows.values()].some(w=>w.hidden):!(groupHidden&&allShares().length);
 $('reoCam').hidden=true;syncFloatingCams();
 const tiles=[...allShares(),...[...shareWindows.values()].map(w=>w.tile)];
 for(const t of tiles){const h=t.firstElementChild;if(!h)continue;let b=h.querySelector('.pinb');
  if(!b){b=document.createElement('button');b.type='button';b.className='pinb';b.onclick=e=>{e.stopPropagation();setTileUnpinned(t.id,!unpinnedTiles.has(t.id))};h.append(b)}
  const un=unpinnedTiles.has(t.id),txt=un?'Fixar':'Desafixar';
  if(b.dataset.s!==txt){b.dataset.s=txt;b.textContent=(un?'🗖 ':'🗗 ')+txt;b.title=un?'Encaixar esta tela de volta dentro do app':'Soltar só esta tela numa janela separada'}
  b.hidden=!docked}
 for(const w of shareWindows.values()){const g=w.el.querySelector('.pinw');if(g)g.hidden=!docked}
 const pb=$('pinScr');if(pb)pb.hidden=true;
}
function hostMedia(){arrangeShareWindows()}

function pdrag(e,fn){
 e.preventDefault();const id=e.pointerId,handle=e.currentTarget;
 try{handle.setPointerCapture(id)}catch(err){}
 const move=ev=>{if(ev.pointerId===id)fn(ev)};
 const stop=ev=>{if(ev.pointerId!==id)return;removeEventListener('pointermove',move);removeEventListener('pointerup',stop);removeEventListener('pointercancel',stop)};
 addEventListener('pointermove',move);addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
}
function initPW(k){const pw=PW[k],tb=pw.querySelector('.tb'),[mn,mx,xx]=tb.querySelectorAll('.wb u');
  pw.addEventListener('pointerdown',()=>{pw.style.zIndex=++shareZ},true);
  xx.onclick=()=>{groupHidden=true;arrangeShareWindows()};
  mn.onclick=()=>pw.classList.toggle('min');
  const tgl=()=>{pw.classList.remove('min');pw.classList.toggle('max');const m=pw.classList.contains('max');mx.textContent=m?'▭':'□';mx.title=m?'Restaurar':'Maximizar'};
  mx.onclick=tgl;tb.addEventListener('dblclick',e=>{if(!e.target.closest('.wb'))tgl()});
  tb.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.wb')||pw.classList.contains('max'))return;
    const r=pw.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    pdrag(e,ev=>{pw.style.left=Math.min(Math.max(0,ev.clientX-dx),innerWidth-r.width)+'px';pw.style.top=Math.min(Math.max(0,ev.clientY-dy),innerHeight-r.height)+'px'})});
  ['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;
    g.addEventListener('pointerdown',e=>{if(e.button)return;const r=pw.getBoundingClientRect();
      pdrag(e,ev=>{const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;let x=r.left,y=r.top,w=r.width,h=r.height;
        if(d.includes('e'))w=r.width+dx;if(d.includes('s'))h=r.height+dy;
        if(d.includes('w')){w=r.width-dx;x=r.left+dx}if(d.includes('n')){h=r.height-dy;y=r.top+dy}
        if(w<PMW){if(d.includes('w'))x-=PMW-w;w=PMW}if(h<PMH){if(d.includes('n'))y-=PMH-h;h=PMH}
        if(x<0){w+=x;x=0}if(y<0){h+=y;y=0}w=Math.min(w,innerWidth-x);h=Math.min(h,innerHeight-y);
        Object.assign(pw.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})})});pw.append(g)})}
initPW('scr');
group.querySelector('.tb span').textContent='Telas e câmeras compartilhadas';
group.querySelector('.pchips').style.display='none';
group.querySelector('.wb .x').onclick=()=>{if(group.querySelector('.tile.focus'))unfocus();groupHidden=true;arrangeShareWindows()};
group.querySelector('.pbody').append($('screens'),$('cams'));

for(const id of ['screens','cams'])new MutationObserver(records=>{
 if(records.some(r=>[...r.addedNodes].some(n=>n.classList?.contains('tile'))))groupHidden=false;
 arrangeShareWindows();
}).observe($(id),{childList:true});
new MutationObserver(arrangeShareWindows).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
document.addEventListener('fullscreenchange',arrangeShareWindows);
addEventListener('resize',arrangeShareWindows);
$('reoScr').textContent='▣ Reabrir transmissões';
$('reoScr').onclick=()=>{groupHidden=false;for(const entry of shareWindows.values())entry.hidden=false;arrangeShareWindows()};
Object.assign(group.style,{left:'18px',top:'55px',width:Math.min(680,innerWidth-36)+'px',height:Math.min(440,AH()-70)+'px'});
addEventListener('resize',()=>{for(const el of [group,...[...shareWindows.values()].map(w=>w.el)])if(!el.hidden&&!el.classList.contains('mx')&&!el.classList.contains('max'))clampPW(el)});

glyph();

// ===== v3: conta =====
const REALU=()=>JSON.parse(REAL.ac_users||'{}');
async function HP(p,sl){try{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(sl),iterations:100000,hash:'SHA-256'},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of p+sl)h=(h*33^c.charCodeAt(0))>>>0;return'f'+h}}
async function sign(cr){const u=$('au').value.trim().toLowerCase().replace(/[^\w.-]/g,''),p=$('ap').value,us=REALU(),st=$('ast');
 if(u.length<3||p.length<4)return st.textContent='Usuário (mín. 3) e senha (mín. 4).';
 if(cr){if(us[u])return st.textContent='Esse usuário já existe.';st.style.color='#0a5a9c';st.textContent='Verificando se a # está livre...';if(!(await tagFree(u))){st.style.color='#a02020';return st.textContent='Essa # (#'+u+') já está em uso por alguém online. Escolha outro usuário.'}st.style.color='#a02020';const sl=Math.random().toString(36).slice(2);us[u]={s:sl,h:await HP(p,sl)};REAL.ac_users=JSON.stringify(us)}
 else if(!us[u]||us[u].h!==await HP(p,us[u].s))return st.textContent='Usuário ou senha incorretos.';
 sessionStorage.acc=u;if($('akeep').checked)REAL.ac_keep=u;else REAL.removeItem('ac_keep');location.reload()}
const outAcc=()=>{sessionStorage.removeItem('acc');REAL.removeItem('ac_keep');location.reload()};
$('acct').hidden=!!ACC;$('roomPad').hidden=!ACC;const ACCL=ACC.startsWith('g:')?((REALU()[ACC]||{}).email||'Google'):ACC;$('accn').textContent=$('accn2').textContent=ACCL;
$('alog').onclick=()=>sign(0);$('areg').onclick=()=>sign(1);$('ap').onkeydown=e=>{if(e.key==='Enter')sign(0)};
$('logout').onclick=e=>{e.preventDefault();outAcc()};$('outA').onclick=outAcc;
presBoot();

$('exA').onclick=()=>{const d={};Object.keys(REAL).filter(k=>k.startsWith(PFX)).forEach(k=>d[k]=REAL[k]);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({acc:ACC,cred:REALU()[ACC],data:d})]));a.download='aerochat-'+ACC+'.json';a.click()};
$('aimp').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text()),us=REALU();us[j.acc]=j.cred;REAL.ac_users=JSON.stringify(us);Object.entries(j.data).forEach(([k,v])=>REAL.setItem(k,v));$('ast').style.color='#1a7a1a';$('ast').textContent='Conta importada! Entre com a senha dela.'}catch(x){$('ast').textContent='Arquivo inválido.'}};
$('delA').onclick=()=>{if(!confirm('Apagar a conta "'+ACC+'" e todos os dados salvos?'))return;const us=REALU();delete us[ACC];REAL.ac_users=JSON.stringify(us);Object.keys(REAL).filter(k=>k.startsWith(PFX)).forEach(k=>REAL.removeItem(k));outAcc()};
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
// ===== v3: som da chamada =====
$('callSnd').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>700e3)return toast('Som grande demais (máx. 700 KB).');const r=new FileReader;r.onload=()=>{LS.sndcall=r.result;if(LS.sndcall!==r.result)toast('Sem espaço para salvar.');else{toast('Som salvo!');play('call')}};r.readAsDataURL(f)};
$('callTest').onclick=()=>play('call');$('callRst').onclick=()=>{delete LS.sndcall;toast('Som padrão restaurado.')};
// ===== v3: fundo =====
const BG={"win7": "url(assets/imagens/fundos/imagem-075.jpg) center/cover no-repeat", "vista": "url(assets/imagens/fundos/imagem-076.jpg) center 62%/cover no-repeat fixed", "fruaero": "url(assets/imagens/fundos/imagem-077.jpg) center 84%/cover no-repeat fixed"};
function applyBG(){let b=document.body.style,v=LS.bg||(document.documentElement.dataset.theme==='eco'?'vista':'bliss');if(v!=='bliss'&&v!=='cor'&&v!=='img'&&!BG[v])v='bliss';$('bgsel').value=v;b.background='';
 if(v==='cor')b.background=(LS.bgc||'#3a8fd0');else if(v==='img'&&LS.bgi)b.background='url('+LS.bgi+') center/cover no-repeat';else if(BG[v])b.background=BG[v]}
$('bgsel').onchange=e=>{LS.bg=e.target.value;applyBG()};$('bgcol').oninput=e=>{LS.bgc=e.target.value;LS.bg='cor';applyBG()};
$('bgfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;LS.bgi=await resize(f,1600,.8);LS.bg='img';applyBG()};
// ===== v3: efeitos Frutiger Aero =====
const FXK=['bub','sun','spk','bf','ray'];let bub=[],spk=[],bf={x:300,y:300,t:0},fxon=0;
const eco=()=>document.documentElement.dataset.theme==='eco';
function gfx(){try{if(LS.fx)return JSON.parse(LS.fx)}catch(e){}return eco()?{bub:1,sun:1,spk:1,bf:1,ray:1,n:50}:{n:50}}
function fxApply(){const f=gfx(),h=document.documentElement;FXK.forEach(k=>{$('fx_'+k).checked=!!f[k];if(k==='sun'||k==='ray')h.classList.toggle('fx-'+k,!!f[k])});$('fx_n').value=f.n||50;
 if((f.bub||f.spk||f.bf)&&!fxon){fxon=1;requestAnimationFrame(fxLoop)}}
function fxSave(){const f={n:+$('fx_n').value};FXK.forEach(k=>f[k]=$('fx_'+k).checked?1:0);LS.fx=JSON.stringify(f);fxApply()}
FXK.forEach(k=>$('fx_'+k).onchange=fxSave);$('fx_n').oninput=fxSave;
$('theme').addEventListener('change',()=>{applyBG();fxApply()});
const SC=['255,255,255','216,255,150','170,255,235'],BW=[new Path2D('M0 0C8-26 36-36 46-20C48-8 30 0 0 3Z'),new Path2D('M0 3C26 2 42 12 33 27C20 32 6 18 0 3Z')];
let _bs=null,_ls=0;const _ss=[];
function bsp(){if(_bs)return _bs;const s=document.createElement('canvas');s.width=s.height=128;const g=s.getContext('2d');let q=g.createRadialGradient(64,64,10,64,64,60);q.addColorStop(0,'rgba(255,255,255,.04)');q.addColorStop(.78,'rgba(150,215,255,.14)');q.addColorStop(.93,'rgba(130,255,215,.34)');q.addColorStop(1,'rgba(255,255,255,.7)');g.fillStyle=q;g.beginPath();g.arc(64,64,60,0,7);g.fill();
 g.save();g.beginPath();g.arc(64,64,60,0,7);g.clip();[[.36,'255,150,230'],[-.36,'110,235,255']].forEach(([o,k])=>{q=g.createRadialGradient(64+60*o,64+60*o,28,64+60*o,64+60*o,64);q.addColorStop(0,'rgba('+k+',0)');q.addColorStop(1,'rgba('+k+',.4)');g.fillStyle=q;g.fillRect(0,0,128,128)});g.restore();
 g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=2;g.beginPath();g.arc(64,64,59,0,7);g.stroke();g.fillStyle='rgba(255,255,255,.88)';g.beginPath();g.ellipse(40,34,17,8,-.7,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(88,98,12,5,-.7,0,7);g.fill();return _bs=s}
function ssp(k){if(_ss[k])return _ss[k];const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),c='rgb('+SC[k]+')';g.shadowColor=c;g.shadowBlur=8;g.fillStyle=c;g.beginPath();g.moveTo(32,6);g.quadraticCurveTo(32,32,58,32);g.quadraticCurveTo(32,32,32,58);g.quadraticCurveTo(32,32,6,32);g.quadraticCurveTo(32,32,32,6);g.fill();return _ss[k]=s}
function fxLoop(t){const c=$('fxc'),x=c.getContext('2d'),f=gfx();if(!(f.bub||f.spk||f.bf)){fxon=0;x.clearRect(0,0,c.width,c.height);return}
 if(document.hidden){setTimeout(()=>requestAnimationFrame(fxLoop),500);return}
 if(t-_ls<30){requestAnimationFrame(fxLoop);return}_ls=t;
 if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}x.clearRect(0,0,c.width,c.height);const n=Math.round((f.n||50)/5);
 if(f.bub){const S=bsp();while(bub.length<n)bub.push({x:Math.random()*c.width,y:c.height+Math.random()*c.height*.4,r:10+Math.random()*40,v:.3+Math.random()*.7,p:Math.random()*6});bub=bub.slice(0,n);
  bub.forEach(b=>{b.y-=b.v*2;b.p+=.04;b.x+=Math.sin(b.p);if(b.y<-b.r*2){b.y=c.height+b.r;b.x=Math.random()*c.width}x.drawImage(S,b.x-b.r,b.y-b.r,b.r*2,b.r*2)})}
 if(f.spk){if(spk.length<n&&Math.random()<.2)spk.push({x:Math.random()*c.width,y:Math.random()*c.height,l:0,s:8+Math.random()*16,c:SC[Math.random()*3|0]});spk=spk.filter(s=>(s.l+=.03)<1);
  spk.forEach(s=>{const a=Math.sin(s.l*Math.PI),r=s.s*a;x.globalAlpha=a;x.drawImage(ssp(Math.max(0,SC.indexOf(s.c))),s.x-r,s.y-r,r*2,r*2)});x.globalAlpha=1}else spk=[];
 if(f.bf){bf.t+=.035;bf.x=c.width*(.5+.4*Math.sin(bf.t*.5));bf.y=c.height*(.45+.3*Math.sin(bf.t*.8+1))+Math.sin(bf.t*6)*6;const fl=Math.abs(Math.sin(bf.t*14)),dir=Math.cos(bf.t*.5)>0?1:-1;
  if(Math.random()<.2)spk.push({x:bf.x+Math.random()*30-15,y:bf.y+Math.random()*30-15,l:.4,s:5+Math.random()*7,c:SC[Math.random()*3|0]});
  x.save();x.translate(bf.x,bf.y);x.rotate(-.3*dir);x.scale(dir*1.3,1.3);[1,-1].forEach(sd=>{x.save();x.scale(Math.max(.15,fl)*sd,1);const g=x.createLinearGradient(0,-30,45,25);g.addColorStop(0,'#9fe8ff');g.addColorStop(.5,'#1e7cff');g.addColorStop(1,'#0830b8');x.fillStyle=g;x.strokeStyle='#04163f';x.lineWidth=2.2;BW.forEach(w=>{x.fill(w);x.stroke(w)});x.fillStyle='#fff';[[40,-17],[44,-9],[34,25],[28,27]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.6,0,7);x.fill()});x.restore()});
  x.fillStyle='#10204a';x.fillRect(-2,-12,4,26);x.strokeStyle='#10204a';x.lineWidth=1;x.beginPath();x.moveTo(0,-12);x.lineTo(-6,-22);x.moveTo(0,-12);x.lineTo(6,-22);x.stroke();x.restore()}
 requestAnimationFrame(fxLoop)}
{const s=$('orbsel'),ap=()=>document.documentElement.dataset.orb=LS.orb==='win'?'win':'azul';s.value=LS.orb==='win'?'win':'azul';ap();s.onchange=()=>{LS.orb=s.value;ap()}}
applyBG();fxApply();
// ===== Vidro Aero: janelas e barra de tarefas translucidas (transparencia ajustavel) =====
function glV(){let g={on:0,t:55,b:5,all:1,th:1};try{if(LS.glass)g=Object.assign(g,JSON.parse(LS.glass))}catch(e){}return g}
function glApply(){const g=glV(),h=document.documentElement,t=Math.max(0,Math.min(100,+g.t||0)),b=Math.max(0,Math.min(14,+g.b||0));
 $('gl_on').checked=!!g.on;$('gl_t').value=t;$('gl_b').value=b;$('gl_tp').textContent=t+'%';$('gl_bp').textContent=b+'px';
 h.classList.toggle('glass',!!g.on);h.classList.toggle('glblur',!!g.on&&!!b&&t>=10);h.classList.toggle('glall',!!g.all);h.classList.toggle('glth',!!g.th);$('gl_all').checked=!!g.all;$('gl_th').checked=!!g.th;
 h.style.setProperty('--ga',(0.95-0.82*t/100).toFixed(3));h.style.setProperty('--gat',(0.94-0.50*t/100).toFixed(3));h.style.setProperty('--gbf',(b&&t>=10)?'blur('+b+'px)':'none')}
function glSave(){LS.glass=JSON.stringify({all:$('gl_all').checked?1:0,th:$('gl_th').checked?1:0,on:$('gl_on').checked?1:0,t:+$('gl_t').value,b:+$('gl_b').value});glApply()}
$('gl_on').onchange=glSave;$('gl_all').onchange=glSave;$('gl_th').onchange=glSave;$('gl_t').oninput=glSave;$('gl_b').oninput=glSave;
glApply();

(function(){
try{applyBG()}catch(e){}
const $=id=>document.getElementById(id),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const ICO={'calc': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset="1" stop-color="#8d9bb0"/></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec6f5"/><stop offset="1" stop-color="#2a67b8"/></linearGradient><linearGradient id="cc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc766"/><stop offset="1" stop-color="#e07510"/></linearGradient></defs><rect x="5" y="2" width="22" height="28" rx="3" fill="url(#ca)" stroke="#52627a"/><rect x="8" y="5" width="16" height="6" rx="1" fill="#c3ecab" stroke="#47703a"/><rect x="8.0" y="14.0" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="12.6" y="14.0" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="17.2" y="14.0" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="21.8" y="14.0" width="3.8" height="3.8" rx=".8" fill="url(#cc)" stroke="#2a4f86" stroke-width=".4"/><rect x="8.0" y="18.8" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="12.6" y="18.8" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="17.2" y="18.8" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="21.8" y="18.8" width="3.8" height="3.8" rx=".8" fill="url(#cc)" stroke="#2a4f86" stroke-width=".4"/><rect x="8.0" y="23.6" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="12.6" y="23.6" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="17.2" y="23.6" width="3.8" height="3.8" rx=".8" fill="url(#cb)" stroke="#2a4f86" stroke-width=".4"/><rect x="21.8" y="23.6" width="3.8" height="3.8" rx=".8" fill="url(#cc)" stroke="#2a4f86" stroke-width=".4"/><path d="M6 3h20a2 2 0 0 1 2 2v5C20 8 12 8 4 10V5a2 2 0 0 1 2-2z" fill="#fff" opacity=".28"/></svg>', 'note': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="na" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe9f5"/></linearGradient><linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb0f0"/><stop offset="1" stop-color="#2a66c0"/></linearGradient></defs><rect x="6" y="5" width="20" height="25" rx="2" fill="url(#na)" stroke="#4d6b94"/><rect x="6" y="5" width="20" height="6" rx="2" fill="url(#nb)" stroke="#2c5088"/><path d="M9 15.0h14" stroke="#8fa8c8" stroke-width=".9"/><path d="M9 18.4h14" stroke="#8fa8c8" stroke-width=".9"/><path d="M9 21.8h14" stroke="#8fa8c8" stroke-width=".9"/><path d="M9 25.2h14" stroke="#8fa8c8" stroke-width=".9"/><rect x="8.0" y="2.5" width="2" height="6" rx="1" fill="#e8eef6" stroke="#58708f" stroke-width=".6"/><rect x="12.6" y="2.5" width="2" height="6" rx="1" fill="#e8eef6" stroke="#58708f" stroke-width=".6"/><rect x="17.2" y="2.5" width="2" height="6" rx="1" fill="#e8eef6" stroke="#58708f" stroke-width=".6"/><rect x="21.799999999999997" y="2.5" width="2" height="6" rx="1" fill="#e8eef6" stroke="#58708f" stroke-width=".6"/><path d="M20 28l7-9 2 1.5-7 9z" fill="#f2b632" stroke="#8a5a10" stroke-width=".6"/><path d="M20 28l-1 3 3-1.2z" fill="#f3d9b0"/></svg>', 'paint': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="pa" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fbe9c4"/><stop offset="1" stop-color="#c79a5c"/></radialGradient></defs><path d="M16 3C7 3 2 9 2 15c0 7 6 13 13 13 3 0 3-3 1-5-2-3 0-5 3-5h5c4 0 7-2 7-6C31 8 24 3 16 3z" fill="url(#pa)" stroke="#7a5528"/><circle cx="9" cy="11" r="2.6" fill="#e5282a"/><circle cx="15" cy="7.5" r="2.6" fill="#f6d414"/><circle cx="22" cy="9" r="2.6" fill="#35b043"/><circle cx="8" cy="18" r="2.6" fill="#2f78e0"/><circle cx="12.5" cy="23" r="2" fill="#fff" stroke="#9b7b4d" stroke-width=".5"/><path d="M30 14l-9 9" stroke="#8a4b1c" stroke-width="2.6" stroke-linecap="round"/><path d="M22 22l-4 5c3 0 5-1 5-3z" fill="#e5282a"/></svg>', 'snake': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5f56a"/><stop offset="1" stop-color="#2a9a22"/></linearGradient></defs><path d="M7 26C2 20 10 19 14 18c6-1 8-3 6-7-1-3-5-4-8-2" fill="none" stroke="#14601a" stroke-width="8" stroke-linecap="round"/><path d="M7 26C2 20 10 19 14 18c6-1 8-3 6-7-1-3-5-4-8-2" fill="none" stroke="url(#sa)" stroke-width="6" stroke-linecap="round"/><ellipse cx="22" cy="7" rx="5.5" ry="4.5" fill="url(#sa)" stroke="#14601a"/><circle cx="21" cy="5.8" r="1.5" fill="#fff"/><circle cx="21.4" cy="5.8" r=".7" fill="#000"/><path d="M27 8l4 1M27 8l4-1" stroke="#d11" stroke-width="1"/></svg>', 'dama': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="da" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f23a2c"/><stop offset="1" stop-color="#8e0f08"/></linearGradient><linearGradient id="db" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6a6a"/><stop offset="1" stop-color="#111"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="3" fill="#f1dcb4" stroke="#5b3b1c"/><rect x="9" y="2" width="7" height="7" fill="#a5703c"/><rect x="23" y="2" width="7" height="7" fill="#a5703c"/><rect x="2" y="9" width="7" height="7" fill="#a5703c"/><rect x="16" y="9" width="7" height="7" fill="#a5703c"/><rect x="9" y="16" width="7" height="7" fill="#a5703c"/><rect x="23" y="16" width="7" height="7" fill="#a5703c"/><rect x="2" y="23" width="7" height="7" fill="#a5703c"/><rect x="16" y="23" width="7" height="7" fill="#a5703c"/><circle cx="9.5" cy="19.5" r="5" fill="url(#da)" stroke="#5a0905"/><circle cx="23" cy="12" r="5" fill="url(#db)" stroke="#000"/><ellipse cx="9" cy="17.5" rx="3" ry="1.6" fill="#fff" opacity=".45"/><ellipse cx="22.5" cy="10" rx="3" ry="1.6" fill="#fff" opacity=".35"/></svg>', 'xad': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="xa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9aa8bd"/></linearGradient><linearGradient id="xb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset="1" stop-color="#050505"/></linearGradient></defs><rect x="2" y="2" width="28" height="28" rx="3" fill="#ecd9b0" stroke="#4a2e14"/><rect x="2" y="2" width="7" height="7" fill="#7b4a26"/><rect x="16" y="2" width="7" height="7" fill="#7b4a26"/><rect x="9" y="9" width="7" height="7" fill="#7b4a26"/><rect x="23" y="9" width="7" height="7" fill="#7b4a26"/><rect x="2" y="16" width="7" height="7" fill="#7b4a26"/><rect x="16" y="16" width="7" height="7" fill="#7b4a26"/><rect x="9" y="23" width="7" height="7" fill="#7b4a26"/><rect x="23" y="23" width="7" height="7" fill="#7b4a26"/><path d="M16 5.5a3.4 3.4 0 0 1 2 6.2c2 1 3.5 3.500 3.500 6.300H10.500c0-2.800 1.500-5.300 3.500-6.300a3.400 3.400 0 0 1 2-6.200z" fill="url(#xa)" stroke="#2a3447"/><rect x="8.500" y="18" width="15" height="3" rx="1.500" fill="url(#xa)" stroke="#2a3447"/><path d="M7.500 21.500h17l1.500 5h-20z" fill="url(#xa)" stroke="#2a3447"/><ellipse cx="14.500" cy="8" rx="1.200" ry="1.800" fill="#fff"/></svg>', 'sol': '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="oa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d8dfe8"/></linearGradient><linearGradient id="ob" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d86e6"/><stop offset="1" stop-color="#143f93"/></linearGradient></defs><rect x="3.500" y="5" width="17" height="23" rx="2.500" fill="url(#ob)" stroke="#0c2b6b" transform="rotate(-14 12 16)"/><rect x="3.500" y="5" width="17" height="23" rx="2" fill="none" stroke="#fff" stroke-width="1" transform="translate(1.5 1.500) rotate(-14 12 16) scale(.9)"/><rect x="11" y="4" width="17" height="23" rx="2.500" fill="url(#oa)" stroke="#4d5766" transform="rotate(10 20 16)"/><g transform="rotate(10 20 16)"><text x="13" y="11.500" font-family="Arial" font-weight="bold" font-size="7" fill="#c60000">A</text><path d="M19.500 22c-4-2.500-5-5.500-3-7 1.400-1 2.800 0 3 1 .2-1 1.600-2 3-1 2 1.500 1 4.500-3 7z" fill="#c60000" transform="translate(1 -1)"/></g></svg>'};
const PNG={"folder":"assets/imagens/interface/imagem-078.png","binf":"assets/imagens/interface/imagem-079.png","bine":"assets/imagens/interface/imagem-080.png","note": "assets/imagens/interface/imagem-081.png", "paint": "assets/imagens/interface/imagem-082.png", "clock": "assets/imagens/interface/imagem-083.png", "gear": "assets/imagens/interface/imagem-084.png", "users": "assets/imagens/interface/imagem-085.png", "msn": "assets/imagens/interface/imagem-086.png"};;PNG.folder='assets/imagens/interface/imagem-087.png';const WMPI='assets/imagens/interface/imagem-088.png';const CALSVG='<img src="assets/imagens/interface/imagem-089.png" alt="" draggable="false">';
const IMG=s=>'<img src="'+s+'" alt="" draggable="false">';
const IC={"sol": "assets/imagens/interface/imagem-090.png", "calc": "assets/imagens/interface/imagem-091.png", "orb": "assets/imagens/interface/imagem-002.png", "spk": "assets/imagens/interface/imagem-092.png", "snake": "assets/imagens/interface/imagem-093.png"};ICO.calc=IMG(IC.calc);ICO.snake=IMG(IC.snake);ICO.sol=IMG(IC.sol);const IC2={"dama": "assets/imagens/interface/imagem-094.png", "xad": "assets/imagens/interface/imagem-095.png"};ICO.dama=IMG(IC2.dama);ICO.xad=IMG(IC2.xad);ICO.note=IMG(PNG.note);ICO.paint=IMG(PNG.paint);ICO.chat=IMG(PNG.msn);
const SPK='<path d="M1.5 6h3l4-3.5v11L4.5 10h-3z" fill="#fff" stroke="#16365e" stroke-width=".7" stroke-linejoin="round"/>';
const SVOL='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 7h4l4-4v14l-4-4H2z" fill="#edf6ff" stroke="#21405c" stroke-width=".7" stroke-linejoin="round"/><path d="M12.5 7a4 4 0 0 1 0 6M15 4.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="#f1f8ff" stroke-width="1.6" stroke-linecap="round"/></svg>';
const SMUT='<span class="sx">'+SVOL+'<svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#ff4a3a" stroke-width="2.4" stroke-linecap="round"/></svg></span>';
// ===== volume geral (afeta audios, videos e sons sinteticos do app) =====
let MASTER=1;const CTXS=new Set();
(()=>{const d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'volume');
 Object.defineProperty(HTMLMediaElement.prototype,'volume',{configurable:true,get(){return this._uv!=null?this._uv:d.get.call(this)},set(v){this._uv=v;d.set.call(this,Math.max(0,Math.min(1,v*MASTER)))}});
 const cn=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(t,...r){if(typeof AudioDestinationNode!=='undefined'&&t instanceof AudioDestinationNode){const c=t.context;if(!c._mg){c._mg=c.createGain();c._mg.gain.value=MASTER;cn.call(c._mg,t);CTXS.add(c)}return cn.call(this,c._mg,...r)}return cn.call(this,t,...r)}})();
const mvol=()=>{const v=LS.mvol;return v==null?100:+v},mmut=()=>LS.mmute==='1';
function applyMaster(){MASTER=mmut()?0:mvol()/100;CTXS.forEach(c=>{try{c._mg.gain.value=MASTER}catch(e){}});document.querySelectorAll('audio,video').forEach(e=>{e.volume=e._uv!=null?e._uv:1});if(typeof vbtn!=='undefined')vbtn.innerHTML=MASTER?SVOL:SMUT}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;(n.matches('audio,video')?[n]:[...n.querySelectorAll('audio,video')]).forEach(e=>{e.volume=e._uv!=null?e._uv:1})}))).observe(document.body,{childList:true,subtree:true});
// ===== apps =====
const EXAPP='assets/imagens/aplicativos/imagem-096.png',NAVB='assets/imagens/aplicativos/imagem-097.png',NAVF='assets/imagens/aplicativos/imagem-098.png',NICP={star:'assets/imagens/aplicativos/imagem-099.png',desk:'assets/imagens/aplicativos/imagem-100.png',recent:'assets/imagens/aplicativos/imagem-101.png',lib:'assets/imagens/aplicativos/imagem-102.png',docs:'assets/imagens/aplicativos/imagem-103.png',music:'assets/imagens/aplicativos/imagem-104.png',pics:'assets/imagens/aplicativos/imagem-105.png',vids:'assets/imagens/aplicativos/imagem-106.png',pc:'assets/imagens/aplicativos/imagem-107.png',net:'assets/imagens/aplicativos/imagem-108.png'},FIC={x:'assets/imagens/aplicativos/imagem-109.png',w:'assets/imagens/aplicativos/imagem-110.png',p:'assets/imagens/aplicativos/imagem-111.png'};
const fico=i=>{const e=((i.n||'').split('.').pop()||'').toLowerCase();return /^(xls|xlsx|xlsm|csv|ods)$/.test(e)?FIC.x:/^(doc|docx|rtf|odt|txt)$/.test(e)?FIC.w:/^(ppt|pptx|pps|odp)$/.test(e)?FIC.p:DOCI};
const GALI='assets/imagens/aplicativos/imagem-112.png';const APPS=[['calc',ICO.calc,'Calculadora',calc,330,440],['note',ICO.note,'Bloco de Notas',note,920,640],['paint',ICO.paint,'Paint',paint,660,490],['wmp',IMG(WMPI),'Media Player',wmp,760,480],['cal',CALSVG,'Calendário',calApp,940,600],['snake',ICO.snake,'Cobrinha',snake,540,610],['dama',ICO.dama,'Damas',dama,840,640],['xad',ICO.xad,'Xadrez',xad,780,650],['sol',ICO.sol,'Paciência',sol,820,680],['files',IMG(EXAPP),'Arquivos',filesWin,720,470],['gal',IMG(GALI),'Galeria de Fotos',galApp,860,600],['trash',IMG(PNG.bine),'Lixeira',trashWin,620,420],['chat',ICO.chat,'MSN',null,0,0],['contacts',IMG(PNG.users),'Contatos',contactsWin,580,500,'hid']];
const NOTEX=/\.(txt|md|log|csv|tsv|json|xml|ini|cfg|conf|yml|yaml|rtf|html?|docx?|odt)$/i;const W={};APPS.forEach(a=>W[a[0]]={});let z=8000,chatFl=false;
const getPins=()=>{try{const p=JSON.parse(LS.pins2||'null');if(Array.isArray(p))return p}catch(e){}return['chat','files','wmp']};
const setPins=p=>{LS.pins2=JSON.stringify(p)};
const isOpen=id=>id==='chat'?(!$('app').hidden&&!$('app').classList.contains('appoff')):!!W[id].el;
const bar=E('div');bar.id='tbar';const orb=E('div');orb.id='orb';orb.textContent='⊞';orb.title='Iniciar';
const mid=E('div');mid.id='tmid';const tray=E('div');tray.id='tray';bar.append(orb,mid,tray);document.body.append(bar);
const pop=el=>{el.classList.remove('wopen');void el.offsetWidth;el.classList.add('wopen');setTimeout(()=>el.classList.remove('wopen'),300)};
const ordApps=()=>{let o=[];try{o=JSON.parse(LS.tbo||'["chat","files","note"]')}catch(e){}if(!Array.isArray(o))o=[];return[...APPS].sort((x,y)=>{const i=o.indexOf(x[0]),j=o.indexOf(y[0]);return(i<0?99+APPS.indexOf(x):i)-(j<0?99+APPS.indexOf(y):j)})};
function render(){if(window._tbd)return;const p=getPins();mid.textContent='';
 ordApps().forEach(a=>{const id=a[0];if(!p.includes(id)&&!isOpen(id))return;
  const t=E('div','ti'+(isOpen(id)?' on':'')+(id==='chat'&&chatFl?' flash':''),a[1]);t.dataset.id=id;
  t.onclick=e=>{if(t._dd)return;e.stopPropagation();hideTp();ctx.hidden=true;closeFly();sm7.classList.remove('open');toggleApp(a)};
  t.onmouseenter=()=>{clearTimeout(tpT);if(!tp.hidden||!isOpen(id))showTp(a,t);else tpT=setTimeout(()=>showTp(a,t),160)};t.onmouseleave=schedHide;
  t.oncontextmenu=e=>{e.preventDefault();hideTp();showCtx(a,e.clientX,e.clientY)};
  t.onmousemove=e=>{t._x=e.clientX;if(t._r)return;t._r=requestAnimationFrame(()=>{t._r=0;t.style.setProperty('--mx',(t._x-t.getBoundingClientRect().left)+'px')})};
  tbDrag(t);W[id].t=t;mid.append(t)})}
function bounce(id){const t=W[id].t;if(t){t.classList.add('new');setTimeout(()=>t.classList.remove('new'),600)}}
// ===== janelas dos apps =====
const FIT={
 dama:b=>{const g=b.querySelector('.gbd'),l=b.querySelector('.dl'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g||!l)return;g.style.setProperty('--q',Math.max(22,Math.min(120,Math.floor(Math.min(b.clientWidth-2*l.offsetWidth-76,b.clientHeight-m.offsetHeight-s.offsetHeight-68)/8)))+'px')},
 xad:b=>{const g=b.querySelector('.gbd'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g)return;g.style.setProperty('--q',Math.max(22,Math.min(110,Math.floor(Math.min((b.clientWidth-52)/8,(b.clientHeight-m.offsetHeight-s.offsetHeight-76)/6.3))))+'px')},
 sol:b=>{const S=b.querySelector('.sol'),m=b.querySelector('.gmn'),q=b.querySelector('.gsb');if(!S)return;S.style.zoom=Math.max(.7,Math.min(3.2,Math.min(b.clientWidth/570,(b.clientHeight-(m?m.offsetHeight:0)-(q?q.offsetHeight:0))/470)))},
 paint:(b,w)=>w.pfit&&w.pfit()};
function fitApp(id,b,w){const f=FIT[id];if(!f)return;const ro=new ResizeObserver(()=>f(b,w));ro.observe(b);const sv=w.stop;w.stop=()=>{ro.disconnect();sv&&sv()}}
function open(a){const w=W[a[0]];if(w.el){w.el.style.display='flex';w.el.style.zIndex=++z;pop(w.el);return}
 const el=E('div','xw wopen'),n=Object.keys(W).filter(k=>W[k].el).length;el.dataset.app=a[0];el.style.cssText+=`left:${120+n*28}px;top:${50+n*28}px;width:${a[4]}px;height:${a[5]}px`;
 el.innerHTML=`<div class="tb"><span>${a[1]} ${a[2]}</span><i class="wb"><u data-g="min"></u><u data-g="max"></u><u class="x"></u></i></div><div class="xb"></div>`;
 const b=el.querySelector('.xb'),u=el.querySelectorAll('.wb u');w.el=el;w.stop=w.onMin=w.onMax=w.onRestore=null;
 u[0].onclick=()=>minApp(w);u[1].onclick=()=>{if(!w.onMax?.())el.classList.toggle('mx')};u[2].onclick=()=>closeApp(w);
 el.onpointerdown=()=>el.style.zIndex=++z;
 el.querySelector('.tb').onpointerdown=e=>{if(e.target.closest('.wb')||el.classList.contains('mx'))return;let _p=0,_ev;const dx=e.clientX-el.offsetLeft,dy=e.clientY-el.offsetTop,mv=ev=>{_ev=ev;if(_p)return;_p=requestAnimationFrame(()=>{_p=0;el.style.left=_ev.clientX-dx+'px';el.style.top=Math.max(0,Math.min(_ev.clientY-dy,innerHeight-80))+'px'})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 el.querySelector('.tb').ondblclick=e=>{if(!e.target.closest('.wb')){if(!w.onMax?.())el.classList.toggle('mx')}};
 document.body.append(el);el.style.zIndex=++z;rzify(el,Math.round(a[4]*.55),Math.round(a[5]*.5));a[3](b,w);fitApp(a[0],b,w);if(GAMES.has(a[0]))gS('open');render();bounce(a[0]);setTimeout(()=>el.classList.remove('wopen'),300)}
function minApp(w,force=false){const el=w.el;if(!el||el.style.display==='none')return;if(!force&&w.onMin?.())return;
 clearTimeout(w.minTimer);el.classList.add('wmin');w.minTimer=setTimeout(()=>{el.style.display='none';el.classList.remove('wmin')},180)}
 function restoreWindow(w){clearTimeout(w.minTimer);w.el.classList.remove('wmin');w.el.style.display='flex';w.el.style.zIndex=++z;pop(w.el)}
function closeApp(w){const el=w.el;if(!el)return;clearTimeout(w.minTimer);w.stop&&w.stop();w.el=null;el.classList.add('wcls');setTimeout(()=>el.remove(),170);render()}
function toggleApp(a){const id=a[0];if(id==='chat')return toggleChat();const w=W[id];if(!w.el)return open(a);const s=w.el.style;
 if(s.display==='none'||w.el.classList.contains('wmin')){w.onRestore?.();restoreWindow(w)}else if(w.el.dataset.mediaMode==='mini'){w.onRestore();restoreWindow(w)}else if(+s.zIndex===z)minApp(w);else s.zIndex=++z}
function openApp(a){if(a[0]==='chat')return restoreApp();const w=W[a[0]];if(!w.el)return open(a);restoreWindow(w)}
const closeById=id=>id==='chat'?closeMsn():closeApp(W[id]);
// ===== chat como app =====
function msnVisible(){const A=$('app');return !A.hidden&&!A.classList.contains('appoff')&&!A.classList.contains('appmin')}
function toggleChat(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');msnVisible()?minMsn():restoreApp()}
function minMsn(){const A=$('app');if(A.hidden||A.classList.contains('appmin')||A.classList.contains('amin'))return;
 const go=()=>{if(isFS()||A.classList.contains('focus'))return toast('Saia da tela cheia (F11) para minimizar o MSN.');
  hideTp();A.classList.add('amin');setTimeout(()=>{A.classList.remove('amin');A.classList.add('appmin');render()},180)};
 if(document.fullscreenElement)document.exitFullscreen().then(()=>setTimeout(go,150)).catch(go);else go()}
function restoreApp(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');const was=A.classList.contains('appmin')||A.classList.contains('appoff');
 A.classList.remove('appmin','appoff','amin');if(was){A.classList.add('aopen');setTimeout(()=>A.classList.remove('aopen'),300)}
 if(!A.classList.contains('chatoff')){chatFl=false;$('ctb').classList.remove('new')}hideTp();render();bounce('chat')}
function closeMsn(){$('app').classList.remove('appmin');$('app').classList.add('appoff');hideTp();toast('MSN fechado. Você continua conectado. Clique em MSN na barra de tarefas para voltar.')}
function openChat(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');const cl=A.classList;cl.remove('chatoff');
 if(cl.contains('appmin')){chatFR=true;syncChat();$('chat').classList.remove('min');pop($('chat'))}
 else{const was=cl.contains('appoff');cl.remove('appoff','amin');if(was){cl.add('aopen');setTimeout(()=>cl.remove('aopen'),300)}
  syncChat();pop($('chat'))}
 $('ctb').classList.remove('new');chatFl=false;render();bounce('chat');setTimeout(()=>$('txt').focus(),60)}
function closeChat(){const c=$('chat');if(c._m==='float')chatGeo={left:c.style.left,top:c.style.top,width:c.style.width,height:c.style.height};chatFR=false;c._m='none';$('app').classList.add('chatoff');hideTp();render()}
$('appX').onclick=closeMsn;
const _am=addMsg;addMsg=function(m){_am.apply(this,arguments);if(($('app').classList.contains('chatoff')||$('app').classList.contains('appoff')||$('app').classList.contains('appmin'))&&m&&m.n!==me.name){chatFl=true;render()}};
new MutationObserver(()=>{render();tbarSync()}).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
// ===== previa ao passar o mouse (com botao de fechar) =====
const tp=E('div');tp.id='tp';tp.hidden=true;document.body.append(tp);let tpT;
function hideTp(){clearTimeout(tpT);tp.hidden=true;tp.textContent=''}
function schedHide(){clearTimeout(tpT);tpT=setTimeout(hideTp,220)}
tp.onmouseenter=()=>clearTimeout(tpT);tp.onmouseleave=schedHide;
function showTp(a,t){clearTimeout(tpT);if(!ctx.hidden)return;const id=a[0],w=W[id];tp.textContent='';
 if(!isOpen(id)){tp.className='lbl';tp.textContent=a[2]}
 else{tp.className='';const h=E('div','th',a[1]+'<span class="tt"></span>');h.querySelector('.tt').textContent=a[2];
  const controls=E('i','wb');const x=E('u','x');controls.append(x);x.title='Fechar';x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Fechar '+a[2]);x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.click()}};x.onclick=e=>{e.stopPropagation();closeById(id);hideTp()};h.append(controls);
  const pv=E('div','tv');
  if(id==='chat'){const L=[...$('msgs').children].slice(-5);pv.classList.add('tvm');L.forEach(m=>{const d=E('div');d.textContent=(m.textContent||'').trim().slice(0,60);pv.append(d)});if(!L.length)pv.textContent='Sem mensagens ainda';pv.onclick=()=>{openChat();hideTp()}}
  else{const el=w.el,mx=el.classList.contains('mx'),sw=mx?innerWidth:(parseFloat(el.style.width)||a[4]),sh=mx?innerHeight-40:(parseFloat(el.style.height)||a[5]),k=Math.min(244/sw,144/sh);
   const cl=el.cloneNode(true);cl.removeAttribute('id');cl.classList.remove('wopen','wmin','mx');cl.inert=true;cl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));const oc=el.querySelectorAll('canvas'),nc=cl.querySelectorAll('canvas');oc.forEach((c,i)=>{try{nc[i].getContext('2d').drawImage(c,0,0)}catch(e){}});
    const originalVideos=el.querySelectorAll('video');
    cl.querySelectorAll('video').forEach((video,index)=>{
     const source=originalVideos[index],poster=E('canvas',video.className);poster.hidden=video.hidden;
     poster.width=240;poster.height=Math.max(1,Math.round(240*(source.videoHeight||135)/(source.videoWidth||240)));
     poster.style.cssText='display:block;width:100%;height:100%;object-fit:contain';
     if(source.readyState>=2)try{poster.getContext('2d').drawImage(source,0,0,poster.width,poster.height)}catch(e){}
     video.replaceWith(poster);
    });
   Object.assign(cl.style,{position:'absolute',left:'0',top:'0',right:'auto',bottom:'auto',width:sw+'px',height:sh+'px',display:'flex',pointerEvents:'none',zIndex:0,transformOrigin:'0 0',transform:'scale('+k+')',margin:'0',animation:'none'});
   cl.style.left=(244-sw*k)/2+'px';cl.style.top=(144-sh*k)/2+'px';pv.append(cl);pv.onclick=()=>{openApp(a);hideTp()}}
  tp.append(h,pv)}
 tp.hidden=false;const r=t.getBoundingClientRect();tp.style.left=Math.max(4,Math.min(innerWidth-tp.offsetWidth-4,r.left+r.width/2-tp.offsetWidth/2))+'px';tp.style.bottom=(innerHeight-r.top+3)+'px'}
// ===== menu de contexto (fixar / desafixar) =====
const ctx=E('div');ctx.id='ctx';ctx.hidden=true;document.body.append(ctx);
function showCtx(a,x,y){const id=a[0],p=getPins(),pn=p.includes(id),op=isOpen(id);ctx.textContent='';
 const it=(h,f)=>{const d=E('div','ci',h);d.onclick=e=>{e.stopPropagation();ctx.hidden=true;f()};ctx.append(d)};
 const hd=E('div','ch',a[1]+'<span></span>');hd.querySelector('span').textContent=a[2];ctx.append(hd);
 it(op?'Mostrar '+a[2]:'Abrir '+a[2],()=>{sm7.classList.remove('open');openApp(a)});
 if(op)it('Fechar janela',()=>closeById(id));
 ctx.append(E('div','cs'));
 it(pn?'Desafixar este programa da barra de tarefas':'Fixar este programa na barra de tarefas',()=>{setPins(pn?p.filter(i=>i!==id):[...p,id]);render();buildList()});
 if(window.dskHas&&id!=='trash'&&a[6]!=='hid'){const on=window.dskHas(id);it(on?'Remover da área de trabalho':'Adicionar à área de trabalho',()=>on?window.dskRm(id):window.dskAdd(id))}
 ctx.hidden=false;ctx.style.left=Math.max(4,Math.min(innerWidth-ctx.offsetWidth-4,x))+'px';ctx.style.top=Math.max(4,Math.min(innerHeight-ctx.offsetHeight-4,y>innerHeight-120?y-ctx.offsetHeight:y))+'px'}
// ===== menu Iniciar =====
const sm7=E('div');sm7.id='sm7';
sm7.innerHTML='<div class="sml"><div class="smlist"></div><div class="smsr"><input type="text" placeholder="Pesquisar programas"></div></div><div class="smr"><div class="smu"><span class="fr"><img alt=""></span><b></b></div><div class="smk"></div><div class="smf"><button class="smoff">Sair</button></div></div>';
document.body.append(sm7);const smL=sm7.querySelector('.smlist'),smQ=sm7.querySelector('input');
function buildList(){const q=smQ.value.trim().toLowerCase(),p=getPins();smL.textContent='';
 APPS.filter(a=>a[6]!=='hid'&&(!q||a[2].toLowerCase().includes(q))).forEach(a=>{const d=E('div','smi'+(p.includes(a[0])?' pin':''),a[1]+'<span></span><i title="Fixado na barra de tarefas"></i>');d.querySelector('span').textContent=a[2];
  d.onclick=e=>{e.stopPropagation();sm7.classList.remove('open');openApp(a)};d.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();showCtx(a,e.clientX,e.clientY)};smL.append(d)});
 if(!smL.children.length)smL.append(E('div','smn','Nenhum resultado'))}
smQ.oninput=buildList;
const links=[[IMG(PNG.users),'Contatos',()=>openContacts()],[IMG(PNG.gear),'Configurações',()=>openG()],['<svg viewBox="0 0 16 16" style="background:radial-gradient(#5aa8ee,#1c5aa8);border-radius:4px">'+SPK.replace('#fff','#fff')+'<path d="M11 5.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>','Som',()=>openFly('vol')],[IMG(PNG.clock),'Data e hora',()=>openFly('cal')]];
const smK=sm7.querySelector('.smk');links.forEach(l=>{const d=E('div','smk1',l[0]+'<span>'+l[1]+'</span>');d.onclick=e=>{e.stopPropagation();sm7.classList.remove('open');setTimeout(l[2],60)};smK.append(d)});
sm7.querySelector('.smoff').onclick=()=>location.reload();sm7.onclick=e=>e.stopPropagation();
orb.onclick=e=>{e.stopPropagation();hideTp();ctx.hidden=true;closeFly();const o=sm7.classList.toggle('open');if(o){sm7.querySelector('.smu b').textContent=me.name||'Usuário';const im=sm7.querySelector('.smu img');if(im._s!==me.avatar){im._s=me.avatar;im.src=me.avatar}if(smQ.value){smQ.value='';buildList()}setTimeout(()=>smQ.focus(),50)}};
buildList();setTimeout(()=>{sm7.classList.add('warm');requestAnimationFrame(()=>requestAnimationFrame(()=>sm7.classList.remove('warm')))},1500);
document.addEventListener('click',()=>{sm7.classList.remove('open');ctx.hidden=true;closeFly()});
// ===== bandeja: telas, som, data e hora =====
const vbtn=E('div','tt1',SVOL);vbtn.title='Volume';const clk=E('div','tt1');clk.id='clk';const sdk=E('div');sdk.id='sdk';sdk.title='Mostrar a área de trabalho';
tray.append(vbtn,clk,sdk);
let sdMsn=false;sdk.onclick=e=>{e.stopPropagation();const open=APPS.filter(a=>a[0]!=='chat'&&W[a[0]].el);const vis=open.filter(a=>W[a[0]].el.style.display!=='none');
 if(vis.length||msnVisible()){sdMsn=msnVisible();vis.forEach(a=>minApp(W[a[0]],true));if(sdMsn)minMsn()}else{open.forEach(a=>{restoreWindow(W[a[0]])});if(sdMsn){sdMsn=false;restoreApp()}}};
const h24=()=>LS.h24!=='0',MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DIA=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const pad=n=>String(n).padStart(2,'0');
function tmStr(d,s){const h=d.getHours();let hh=h24()?pad(h):String(h%12||12);return hh+':'+pad(d.getMinutes())+(s?':'+pad(d.getSeconds()):'')+(h24()?'':(h<12?' AM':' PM'))}
function tick(){const d=new Date(),t=tmStr(d),da=pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear();const k=t+'|'+da;if(clk._k!==k){clk._k=k;clk.innerHTML='<span>'+t+'</span><span>'+da+'</span>'}
 if(fly.classList.contains('open')&&fly.dataset.k==='cal')calTick(d)}
const fly=E('div');fly.id='fly';fly.onclick=e=>e.stopPropagation();document.body.append(fly);
function closeFly(){fly.classList.remove('open');fly.dataset.k=''}
function openFly(k){hideTp();ctx.hidden=true;sm7.classList.remove('open');if(fly.dataset.k===k&&fly.classList.contains('open'))return closeFly();fly.dataset.k=k;fly.textContent='';fly.className='';(k==='vol'?buildVol:buildCal)();void fly.offsetWidth;fly.classList.add('open');fly.style.right=k==='vol'?'86px':'6px'}
vbtn.onclick=e=>{e.stopPropagation();openFly('vol')};clk.onclick=e=>{e.stopPropagation();openFly('cal')};
function buildVol(){fly.classList.add('vol');fly.innerHTML='<div class="fh">Volume</div><div class="fb"><div class="fr1"><span class="vpc">100%</span><input type="range" min="0" max="100" class="vs"></div><label><input type="checkbox" class="vm"> Mudo</label><label><input type="checkbox" class="vn"> Sons do MSN</label><button class="vcfg">Configurações de som…</button></div>';
 const s=fly.querySelector('.vs'),pc=fly.querySelector('.vpc'),m=fly.querySelector('.vm'),n=fly.querySelector('.vn');s.value=mvol();pc.textContent=s.value+'%';m.checked=mmut();n.checked=$('sndOn').checked;
 s.oninput=()=>{LS.mvol=s.value;pc.textContent=s.value+'%';if(mmut()&&+s.value>0){LS.mmute='0';m.checked=false}applyMaster()};
 m.onchange=()=>{LS.mmute=m.checked?'1':'0';applyMaster()};n.onchange=()=>{$('sndOn').checked=n.checked;$('sndOn').dispatchEvent(new Event('change',{bubbles:true}))};
 fly.querySelector('.vcfg').onclick=()=>{closeFly();openG('gp_s')}}
let cm=new Date();cm.setDate(1);
function buildCal(){fly.classList.add('cal');fly.innerHTML='<div class="fh"><span class="ft"></span><span class="fd"></span></div><div class="fb2"><div class="cal7"><div class="chd"><b class="cp">◀</b><span class="cmn"></span><b class="cn">▶</b></div><div class="cg"></div></div><div class="ck"><svg viewBox="0 0 100 100" width="118" height="118"><defs><radialGradient id="kf" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#bcd8f2"/></radialGradient></defs><circle cx="50" cy="50" r="47" fill="url(#kf)" stroke="#3b6ea8" stroke-width="2"/><g class="tk"></g><line class="hh" x1="50" y1="50" x2="50" y2="26" stroke="#123" stroke-width="3.5" stroke-linecap="round"/><line class="hm" x1="50" y1="50" x2="50" y2="14" stroke="#123" stroke-width="2.5" stroke-linecap="round"/><line class="hs" x1="50" y1="56" x2="50" y2="10" stroke="#d22" stroke-width="1.2"/><circle cx="50" cy="50" r="3" fill="#d22"/></svg></div></div><label class="f24"><input type="checkbox"> Formato de 24 horas</label>';
 const tk=fly.querySelector('.tk');for(let i=0;i<12;i++){const a=i*30*Math.PI/180;tk.innerHTML+='<line x1="'+(50+Math.sin(a)*40)+'" y1="'+(50-Math.cos(a)*40)+'" x2="'+(50+Math.sin(a)*44)+'" y2="'+(50-Math.cos(a)*44)+'" stroke="#245" stroke-width="2"/>'}
 cm=new Date();cm.setDate(1);fly.querySelector('.cp').onclick=()=>{cm.setMonth(cm.getMonth()-1);calGrid()};fly.querySelector('.cn').onclick=()=>{cm.setMonth(cm.getMonth()+1);calGrid()};fly.querySelector('.cmn').onclick=()=>{cm=new Date();cm.setDate(1);calGrid()};
 const f=fly.querySelector('.f24 input');f.checked=h24();f.onchange=()=>{LS.h24=f.checked?'1':'0';clk._k='';tick()};calGrid();calTick(new Date())}
function calGrid(){const g=fly.querySelector('.cg'),t=new Date();fly.querySelector('.cmn').textContent=MES[cm.getMonth()]+' de '+cm.getFullYear();g.textContent='';['Do','Se','Te','Qu','Qu','Se','Sá'].forEach(l=>g.append(E('i','dw',l)));
 const st=new Date(cm.getFullYear(),cm.getMonth(),1-cm.getDay());for(let i=0;i<42;i++){const d=new Date(st.getFullYear(),st.getMonth(),st.getDate()+i),e=E('i','dd'+(d.getMonth()!==cm.getMonth()?' ot':'')+(d.toDateString()===t.toDateString()?' td':''),String(d.getDate()));g.append(e)}}
function calTick(d){const q=s=>fly.querySelector(s);if(!q('.ft'))return;q('.ft').textContent=tmStr(d,true);q('.fd').textContent=DIA[d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()]+' de '+d.getFullYear();
 q('.hh').setAttribute('transform','rotate('+((d.getHours()%12)*30+d.getMinutes()/2)+' 50 50)');q('.hm').setAttribute('transform','rotate('+(d.getMinutes()*6+d.getSeconds()/10)+' 50 50)');q('.hs').setAttribute('transform','rotate('+d.getSeconds()*6+' 50 50)')}
setInterval(tick,1000);tick();applyMaster();render();
function tbarSync(){const fs=isFS()||$('app').classList.contains('focus')||!!document.fullscreenElement;document.documentElement.classList.toggle('fsmode',fs);if(fs){sm7.classList.remove('open');closeFly();ctx.hidden=true;hideTp()}}
addEventListener('resize',tbarSync);document.addEventListener('fullscreenchange',tbarSync);new MutationObserver(tbarSync).observe($('app'),{attributes:true,attributeFilter:['class']});tbarSync();
addEventListener('keydown',e=>{if(e.key==='Escape'){sm7.classList.remove('open');closeFly();ctx.hidden=true}});

function calc(b){b.style.cssText+=';padding:0;gap:0;justify-content:flex-start;align-items:stretch';
const mn=E('div','gmn','<span>Ver</span><span>Editar</span><span>Ajuda</span>'),d=E('div','c7'),s=E('div','c7d'),t=E('span','','0'),me=E('i','c7m');s.append(me,t);d.append(s);
let v='0',a=0,op='',nw=1,m=0;const F={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>x/y},R=x=>String(+x.toPrecision(12)),eq=()=>{if(op){const r=F[op](a,+v);v=isFinite(r)?R(r):'Divisão inválida'}op=''};
const press=k=>{if(/inválid/.test(v)&&k!=='C'&&k!=='CE')return;
 if(/^\d$/.test(k)){v=nw||v==='0'?k:v+k;nw=0}else if(k==='.'){if(nw){v='0.';nw=0}else if(!v.includes('.'))v+='.'}
 else if('+-*/'.includes(k)){if(op&&!nw)eq();a=+v;op=k;nw=1}else if(k==='='){eq();nw=1}
 else if(k==='C'){v='0';a=0;op='';nw=1}else if(k==='CE'){v='0';nw=1}else if(k==='←'){if(!nw)v=v.length>1?v.slice(0,-1):'0';if(v==='-')v='0'}
 else if(k==='±')v=R(-v);else if(k==='√'){v=R(Math.sqrt(+v));if(v==='NaN')v='Entrada inválida'}else if(k==='1/x'){v=isFinite(1/+v)?R(1/+v):'Divisão inválida'}else if(k==='%')v=R(a*+v/100);
 else if(k==='MC')m=0;else if(k==='MR'){v=R(m);nw=1}else if(k==='MS'){m=+v;nw=1}else if(k==='M+'){m+=+v;nw=1}else if(k==='M-'){m-=+v;nw=1}
 me.textContent=m?'M':'';t.textContent=v.replace('.',',')};
'MC MR MS M+ M- ← CE C ± √ 7 8 9 / % 4 5 6 * 1/x 1 2 3 - = 0 . +'.split(' ').forEach(k=>{const x=E('button','',k==='/'?'÷':k==='*'?'×':k);if(k==='=')x.style.gridRow='span 2';if(k==='0')x.style.gridColumn='span 2';x.onclick=()=>press(k);d.append(x)});b.append(mn,d)}
function note(b,w){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(!$('nstyle')){const s=E('style');s.id='nstyle';s.textContent=`.nw{display:flex;flex-direction:column;flex:1;min-height:0;width:100%;font:12px "Segoe UI",Tahoma,sans-serif;color:#000}.ntb{display:flex;gap:2px;padding:3px 6px 0;background:#dfe7f2;flex:none}.ntb span{padding:3px 12px;border:1px solid transparent;border-bottom:0;border-radius:3px 3px 0 0;cursor:default}.ntb span:hover{background:#eef4fb}.ntb .on{background:#fafcff;border-color:#b9c4d2}.nrb{display:flex;flex-wrap:wrap;align-items:center;gap:3px;padding:5px 6px;background:linear-gradient(#fafcff,#e9eff7);border-bottom:1px solid #b9c4d2;flex:none;min-height:34px}.nbt{position:relative;min-width:26px;height:24px;padding:0 6px;border:1px solid transparent;border-radius:3px;background:none;font:12px "Segoe UI",sans-serif;cursor:default;color:#000;display:inline-flex;align-items:center;justify-content:center}.nbt:hover{background:linear-gradient(#f3faff,#cde9fb);border-color:#9fd0f0}.nbt.on{background:#bfe0f7;border-color:#74b6e4}.nbt input[type=color]{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.nsl{height:24px;font:12px "Segoe UI",sans-serif;border:1px solid #aab7c8;border-radius:3px;max-width:120px}.nsp{width:1px;height:20px;background:#b9c4d2;margin:0 3px}.nfi{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:3px 6px;background:#f3f6fb;border-bottom:1px solid #b9c4d2;flex:none}.nfi[hidden]{display:none}.nfi input{height:22px;border:1px solid #aab7c8;border-radius:3px;padding:0 5px;width:130px}.nsc{flex:1;overflow:auto;background:#a9b4c4;padding:18px}.npg{background:#fff;box-shadow:0 2px 10px #0006;box-sizing:border-box;display:flex;flex-direction:column;color:#000;margin:0 auto}.ned{flex:1;outline:0;font:11pt Calibri,"Segoe UI",sans-serif;line-height:1.15;overflow-wrap:anywhere}.ned table{border-collapse:collapse}.ned td,.ned th{border:1px solid #666;padding:4px;min-width:30px}.ned blockquote{border-left:3px solid #9ab;margin:8px 0 8px 12px;padding-left:10px;color:#456}.ned pre{background:#f3f3f3;padding:6px;font:10pt Consolas,monospace}.ned h1{font:bold 16pt Calibri,sans-serif;color:#2f5496;margin:12pt 0 0}.ned h2{font:bold 13pt Calibri,sans-serif;color:#2f5496;margin:10pt 0 0}.ned h3{font:bold 12pt Calibri,sans-serif;color:#1f3763;margin:8pt 0 0}.ned img{max-width:100%}.nhd,.nft{outline:0;font:9pt Calibri,sans-serif;color:#667;min-height:16px}.nhd{border-bottom:1px dashed #ccd}.nft{border-top:1px dashed #ccd}.nhd:empty:before{content:'Cabeçalho';color:#bbc}.nft:empty:before{content:'Rodapé';color:#bbc}.nst{display:flex;gap:16px;padding:2px 10px;background:#dfe7f2;border-top:1px solid #b9c4d2;font-size:11px;flex:none}.nov{position:absolute;inset:0;background:#0005;display:flex;align-items:center;justify-content:center;z-index:5}.nov .bx{background:#f4f7fb;border:1px solid #6a89ab;border-radius:5px;padding:10px;min-width:260px;max-height:80%;overflow:auto}.nov .nbt{display:flex;width:100%;justify-content:flex-start;height:26px}`;document.head.append(s)}
b.style.cssText+=';padding:0;gap:0;align-items:stretch;justify-content:flex-start;background:#e8ecf2;overflow:hidden';
const R=E('div','nw'),T=E('div','ntb'),RB=E('div','nrb'),FI=E('div','nfi'),SC=E('div','nsc'),PG=E('div','npg'),HD=E('div','nhd'),ED=E('div','ned'),FT=E('div','nft'),ST=E('div','nst'),sW=E('span'),sC=E('span'),sP=E('span');
HD.contentEditable=FT.contentEditable=ED.contentEditable=true;ED.spellcheck=true;FI.hidden=true;
PG.append(HD,ED,FT);SC.append(PG);ST.append(sW,sC,sP);R.append(T,RB,FI,SC,ST);b.append(R);
const pgs={a4:[794,1123],lt:[816,1056]},tg=[],P={};let sz='a4',ori=0,mg=96,name='Documento.html',saved=0,sv=0,sr=null;
const lay=()=>{let[x,y]=pgs[sz];if(ori)[x,y]=[y,x];PG.style.width=x+'px';PG.style.minHeight=y+'px';PG.style.padding=Math.round(mg*.7)+'px '+mg+'px'};
const sg=()=>getSelection(),rs=()=>{ED.focus();if(sr){const s=sg();s.removeAllRanges();s.addRange(sr)}};
const upd=()=>{const t=ED.innerText.trim(),n=t?t.split(/\s+/).length:0;sW.textContent='Palavras: '+n;sC.textContent='Caracteres: '+t.length;sP.textContent='Páginas: '+Math.max(1,Math.ceil(ED.scrollHeight/((ori?pgs[sz][0]:pgs[sz][1])-mg*1.4)));clearTimeout(sv);sv=setTimeout(()=>{LS.notedoc=ED.innerHTML;LS.notehd=HD.innerHTML;LS.noteft=FT.innerHTML},400)};
const X=(c,v)=>{rs();document.execCommand('styleWithCSS',false,true);document.execCommand(c,false,v);upd()};
const refresh=()=>tg.forEach(([x,c])=>{let on=0;try{on=document.queryCommandState(c)}catch(e){}x.classList.toggle('on',!!on)});
const onSel=()=>{const s=sg();if(s.rangeCount&&PG.contains(s.anchorNode)){sr=s.getRangeAt(0).cloneRange();refresh()}};document.addEventListener('selectionchange',onSel);
const bt=(h,t,f,c)=>{const x=E('button','nbt',h);x.title=t;x.onmousedown=e=>e.preventDefault();x.onclick=f;if(c)tg.push([x,c]);return x};
const sl=(t,o,f)=>{const s=E('select','nsl');s.title=t;s.innerHTML='<option value="">'+t+'</option>'+o.map(a=>'<option value="'+esc(a[0])+'">'+esc(a[1])+'</option>').join('');s.onchange=()=>{const v=s.value;s.value='';if(v!==''){rs();f(v)}};return s};
const co=(h,t,f,v)=>{const l=E('label','nbt',h),i=E('input');i.type='color';i.value=v;l.title=t;i.oninput=()=>l.style.boxShadow='inset 0 -3px '+i.value;i.onchange=()=>{rs();f(i.value)};l.append(i);return l};
const sp=()=>E('i','nsp');
const blk=f=>{rs();const s=sg();if(!s.rangeCount)return;const r=s.getRangeAt(0);let a=[...ED.querySelectorAll('p,div,h1,h2,h3,li,blockquote,pre,td')].filter(e=>r.intersectsNode(e)&&!e.querySelector('p,div,h1,h2,h3,li,blockquote,pre'));if(!a.length)a=[ED];a.forEach(f);upd()};
const fs=v=>{X('fontSize',7);ED.querySelectorAll('font[size="7"],span[style*="xxx-large"]').forEach(f=>{f.removeAttribute('size');f.style.fontSize=v+'pt'});upd()};
const fq=E('input'),fr=E('input');fq.placeholder='Localizar';fr.placeholder='Substituir por';
const img=E('input');img.type='file';img.accept='image/*';img.hidden=true;img.onchange=()=>{const f=img.files[0];if(f)putImg(f);img.value=''};
const putImg=f=>{const r=new FileReader();r.onload=()=>X('insertImage',r.result);r.readAsDataURL(f)};
const op=E('input');op.type='file';op.accept='.txt,.md,.log,.csv,.json,.xml,.rtf,.html,.htm,.doc,.docx,.odt,text/*';op.hidden=true;op.onchange=()=>{const f=op.files[0];if(f)load(f,f.name);op.value=''};
const tc=f=>{rs();const s=sg();let n=s.anchorNode;n=n&&(n.nodeType===1?n:n.parentNode);const c=n&&n.closest&&n.closest('td,th');if(!c||!ED.contains(c))return toast('Clique dentro de uma tabela.');f(c,c.parentNode,c.closest('table'),c.cellIndex);upd()};
const fonts=['Arial','Calibri','Cambria','Comic Sans MS','Consolas','Courier New','Georgia','Impact','Tahoma','Times New Roman','Trebuchet MS','Verdana'].map(f=>[f,f]);
const sizes=[8,9,10,11,12,14,16,18,20,24,28,32,36,48,72].map(s=>[s,s+' pt']);
const base=()=>name.replace(/\.[^.]+$/,'');
const full=()=>'<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(base())+'</title><style>body{font:11pt Calibri,Arial,sans-serif;line-height:1.15;margin:'+(mg/96*2.54).toFixed(1)+'cm}table{border-collapse:collapse}td,th{border:1px solid #666;padding:4px}img{max-width:100%}blockquote{border-left:3px solid #9ab;padding-left:10px;color:#456}@page{size:'+(sz==='a4'?'A4':'Letter')+(ori?' landscape':'')+'}</style></head><body>'+(HD.textContent.trim()?'<div style="color:#667;font-size:9pt;border-bottom:1px solid #ccd">'+HD.innerHTML+'</div>':'')+ED.innerHTML+(FT.textContent.trim()?'<div style="color:#667;font-size:9pt;border-top:1px solid #ccd">'+FT.innerHTML+'</div>':'')+'</body></html>';
const dlf=(n,txt,type)=>{const a=E('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const dl=k=>k==='txt'?dlf(base()+'.txt',ED.innerText,'text/plain'):k==='doc'?dlf(base()+'.doc','\ufeff'+full(),'application/msword'):dlf(base()+'.html',full(),'text/html');
const prt=()=>{const f=E('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';document.body.append(f);f.contentDocument.open();f.contentDocument.write(full());f.contentDocument.close();setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),2000)},300)};
const save=async()=>{if(!saved){const n=prompt('Nome do arquivo (salvo em Documentos):',base()+'.html');if(!n)return;name=/\.\w+$/.test(n)?n:n+'.html';saved=1}const f=new File([/\.txt$/i.test(name)?ED.innerText:full()],name,{type:/\.txt$/i.test(name)?'text/plain':'text/html'});await fsReady;const o=FSD.a.find(i=>i.p==='docs'&&i.n===name&&!i.x&&i.k==='f');if(o){o.d=f;o.s=f.size;o.t=Date.now()}else FSD.a.push({id:fid(),p:'docs',n:name,k:'f',d:f,s:f.size,t:Date.now(),x:0});fsSave();fsChg();toast('Salvo em Documentos: '+name)};
const setDoc=(h,hd,ft)=>{ED.innerHTML=h||'<p><br></p>';HD.innerHTML=hd||'';FT.innerHTML=ft||'';upd()};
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

// ===== v4: sons Aero dos jogos, menus, dificuldade, configuracoes separadas, ordem da barra =====
const GAMES=new Set(['snake','dama','xad','sol']),GDFN=['','Fácil','Médio','Difícil'];
function gdf(k){const v=+LS['gd_'+k];if(v>=1&&v<=3)return v;const q=+LS.gdf;return q>=1&&q<=3?q:2}
let GAC=null;
function gS(k){if(LS.gsnd==='0')return;try{GAC=GAC||new AudioContext();if(GAC.state==='suspended')GAC.resume();
 const A=GAC,T=(f,t0,d,v)=>{const n=A.currentTime+t0;[[1,1],[2.76,.28],[5.4,.1]].forEach(([m,a])=>{const o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime((v||.2)*a,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+d/Math.pow(m,.3));o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+d+.05)})},
 Bb=(f0,f1,t0,d,v)=>{const n=A.currentTime+t0,o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d*.8);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.18,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+d+.03)};
 switch(k){
 case 'open':[784,988,1175].forEach((f,i)=>T(f,i*.11,.4,.22));T(1568,.33,.9,.18);break;
 case 'start':T(880,0,.25,.16);T(1319,.1,.5,.16);break;
 case 'sel':T(1568,0,.16,.1);break;
 case 'move':T(1047,0,.2,.13);T(1319,.06,.3,.1);break;
 case 'cap':Bb(420,1100,0,.14,.2);T(1760,.06,.35,.13);break;
 case 'eat':Bb(500,1300,0,.12,.2);T(1976,.05,.25,.1);break;
 case 'found':T(1319,0,.2,.14);T(1760,.09,.4,.14);break;
 case 'flip':Bb(300,800,0,.08,.14);break;
 case 'undo':Bb(1000,380,0,.16,.16);break;
 case 'err':T(330,0,.2,.1);break;
 case 'win':[659,784,988,1319,1568].forEach((f,i)=>T(f,i*.1,.5,.18));T(2093,.55,1.1,.16);break;
 case 'over':T(1175,0,.25,.16);T(880,.12,.25,.16);T(659,.24,.6,.16);break}}catch(e){}}
let GM=null;
function gmClose(){if(GM){GM._a.classList.remove('gopen');GM.remove();GM=null}}
function gmenu(a,items){gmClose();const m=document.createElement('div');m.className='gdd';items.forEach(it=>{if(!it){const x=document.createElement('div');x.className='gds';m.append(x);return}const d=document.createElement('div');d.className='gdi'+(it[3]===false?' dis':'');const i=document.createElement('i');i.textContent=it[2]?'✔':'';const sp=document.createElement('span');sp.textContent=it[0];d.append(i,sp);if(it[3]!==false)d.onclick=e=>{e.stopPropagation();gmClose();it[1]()};m.append(d)});document.body.append(m);const r=a.getBoundingClientRect();m.style.left=Math.max(4,Math.min(r.left,innerWidth-m.offsetWidth-4))+'px';m.style.top=r.bottom+'px';m._a=a;a.classList.add('gopen');GM=m}
document.addEventListener('pointerdown',e=>{if(GM&&!e.target.closest('.gdd')&&!e.target.closest('.gmn span'))gmClose()},true);
function gbar(key,o){const mn=E('div','gmn');const mk=(t,fn)=>{const s=E('span','',t);s.onclick=e=>{e.stopPropagation();if(GM&&GM._a===s)return gmClose();gmenu(s,fn())};s.onmouseenter=()=>{if(GM&&GM._a!==s)gmenu(s,fn())};mn.append(s)};
 mk('Jogo',o.game);mk('Dificuldade',()=>[1,2,3].map(v=>[GDFN[v],()=>{LS['gd_'+key]=String(v);o.onDiff(v)},gdf(key)===v]));if(o.help)mk('Ajuda',()=>[['Como jogar',()=>toast(o.help)]]);return mn}
// reorganizar apps da barra de tarefas (arrastar)
function tbDrag(t){t.onpointerdown=e=>{if(e.button!==0)return;const sx=e.clientX;let on=0,shift=0,cur=0;
 const mv=ev=>{const dx=ev.clientX-sx;if(!on){if(Math.abs(dx)<7)return;on=1;window._tbd=1;hideTp();t.classList.add('drag');try{t.setPointerCapture(e.pointerId)}catch(_){}}
  cur=dx-shift;t.style.transform='translateX('+cur+'px)';
  const sibs=[...mid.children].filter(x=>x!==t),r=t.getBoundingClientRect(),c=r.left+r.width/2;
  let idx=sibs.findIndex(q=>{const g=q.getBoundingClientRect();return c<g.left+g.width/2});if(idx<0)idx=sibs.length;
  if(idx!==[...mid.children].indexOf(t)){const n0=t.getBoundingClientRect().left-cur;mid.insertBefore(t,sibs[idx]||null);const n1=t.getBoundingClientRect().left-cur;shift+=n1-n0;cur=dx-shift;t.style.transform='translateX('+cur+'px)'}},
 up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!on)return;
  const ids=[...mid.children].map(x=>x.dataset.id),prev=ordApps().map(a=>a[0]);LS.tbo=JSON.stringify([...ids,...prev.filter(i=>!ids.includes(i))]);
  t.style.transition='transform .16s';t.style.transform='';t.classList.remove('drag');t._dd=1;setTimeout(()=>t._dd=0,80);setTimeout(()=>{t.style.transition='';window._tbd=0;render()},180)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}}
// abas das janelas de configuracao (cada janela tem as suas)
document.querySelectorAll('.stabs').forEach(bar=>{const box=bar.parentNode;bar.querySelectorAll('.stab').forEach(t=>t.onclick=()=>{bar.querySelectorAll('.stab').forEach(x=>x.classList.toggle('on',x===t));box.querySelectorAll('.spn').forEach(p=>p.classList.toggle('on',p.id===t.dataset.p))})});
function gtab(id){const t=document.querySelector('#gsw .stab[data-p="'+id+'"]');t&&t.click()}
function gsync(){const v=mvol();$('g_vol').value=v;$('g_vp').textContent=v+'%';$('g_mut').checked=mmut();$('g_gsnd').checked=LS.gsnd!=='0';$('g_scs').checked=LS.scsnd!=='0';$('g_gdf').value=String((+LS.gdf>=1&&+LS.gdf<=3)?+LS.gdf:2)}
function openG(tab){$('setm').hidden=true;gsync();$('gsetm').hidden=false;if(tab)gtab(tab)}
$('gscl').onclick=()=>$('gsetm').hidden=true;$('gsetm').onclick=e=>{if(e.target===$('gsetm'))$('gsetm').hidden=true};
$('g_vol').oninput=e=>{LS.mvol=e.target.value;$('g_vp').textContent=e.target.value+'%';if(mmut()&&+e.target.value>0){LS.mmute='0';$('g_mut').checked=false}applyMaster()};
$('g_mut').onchange=e=>{LS.mmute=e.target.checked?'1':'0';applyMaster()};
$('g_gsnd').onchange=e=>{LS.gsnd=e.target.checked?'1':'0';if(e.target.checked)gS('open')};
$('g_scs').onchange=e=>{LS.scsnd=e.target.checked?'1':'0'};
$('g_gdf').onchange=e=>{LS.gdf=e.target.value;['snake','dama','xad','sol'].forEach(k=>{try{delete LS['gd_'+k]}catch(_){}})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('gsetm').hidden=true;gmClose()}});
// configuracoes do MSN
{const _sb=$('setBtn').onclick;$('setBtn').onclick=e=>{_sb(e);$('rm_cur').textContent=room;$('rm_new').value=''}}
{const F=$('mf_f'),S=$('mf_s'),B=$('mf_b'),I=$('mf_i'),C=$('mf_c'),PV=$('mf_pv'),Tm=$('mf_t');
 FONTS.forEach(f=>{const o=document.createElement('option');o.value=o.textContent=f;F.append(o)});
 let cur=(()=>{try{return JSON.parse(LS.mf||'null')||{}}catch(e){return{}}})();
 F.value=FONTS.includes(cur.f)?cur.f:'Segoe UI';S.value=String(cur.s||13);B.checked=!!cur.b;I.checked=!!cur.i;C.value=/^#[0-9a-f]{6}$/i.test(cur.c||'')?cur.c:'#000000';
 const pv=()=>{PV.removeAttribute('style');fontSty(PV,{f:F.value,s:+S.value,c:cur.c||'',b:B.checked,i:I.checked})};
 const sv=()=>{LS.mf=JSON.stringify({f:F.value,s:+S.value,c:cur.c||'',b:B.checked?1:0,i:I.checked?1:0});pv()};
 [F,S,B,I].forEach(e=>e.onchange=sv);C.oninput=()=>{cur.c=C.value;sv()};
 $('mf_rst').onclick=()=>{delete LS.mf;cur={};F.value='Segoe UI';S.value='13';B.checked=I.checked=false;C.value='#000000';pv()};
 pv();Tm.checked=LS.mts!=='0';$('msgs').classList.toggle('nots',!Tm.checked);Tm.onchange=()=>{LS.mts=Tm.checked?'1':'0';$('msgs').classList.toggle('nots',!Tm.checked)}}
// sair da sala / ir para outra
function Gleave(r){try{if(r){LS.r=r;sessionStorage.autogo='1'}else{LS.r='';sessionStorage.removeItem('autogo')}}catch(e){}try{peer&&peer.destroy()}catch(e){}setTimeout(()=>location.reload(),150)}
$('leaveRoom').onclick=$('rm_out').onclick=()=>{if(confirm('Sair da sala "'+room+'"?'))Gleave('')};
$('rm_go').onclick=()=>{const r=($('rm_new').value||'').trim().toLowerCase().replace(/\W/g,'');if(!r)return toast('Digite o nome da sala.');if(r===room)return toast('Você já está nessa sala.');Gleave(r)};
$('rm_new').onkeydown=e=>{if(e.key==='Enter')$('rm_go').click()};
if(sessionStorage.autogo&&ACC){sessionStorage.removeItem('autogo');let n=0;const iv=setInterval(()=>{n++;if(typeof Peer!=='undefined'||n>40){clearInterval(iv);if(!$('login').hidden)$('go').click()}},250)}
// ===== contatos: janela, dica ao passar o mouse e perfil flutuante =====
$('chatBtn').onclick=()=>openChat();
const CAPP=APPS.find(a=>a[0]==='contacts');
function openContacts(){if(!MYTAG)return toast('Entre em uma conta para ver seus contatos.');openApp(CAPP)}
const ftip=E('div');ftip.id='ftip';document.body.append(ftip);let ftT;
function hideFTip(){clearTimeout(ftT);ftip.classList.remove('show')}
function showFTip(tag,el){const f=fget(tag);if(!f)return;const i=finfo(f);ftip.textContent='';
 const mk=(c,t)=>{const e=E('div',c);if(t!=null)e.textContent=t;return e};
 const top=mk('ftt'),fr=E('span','fr '+(i.on?stc(i.p.stat):'s-off')),im=E('img','av');im.src=i.avatar||DEF;fr.append(im);
 const nb=mk('ftn'),n1=mk('ftb',i.alias);n1.style.color=okNC(i.p.nc)||'';nb.append(n1,mk('fts','#'+i.tag+(i.real&&i.real!==i.alias?' · '+i.real:'')));top.append(fr,nb);ftip.append(top);
 ftip.append(mk('ftl',(i.on?STL[SK(i.p.stat)]:'Offline')+(i.on&&i.p.st?' — '+i.p.st:'')));
 if(i.on&&i.p.mu)ftip.append(mk('ftm','♫ '+i.p.mu));
 if(i.p.bio)ftip.append(mk('ftbio',i.p.bio.length>140?i.p.bio.slice(0,140)+'…':i.p.bio));
 ftip.append(mk('ftf',i.on?'Clique para ver o perfil completo':'Visto por último: '+fAgo(i.ls)+' · clique para ver o perfil'));
 const r=el.getBoundingClientRect();let x=r.right+8;if(x+ftip.offsetWidth>innerWidth-8)x=r.left-ftip.offsetWidth-8;if(x<8)x=Math.max(8,Math.min(r.left,innerWidth-ftip.offsetWidth-8));
 let y=r.top;if(y+ftip.offsetHeight>innerHeight-8)y=innerHeight-ftip.offsetHeight-8;ftip.style.left=x+'px';ftip.style.top=Math.max(8,y)+'px';
 clearTimeout(ftT);ftT=setTimeout(()=>ftip.classList.add('show'),120)}
let FM=null;function fmClose(){if(FM){FM.remove();FM=null}}
function fMenu(x,y,tag){fmClose();const m=E('div','gdd');
 const it=(t,fn)=>{const d=E('div','gdi','<i></i>'),sp=E('span');sp.textContent=t;d.append(sp);d.onclick=e=>{e.stopPropagation();fmClose();fn()};m.append(d)};
 it('👤 Ver perfil',()=>openFriendWin(tag));it('✏ Renomear',()=>renFriend(tag));it('📋 Copiar #',()=>copyTag(tag));it('🗑 Remover contato',()=>delFriend(tag));
 document.body.append(m);m.style.left=Math.max(4,Math.min(x,innerWidth-m.offsetWidth-4))+'px';m.style.top=Math.max(4,Math.min(y,innerHeight-m.offsetHeight-4))+'px';FM=m}
document.addEventListener('pointerdown',e=>{if(FM&&!e.target.closest('.gdd'))fmClose()},true);
function contactsWin(b,w){
 b.style.cssText+=';padding:0;gap:0;justify-content:flex-start;align-items:stretch;background:#e8f1fa';
 const hd=E('div','cwh'),m1=E('div','cwme'),mb=E('b'),cp=E('button'),sr=E('div','cwsr'),inp=E('input'),ad=E('button','green'),gr=E('div','cwg'),ft=E('div','cws');
 m1.append(document.createTextNode('Sua #: '));mb.textContent='#'+MYTAG;cp.type='button';cp.textContent='📋 Copiar';cp.style.cssText='padding:1px 8px;font-size:11px';cp.onclick=()=>copyTag(MYTAG);m1.append(mb,cp);
 inp.type='text';inp.placeholder='Pesquisar contatos...';inp.oninput=()=>cwr();
 ad.type='button';ad.innerHTML='<svg class="pls" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="plg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ffc0"/><stop offset=".5" stop-color="#7fdc52"/><stop offset=".51" stop-color="#36a824"/><stop offset="1" stop-color="#5fcf3c"/></linearGradient></defs><path d="M6 1.5h4v4.5h4.5v4H10v4.5H6V10H1.5V6H6z" fill="url(#plg)" stroke="#24731a" stroke-width="1" stroke-linejoin="round"/><path d="M6.8 2.4h2.4v4.4h4.4" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-linecap="round"/></svg>Adicionar';ad.onclick=()=>openAdd();sr.append(inp,ad);hd.append(m1,sr);
 const tile=x=>{const i=x.i,t=E('div','cwt'+(i.on?'':' off'));
  const fr=E('span','fr big '+(i.on?stc(i.p.stat):'s-off')),im=E('img','av');im.src=i.avatar||DEF;fr.append(im);
  const nm=E('b');nm.textContent=i.alias;nm.style.color=okNC(i.p.nc)||'';const sm=E('small');sm.textContent=i.on?(i.p.st||STL[SK(i.p.stat)]):'Offline';
  t.append(fr,nm,sm);t.onmouseenter=()=>showFTip(i.tag,t);t.onmouseleave=hideFTip;
  t.onclick=()=>{hideFTip();openFriendWin(i.tag)};t.oncontextmenu=e=>{e.preventDefault();hideFTip();fMenu(e.clientX,e.clientY,i.tag)};return t};
 function cwr(){hideFTip();const q=inp.value.trim().toLowerCase();gr.textContent='';
  const L=FRL.map(f=>({f,i:finfo(f)})).filter(x=>!q||x.i.alias.toLowerCase().includes(q)||x.f.t.includes(q)||x.i.real.toLowerCase().includes(q)).sort((a,c)=>a.i.alias.localeCompare(c.i.alias));
  if(!FRL.length){const e=E('div','fhint');e.textContent='Você ainda não tem contatos. Clique em ➕ Adicionar e digite a # do amigo, por exemplo:  #AeroChat';gr.append(e)}
  else if(!L.length){const e=E('div','fhint');e.textContent='Nenhum contato encontrado.';gr.append(e)}
  [['Online',L.filter(x=>x.i.on)],['Offline',L.filter(x=>!x.i.on)]].forEach(([n,a])=>{if(!a.length)return;const h=E('div','cwgh');h.textContent=n+' ('+a.length+')';const g=E('div','cwgrid');a.forEach(x=>g.append(tile(x)));gr.append(h,g)});
  ft.textContent=FRL.length+' contato'+(FRL.length===1?'':'s')+' · '+FRL.filter(f=>finfo(f).on).length+' online'}
 b.append(hd,gr,ft);window._cwr=cwr;w.stop=()=>{if(window._cwr===cwr)window._cwr=null;hideFTip()};cwr();presPoll()}
const FW={};
function fwFill(el,tag){const f=fget(tag);if(!f){el.remove();delete FW[tag];return}const i=finfo(f),p=i.p,bd=el.querySelector('.fwb');
 el.querySelector('.fwt').textContent='Perfil de '+i.alias;
 const mk=(t,c,x)=>{const e=E(t,c);if(x!=null)e.textContent=x;return e};bd.textContent='';
 const bn=mk('div','fwbn');bn.style.background=bgOf(p.color,p.sc);if(i.banner){const im=E('img');im.src=i.banner;bn.append(im)}
 const hd=mk('div','fwhd'),fr=E('span','fr big '+(i.on?stc(p.stat):'s-off')),av=E('img','av');av.src=i.avatar||DEF;fr.append(av);
 const h=mk('h2','',i.alias);h.style.color=okNC(p.nc)||'';hd.append(fr,h);
 if(i.real&&i.real!==i.alias)hd.append(mk('div','fwsub','Nome no perfil: '+i.real));
 const tg=mk('div','fwtag');tg.append(mk('b','','#'+i.tag));const cb=mk('button','','📋');cb.type='button';cb.title='Copiar #';cb.style.cssText='padding:0 7px;font-size:11px';cb.onclick=()=>copyTag(i.tag);tg.append(cb);hd.append(tg);
 const st=mk('div','fwst');st.append(E('i','orb o-'+(i.on?SBASE[SK(p.stat)]:'off')),mk('span','',(i.on?STL[SK(p.stat)]:'Offline')+(i.on&&p.st?' — '+p.st:'')));hd.append(st);
 if(i.on&&p.mu)hd.append(mk('div','fwmu','♫ '+p.mu));
 const s1=mk('div','fwsec');s1.append(mk('h4','','Sobre'),mk('div','fwbio',p.bio||'Sem descrição.'));
 const s2=mk('div','fwsec'),g=mk('div','fwgrid');s2.append(mk('h4','','Informações'));
 [['Situação',i.on?'Online agora':'Offline'],[i.on?'Visto':'Visto por último',i.on?'agora':fAgo(i.ls)],['Contato desde',i.ad?new Date(i.ad).toLocaleDateString('pt-BR'):'—']].forEach(([a,c])=>g.append(mk('span','',a),mk('span','',c)));s2.append(g);
 const ac=mk('div','fwact'),rb=mk('button','','✏ Renomear'),db=mk('button','red','🗑 Remover');rb.type=db.type='button';rb.onclick=()=>renFriend(tag);db.onclick=()=>delFriend(tag);ac.append(rb,db);
 bd.append(bn,hd,s1,s2,ac)}
function openFriendWin(tag){const f=fget(tag);if(!f)return;let el=FW[tag];
 if(el&&el.isConnected){el.style.zIndex=++z;pop(el);fwFill(el,tag);presFull(tag);return}
 el=E('div','xw fw wopen');const n=Object.keys(FW).length;
 el.style.cssText+=`left:${Math.max(4,Math.min(innerWidth-380,170+n*26))}px;top:${Math.max(4,50+n*26)}px;width:360px;height:${Math.min(540,innerHeight-90)}px`;
 el.innerHTML='<div class="tb"><span><span class="fwi">'+IMG(PNG.users)+'</span><span class="fwt"></span></span><i class="wb"><u class="x"></u></i></div><div class="xb fwb"></div>';
 FW[tag]=el;el.onpointerdown=()=>el.style.zIndex=++z;
 el.querySelector('.wb u').onclick=()=>{el.classList.add('wcls');setTimeout(()=>el.remove(),170);if(FW[tag]===el)delete FW[tag]};
 el.querySelector('.tb').onpointerdown=e=>{if(e.target.closest('.wb'))return;let _p=0,_ev;const dx=e.clientX-el.offsetLeft,dy=e.clientY-el.offsetTop,mv=ev=>{_ev=ev;if(_p)return;_p=requestAnimationFrame(()=>{_p=0;el.style.left=_ev.clientX-dx+'px';el.style.top=Math.max(0,Math.min(_ev.clientY-dy,innerHeight-80))+'px'})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 document.body.append(el);el.style.zIndex=++z;fwFill(el,tag);presFull(tag);setTimeout(()=>el.classList.remove('wopen'),300)}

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
const isLibraryVideo=i=>i.k==='f'&&i.d&&(/^video\//.test(i.d.type||'')||/\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(i.n));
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

const APPH={},isAud=i=>i.k==='f'&&i.d&&!i.x&&(/^audio\//.test(i.d.type||'')||/\.(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/i.test(i.n));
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
  <div class="media-library"><nav></nav><div class="media-results"></div></div>
  <div class="media-display"><div class="media-visual"><span class="media-note" aria-hidden="true">♪</span><img alt="Capa do álbum" hidden></div>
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
   if(!r.video)readMusicTags(item.d).then(tags=>{if(records.get(item.id)!==r||closed)return;r.tags=tags;requestDraw()}).catch(()=>{});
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
  q('.media-now b').textContent=r?getTitle(r):'Nenhuma faixa';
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
 function playTrack(id){
  const r=records.get(id);if(!r)return;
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
 const actions={
  back:()=>{historyIndex--;draw()},forward:()=>{historyIndex++;draw()},
  organize:button=>menu(button,[['Importar música e vídeos…',()=>files.click()],['Exportar fila (.m3u)',exportQueue]]),
  stream:button=>menu(button,[['Abrir Jukebox Party',showParty],['Compartilhar faixa atual',()=>{const r=records.get(current);if(r)partyOfferTrack(r.item);else toast('Selecione uma faixa.')}]]),
  playlists:button=>menu(button,[['Criar playlist…',()=>createList()],['Salvar fila como playlist…',()=>createList(queue)],['Mostrar playlists',()=>navigate('lists')]]),
  queue:()=>{queueOpen=!queueOpen;shell.classList.toggle('queue-open',queueOpen)},
  compact:()=>setMode(mode==='library'?'compact':'library'),
  clear:()=>{queue.length=0;drawQueue()},shuffle:button=>{shuffle=!shuffle;button.classList.toggle('on',shuffle)},
  repeat:button=>{repeat=!repeat;button.classList.toggle('on',repeat)},
  stop:()=>{media.pause();if(media.readyState)media.currentTime=0},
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
// ===== calendario (estilo Windows Live Mail) =====
function calApp(b,w){b.style.cssText+=';padding:0;gap:0;align-items:stretch;justify-content:flex-start;background:#fff;position:relative';
 let ev=[];try{ev=JSON.parse(LS.calev||'[]')}catch(e){}if(!Array.isArray(ev))ev=[];
 let vw='m',cu=new Date(),sd=new Date(),vis=true,se=null;cu.setHours(0,0,0,0);sd.setHours(0,0,0,0);
 const sv=()=>{LS.calev=JSON.stringify(ev)},ks=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),CL=['#3b7ddd','#2aa84a','#e0852b','#c43b3b','#8a4fc9'],
  cap=s=>s[0].toUpperCase()+s.slice(1),ci=(t,c)=>SV('<rect x="3" y="5" width="26" height="24" rx="3" fill="#fff" stroke="#6b88b0"/><path d="M3 8a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v5H3z" fill="'+c+'"/><text x="16" y="25" text-anchor="middle" font-size="12" font-weight="700" font-family="Segoe UI,Arial" fill="#2a4468">'+t+'</text>','0 0 32 32');
 b.innerHTML='<div class="cl-tb"><div class="cl-app"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="1.5" fill="#fff" opacity=".9"/><rect x="2" y="2" width="12" height="4" fill="#9cc6f2"/><path d="M4.5 9h7M4.5 11.5h5" stroke="#6d8bb0"/></svg>▾</div><div class="cl-tab">Início</div></div><div class="cl-rb"></div><div class="cl-bd"><div class="cl-sd"><div class="cl-mh"><i>◄</i><b></b><i>►</i></div><div class="cl-mg"></div><div class="cl-ct">Calendários</div><div class="cl-cs"><label><input type="checkbox" checked>Calendário</label></div><div class="cl-nv"><div><svg viewBox="0 0 16 16"><rect x="2" y="4" width="12" height="9" rx="1" fill="#f4f7fb" stroke="#7d8fa8"/><path d="M2.5 5l5.5 4 5.5-4" fill="none" stroke="#7d8fa8"/></svg>Email</div><div class="on"><svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="11" rx="1.5" fill="#fff" stroke="#7d8fa8"/><rect x="2" y="3" width="12" height="3.5" fill="#6aa7de"/><path d="M4.5 9h7M4.5 11.5h5" stroke="#aab8ca"/></svg>Calendário</div><div><svg viewBox="0 0 16 16"><rect x="1.5" y="3.5" width="13" height="9" rx="1" fill="#eef2f7" stroke="#7d8fa8"/><circle cx="5.5" cy="7.5" r="1.5" fill="#7d8fa8"/><path d="M8.5 7h4M8.5 9.5h4" stroke="#7d8fa8"/></svg>Contatos</div><div><svg viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="#f0912a"/><circle cx="5" cy="11" r="1.3" fill="#fff"/><path d="M4 7.5a4.5 4.5 0 0 1 4.5 4.5M4 4.5A7.5 7.5 0 0 1 11.5 12" fill="none" stroke="#fff" stroke-width="1.5"/></svg>Feeds</div><div><svg viewBox="0 0 16 16"><rect x="3" y="2" width="10" height="12" rx="1" fill="#fff" stroke="#7d8fa8"/><path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="#aab8ca"/><circle cx="12" cy="12" r="2.2" fill="#4f95d6"/></svg>Grupos de notícias</div></div></div><div class="cl-mn"><div class="cl-wh"></div><div class="cl-gr"></div><div class="cl-wm"></div></div></div>';
 const q=s=>b.querySelector(s),rb=q('.cl-rb'),mg=q('.cl-mg'),wh=q('.cl-wh'),gr=q('.cl-gr'),wm=q('.cl-wm');
 const onD=dk=>vis?ev.filter(e=>e.d===dk).sort((a,c)=>a.s.localeCompare(c.s)):[];
 const dlg=(e,dt)=>{const o=E('div','cl-dl'),n=e||{id:Date.now().toString(36),t:'',d:ks(dt),s:'09:00',e:'10:00',c:CL[0],n:''};
  o.innerHTML='<div><h4></h4><label><span>Título</span><input type="text" maxlength="60"></label><label><span>Data</span><input type="date"></label><label><span>Início</span><input type="time"></label><label><span>Fim</span><input type="time"></label><label><span>Cor</span><span class="cl-sw"></span></label><label><span>Notas</span><textarea maxlength="300"></textarea></label><div class="cl-ac"></div></div>';
  const g=s=>o.querySelector(s),I=o.querySelectorAll('input,textarea');g('h4').textContent=e?'Editar evento':'Novo evento';
  I[0].value=n.t;I[1].value=n.d;I[2].value=n.s;I[3].value=n.e;I[4].value=n.n;let c=n.c;
  CL.forEach(k=>{const i=E('i',k===c?'on':'');i.style.background=k;i.onclick=()=>{c=k;g('.cl-sw').querySelectorAll('i').forEach(x=>x.classList.toggle('on',x===i))};g('.cl-sw').append(i)});
  const bt=(t,f,cls)=>{const x=E('button',cls||'');x.type='button';x.textContent=t;x.onclick=f;g('.cl-ac').append(x)};
  bt('Salvar',()=>{if(!I[1].value)return;Object.assign(n,{t:I[0].value.trim()||'Novo evento',d:I[1].value,s:I[2].value||'00:00',e:I[3].value||I[2].value||'00:00',c,n:I[4].value});if(!e)ev.push(n);sv();const p=I[1].value.split('-');sd=new Date(+p[0],p[1]-1,+p[2]);cu=new Date(sd);o.remove();draw()},'green');
  if(e)bt('Excluir',()=>{ev=ev.filter(x=>x!==e);se=null;sv();o.remove();draw()},'red');bt('Cancelar',()=>o.remove());
  o.onpointerdown=x=>x.stopPropagation();b.append(o);I[0].focus()};
 const chip=e=>{const d=E('div','cl-e'+(se===e?' sel':''));d.textContent=(vw==='m'?'':e.s+' ')+e.t;d.style.background=e.c;d.title=e.s+'–'+e.e+' '+e.t+(e.n?'\n'+e.n:'');d.onclick=x=>{x.stopPropagation();se=e;draw()};d.ondblclick=x=>{x.stopPropagation();dlg(e)};return d};
 const setV=v=>{vw=v;draw()},go=d=>{cu=new Date(d);cu.setHours(0,0,0,0);sd=new Date(cu);draw()};
 const RI={ev:'<svg viewBox="0 0 32 32"><rect x="5" y="6" width="22" height="20" rx="2" fill="#fff" stroke="#6d8bb0"/><rect x="5" y="6" width="22" height="6" fill="#4f95d6"/><rect x="5.5" y="12.5" width="21" height="3" fill="#dbe9f7"/><path d="M9 19h14M9 22h10" stroke="#a9bbd1" stroke-width="1.4"/></svg>',ca:'<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="9" rx="1.5" fill="#4f95d6" stroke="#2f6fb5"/><rect x="4" y="17" width="24" height="9" rx="1.5" fill="#8dbfe8" stroke="#4f8fcb"/><rect x="6" y="8" width="20" height="2" fill="#cfe6fa"/></svg>',em:'<svg viewBox="0 0 32 32"><rect x="4" y="8" width="24" height="17" rx="2" fill="#f4f7fb" stroke="#6d8bb0"/><path d="M4.5 9.5l11.5 9 11.5-9" fill="none" stroke="#6d8bb0" stroke-width="1.4"/><circle cx="24" cy="9" r="4.5" fill="#4f95d6"/></svg>',dy:'<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="20" rx="2" fill="#fff" stroke="#6d8bb0"/><rect x="4" y="6" width="24" height="9" fill="#4f95d6"/><path d="M7 19h18M7 22.5h18" stroke="#9db4cf" stroke-width="1.4"/></svg>',wk:'<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="20" rx="2" fill="#fff" stroke="#6d8bb0"/><rect x="4" y="6" width="24" height="7" fill="#4f95d6"/><rect x="4" y="15" width="24" height="5" fill="#7fb3e3"/><path d="M7 24h18" stroke="#9db4cf" stroke-width="1.4"/></svg>',mo:'<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="20" rx="2" fill="#2f6fb5" stroke="#1f4f8a"/><rect x="6" y="9" width="20" height="4" fill="#8dc0ee"/><rect x="6" y="15" width="20" height="4" fill="#5b9ad8"/><rect x="6" y="21" width="20" height="3" fill="#8dc0ee"/></svg>',de:'<svg viewBox="0 0 32 32"><path d="M8 8l16 16M24 8L8 24" stroke="#46556b" stroke-width="3.6" stroke-linecap="round"/></svg>',re:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="10" fill="#cfd8e4" stroke="#8da0b8"/><path d="M20 12l-8 4 8 4" fill="none" stroke="#6b7f98" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',iv:'<svg viewBox="0 0 32 32"><rect x="6" y="6" width="20" height="20" rx="2" fill="#eef2f7" stroke="#8da0b8"/><path d="M10 14h12M10 19h8" stroke="#8da0b8" stroke-width="1.6"/><path d="M20 22l5 4v-8z" fill="#8da0b8"/></svg>',bl:'<svg viewBox="0 0 32 32"><path d="M16 5a7 7 0 0 0-7 7v5l-2.5 4h19L23 17v-5a7 7 0 0 0-7-7z" fill="#e8cf8a" stroke="#b79a45"/><circle cx="16" cy="25.5" r="2.5" fill="#b79a45"/></svg>',si:'<svg viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="24" rx="4" fill="#3b4558" stroke="#1d2431"/><rect x="9" y="8" width="14" height="16" rx="1.5" fill="#f4f7fb"/><path d="M12 16h7m-3-3l3 3-3 3" fill="none" stroke="#3b4558" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
RI.to=()=>'<svg viewBox="0 0 32 32"><rect x="5" y="6" width="22" height="21" rx="2" fill="#fff" stroke="#6d8bb0"/><rect x="5" y="6" width="22" height="6" fill="#8aa3c2"/><text x="16" y="24" text-anchor="middle" font-size="10" font-weight="700" font-family="Segoe UI,Arial" fill="#3a5578">'+new Date().getDate()+'</text></svg>';
 function ribbon(){rb.textContent='';const nt=()=>toast('Disponível apenas o Calendário neste app.'),T=new Date(),isT=ks(sd)===ks(T)&&cu.getMonth()===T.getMonth()&&cu.getFullYear()===T.getFullYear();
  [['Novo',[{n:'Evento',k:'ev',f:()=>dlg(null,sd)},{n:'Calendário',k:'ca',f:nt},{n:'Email',k:'em',f:nt,dd:1}]],
   ['Exibir',[{n:'Hoje',k:'to',f:()=>go(new Date()),x:isT},{n:'Dia',k:'dy',f:()=>setV('d'),on:vw==='d'},{n:'Semana',k:'wk',f:()=>setV('w'),on:vw==='w'},{n:'Mês',k:'mo',f:()=>setV('m'),on:vw==='m'}]],
   ['',[{n:'Excluir',k:'de',f:()=>{if(se&&confirm('Excluir o evento "'+se.t+'"?')){ev=ev.filter(x=>x!==se);se=null;sv();draw()}},x:!se}]],
   ['Ferramentas',[{n:'Responder',k:'re',f:nt,x:1,dd:1},{n:'Convidar',k:'iv',f:nt,x:1,dd:1},{n:'Lembretes',k:'bl',f:nt,x:1},{n:'Entrar',k:'si',f:()=>toast('Você já está conectado ao AeroChat 1.3.')}]]
  ].forEach(([t,bs])=>{const g=E('div','cl-gp'),r=E('div');bs.forEach(o=>{const x=E('div','cl-bt'+(o.on?' on':'')+(o.x?' x':''),(o.k==='to'?RI.to():RI[o.k])+'<span></span>');x.lastChild.textContent=o.n;if(o.dd)x.append(E('em','','▾'));if(!o.x)x.onclick=o.f;r.append(x)});const s=E('small');s.textContent=t;g.append(r,s);rb.append(g)})}
 function draw(){ribbon();const mo=cu.getMonth(),yr=cu.getFullYear(),tk=ks(new Date()),sk=ks(sd);
  q('.cl-mh b').textContent=cap(MES[mo])+', '+yr;mg.textContent='';['Do','Se','Te','Qu','Qu','Se','Sá'].forEach(l=>mg.append(E('i','w',l)));
  const f0=new Date(yr,mo,1-new Date(yr,mo,1).getDay());for(let i=0;i<42;i++){const d=new Date(f0.getFullYear(),f0.getMonth(),f0.getDate()+i),k=ks(d),x=E('i','d'+(d.getMonth()!==mo?' o':'')+(k===sk?' s':'')+(k===tk?' t':''),String(d.getDate()));x.onclick=()=>go(d);mg.append(x)}
  wh.textContent='';gr.textContent='';gr.className='cl-gr';wm.textContent=cap(MES[mo]);
  if(vw==='d'){gr.className='cl-gr d1';const s=E('span');s.textContent=cap(DIA[cu.getDay()])+', '+cu.getDate()+' de '+MES[mo]+' de '+yr;wh.append(s);const L=onD(ks(cu));
   for(let h=0;h<24;h++){const r=E('div','cl-hr','<i>'+pad(h)+':00</i><div></div>');L.filter(e=>+e.s.slice(0,2)===h).forEach(e=>r.lastChild.append(chip(e)));r.ondblclick=()=>dlg(null,cu);gr.append(r)}}
  else{const st=new Date(yr,mo,vw==='w'?cu.getDate()-cu.getDay():1-new Date(yr,mo,1).getDay()),n=vw==='w'?7:42;
   for(let i=0;i<7;i++){const s=E('span');s.textContent=cap(DIA[i]);wh.append(s)}
   for(let i=0;i<n;i++){const d=new Date(st.getFullYear(),st.getMonth(),st.getDate()+i),k=ks(d),c=E('div','cl-c'+(vw==='m'&&d.getMonth()!==mo?' o':'')+(k===sk?' s':'')+(k===tk?' t':'')),nb=E('b','','<span></span><span></span>');nb.firstChild.textContent=(d.getDate()===1||(vw==='w'&&i===0))?cap(MES[d.getMonth()]):'';nb.lastChild.textContent=d.getDate();c.append(nb);
    const L=onD(k),m=vw==='m'?2:50;L.slice(0,m).forEach(e=>c.append(chip(e)));if(L.length>m){const z=E('div','cl-e');z.textContent='+'+(L.length-m)+' mais';z.style.cssText='background:none;color:#4a6b8a';z.onclick=x=>{x.stopPropagation();go(d);setV('d')};c.append(z)}
    c.onclick=()=>{sd=new Date(d);if(vw==='m'&&d.getMonth()!==mo)cu=new Date(d);se=null;draw()};c.ondblclick=()=>dlg(null,d);gr.append(c)}
   gr.style.gridTemplateRows=vw==='m'?'repeat(6,minmax(0,1fr))':'1fr'}}
 const nv=[...mg.parentNode.querySelectorAll('.cl-mh i')];nv[0].onclick=()=>go(new Date(cu.getFullYear(),cu.getMonth()-1,1));nv[1].onclick=()=>go(new Date(cu.getFullYear(),cu.getMonth()+1,1));
 q('.cl-cs input').onchange=e=>{vis=e.target.checked;draw()};
 b.querySelectorAll('.cl-nv div').forEach(d=>{if(!d.classList.contains('on'))d.onclick=()=>toast('Disponível apenas o Calendário neste app.')});
 b.tabIndex=0;b.onkeydown=e=>{if(e.key==='Delete'&&se&&e.target===b){ev=ev.filter(x=>x!==se);se=null;sv();draw()}};draw()}
// ===== area de trabalho (Windows 7) =====
// Jukebox Party: a sala do MSN confirma inscrições e encaminha contribuições ao líder.
const party={state:null,host:null,tracks:[],incoming:new Map(),calls:new Map(),receiver:null,audio:new Audio(),remote:new Audio(),context:null,output:null,url:null,current:null};
document.body.append(party.remote);
const partyMax=100*1024*1024,partyChunkSize=48*1024,partyFailedUploads=new Set(),partyUploads=new Map(),partyCommands=new Set(['select','play','pause','stop','seek']);
function partyLink(text){
 let url;try{url=new URL(String(text).trim())}catch(e){return null}
 if(url.protocol!=='https:'||url.username||url.password||url.port)return null;
 const host=url.hostname,path=url.pathname.split('/').filter(Boolean);
 if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtu.be'].includes(host)){
  const id=host==='youtu.be'?path[0]:['shorts','embed','live'].includes(path[0])?path[1]:url.searchParams.get('v');
  const list=url.searchParams.get('list'),okV=/^[A-Za-z0-9_-]{11}$/.test(id||''),okL=/^[A-Za-z0-9_-]{13,64}$/.test(list||'')&&!/^RD/.test(list);
  if(okL)return {provider:'youtube',name:'YouTube',kind:'playlist',id:list,video:okV?id:null,url:okV?'https://www.youtube.com/watch?v='+id+'&list='+list:'https://www.youtube.com/playlist?list='+list};
  if(okV)return {provider:'youtube',name:'YouTube',id,url:'https://www.youtube.com/watch?v='+id};
  return null;
 }
 if(host==='open.spotify.com'){
  const index=path.findIndex(x=>['track','album','playlist','episode'].includes(x)),kind=path[index],id=path[index+1];
  if(index>=0&&/^[A-Za-z0-9]{22}$/.test(id||''))return {provider:'spotify',name:'Spotify',id,kind,url:'https://open.spotify.com/'+kind+'/'+id};
  return null;
 }
 if(['music.apple.com','embed.music.apple.com'].includes(host)&&path.length>=4&&/^[a-z]{2}$/i.test(path[0])&&['album','song','playlist'].includes(path[1])){
  const canonical=new URL('https://music.apple.com'+url.pathname);
  const song=url.searchParams.get('i');if(/^\d+$/.test(song||''))canonical.searchParams.set('i',song);
  return {provider:'apple',name:'Apple Music',id:canonical.pathname+canonical.search,url:canonical.href};
 }
 if(/\.(mp3|wav|ogg|oga|opus|flac|aac|m4a|mp4|m4v|webm|ogv)$/i.test(url.pathname)){url.hash='';return {provider:'audio',name:'Mídia direta',id:url.href,url:url.href}}
 return null;
}
const partyKind=l=>({playlist:'playlist',album:'álbum',episode:'episódio'})[l.kind]||'';
const partyLibraries={};
let partyWeb=null;
function loadPartyLibrary(provider){
 if(provider==='youtube'&&window.YT?.Player)return Promise.resolve(window.YT);
 if(partyLibraries[provider])return partyLibraries[provider];
 const youtube=provider==='youtube',callback=youtube?'onYouTubeIframeAPIReady':'onSpotifyIframeApiReady';
 partyLibraries[provider]=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  const fail=()=>{clearTimeout(timeout);script.remove();delete window[callback];delete partyLibraries[provider];reject(new Error('Player indisponível'))};
  const timeout=setTimeout(fail,15000);
  window[callback]=api=>{clearTimeout(timeout);delete window[callback];resolve(youtube?window.YT:api)};
  script.onerror=fail;script.src=youtube?'https://www.youtube.com/iframe_api':'https://open.spotify.com/embed/iframe-api/v1';
  document.head.append(script);
 });
 return partyLibraries[provider];
}
function clearPartyWeb(){
 const entry=partyWeb;partyWeb=null;
 entry?.player?.destroy?.();
 if(entry?.audio){entry.audio.pause();entry.audio.removeAttribute('src');entry.audio.load()}

 const panel=$('partyPanel')?.querySelector('.party-web');
 if(panel){panel.replaceChildren();panel.hidden=true}
}
function applyPartyWeb(){
 const panel=$('partyPanel')?.querySelector('.party-web'),state=party.state;
 const row=state?.queue?.find(t=>t?.id===state.now),link=row?.link&&partyLink(row.link);
 if(!panel||!partyJoined()||!link){if(partyWeb)clearPartyWeb();return}
 if(document.getElementById('partyPanel').hidden&&!partyWeb)return;
 if((link.provider==='apple'||partyWeb?.manual&&partyWeb.id===row.id&&partyWeb.provider!=='youtube')&&!state.playing){clearPartyWeb();return}
 if(partyWeb?.id!==row.id){
  clearPartyWeb();panel.hidden=false;
  const mount=E('div','party-embedded'),fallback=E('a');
  fallback.href=link.url;fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.textContent='Abrir em '+link.name;
  panel.append(mount,fallback);
  const entry={id:row.id,provider:link.provider,player:null,audio:null};partyWeb=entry;
  const live=()=>partyWeb===entry&&partyJoined();
  function frame(url,height){
   const iframe=E('iframe');iframe.title=link.name;iframe.src=url;iframe.height=height;iframe.allow='autoplay; encrypted-media; fullscreen';iframe.referrerPolicy='strict-origin-when-cross-origin';mount.append(iframe);return iframe;
  }
  if(link.provider==='apple'){
   frame('https://embed.music.apple.com'+link.id,175);
   mount.append(E('small','','Use o botão do Apple Music para ouvir. A pausa da sala encerra o player incorporado.'));
  }else if(link.provider==='audio'){
   const isVideo=/\.(mp4|m4v|webm|ogv)$/i.test(new URL(link.url).pathname);
   const audio=entry.audio=E(isVideo?'video':'audio');audio.preload='metadata';audio.src=link.url;audio.controls=true;audio.playsInline=true;
   const unlock=E('button','','Ativar áudio deste link');unlock.onclick=()=>{if(!party.state.playing)partyCommand('play');audio.play().catch(()=>toast('O link não pôde ser reproduzido.'))};
   audio.onloadedmetadata=()=>live()&&applyPartyWeb();
   audio.onplaying=()=>unlock.hidden=true;audio.onerror=()=>{unlock.hidden=false;unlock.textContent='Tentar reproduzir o link'};
   audio.onended=()=>{if(live()&&partyLead())partyPublishQueue({playing:false,position:audio.duration||0})};
   mount.append(audio,unlock);
  }else if(link.provider==='youtube'){
   const explain=message=>{mount.replaceChildren(E('small','',message));entry.ready=false;entry.manual=true};
   if(!/^https?:$/.test(location.protocol)){
    explain('O YouTube só toca aqui dentro quando o AeroChat é aberto pelo endereço do site (https). Neste arquivo local, abra a faixa pelo link abaixo.');
   }else{
    const playerUrl=new URL('https://www.youtube.com/embed/'+(link.kind==='playlist'?(link.video||'videoseries'):link.id));if(link.kind==='playlist')playerUrl.searchParams.set('list',link.id);
    playerUrl.searchParams.set('enablejsapi','1');playerUrl.searchParams.set('origin',location.origin);playerUrl.searchParams.set('playsinline','1');
    const iframe=frame(playerUrl.href,235);iframe.allowFullscreen=true;
    loadPartyLibrary('youtube').then(api=>{
     if(!live())return;
     entry.player=new api.Player(iframe,{events:{
      onReady:event=>{if(live()){entry.player=event.target;entry.ready=true;applyPartyWeb()}},
      onError:event=>{if(live())explain(event.data===153?'O YouTube não recebeu a identificação deste endereço. Use o link abaixo.':'Este vídeo não pôde tocar incorporado. Use o link abaixo.')},
      onAutoplayBlocked:()=>{if(live()&&!mount.querySelector('.party-unlock'))mount.append(E('small','party-unlock','Clique em Reproduzir no player do YouTube para liberar o áudio.'))},
      onStateChange:event=>{if(event.data===0&&live()&&partyLead()){let last=true;if(link.kind==='playlist'){try{const pl=entry.player.getPlaylist()||[];last=!pl.length||entry.player.getPlaylistIndex()>=pl.length-1}catch(e){}}if(last)partyPublishQueue({playing:false,position:0})}}
     }});
    }).catch(()=>{if(live()){entry.manual=true;mount.append(E('small','','Use os controles do vídeo para reproduzir.'))}});
   }
  }else{
   const target=E('div');mount.append(target);
   loadPartyLibrary('spotify').then(api=>{
    if(!live())return;
    api.createController(target,{height:152,width:'100%',uri:'spotify:'+link.kind+':'+link.id},controller=>{
     if(!live()){controller.destroy();return}
     entry.player=controller;
     controller.addListener('ready',()=>{if(live()){entry.ready=true;applyPartyWeb()}});
    });
   }).catch(()=>{if(live()){target.remove();entry.manual=true;if(party.state.playing)frame('https://open.spotify.com/embed/'+link.kind+'/'+link.id,152)}});
  }
 }
 const entry=partyWeb,time=partyPosition(state);
 if(entry.audio){
  if(Number.isFinite(entry.audio.duration)&&Math.abs(entry.audio.currentTime-time)>.8)entry.audio.currentTime=Math.min(time,entry.audio.duration);
  if(state.playing)entry.audio.play().catch(()=>{});else entry.audio.pause();
 }
 if(entry.ready&&entry.revision!==state.revision){
  entry.revision=state.revision;
  if(entry.provider==='youtube'){
   if((link.kind!=='playlist'||time<1)&&Math.abs((entry.player.getCurrentTime()||0)-time)>.8)entry.player.seekTo(time,true);
   if(state.playing)entry.player.playVideo();else entry.player.pauseVideo();
  }else{
   try{entry.player.seek(time)}catch(e){}if(state.playing)entry.player.play();else entry.player.pause();
  }
 }
}
function partyPosition(state){return Math.max(0,(state.position||0)+(state.playing?Math.max(0,Date.now()-(state.at||Date.now()))/1000:0))}

function partyDeliver(id,packet){
 const envelope={t:'party',...packet};
 if(id===me.id){partyReceive(envelope);return}
 const c=conns[id];if(c?.open)c.send(envelope);
}
function partySendState(id){
 const packet={op:'state',state:party.host?{...party.host,members:[...party.host.members]}:null};
 if(id)partyDeliver(id,packet);
 else{partyDeliver(me.id,packet);bcast({t:'party',...packet})}
}
function partySend(data){
 if(!started)return false;
 if(isHost){partyHostReceive(me.id,data);return true}
 if(!hostConn?.open){
  // conexao com a sala caiu: tenta reconectar e reenvia o pedido (exceto pedacos de arquivo, que o envio ja controla)
  if(data.op==='chunk'){toast('A conexão com a sala está indisponível.');return false}
  try{reconn()}catch(e){}
  toast('Reconectando à sala…');const t0=Date.now();
  const wait=()=>{if(!started)return;if(hostConn?.open){try{hostConn.send({t:'party',...data})}catch(e){}return}
   if(Date.now()-t0>12000){toast('A conexão com a sala está indisponível. Tente de novo em instantes.');return}
   if(Date.now()-t0>3000&&!(Math.round((Date.now()-t0)/400)%8))try{reconn()}catch(e){}
   setTimeout(wait,400)};
  setTimeout(wait,400);return true}
 hostConn.send({t:'party',...data});return true;
}
function partyHostReceive(from,d){
 const session=party.host;
 if(d.op==='create'){
  if(!session){party.host={id:fid(),leader:from,members:new Set([from]),queue:[],now:null,playing:false,position:0,at:0,revision:0};partySendState()}
  else partySendState(from);
  return;
 }
 if(!session)return;
 if(d.op==='leave'){
  if(session.leader===from){party.host=null;partySendState()}
  else if(session.members.delete(from))partySendState();
  return;
 }
 if(d.id!==session.id)return;
 if(d.op==='queue'&&from===session.leader&&Array.isArray(d.queue)){
  session.queue=d.queue.slice(0,50).filter(row=>row&&typeof row.id==='string'&&row.id.length<180).map(row=>({
   id:row.id,title:String(row.title).slice(0,180),link:row.link?partyLink(row.link)?.url||null:null
  }));
  const now=session.queue.find(row=>row.id===d.now)?.id||null;
  Object.assign(session,{now,playing:!!now&&!!d.playing,position:Number.isFinite(d.position)?Math.max(0,Math.min(86400,d.position)):0,at:Date.now(),revision:session.revision+1});
  partySendState();return;
 }
 if(d.op==='join'){session.members.add(from);partySendState();return}
 if(!session.members.has(from))return;
 if(d.op==='upload'&&from===session.leader&&session.members.has(d.to)){
  partyDeliver(d.to,{op:'upload',key:d.key,ok:d.ok===true});return;
 }
 if(d.op==='control'&&partyCommands.has(d.command)){
  if(d.command==='select'&&!session.queue.some(t=>t.id===d.track))return;
  partyDeliver(session.leader,{op:'control',id:session.id,from,command:d.command,track:d.track,position:d.position});return;
 }
 if(d.op==='link'){
  const link=partyLink(d.url);if(link)partyDeliver(session.leader,{op:'link',id:session.id,from,url:link.url,title:typeof d.title==='string'?d.title.slice(0,150):''});return;
 }
 if(d.op==='chunk'&&session.members.has(from)&&from!==session.leader){
  const c=conns[session.leader];
  if(c?.dataChannel?.bufferedAmount>3*1024*1024){partyDeliver(from,{op:'busy',key:d.key});return}
  partyDeliver(session.leader,{op:d.op,id:d.id,from,key:d.key,title:d.title,mime:d.mime,size:d.size,offset:d.offset,bytes:d.bytes});
 }
}
function partyLead(){return party.state?.leader===me.id}
function partyJoined(){return !!party.state?.members.includes(me.id)}
function partyClearAudio(){
 for(const c of party.calls.values())c.close();party.calls.clear();
 if(party.receiver){const c=party.receiver;party.receiver=null;c.close()}
 for(const audio of [party.audio,party.remote]){audio.pause();audio.removeAttribute('src');audio.srcObject=null}
 if(party.url)URL.revokeObjectURL(party.url);
 party.url=null;party.current=null;party.tracks.length=0;party.incoming.clear();partyFailedUploads.clear();for(const timer of partyUploads.values())clearTimeout(timer);partyUploads.clear();clearPartyWeb();
}
function partyReceive(d){
 if(d.op==='upload'){
  if(!partyUploads.has(d.key))return;
  clearTimeout(partyUploads.get(d.key));partyUploads.delete(d.key);
  if(!d.ok)partyFailedUploads.add(d.key);
  toast(d.ok?'Faixa adicionada à fila.':'O líder não conseguiu receber a faixa.');return;
 }
 if(d.op==='busy'){if(partyUploads.has(d.key)){partyFailedUploads.add(d.key);clearTimeout(partyUploads.get(d.key));partyUploads.delete(d.key)}toast('A conexão do líder está ocupada. Tente enviar a faixa novamente.');return}
 if(d.op==='state'){
  const old=party.state;party.state=d.state;
  if(old&&(old.id!==d.state?.id||old.members.includes(me.id)&&!partyJoined()))partyClearAudio();
  if(!old&&partyLead())party.context?.resume().catch(()=>{});
  if(partyLead()){
   for(const [id,c] of party.calls)if(!party.state.members.includes(id)){party.calls.delete(id);c.close()}
   for(const [id,entry] of party.incoming)if(!party.state.members.includes(entry.from))party.incoming.delete(id);
   for(const id of party.state.members)if(id!==me.id&&!party.calls.has(id))setTimeout(()=>{if(partyLead()&&party.state.members.includes(id))partyCall(id)},200);
  }
  if(partyJoined()&&(old?.revision!==d.state.revision||old?.id!==d.state.id||!old?.members.includes(me.id)))applyPartyWeb();
  partyDraw();return;
 }
 if(!partyLead()||d.id!==party.state?.id||!party.state.members.includes(d.from))return;
 if(d.op==='control'){partyControl(d);return}
 if(d.op==='link'){
  const link=partyLink(d.url);
  if(link&&party.tracks.length<50){party.tracks.push({id:fid(),title:d.title?.trim()||link.name+' · '+(partyKind(link)||(link.provider==='audio'?new URL(link.url).pathname.split('/').pop():link.id.split('/').pop())),link});partyPublishQueue()}
  return;
 }
 if(d.op==='chunk'&&partyLead()&&d.id===party.state.id&&party.state.members.includes(d.from))partyReadTrack(d);
}
function partyCall(id){
 if(!party.output||!peer?.open||party.calls.has(id))return;
 const session=party.state.id;
 let c;try{c=peer.call(id,party.output.stream,{metadata:{kind:'party',id:session}})}catch(e){return}
 if(!c)return;
 party.calls.set(id,c);
 const disconnected=()=>{if(party.calls.get(id)!==c)return;party.calls.delete(id);
  setTimeout(()=>{if(partyLead()&&party.state.id===session&&party.state.members.includes(id))partyCall(id)},1500)};
 c.on('close',disconnected);c.on('error',disconnected);
}
function partyAnswer(c){
 if(!partyJoined()||partyLead()||party.state.id!==c.metadata.id||party.state.leader!==c.peer){c.close();return}
 if(party.receiver)party.receiver.close();party.receiver=c;
 c.on('stream',stream=>{if(party.receiver!==c||!partyJoined())return;party.remote.srcObject=stream;party.remote.play().catch(()=>partyDraw());partyDraw()});
 const disconnected=()=>{if(party.receiver!==c)return;party.receiver=null;party.remote.pause();party.remote.srcObject=null;partyDraw()};
 c.on('close',disconnected);c.on('error',disconnected);c.answer();
}
function partyReadTrack(d){
 const bytes=d.bytes instanceof ArrayBuffer?new Uint8Array(d.bytes):d.bytes;
 if(!(bytes instanceof Uint8Array)||!bytes.length||bytes.length>partyChunkSize||!Number.isInteger(d.size)||d.size<=0||d.size>partyMax||!Number.isInteger(d.offset)||d.offset<0||d.offset+bytes.length>d.size||typeof d.key!=='string'||d.key.length>60)return;
 const id=d.from+'|'+d.key,ack=ok=>partySend({op:'upload',id:party.state.id,to:d.from,key:d.key,ok});
 let entry=party.incoming.get(id);
 if(d.offset===0&&(party.incoming.size>=3||party.tracks.length>=50)){ack(false);return}
 if(d.offset===0&&party.incoming.size<3&&party.tracks.length<50){
  entry={from:d.from,title:String(d.title||'Faixa').slice(0,180),mime:String(d.mime||'').slice(0,90),size:d.size,total:0,parts:[]};
  party.incoming.set(id,entry);
  const expire=()=>{if(party.incoming.get(id)!==entry)return;const left=120000-(Date.now()-entry.last);if(left>0)setTimeout(expire,left);else party.incoming.delete(id)};
  entry.last=Date.now();setTimeout(expire,120000);
 }
 if(!entry||entry.size!==d.size||entry.total!==d.offset)return;
 entry.parts.push(bytes);entry.total+=bytes.length;entry.last=Date.now();
 if(entry.total===entry.size){party.incoming.delete(id);party.tracks.push({id,title:entry.title,file:new Blob(entry.parts,{type:entry.mime})});partyPublishQueue();ack(true)}
}
async function partyOfferTrack(item){
 if(!partyJoined()){showParty();return toast('Entre no Jukebox Party antes de adicionar faixas.')}
 const file=item.d,title=item.n;if(!isAud({...item,k:'f'}))return toast('Adicione um arquivo de áudio à sessão.');
 if(!(file instanceof Blob)||!file.size||file.size>partyMax)return toast('Escolha um arquivo de áudio de até 100 MiB.');
 if(partyLead()){
  if(party.tracks.length>=50)return toast('A playlist da sessão atingiu 50 faixas.');
  party.tracks.push({id:fid(),title,file});partyPublishQueue();return;
 }
 const id=party.state.id,key=fid();let sent=false;
 partyUploads.set(key,null);
 try{
  for(let offset=0;offset<file.size;offset+=partyChunkSize){
   if(!partyJoined()||party.state.id!==id||partyFailedUploads.has(key))return;
   const conn=isHost?conns[party.state.leader]:hostConn;
   while(conn?.open&&conn.dataChannel?.bufferedAmount>700000&&!partyFailedUploads.has(key))await sleep(40);
   if(!conn?.open)return toast('Conexão perdida durante o envio.');
   const bytes=new Uint8Array(await file.slice(offset,offset+partyChunkSize).arrayBuffer());
   if(!partyJoined()||party.state.id!==id||partyFailedUploads.has(key))return;
   if(offset+bytes.length===file.size)partyUploads.set(key,setTimeout(()=>{partyUploads.delete(key);toast('O líder ainda não confirmou a faixa.')},30000));
   if(!partySend({op:'chunk',id,key,title,mime:file.type,size:file.size,offset,bytes}))return;
  }
  sent=true;
 }finally{
  if(!sent){clearTimeout(partyUploads.get(key));partyUploads.delete(key)}
  partyFailedUploads.delete(key);
 }
}
function partyInitAudio(){
 if(!party.context){
  const ac=party.context=new AudioContext(),source=ac.createMediaElementSource(party.audio);
  party.output=ac.createMediaStreamDestination();source.connect(party.output);party.gain=ac.createGain();party.gain.gain.value=partyMuted?0:partyVolume;source.connect(party.gain);party.gain.connect(ac.destination);
 }
 return party.context.resume();
}
function partyPublishQueue(state){
 if(!partyLead())return;
 const online=party.current?.link,prior=party.state;
 const playback=state||(online?{playing:prior.playing,position:partyPosition(prior)}:{playing:!!party.current&&!party.audio.paused,position:party.audio.currentTime||0});
 partySend({op:'queue',id:prior.id,queue:party.tracks.map(t=>({id:t.id,title:t.title,link:t.link?.url||null})),now:party.current?.id,...playback});
}
function partyControl(d){
 const audio=party.audio,track=party.current;
 if(d.command==='select'){partyPlay(party.tracks.find(t=>t.id===d.track));return}
 if(!track)return;
 const position=d.command==='stop'?0:d.command==='seek'?Math.min(86400,Math.max(0,Number(d.position)||0)):partyPosition(party.state);
 if(track.link){
  const playing=d.command==='play'||d.command==='seek'&&party.state.playing;
  partyPublishQueue({playing,position});return;
 }
 if(d.command==='play'){partyInitAudio().then(()=>audio.play()).catch(()=>toast('Clique em Reproduzir para liberar o áudio.'));return}
 if(d.command==='stop'||d.command==='pause')audio.pause();
 if(d.command==='stop'||d.command==='seek'){if(audio.readyState)audio.currentTime=Math.min(position,audio.duration||position)}
 partyPublishQueue();
}
function partyCommand(command,extra={}){
 if(!partyJoined())return;
 if(party.remote.srcObject)party.remote.play().catch(()=>{});
 if(partyLead()&&command==='play')party.context?.resume().catch(()=>{});
 partySend({op:'control',id:party.state.id,command,...extra});
}
function partyPlay(track){
 if(!partyLead()||!track)return;
 const audio=party.audio;
 party.current=track;audio.pause();audio.removeAttribute('src');audio.load();
 if(party.url)URL.revokeObjectURL(party.url);party.url=null;
 if(track.link){partyPublishQueue({playing:true,position:0});return}
 party.url=URL.createObjectURL(track.file);audio.src=party.url;
 partyPublishQueue({playing:false,position:0});
 partyInitAudio().then(()=>{if(party.current===track)return audio.play()}).catch(()=>toast('Não foi possível tocar a faixa.'));
}
party.audio.onended=()=>{if(!partyLead()||party.current?.link)return;const next=party.tracks[party.tracks.indexOf(party.current)+1];if(next)partyPlay(next);else partyPublishQueue()};
party.audio.onplay=party.audio.onpause=()=>{if(partyLead()&&party.current&&!party.current.link)partyPublishQueue()};
party.remote.onplay=party.remote.onpause=()=>partyDraw();
party.audio.ontimeupdate=()=>{const p=$('partyPanel'),s=p?.querySelector('.p-seek'),t=p?.querySelector('.p-time'),d=party.audio.duration;
 if(s&&Number.isFinite(d)&&document.activeElement!==s){s.max=d;s.value=party.audio.currentTime}
 if(t&&partyLead())t.textContent=partyFmt(party.audio.currentTime)+' / '+partyFmt(d)};
const partyButton=E('button','party-button','♪');partyButton.type='button';partyButton.title='Jukebox Party';partyButton.setAttribute('aria-label',partyButton.title);
$('top').prepend(partyButton);partyButton.onclick=showParty;
const partyFmt=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
let partyVolume=.8,partyMuted=false;{const v=parseFloat(LS.partyVol);if(v>=0&&v<=1)partyVolume=v;partyMuted=LS.partyMute==='1'}
function partyApplyVolume(){
 const v=partyMuted?0:partyVolume;
 party.remote.volume=v;if(party.gain)party.gain.gain.value=v;
 $('partyPanel')?.querySelectorAll('.party-web audio,.party-web video').forEach(el=>{el.volume=v});
 try{partyWeb?.player?.setVolume?.(v*100)}catch(e){}
}
const partyVolBox=(()=>{
 const box=E('div','p-vol'),mute=E('button','p-mute'),range=E('input'),out=E('output');
 mute.type='button';range.type='range';range.min=0;range.max=100;range.setAttribute('aria-label','Volume');
 const sync=()=>{range.value=Math.round(partyVolume*100);out.textContent=partyMuted?'mudo':Math.round(partyVolume*100)+'%';mute.textContent=partyMuted||partyVolume===0?'◖×':partyVolume<.5?'◖)':'◖))';mute.title=partyMuted?'Ativar som':'Silenciar';mute.setAttribute('aria-label',mute.title)};
 range.oninput=()=>{partyVolume=range.value/100;partyMuted=false;LS.partyVol=String(partyVolume);LS.partyMute='0';sync();partyApplyVolume()};
 mute.onclick=()=>{partyMuted=!partyMuted;LS.partyMute=partyMuted?'1':'0';sync();partyApplyVolume()};
 box.append(mute,range,out);box.sync=sync;sync();return box;
})();
function partyChip(){
 const mid=$('tmid'),panel=$('partyPanel');if(!mid)return;
 const show=!!panel&&(!panel.hidden&&!panel.classList.contains('party-bg')||partyJoined()||panel.classList.contains('party-bg'));
 let chip=$('partyChip');
 if(!show){chip?.remove();return}
 if(!chip){
  chip=E('div','ti party-ti','♪');chip.id='partyChip';chip.title='Jukebox Party';
  chip.onclick=e=>{e.stopPropagation();hideTp();const p=$('partyPanel'),open=p&&!p.hidden&&!p.classList.contains('party-bg');if(open&&+p.style.zIndex===z)partyMin();else showParty()};
 }
 if(chip.parentNode!==mid)mid.append(chip);
 chip.classList.toggle('on',!panel.hidden&&!panel.classList.contains('party-bg'));
}
{const baseRender=render;render=function(){baseRender.apply(this,arguments);partyChip()}}
function partyMin(){
 const p=$('partyPanel');if(!p||p.hidden||p.classList.contains('wmin'))return;
 clearTimeout(p._t);p.classList.add('wmin');
 p._t=setTimeout(()=>{p.classList.remove('wmin');if(partyWeb&&partyJoined())p.classList.add('party-bg');else p.hidden=true;partyChip()},180);
}
function showParty(){
 if(!started)return toast('Entre no MSN para abrir o Jukebox Party.');
 if(!$('partyPanel')){
  const panel=E('section','xw party-panel');panel.id='partyPanel';
  panel.innerHTML='<div class="tb"><span>♪ Jukebox Party</span><i class="wb"><u data-g="min" title="Minimizar (a música continua tocando)"></u><u class="x" title="Fechar painel (a música continua tocando)"></u></i></div><div class="party-body"></div><div class="party-web" hidden></div>';
  panel.querySelector('.wb .x').onclick=()=>{if(partyWeb&&partyJoined())panel.classList.add('party-bg');else panel.hidden=true;partyChip()};
  panel.querySelector('.wb [data-g=min]').onclick=partyMin;
  document.body.append(panel);
  panel.onpointerdown=()=>panel.style.zIndex=++z;
  const bar=panel.querySelector('.tb');
  bar.onpointerdown=e=>{
   if(e.button||e.target.closest('.wb'))return;
   const r=panel.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;panel.style.zIndex=++z;
   pdrag(e,ev=>{panel.style.left=Math.max(0,Math.min(innerWidth-Math.min(r.width,innerWidth),ev.clientX-dx))+'px';panel.style.top=Math.max(0,Math.min(AH()-32,ev.clientY-dy))+'px'});
  };
  bar.ondblclick=e=>{if(!e.target.closest('.wb'))partyMin()};
  bar.style.touchAction='none';
 }
 const panel=$('partyPanel');clearTimeout(panel._t);panel.classList.remove('wmin');
 const wasOff=panel.hidden||panel.classList.contains('party-bg');
 panel.hidden=false;panel.classList.remove('party-bg');panel.style.zIndex=++z;if(wasOff)pop(panel);applyPartyWeb();partyDraw();partyChip();
}
function partyAskLink(session,isList){
 const value=prompt(isList?'Link da playlist ou álbum (YouTube, Spotify ou Apple Music)':'Link do YouTube, Spotify, Apple Music ou de um arquivo de áudio HTTPS (também aceita playlists e álbuns)');
 if(!value)return;const link=partyLink(value);
 if(!link)return toast('O link não é de uma faixa, álbum, playlist, vídeo ou arquivo compatível.');
 if(isList&&!partyKind(link)&&link.provider!=='apple')toast('Esse link é de uma faixa só — ela foi adicionada como faixa.');
 const title=prompt('Nome na fila',link.name+(partyKind(link)?' · '+partyKind(link):''));
 if(title!==null)partySend({op:'link',id:session.id,url:link.url,title});
}
function partyMediaLists(){
 let lists=[];try{lists=JSON.parse(LS.mediaLists||'[]')}catch(e){}
 return lists.map(l=>({name:String(l.name||'Playlist'),items:(l.ids||[]).map(id=>FSD.a.find(i=>i.id===id)).filter(i=>i&&isAud(i)).map(i=>({d:i.d,n:i.n}))})).filter(l=>l.items.length);
}
async function partyAddMany(items){
 if(!partyJoined())return toast('Entre no Jukebox Party antes de adicionar faixas.');
 if(!items.length)return toast('Nenhuma música de áudio encontrada.');
 const room=50-(partyLead()?party.tracks.length:(party.state?.queue?.length||0));
 if(room<=0)return toast('A fila da sessão atingiu 50 faixas.');
 const list=items.slice(0,room);
 toast('Adicionando '+list.length+' música(s) à fila…');
 for(const item of list)await partyOfferTrack(item);
 if(items.length>room)toast('Só couberam '+room+' faixas (limite de 50 por sessão).');
}
function partyDraw(){
 partyButton.classList.toggle('on',partyJoined());
 partyChip();partyApplyVolume();
 const body=$('partyPanel')?.querySelector('.party-body');if(!body||$('partyPanel').hidden)return;
 body.replaceChildren();
 const button=(label,fn,parent=body,cls='')=>{const b=E('button',cls);b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b};
 const session=party.state;
 const display=(title,sub)=>{const d=E('div','p-display');d.append(E('span','p-note','♪'));const n=E('div','p-now');n.textContent=title;if(sub)n.title=sub;d.append(n);body.append(d)};
 if(!session){
  display('Jukebox Party');
  const box=E('div','p-empty');box.append(E('p','','Abra uma sessão e convide quem estiver na sala do MSN.'));
  button('Criar sessão',()=>partyInitAudio().then(()=>partySend({op:'create'})).catch(()=>toast('Este navegador não conseguiu iniciar o áudio.')),box);body.append(box);return;
 }
 const leader=session.leader===me.id?'Você':users[session.leader]?.name||'Amigo';
 const nav=E('div','p-nav');body.append(nav);
 const info=E('span','p-info');info.textContent='Líder: '+leader+' · '+session.members.length+' participante'+(session.members.length===1?'':'s');
 if(!partyJoined()){
  nav.append(info);display('Jukebox Party');
  const box=E('div','p-empty');box.append(E('p','','Você ainda não está nesta sessão.'));button('Entrar',()=>partySend({op:'join',id:session.id}),box);body.append(box);return;
 }
 // adicionar: um único ícone simples (+) com menu
 const add=E('button','p-add');add.type='button';add.title='Adicionar à fila';add.setAttribute('aria-label','Adicionar à fila');
 add.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
 add.onclick=()=>{const r=add.getBoundingClientRect();ctxm(r.left,r.bottom+2,[
  ['Arquivos de áudio…',()=>{const file=E('input');file.type='file';file.accept='audio/*';file.multiple=true;file.onchange=async()=>{for(const item of file.files)await partyOfferTrack({d:item,n:item.name})};file.click()}],
  ['Link (YouTube, Spotify, Apple Music)…',()=>partyAskLink(session)],
  ['',null],
  ['Pasta de músicas do computador…',()=>{const dir=E('input');dir.type='file';dir.multiple=true;dir.setAttribute('webkitdirectory','');dir.onchange=()=>partyAddMany([...dir.files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/i.test(f.name)).sort((a,b)=>(a.webkitRelativePath||a.name).localeCompare(b.webkitRelativePath||b.name,undefined,{numeric:true})).map(f=>({d:f,n:f.name})));dir.click()}],
  ['Link de playlist ou álbum…',()=>partyAskLink(session,true)],
  ...partyMediaLists().map(l=>['Playlist do Media Player: '+l.name,()=>partyAddMany(l.items)])
 ])};
 nav.append(add,info);
 button(partyLead()?'Encerrar':'Sair',()=>partySend({op:'leave',id:session.id}),nav);
 const queue=(session.queue||[]).filter(t=>t&&typeof t==='object');
 const current=queue.find(t=>t.id===session.now),idx=queue.indexOf(current);
 display(current?.title||'Nenhuma faixa em reprodução',current?.title);
 const list=E('ol','party-tracks');body.append(list);
 if(!queue.length){const li=E('li');li.append(E('span','p-empty','A fila está vazia. Use + para adicionar músicas.'));list.append(li)}
 for(const track of queue){
  const row=E('li');list.append(row);const play=button(track.title,()=>partyCommand('select',{track:track.id}),row);play.title=track.title;
  if(track.id===session.now)play.setAttribute('aria-current','true');
  if(partyLead()){
   const remove=button('✕',()=>{
    const i=party.tracks.findIndex(t=>t.id===track.id);if(i<0)return;party.tracks.splice(i,1);
    if(party.current?.id===track.id){party.current=null;party.audio.pause();party.audio.removeAttribute('src');party.audio.load();if(party.url)URL.revokeObjectURL(party.url);party.url=null}
    partyPublishQueue();
   },row);remove.setAttribute('aria-label','Remover '+track.title);
  }
 }
 const foot=E('div','p-foot');body.append(foot);
 const seekRow=E('div','p-seekrow');foot.append(seekRow);
 const seek=E('input','p-seek');seek.type='range';seek.min=0;seek.step=.1;seek.setAttribute('aria-label','Posição da faixa');
 const time=E('output','p-time');
 if(partyLead()&&current&&!current.link){seek.max=party.audio.duration||0;seek.value=party.audio.currentTime;seek.onchange=()=>partyCommand('seek',{position:Number(seek.value)});time.textContent=partyFmt(party.audio.currentTime)+' / '+partyFmt(party.audio.duration)}
 else{seek.max=1;seek.value=0;seek.disabled=true;time.textContent=session.playing?'tocando':current?'pausado':'0:00'}
 seekRow.append(seek,time);
 const ctl=E('div','p-ctl');foot.append(ctl);
 const go=(i)=>{const t=queue[i];if(t)partyCommand('select',{track:t.id})};
 button('■',()=>partyCommand('stop'),ctl).disabled=!current;ctl.lastChild.title='Parar';
 button('◀◀',()=>go(idx-1),ctl).disabled=!(idx>0);ctl.lastChild.title='Anterior';
 const pp=button(session.playing?'❚❚':'▶',()=>current?partyCommand(session.playing?'pause':'play'):go(0),ctl,'p-play');pp.disabled=!current&&!queue.length;pp.setAttribute('aria-label',session.playing?'Pausar':'Reproduzir');
 button('▶▶',()=>go(idx+1),ctl).disabled=!(idx>=0&&idx<queue.length-1);ctl.lastChild.title='Próxima';
 partyVolBox.sync();ctl.append(partyVolBox);
 if(!partyLead()&&party.remote.srcObject&&party.remote.paused&&!current?.link)button('Ativar áudio',()=>party.remote.play().catch(()=>toast('O áudio ainda está indisponível.')),foot);
}

Object.assign(partyBridge,{receive:partyReceive,hostReceive:partyHostReceive,sendState:partySendState,answer:partyAnswer});
window.partyChatLink=url=>{
 const pl=partyLink(url);
 if(!pl)return null;
 const wrap=document.createElement('span');
 if(pl.provider==='youtube'||pl.provider==='spotify'){
  const play=document.createElement('button');play.type='button';play.className='cpy';play.textContent='▶ Tocar';play.title='Tocar aqui no AeroChat';
  const box=document.createElement('div');box.style.cssText='display:none;margin:6px 0 2px;max-width:100%';
  let open=false;
  play.onclick=()=>{
   open=!open;
   if(!open){box.innerHTML='';box.style.display='none';play.textContent='▶ Tocar';return}
   let src,h;
   if(pl.provider==='youtube'){
    src='https://www.youtube.com/embed/'+(pl.kind==='playlist'?(pl.video||'videoseries'):pl.id)+'?autoplay=1&rel=0'+(pl.kind==='playlist'?'&list='+encodeURIComponent(pl.id):'');h=200;
   }else{
    src='https://open.spotify.com/embed/'+pl.kind+'/'+pl.id;h=pl.kind==='track'||pl.kind==='episode'?152:352;
   }
   const fr=document.createElement('iframe');fr.src=src;fr.width='100%';fr.height=h;fr.style.cssText='border:0;border-radius:8px;display:block;max-width:360px';
   fr.allow='autoplay; encrypted-media; fullscreen; clipboard-write; picture-in-picture';fr.referrerPolicy='strict-origin-when-cross-origin';fr.loading='lazy';fr.title=pl.name;
   box.innerHTML='';box.append(fr);box.style.display='block';play.textContent='■ Fechar';
  };
  wrap.append(play,box);
 }
 const b=document.createElement('button');b.type='button';b.className='cpy';b.textContent='♪ Jukebox';b.title='Adicionar este link à fila do Jukebox Party';
 b.onclick=()=>{if(!started)return;if(!partyJoined()){showParty();return toast('Crie ou entre numa sessão do Jukebox Party para adicionar o link.')}const l=partyLink(url);if(l)partySend({op:'link',id:party.state.id,url:l.url,title:''})};
 wrap.prepend(b);return wrap;
};

const DK=E('div');DK.id='dsk';document.body.prepend(DK);
const CW=88,CH=94,CORE=['chat','wmp','paint','cal'];
let DX=[],DR=[];try{DX=JSON.parse(LS.dadd||'[]');if(!Array.isArray(DX))DX=[]}catch(e){}try{DR=JSON.parse(LS.drem||'[]');if(!Array.isArray(DR))DR=[]}catch(e){}
const DI=[...CORE.filter(id=>!DR.includes(id)),...DX.filter(id=>!CORE.includes(id)&&id!=='trash'&&APPS.some(a=>a[0]===id&&a[6]!=='hid')),'trash'].map(id=>[id,id,APPS.find(a=>a[0]===id)[2],id!=='trash']);
let DP={};try{DP=JSON.parse(LS.dpos||'{}')}catch(e){}
const dHide=()=>LS.dhide==='1',dRows=()=>Math.max(1,Math.floor((innerHeight-48)/CH)),dPlace=(el,c,r)=>{el.style.left=6+c*CW+'px';el.style.top=4+r*CH+'px';el._c=c;el._r=r};
function dLay(){const rw=dRows(),used=new Set([...Object.values(DP).map(p=>p.join()),[0,rw-1].join()]);let n=0;DI.forEach(it=>{if(it[0]==='trash'){it.el.classList.add('trash-desktop');return}let p=DP[it[0]];if(!p){do{p=[Math.floor(n/rw),n%rw];n++}while(used.has(p.join()))}dPlace(it.el,p[0],p[1])})}
function dUpd(){DI.forEach(it=>{const a=APPS.find(x=>x[0]===it[1]);if(a&&it.el._s!==a[1]){it.el._s=a[1];it.el.firstChild.innerHTML=a[1]+(it[3]?'<i class="ar"></i>':'')}})}
const dApply=()=>DK.classList.toggle('hid',dHide()),dSel=el=>{DK.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));el&&el.classList.add('sel')};
const mk=it=>{const[id,aid,lb]=it,a=APPS.find(x=>x[0]===aid),el=E('div','di','<div class="dic"></div><span></span>');el.lastChild.textContent=lb;el.title=lb;it.el=el;DK.append(el);
 el.onpointerdown=e=>{if(e.button)return;e.stopPropagation();dSel(el);if(id==='trash')return;const sx=e.clientX,sy=e.clientY,ox=el.offsetLeft,oy=el.offsetTop;let mv=0;
  const m=ev=>{if(!mv&&Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)<5)return;mv=1;el.classList.add('dg');el.style.left=ox+ev.clientX-sx+'px';el.style.top=oy+ev.clientY-sy+'px'},
  u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);if(!mv)return;el.classList.remove('dg');const c=Math.max(0,Math.round((el.offsetLeft-6)/CW)),r=Math.max(0,Math.min(dRows()-1,Math.round((el.offsetTop-4)/CH)));
   if((c===0&&r===dRows()-1)||DI.some(o=>o!==it&&o.el._c===c&&o.el._r===r))dPlace(el,el._c,el._r);else{dPlace(el,c,r);DP[id]=[c,r];LS.dpos=JSON.stringify(DP)}};
  addEventListener('pointermove',m);addEventListener('pointerup',u)};
 el.ondblclick=()=>openApp(a);
 el.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();dSel(el);ctxm(e.clientX,e.clientY,[['Abrir',()=>openApp(a)],...(id==='trash'?[]:[[],['Remover da área de trabalho',()=>dRm(id)]])])}};
DI.forEach(mk);
const dSave=()=>{LS.dadd=JSON.stringify(DX);LS.drem=JSON.stringify(DR)},dFree=(c,r)=>!(c===0&&r===dRows()-1)&&!DI.some(o=>o.el&&o.el._c===c&&o.el._r===r);
function dAdd(id,pos){if(DI.some(i=>i[0]===id)||!APPS.some(a=>a[0]===id&&a[6]!=='hid'))return;if(CORE.includes(id))DR=DR.filter(x=>x!==id);else if(!DX.includes(id))DX.push(id);dSave()
 const it=[id,id,APPS.find(a=>a[0]===id)[2],true];DI.splice(DI.length-1,0,it);mk(it);
 if(pos&&dFree(pos[0],pos[1])){DP[id]=pos;LS.dpos=JSON.stringify(DP)}dUpd();dLay()}
function dRm(id){const k=DI.findIndex(i=>i[0]===id);if(k<0||id==='trash')return;DI[k].el.remove();DI.splice(k,1);if(CORE.includes(id)){if(!DR.includes(id))DR.push(id)}else DX=DX.filter(x=>x!==id);dSave();delete DP[id];LS.dpos=JSON.stringify(DP)}
window.dskHas=id=>DI.some(i=>i[0]===id);window.dskAdd=dAdd;window.dskRm=dRm;
DK.onpointerdown=()=>dSel(null);
DK.oncontextmenu=e=>{e.preventDefault();dSel(null);const pc=Math.max(0,Math.floor((e.clientX-6)/CW)),pr=Math.max(0,Math.min(dRows()-1,Math.floor((e.clientY-4)/CH))),miss=APPS.filter(a=>a[6]!=='hid'&&a[0]!=='trash'&&!DI.some(i=>i[0]===a[0])).map(a=>['Adicionar '+a[2],()=>dAdd(a[0],[pc,pr])]);ctxm(e.clientX,e.clientY,[...miss,...(miss.length?[[]]:[]),[dHide()?'Mostrar ícones da área de trabalho':'Ocultar ícones da área de trabalho',()=>{LS.dhide=dHide()?'0':'1';dApply()}],[],['Organizar ícones',()=>{DP={};LS.dpos='{}';dLay()}],['Atualizar',dUpd],[],['Personalizar',()=>openG()]])};
dUpd();dLay();dApply();addEventListener('resize',dLay);
{const _r=render;render=function(){_r.apply(this,arguments);dUpd()}}
$('cX').onclick=e=>{e.stopPropagation();closeChat()};
syncChat();
})();
