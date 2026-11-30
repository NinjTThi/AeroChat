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
