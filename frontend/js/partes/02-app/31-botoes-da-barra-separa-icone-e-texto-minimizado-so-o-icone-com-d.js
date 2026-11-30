// ===== botoes da barra: separa icone e texto (minimizado = so o icone, com dica ao passar o mouse) =====
function splitBtn(b){if(b.childNodes.length!==1||b.firstChild.nodeType!==3)return;const t=b.textContent.trim(),i=t.indexOf(' ');if(i<1)return;
  const ic=document.createElement('span'),tx=document.createElement('span');ic.className='ic';ic.textContent=t.slice(0,i);tx.className='tx';tx.textContent=' '+t.slice(i+1);
  b.textContent='';b.append(ic,tx);if(!b.title||b.dataset.auto){b.title=t.slice(i+1);b.dataset.auto='1'}}
{const top=$('top'),run=()=>top.querySelectorAll('button').forEach(splitBtn);run();new MutationObserver(run).observe(top,{childList:true,subtree:true})}

