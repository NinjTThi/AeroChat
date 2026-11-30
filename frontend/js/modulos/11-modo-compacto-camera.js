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

