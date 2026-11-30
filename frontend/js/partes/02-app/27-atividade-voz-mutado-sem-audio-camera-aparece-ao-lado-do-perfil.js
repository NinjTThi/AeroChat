// ===== atividade: voz / mutado / sem audio / camera (aparece ao lado do perfil) =====
function act(u){if(!u||!u.voice)return '';const a=[];if(u.muted)a.push('🔇 mutado');if(u.deaf)a.push('🔈 sem áudio');if(!a.length)a.push('🎤 na voz');if(u.cam)a.push('📹 câmera');return a.join(' · ')}
function sendAct(){const u=users[me.id];if(u){u.muted=!!me.muted;u.deaf=!!me.deaf;u.cam=!!camStream}
  isHost?pushUsers():(hostConn&&hostConn.open&&hostConn.send({t:'act',muted:!!me.muted,deaf:!!me.deaf,cam:!!camStream}),renderUsers());updMe()}

