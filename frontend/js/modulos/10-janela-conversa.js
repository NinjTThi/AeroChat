// ===== conversa: janela separada, redimensionavel, sem X =====
function rzify(el,mw,mh){['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const g=document.createElement('div');g.className='rz rz-'+d;g.addEventListener('pointerdown',e=>{if(e.button||el.classList.contains('mx')||el.classList.contains('min'))return;e.preventDefault();const r=el.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;let f=0,v;
 const mv=ev=>{v=ev;if(f)return;f=requestAnimationFrame(()=>{f=0;const dx=v.clientX-sx,dy=v.clientY-sy;let x=r.left,y=r.top,w=r.width,h=r.height;if(d.includes('e'))w+=dx;if(d.includes('s'))h+=dy;if(d.includes('w')){w-=dx;x+=dx}if(d.includes('n')){h-=dy;y+=dy}
  const MW=+el.dataset.mnw||mw,MH=+el.dataset.mnh||mh;if(w<MW){if(d.includes('w'))x-=MW-w;w=MW}if(h<MH){if(d.includes('n'))y-=MH-h;h=MH}if(y<0){if(d.includes('n'))h+=y;y=0}
  Object.assign(el.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up)});el.append(g)})}
function placeChat(){const c=$('chat'),a=$('app').getBoundingClientRect(),w=Math.min(360,innerWidth-16),h=Math.min(430,innerHeight-70);if(c.dataset.placed)return;c.dataset.placed=1;
 let x=a.left-w-14;if(x<8)x=a.right+14;if(x+w>innerWidth-8)x=Math.max(8,innerWidth-w-16);
 Object.assign(c.style,{left:x+'px',top:Math.max(8,Math.min(a.top+20,innerHeight-h-52))+'px',width:w+'px',height:h+'px'})}
let chatFR=false,chatGeo=null;
function syncChat(){const A=$('app'),c=$('chat'),cl=A.classList,m=$('main');
 if(A.hidden||cl.contains('appoff'))chatFR=false;
 const off=A.hidden||cl.contains('appoff')||cl.contains('chatoff'),mn=cl.contains('appmin');
 
 const mode=off?'none':chatFR?'float':mn?'none':'dock';
 c.hidden=mode==='none';if(mode==='none')return;
 if(mode==='float'){if(c.parentNode!==document.body)document.body.append(c);c.classList.add('pw');c.classList.remove('dk');
  if(c._m!=='float'){Object.assign(c.style,chatGeo||{left:'20px',top:'60px',width:Math.min(360,innerWidth-16)+'px',height:Math.min(430,innerHeight-58)+'px'});c.classList.remove('min')}}
 else{if(c.classList.contains('pw')&&c.style.left)chatGeo={left:c.style.left,top:c.style.top,width:c.style.width,height:c.style.height};
  ['left','top','width','height'].forEach(k=>c.style[k]='');c.classList.remove('pw');c.classList.add('dk');if(c.parentNode!==m)m.append(c);
  c.classList.remove('min')}
 $('cMin').title=mode==='float'?(mn?'Ocultar conversa':'Encaixar conversa'):'Separar conversa';c._m=mode}
function chatMin(){const A=$('app');if(A.classList.contains('appmin')&&chatFR){closeChat();return}
 chatFR=!chatFR;syncChat();$('ctb').classList.remove('new')}
{const c=$('chat'),tb=$('ctb');rzify(c,260,170);c.addEventListener('pointerdown',()=>{c.style.zIndex=54});
 tb.addEventListener('pointerdown',e=>{
  if(e.button||e.target.closest('.wb'))return;
  const initial=c.getBoundingClientRect(),startX=e.clientX,startY=e.clientY;
  const distanceX=startX-initial.left,distanceY=startY-initial.top;
  pdrag(e,event=>{
   if(Math.hypot(event.clientX-startX,event.clientY-startY)<6&&!chatFR)return;
   if(!chatFR){
    const app=$('app').getBoundingClientRect();
    if(event.clientX>=app.left&&event.clientX<=app.right&&event.clientY>=app.top&&event.clientY<=app.bottom)return;
    chatGeo={width:Math.min(initial.width,470,innerWidth-16)+'px',height:Math.min(initial.height,430,AH()-20)+'px'};
    chatFR=true;syncChat();c.style.zIndex=8850;
   }
   c.style.left=Math.max(0,Math.min(event.clientX-Math.min(distanceX,c.offsetWidth-20),innerWidth-c.offsetWidth))+'px';
   c.style.top=Math.max(0,Math.min(event.clientY-distanceY,AH()-38))+'px';
  });
 });
 $('cMin').onclick=e=>{e.stopPropagation();chatMin(1)};
 const _pm=popMsg;popMsg=function(m){_pm(m);if(c.classList.contains('min')&&m.n!==me.name)tb.classList.add('new')};
 new MutationObserver(syncChat).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
 addEventListener('resize',()=>{if(c.hidden||!c.classList.contains('pw'))return;const r=c.getBoundingClientRect();c.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';c.style.top=Math.max(0,Math.min(r.top,innerHeight-70))+'px'})}

// tela cheia do compartilhamento: sai do foco se o navegador saiu da tela cheia ou o video sumiu
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('app').classList.contains('focus')){focusFS=false;unfocus()}});
new MutationObserver(()=>{if(!document.querySelector('.tile.focus')){$('app').classList.remove('focus');if(focusFS&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});focusFS=false}}).observe($('screens'),{childList:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.tile.focus'))unfocus()});

