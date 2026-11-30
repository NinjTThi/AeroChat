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
