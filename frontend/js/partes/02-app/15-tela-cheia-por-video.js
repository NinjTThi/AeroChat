// tela cheia por video
let focusFS=false;
const floatingCams=document.createElement('aside');
floatingCams.id='floatingCams';floatingCams.hidden=true;floatingCams.setAttribute('aria-label','Câmeras na tela cheia');document.body.append(floatingCams);
const floatingSources=new Map();
function syncFloatingCams(){
 const focused=document.querySelector('.tile.focus:not(.cam)'),sources=focused?[...document.querySelectorAll('.tile.cam:not(#cam_me)')]:[];
 const live=new Set(sources.map(t=>t.id));
 for(const [id,item] of floatingSources)if(!live.has(id)){item.video.srcObject=null;item.el.remove();floatingSources.delete(id)}
 for(const tile of sources){
  const stream=tile.querySelector('video')?.srcObject;if(!stream)continue;
  if(!floatingSources.has(tile.id)){
   const el=document.createElement('figure'),caption=document.createElement('figcaption'),video=document.createElement('video');
   caption.textContent=tile.querySelector('b')?.textContent||'Câmera';video.autoplay=true;video.playsInline=true;video.muted=true;
   el.append(video,caption);floatingCams.append(el);floatingSources.set(tile.id,{el,video});
  }
  const {video}=floatingSources.get(tile.id);if(video.srcObject!==stream)video.srcObject=stream;
  if(video.paused)video.play().catch(()=>{});
 }
 floatingCams.hidden=!floatingSources.size;
}

function lblFocus(){document.querySelectorAll('.tile').forEach(x=>{const b=x.firstChild&&x.firstChild.querySelector&&x.firstChild.querySelector('button');if(b)b.textContent=x.classList.contains('focus')?'🗗 Sair da tela cheia':'⛶ Tela cheia'})}
function unfocus(){document.querySelectorAll('.tile.focus').forEach(x=>x.classList.remove('focus'));$('app').classList.remove('focus');if(focusFS&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});focusFS=false;lblFocus();syncFloatingCams()}
function fsTile(t,v){const go=()=>{if(t.classList.contains('focus'))return unfocus();
  document.querySelectorAll('.tile.focus').forEach(x=>x.classList.remove('focus'));t.classList.add('focus');$('app').classList.add('focus');lblFocus();syncFloatingCams();
  if(!document.fullscreenElement){focusFS=true;try{document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}else focusFS=false};
 v.ondblclick=go;v.style.cursor='zoom-in';return go}
function fsOverlay(go){const b=document.createElement('button');b.className='fsv';b.textContent='⛶';b.title='Tela cheia';b.onclick=go;return b}

