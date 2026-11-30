// ===== pop-ups separados de telas e cameras (abrem so quando o app principal esta minimizado) =====
const PW={scr:$('pwScr'),cam:$('pwCam')},PMW=260,PMH=170;
const shareWindows=new Map(),shareLayout=$('shareLayout'),group=PW.scr;
let groupHidden=false,shareZ=8600,lastDocked=false;
const unpinnedTiles=new Set();
const PIN_SVG='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 1.5h6l-.8 1.3v3.2l2 2.6H3.8l2-2.6V2.8z" fill="#5ea6ea" stroke="#1d4f91" stroke-linejoin="round"/><path d="M5.6 3h2" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M8 8.7v5.8" stroke="#4d6b94" stroke-width="1.5" stroke-linecap="round"/></svg>';
const UNPIN_SVG='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="8" rx="1" fill="#dcebfa" stroke="#1d4f91"/><path d="M1.5 2.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1V4h-9z" fill="#5ea6ea" stroke="#1d4f91"/><rect x="6.5" y="6.5" width="8" height="8" rx="1" fill="#fff" stroke="#1d4f91"/><path d="M6.5 7.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V9h-8z" fill="#5ea6ea" stroke="#1d4f91"/></svg>';
function setTileUnpinned(id,v){if(v)unpinnedTiles.add(id);else unpinnedTiles.delete(id);const e=shareWindows.get(id);if(e)e.hidden=false;arrangeShareWindows()}
shareLayout.value=LS.shareLayout==='split'?'split':'group';
shareLayout.onchange=()=>{LS.shareLayout=shareLayout.value;groupHidden=false;arrangeShareWindows()};
const allShares=()=>['screens','cams'].flatMap(id=>[...$(id).children].filter(t=>t.classList.contains('tile')));
function clampPW(pw){const r=pw.getBoundingClientRect();pw.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';pw.style.top=Math.max(0,Math.min(r.top,AH()-r.height))+'px'}
function moveShareWindow(el,bar,raise){
 bar.onpointerdown=e=>{
  if(e.button||e.target.closest('button,.wb')||el.classList.contains('mx'))return;
  const r=el.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  pdrag(e,v=>{el.style.left=Math.max(0,Math.min(innerWidth-r.width,v.clientX-dx))+'px';el.style.top=Math.max(0,Math.min(AH()-32,v.clientY-dy))+'px'});
 };
 el.addEventListener('pointerdown',raise,true);
}
function createShareWindow(tile,source){
 const el=document.createElement('section'),bar=document.createElement('div'),title=document.createElement('span'),controls=document.createElement('i');
 const maximize=document.createElement('u'),hide=document.createElement('u');
 el.className='xw share-source';el.dataset.kind=source==='screens'?'screen':'camera';bar.className='tb';controls.className='wb';
 maximize.dataset.g='max';maximize.title='Maximizar ou restaurar';hide.className='x';hide.title='Ocultar janela';
 title.textContent=tile.querySelector('b')?.textContent||'Transmissão';const pin=document.createElement('u');pin.className='pinw';pin.textContent='🗖';pin.title='Fixar esta tela dentro do app';pin.onclick=()=>setTileUnpinned(tile.id,false);controls.append(pin,maximize,hide);bar.append(title,controls);el.append(bar,tile);tile.style.display='';
 const n=shareWindows.size%9,width=Math.min(innerWidth-16,source==='screens'?620:410),height=Math.min(AH()-16,source==='screens'?390:300);
 Object.assign(el.style,{width:width+'px',height:height+'px',left:Math.max(4,Math.min(30+n*28,innerWidth-width-6))+'px',top:Math.max(4,Math.min(45+n*26,AH()-height-6))+'px',zIndex:++shareZ});
 const entry={el,tile,source,hidden:false,observer:null};
 shareWindows.set(tile.id,entry);
 entry.observer=new MutationObserver(()=>{if(!el.contains(tile)){entry.observer.disconnect();shareWindows.delete(tile.id);unpinnedTiles.delete(tile.id);el.remove();if(tile.classList.contains('focus'))unfocus();arrangeShareWindows()}});
 entry.observer.observe(el,{childList:true});
 maximize.onclick=()=>el.classList.toggle('mx');bar.ondblclick=e=>{if(!e.target.closest('.wb'))maximize.click()};
 hide.onclick=()=>{if(tile.classList.contains('focus'))unfocus();if(lastDocked&&unpinnedTiles.has(tile.id)){setTileUnpinned(tile.id,false);return}entry.hidden=true;arrangeShareWindows()};
 moveShareWindow(el,bar,()=>el.style.zIndex=++shareZ);rzify(el,200,145);document.body.append(el);
 const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
}
function arrangeShareWindows(){
 const app=$('app'),active=!app.hidden&&!app.classList.contains('appoff');
 const docked=active&&!focusFS&&!app.classList.contains('appmin');lastDocked=docked;
 const split=!docked&&shareLayout.value==='split';
 const destination=docked?$('main'):group.querySelector('.pbody');
 if($('screens').parentNode!==destination){
  if(docked)destination.prepend($('screens'),$('cams'));else destination.append($('screens'),$('cams'));
 }
 if(split){
  for(const tile of allShares())createShareWindow(tile,tile.parentElement.id);
 }else if(docked){
  for(const [id,{el,tile,source,observer}] of [...shareWindows]){
   if(unpinnedTiles.has(id))continue;
   observer.disconnect();if(el.contains(tile))$(source).append(tile);el.remove();shareWindows.delete(id);
   const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
  }
  for(const tile of allShares())if(unpinnedTiles.has(tile.id))createShareWindow(tile,tile.parentElement.id);
 }else if(shareWindows.size){
  for(const {el,tile,source,observer} of shareWindows.values()){
   observer.disconnect();if(el.contains(tile))$(source).append(tile);el.remove();
   const video=tile.querySelector('video');if(video?.srcObject)video.play().catch(()=>{});
  }
  shareWindows.clear();
 }
 group.hidden=docked||split||!active||groupHidden||!allShares().length;
 for(const entry of shareWindows.values())entry.el.hidden=!active||entry.hidden;
 $('reoScr').hidden=docked?![...shareWindows.values()].some(w=>w.hidden):split?![...shareWindows.values()].some(w=>w.hidden):!(groupHidden&&allShares().length);
 $('reoCam').hidden=true;syncFloatingCams();
 const tiles=[...allShares(),...[...shareWindows.values()].map(w=>w.tile)];
 for(const t of tiles){const h=t.firstElementChild;if(!h)continue;let b=h.querySelector('.pinb');
  if(!b){b=document.createElement('button');b.type='button';b.className='pinb';b.onclick=e=>{e.stopPropagation();setTileUnpinned(t.id,!unpinnedTiles.has(t.id))};h.append(b)}
  const un=unpinnedTiles.has(t.id),txt=un?'Fixar':'Desafixar';
  if(b.dataset.s!==txt){b.dataset.s=txt;b.textContent=(un?'🗖 ':'🗗 ')+txt;b.title=un?'Encaixar esta tela de volta dentro do app':'Soltar só esta tela numa janela separada'}
  b.hidden=!docked}
 for(const w of shareWindows.values()){const g=w.el.querySelector('.pinw');if(g)g.hidden=!docked}
 const pb=$('pinScr');if(pb)pb.hidden=true;
}
function hostMedia(){arrangeShareWindows()}

function pdrag(e,fn){
 e.preventDefault();const id=e.pointerId,handle=e.currentTarget;
 try{handle.setPointerCapture(id)}catch(err){}
 const move=ev=>{if(ev.pointerId===id)fn(ev)};
 const stop=ev=>{if(ev.pointerId!==id)return;removeEventListener('pointermove',move);removeEventListener('pointerup',stop);removeEventListener('pointercancel',stop)};
 addEventListener('pointermove',move);addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
}
function initPW(k){const pw=PW[k],tb=pw.querySelector('.tb'),[mn,mx,xx]=tb.querySelectorAll('.wb u');
  pw.addEventListener('pointerdown',()=>{pw.style.zIndex=++shareZ},true);
  xx.onclick=()=>{groupHidden=true;arrangeShareWindows()};
  mn.onclick=()=>pw.classList.toggle('min');
  const tgl=()=>{pw.classList.remove('min');pw.classList.toggle('max');const m=pw.classList.contains('max');mx.textContent=m?'▭':'□';mx.title=m?'Restaurar':'Maximizar'};
  mx.onclick=tgl;tb.addEventListener('dblclick',e=>{if(!e.target.closest('.wb'))tgl()});
  tb.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('.wb')||pw.classList.contains('max'))return;
    const r=pw.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    pdrag(e,ev=>{pw.style.left=Math.min(Math.max(0,ev.clientX-dx),innerWidth-r.width)+'px';pw.style.top=Math.min(Math.max(0,ev.clientY-dy),innerHeight-r.height)+'px'})});
  ['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;
    g.addEventListener('pointerdown',e=>{if(e.button)return;const r=pw.getBoundingClientRect();
      pdrag(e,ev=>{const dx=ev.clientX-e.clientX,dy=ev.clientY-e.clientY;let x=r.left,y=r.top,w=r.width,h=r.height;
        if(d.includes('e'))w=r.width+dx;if(d.includes('s'))h=r.height+dy;
        if(d.includes('w')){w=r.width-dx;x=r.left+dx}if(d.includes('n')){h=r.height-dy;y=r.top+dy}
        if(w<PMW){if(d.includes('w'))x-=PMW-w;w=PMW}if(h<PMH){if(d.includes('n'))y-=PMH-h;h=PMH}
        if(x<0){w+=x;x=0}if(y<0){h+=y;y=0}w=Math.min(w,innerWidth-x);h=Math.min(h,innerHeight-y);
        Object.assign(pw.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})})});pw.append(g)})}
