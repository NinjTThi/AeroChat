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
