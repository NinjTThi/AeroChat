(function(){
const app=document.getElementById('app');if(!app)return;
const $=id=>document.getElementById(id),A=()=>window.__aero,root=document.documentElement;
const mk=(tag,id,html)=>{const e=document.createElement(tag);if(id)e.id=id;if(html!=null)e.innerHTML=html;return e};
function say(t){const e=$('ios-toast');e.textContent=t;e.style.display='block';clearTimeout(say._t);say._t=setTimeout(()=>{e.style.display='none'},2200)}
const st=mk('div','ios-status','<span><span class="ios-sig"><i style="height:3px"></i><i style="height:5px"></i><i style="height:7px"></i><i style="height:9px"></i></span>AeroChat</span><span id="ios-clock"></span><span><button id="ios-desk" type="button" title="Voltar ao modo desktop">🖥️</button><button id="ios-fs" type="button" title="Tela cheia">⛶</button><i class="ios-bat"></i></span>');
const hb=mk('div','ios-homebar','<button id="ios-backbtn" type="button" aria-label="Fechar app" title="Fechar app"></button><button id="ios-homebtn" type="button" aria-label="Início"><i></i></button>');
const pill=mk('div','ios-fpill','<button type="button" data-a="back" title="Voltar">‹</button><button type="button" data-a="home" title="Início">⌂</button><button type="button" data-a="exit" title="Sair da tela cheia">⤡</button>');
const toast=mk('div','ios-toast');
const fbar=mk('button','ios-fbar','<span>👥 Amigos</span><i style="font-style:normal">▾</i>');fbar.type='button';app.append(fbar);
fbar.addEventListener('click',()=>{app.toggleAttribute('data-fcol');fbar.querySelector('i').textContent=app.hasAttribute('data-fcol')?'▸':'▾'});
const home=mk('div','ios-home','<div class="ios-grid"></div><div class="ios-dots">●</div><div class="ios-dock"></div>');
const grid=home.querySelector('.ios-grid'),dock=home.querySelector('.ios-dock');
const dsk=$('dsk');dsk?dsk.after(home):document.body.prepend(home);
document.body.append(st,hb,pill,toast);
function clk(){const c=$('ios-clock');if(c)c.textContent=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
clk();setInterval(clk,15000);
$('ios-desk').addEventListener('click',()=>window.__toggleMobile&&window.__toggleMobile());

// tela cheia do site (esconde barra de status/botão Home; usa a tela cheia do navegador quando existir)
function setFull(on){
 // a barra de status (em cima) e o botão Home (embaixo) continuam visíveis na tela cheia
 root.classList.remove('ios-full');
 if(on){if(!root.requestFullscreen){say('Este navegador não permite tela cheia aqui.');return}
  try{const r=root.requestFullscreen({navigationUI:'hide'});r&&r.catch&&r.catch(()=>{})}catch(e){}}
 else{try{if(document.fullscreenElement){const r=document.exitFullscreen();r&&r.catch&&r.catch(()=>{})}}catch(e){}}
 dispatchEvent(new Event('resize'));
}
window.__setIosFull=setFull;
$('ios-fs').addEventListener('click',()=>setFull(!document.fullscreenElement));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&root.classList.contains('ios-full'))setFull(false)});

function room(){
 if(app.hidden){say('Entre em uma sala primeiro.');return false}
 if(app.classList.contains('appoff')||app.classList.contains('appmin')){A()&&A().restoreApp()}
 return true}
function icon(parent,label,inner,action){
 const b=mk('button',null,'<div class="ios-tile"><span class="fr s-on"><span class="ios-in"></span></span></div><span></span>');b.type='button';b.className='ios-ic';b.setAttribute('aria-label',label);
 b.querySelector('.ios-in').insertAdjacentHTML('beforeend',inner);b.lastChild.textContent=label;b.addEventListener('click',action);parent.append(b);return b}
const apps=A()?A().APPS():[];
const add=(parent,id,action)=>{const a=apps.find(x=>x[0]===id);if(a)icon(parent,id==='chat'?'MSN':a[2],a[1],action||(()=>A().openApp(a)))};
// MSN = um único app com o site inteiro (amigos, sala, conversas, perfil, configurações)
add(dock,'chat',()=>{if(room())app.dataset.mobileView='msn'});
['files','wmp','gal'].forEach(id=>add(dock,id));
const X=A();if(X){icon(grid,'Contatos',X.usersIcon,()=>X.openContacts());icon(grid,'Configurações',X.gearIcon,()=>X.openG())}
['paint','cal','calc','note','snake','dama','xad','sol','trash'].forEach(id=>add(grid,id));