initPW('scr');
group.querySelector('.tb span').textContent='Telas e câmeras compartilhadas';
group.querySelector('.pchips').style.display='none';
group.querySelector('.wb .x').onclick=()=>{if(group.querySelector('.tile.focus'))unfocus();groupHidden=true;arrangeShareWindows()};
group.querySelector('.pbody').append($('screens'),$('cams'));

for(const id of ['screens','cams'])new MutationObserver(records=>{
 if(records.some(r=>[...r.addedNodes].some(n=>n.classList?.contains('tile'))))groupHidden=false;
 arrangeShareWindows();
}).observe($(id),{childList:true});
new MutationObserver(arrangeShareWindows).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
document.addEventListener('fullscreenchange',arrangeShareWindows);
addEventListener('resize',arrangeShareWindows);
$('reoScr').textContent='▣ Reabrir transmissões';
$('reoScr').onclick=()=>{groupHidden=false;for(const entry of shareWindows.values())entry.hidden=false;arrangeShareWindows()};
Object.assign(group.style,{left:'18px',top:'55px',width:Math.min(680,innerWidth-36)+'px',height:Math.min(440,AH()-70)+'px'});
addEventListener('resize',()=>{for(const el of [group,...[...shareWindows.values()].map(w=>w.el)])if(!el.hidden&&!el.classList.contains('mx')&&!el.classList.contains('max'))clampPW(el)});

glyph();

