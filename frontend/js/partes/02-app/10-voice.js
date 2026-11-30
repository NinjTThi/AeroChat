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
