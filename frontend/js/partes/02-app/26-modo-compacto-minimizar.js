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

