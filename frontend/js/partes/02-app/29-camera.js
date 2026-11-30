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

