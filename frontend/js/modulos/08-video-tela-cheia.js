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
