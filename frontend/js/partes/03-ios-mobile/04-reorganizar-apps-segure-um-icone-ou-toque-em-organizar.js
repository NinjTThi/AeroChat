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

