// reorganizar apps da barra de tarefas (arrastar)
function tbDrag(t){t.onpointerdown=e=>{if(e.button!==0)return;const sx=e.clientX;let on=0,shift=0,cur=0;
 const mv=ev=>{const dx=ev.clientX-sx;if(!on){if(Math.abs(dx)<7)return;on=1;window._tbd=1;hideTp();t.classList.add('drag');try{t.setPointerCapture(e.pointerId)}catch(_){}}
  cur=dx-shift;t.style.transform='translateX('+cur+'px)';
  const sibs=[...mid.children].filter(x=>x!==t),r=t.getBoundingClientRect(),c=r.left+r.width/2;
  let idx=sibs.findIndex(q=>{const g=q.getBoundingClientRect();return c<g.left+g.width/2});if(idx<0)idx=sibs.length;
  if(idx!==[...mid.children].indexOf(t)){const n0=t.getBoundingClientRect().left-cur;mid.insertBefore(t,sibs[idx]||null);const n1=t.getBoundingClientRect().left-cur;shift+=n1-n0;cur=dx-shift;t.style.transform='translateX('+cur+'px)'}},
 up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!on)return;
  const ids=[...mid.children].map(x=>x.dataset.id),prev=ordApps().map(a=>a[0]);LS.tbo=JSON.stringify([...ids,...prev.filter(i=>!ids.includes(i))]);
  t.style.transition='transform .16s';t.style.transform='';t.classList.remove('drag');t._dd=1;setTimeout(()=>t._dd=0,80);setTimeout(()=>{t.style.transition='';window._tbd=0;render()},180)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}}