// ===== reorganizar apps (segure um ícone, ou toque em ✎ Organizar) =====
const ORK='aerochat-ios-order';let editing=false;
const allIc=()=>[...home.querySelectorAll('.ios-ic')];
function saveOrder(){try{localStorage.setItem(ORK,JSON.stringify({grid:[...grid.children].filter(x=>x.classList.contains('ios-ic')).map(x=>x.getAttribute('aria-label')),dock:[...dock.children].map(x=>x.getAttribute('aria-label'))}))}catch(e){}}
(function(){let o=null;try{o=JSON.parse(localStorage.getItem(ORK)||'null')}catch(e){}if(!o)return;
 const by=new Map(allIc().map(b=>[b.getAttribute('aria-label'),b])),used=new Set();
 [[grid,o.grid],[dock,o.dock]].forEach(([c,l])=>{(l||[]).forEach(n=>{const b=by.get(n);if(b&&!used.has(n)){used.add(n);c.append(b)}})});
 /* apps novos (que não estavam salvos) vão para o fim da grade */
 by.forEach((b,n)=>{if(!used.has(n)&&!(o.grid||[]).includes(n)&&!(o.dock||[]).includes(n))grid.append(b)});
})();
const ebtn=mk('button',null,'✎ Organizar');ebtn.type='button';ebtn.className='ios-editbtn';home.append(ebtn);
function enterEdit(){if(editing)return;editing=true;home.classList.add('ios-edit');ebtn.textContent='OK ✓'}
function exitEdit(){if(!editing)return false;editing=false;home.classList.remove('ios-edit');ebtn.textContent='✎ Organizar';saveOrder();return true}
ebtn.addEventListener('click',e=>{e.stopPropagation();editing?exitEdit():(enterEdit(),say('Arraste os ícones para reorganizar'))});
home.addEventListener('click',e=>{if(editing&&e.target.closest('.ios-ic')){e.stopImmediatePropagation();e.preventDefault()}},true);
home.addEventListener('contextmenu',e=>e.preventDefault());
let dEl=null,gh=null,lt=null,lx=0,ly=0,ox=0,oy=0,pend=null;
function swapEl(a,b){const m=document.createComment('');a.before(m);b.before(a);m.replaceWith(b)}
function startDrag(ic,x,y){dEl=ic;const r=ic.getBoundingClientRect();ox=x-r.left;oy=y-r.top;
 gh=ic.cloneNode(true);gh.classList.add('ios-ghost');gh.style.cssText='position:fixed;z-index:2147483100;pointer-events:none;margin:0;width:'+r.width+'px;left:'+(x-ox)+'px;top:'+(y-oy)+'px';
 document.body.append(gh);ic.classList.add('drag')}
function moveDrag(x,y){if(!gh)return;gh.style.left=(x-ox)+'px';gh.style.top=(y-oy)+'px';
 const t=document.elementFromPoint(x,y);if(!t)return;const o=t.closest('.ios-ic');
 if(o&&o!==dEl&&home.contains(o)){if(o.parentNode===dEl.parentNode){const nodes=[...o.parentNode.children];nodes.indexOf(dEl)<nodes.indexOf(o)?o.after(dEl):o.before(dEl)}else swapEl(dEl,o)}
 else if(!o){const c=t.closest('.ios-grid');if(c&&c!==dEl.parentNode&&!dEl.parentNode.classList.contains('ios-grid')===true)c.append(dEl)}}
function endDrag(){clearTimeout(lt);pend=null;if(gh){gh.remove();gh=null}if(dEl){dEl.classList.remove('drag');dEl=null;saveOrder()}}
home.addEventListener('pointerdown',e=>{if(e.target===ebtn)return;const ic=e.target.closest('.ios-ic');if(!ic)return;lx=e.clientX;ly=e.clientY;
 if(editing){e.preventDefault();startDrag(ic,e.clientX,e.clientY);return}
 pend=ic;clearTimeout(lt);lt=setTimeout(()=>{if(!pend)return;enterEdit();startDrag(pend,lx,ly);pend=null},450)});
addEventListener('pointermove',e=>{if(pend&&Math.hypot(e.clientX-lx,e.clientY-ly)>10){clearTimeout(lt);pend=null}
 if(dEl){e.preventDefault();moveDrag(e.clientX,e.clientY);lx=e.clientX;ly=e.clientY}else{lx=e.clientX;ly=e.clientY}},{passive:false});
addEventListener('pointerup',()=>{clearTimeout(lt);pend=null;endDrag()});addEventListener('pointercancel',()=>{clearTimeout(lt);pend=null;endDrag()});

// botões Voltar / Início (os popups não têm mais botões próprios)
const OV=[['partyPanel','#partyPanel .wb .x'],['afm','#afm .x'],['gsetm','#gscl'],['setm','#scl'],['profm','#pcl'],['pwScr','#pwScr .x'],['pwCam','#pwCam .x'],['chat','#cX']];
function vis(e){if(!e||e.hidden)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'}
function topOverlay(){{const fws=[...document.querySelectorAll('.xw.fw:not(.wcls)')].filter(vis).sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0));const fx=fws[0]&&fws[0].querySelector('.wb u');if(fx)return fx}for(const[id,sel]of OV){const e=$(id);if(!vis(e))continue;if(id==='chat'&&!e.classList.contains('pw'))continue;if(id==='partyPanel'&&e.classList.contains('party-bg'))continue;const x=document.querySelector(sel);if(x)return x}return null}
function goHome(){
  if(exitEdit())return;
 for(let n=0;n<8;n++){const x=topOverlay();if(!x)break;x.click()}
 const a=A();if(a)Object.keys(a.W).forEach(k=>{const w=a.W[k];if(w&&w.el&&w.el.style.display!=='none')a.minApp(w,true)});
 delete app.dataset.mobileView}
function goBack(){if(exitEdit())return;const x=topOverlay();if(x){x.click();return}
 const a=A();let closed=false;
 if(a&&a.W&&a.closeById){Object.keys(a.W).forEach(k=>{const w=a.W[k];if(w&&w.el&&w.el.style.display!=='none'){try{a.closeById(k)}catch(e){}closed=true}})}
 if(!closed&&app.dataset.mobileView==='msn'&&a&&a.closeById){try{a.closeById('chat')}catch(e){}}
 goHome()}
$('ios-homebtn').addEventListener('click',goHome);
$('ios-backbtn').addEventListener('click',goBack);
pill.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.a;if(k==='back')goBack();else if(k==='home')goHome();else setFull(false)});
})();