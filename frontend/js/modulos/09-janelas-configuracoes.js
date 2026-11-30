// ===== janela redimensionavel (fora da tela cheia) =====
const WK='aero_win',MINW=260,MINH=220,COMPACT_W=600;let W={};try{W=JSON.parse(LS[WK]||'{}')}catch(e){}
const saveW=()=>{try{LS[WK]=JSON.stringify(W)}catch(e){}};
const AH=()=>innerHeight-(isFS()?0:40);
// F11 (tela cheia do navegador) NAO conta: o site inteiro continua normal (barra de tarefas, janelas, MSN). So a tela cheia pedida pelo proprio app (API) conta.
function isFS(){return !!document.fullscreenElement}
function applyWin(){const a=$('app'),win=!isFS()&&innerWidth>=700;$('fsMin').textContent=isFS()?'▭':'□';$('fsMin').title=isFS()?'Sair da tela cheia':'Tela cheia';a.classList.toggle('win',win);
 if(!win){a.style.left=a.style.top=a.style.width=a.style.height='';updCompact();return}
 let w=W.w||260,h=W.h||486;
 w=Math.min(Math.max(MINW,w),innerWidth);h=Math.min(Math.max(MINH,h),AH());
 let x=W.x??Math.round(innerWidth*.19),y=W.y??Math.round(innerHeight*.14);
 x=Math.min(Math.max(0,x),innerWidth-w);y=Math.min(Math.max(0,y),AH()-h);
 Object.assign(a.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});updCompact()}
function dragWin(e,fn){e.preventDefault();const up=()=>{removeEventListener('pointermove',fn);removeEventListener('pointerup',up);saveW()};addEventListener('pointermove',fn);addEventListener('pointerup',up)}
$('tb').addEventListener('pointerdown',e=>{const a=$('app');if(!a.classList.contains('win')||e.button||e.target.closest('.wb'))return;
 const r=a.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
 dragWin(e,ev=>{W={...W,x:Math.min(Math.max(0,ev.clientX-dx),innerWidth-r.width),y:Math.min(Math.max(0,ev.clientY-dy),AH()-r.height),w:r.width,h:r.height};applyWin()})});
['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;
 g.addEventListener('pointerdown',e=>{if(e.button)return;const r=$('app').getBoundingClientRect();
  dragWin(e,ev=>{const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;let x=r.left,y=r.top,w=r.width,h=r.height;
   if(d.includes('e'))w=r.width+dx;if(d.includes('s'))h=r.height+dy;
   if(d.includes('w')){w=r.width-dx;x=r.left+dx}if(d.includes('n')){h=r.height-dy;y=r.top+dy}
   if(w<MINW){if(d.includes('w'))x-=MINW-w;w=MINW}if(h<MINH){if(d.includes('n'))y-=MINH-h;h=MINH}
   if(x<0){w+=x;x=0}if(y<0){h+=y;y=0}w=Math.min(w,innerWidth-x);h=Math.min(h,AH()-y);
   W={...W,x,y,w,h};applyWin()})});$('app').append(g)});
addEventListener('resize',applyWin);document.addEventListener('fullscreenchange',()=>setTimeout(applyWin,50));

// ===== status (bolinhas no perfil) =====
$('pstat').onclick=e=>{const w=e.target.closest('.ow');if(!w)return;me.stat=SK(w.dataset.s);saveProf();markStat();
 $('pfr').className='fr big '+stc(me.stat);lfr();$('pst').textContent=STL[me.stat]+(me.st?' — '+me.st:'')};

// ===== configuracoes =====
$('setBtn').onclick=e=>{e.stopPropagation();$('setm').hidden=false};
$('scl').onclick=()=>$('setm').hidden=true;$('setm').onclick=e=>{if(e.target===$('setm'))$('setm').hidden=true};



