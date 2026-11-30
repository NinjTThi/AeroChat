// ===== menu de contexto (fixar / desafixar) =====
const ctx=E('div');ctx.id='ctx';ctx.hidden=true;document.body.append(ctx);
function showCtx(a,x,y){const id=a[0],p=getPins(),pn=p.includes(id),op=isOpen(id);ctx.textContent='';
 const it=(h,f)=>{const d=E('div','ci',h);d.onclick=e=>{e.stopPropagation();ctx.hidden=true;f()};ctx.append(d)};
 const hd=E('div','ch',a[1]+'<span></span>');hd.querySelector('span').textContent=a[2];ctx.append(hd);
 it(op?'Mostrar '+a[2]:'Abrir '+a[2],()=>{sm7.classList.remove('open');openApp(a)});
 if(op)it('Fechar janela',()=>closeById(id));
 ctx.append(E('div','cs'));
 it(pn?'Desafixar este programa da barra de tarefas':'Fixar este programa na barra de tarefas',()=>{setPins(pn?p.filter(i=>i!==id):[...p,id]);render();buildList()});
 if(window.dskHas&&id!=='trash'&&a[6]!=='hid'){const on=window.dskHas(id);it(on?'Remover da área de trabalho':'Adicionar à área de trabalho',()=>on?window.dskRm(id):window.dskAdd(id))}
 ctx.hidden=false;ctx.style.left=Math.max(4,Math.min(innerWidth-ctx.offsetWidth-4,x))+'px';ctx.style.top=Math.max(4,Math.min(innerHeight-ctx.offsetHeight-4,y>innerHeight-120?y-ctx.offsetHeight:y))+'px'}
