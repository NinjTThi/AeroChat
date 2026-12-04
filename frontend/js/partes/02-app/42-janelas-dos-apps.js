// ===== janelas dos apps =====
const FIT={
 dama:b=>{const g=b.querySelector('.gbd'),l=b.querySelector('.dl'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g||!l)return;g.style.setProperty('--q',Math.max(22,Math.min(120,Math.floor(Math.min(b.clientWidth-2*l.offsetWidth-76,b.clientHeight-m.offsetHeight-s.offsetHeight-68)/8)))+'px')},
 xad:b=>{const g=b.querySelector('.gbd'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g)return;g.style.setProperty('--q',Math.max(22,Math.min(110,Math.floor(Math.min((b.clientWidth-52)/8,(b.clientHeight-m.offsetHeight-s.offsetHeight-76)/6.3))))+'px')},
 sol:b=>{const S=b.querySelector('.sol'),m=b.querySelector('.gmn'),q=b.querySelector('.gsb');if(!S)return;S.style.zoom=Math.max(.35,Math.min(3.2,Math.min(b.clientWidth/570,(b.clientHeight-(m?m.offsetHeight:0)-(q?q.offsetHeight:0))/470)))},
 paint:(b,w)=>w.pfit&&w.pfit()};
function fitApp(id,b,w){const f=FIT[id];if(!f)return;const ro=new ResizeObserver(()=>f(b,w));ro.observe(b);const sv=w.stop;w.stop=()=>{ro.disconnect();sv&&sv()}}
function open(a){const w=W[a[0]];if(w.el){w.el.style.display='flex';w.el.style.zIndex=++z;pop(w.el);return}
 const el=E('div','xw wopen'),n=Object.keys(W).filter(k=>W[k].el).length;el.dataset.app=a[0];el.style.cssText+=`left:${120+n*28}px;top:${50+n*28}px;width:${a[4]}px;height:${a[5]}px`;
 el.innerHTML=`<div class="tb"><span>${a[1]} ${a[2]}</span><i class="wb"><u data-g="min"></u><u data-g="max"></u><u class="x"></u></i></div><div class="xb"></div>`;
 const b=el.querySelector('.xb'),u=el.querySelectorAll('.wb u');w.el=el;w.stop=w.onMin=w.onMax=w.onRestore=null;
 u[0].onclick=()=>minApp(w);u[1].onclick=()=>{if(!w.onMax?.())el.classList.toggle('mx')};u[2].onclick=()=>closeApp(w);
 el.onpointerdown=()=>el.style.zIndex=++z;
 el.querySelector('.tb').onpointerdown=e=>{if(e.target.closest('.wb')||el.classList.contains('mx'))return;let _p=0,_ev;const dx=e.clientX-el.offsetLeft,dy=e.clientY-el.offsetTop,mv=ev=>{_ev=ev;if(_p)return;_p=requestAnimationFrame(()=>{_p=0;el.style.left=_ev.clientX-dx+'px';el.style.top=Math.max(0,Math.min(_ev.clientY-dy,innerHeight-80))+'px'})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 el.querySelector('.tb').ondblclick=e=>{if(!e.target.closest('.wb')){if(!w.onMax?.())el.classList.toggle('mx')}};
 document.body.append(el);el.style.zIndex=++z;rzify(el,Math.round(a[4]*.55),Math.round(a[5]*.5));a[3](b,w);fitApp(a[0],b,w);if(GAMES.has(a[0]))gS('open');render();bounce(a[0]);setTimeout(()=>el.classList.remove('wopen'),300)}
function minApp(w,force=false){const el=w.el;if(!el||el.style.display==='none')return;if(!force&&w.onMin?.())return;
 clearTimeout(w.minTimer);el.classList.add('wmin');w.minTimer=setTimeout(()=>{el.style.display='none';el.classList.remove('wmin')},180)}
 function restoreWindow(w){clearTimeout(w.minTimer);w.el.classList.remove('wmin');w.el.style.display='flex';w.el.style.zIndex=++z;pop(w.el)}
function closeApp(w){const el=w.el;if(!el)return;clearTimeout(w.minTimer);w.stop&&w.stop();w.el=null;el.classList.add('wcls');setTimeout(()=>el.remove(),170);render()}
function toggleApp(a){const id=a[0];if(id==='chat')return toggleChat();const w=W[id];if(!w.el)return open(a);const s=w.el.style;
 if(s.display==='none'||w.el.classList.contains('wmin')){w.onRestore?.();restoreWindow(w)}else if(w.el.dataset.mediaMode==='mini'){w.onRestore();restoreWindow(w)}else if(+s.zIndex===z)minApp(w);else s.zIndex=++z}
function openApp(a){if(a[0]==='chat')return restoreApp();const w=W[a[0]];if(!w.el)return open(a);restoreWindow(w)}
window.__aero={APPS:()=>APPS,W,openApp,minApp,restoreApp,closeById:id=>closeById(id),openG:()=>openG(),openContacts:()=>openContacts(),gearIcon:IMG(PNG.gear),usersIcon:IMG(PNG.users)};
const closeById=id=>id==='chat'?closeMsn():closeApp(W[id]);
