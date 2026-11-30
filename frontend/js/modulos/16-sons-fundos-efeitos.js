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
