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
