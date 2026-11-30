// ===== previa ao passar o mouse (com botao de fechar) =====
const tp=E('div');tp.id='tp';tp.hidden=true;document.body.append(tp);let tpT;
function hideTp(){clearTimeout(tpT);tp.hidden=true;tp.textContent=''}
function schedHide(){clearTimeout(tpT);tpT=setTimeout(hideTp,220)}
tp.onmouseenter=()=>clearTimeout(tpT);tp.onmouseleave=schedHide;
function showTp(a,t){clearTimeout(tpT);if(!ctx.hidden)return;const id=a[0],w=W[id];tp.textContent='';
 if(!isOpen(id)){tp.className='lbl';tp.textContent=a[2]}
 else{tp.className='';const h=E('div','th',a[1]+'<span class="tt"></span>');h.querySelector('.tt').textContent=a[2];
  const controls=E('i','wb');const x=E('u','x');controls.append(x);x.title='Fechar';x.tabIndex=0;x.setAttribute('role','button');x.setAttribute('aria-label','Fechar '+a[2]);x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.click()}};x.onclick=e=>{e.stopPropagation();closeById(id);hideTp()};h.append(controls);
  const pv=E('div','tv');
  if(id==='chat'){const L=[...$('msgs').children].slice(-5);pv.classList.add('tvm');L.forEach(m=>{const d=E('div');d.textContent=(m.textContent||'').trim().slice(0,60);pv.append(d)});if(!L.length)pv.textContent='Sem mensagens ainda';pv.onclick=()=>{openChat();hideTp()}}
  else{const el=w.el,mx=el.classList.contains('mx'),sw=mx?innerWidth:(parseFloat(el.style.width)||a[4]),sh=mx?innerHeight-40:(parseFloat(el.style.height)||a[5]),k=Math.min(244/sw,144/sh);
   const cl=el.cloneNode(true);cl.removeAttribute('id');cl.classList.remove('wopen','wmin','mx');cl.inert=true;cl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));const oc=el.querySelectorAll('canvas'),nc=cl.querySelectorAll('canvas');oc.forEach((c,i)=>{try{nc[i].getContext('2d').drawImage(c,0,0)}catch(e){}});
    const originalVideos=el.querySelectorAll('video');
    cl.querySelectorAll('video').forEach((video,index)=>{
     const source=originalVideos[index],poster=E('canvas',video.className);poster.hidden=video.hidden;
     poster.width=240;poster.height=Math.max(1,Math.round(240*(source.videoHeight||135)/(source.videoWidth||240)));
     poster.style.cssText='display:block;width:100%;height:100%;object-fit:contain';
     if(source.readyState>=2)try{poster.getContext('2d').drawImage(source,0,0,poster.width,poster.height)}catch(e){}
     video.replaceWith(poster);
    });
   Object.assign(cl.style,{position:'absolute',left:'0',top:'0',right:'auto',bottom:'auto',width:sw+'px',height:sh+'px',display:'flex',pointerEvents:'none',zIndex:0,transformOrigin:'0 0',transform:'scale('+k+')',margin:'0',animation:'none'});
   cl.style.left=(244-sw*k)/2+'px';cl.style.top=(144-sh*k)/2+'px';pv.append(cl);pv.onclick=()=>{openApp(a);hideTp()}}
  tp.append(h,pv)}
 tp.hidden=false;const r=t.getBoundingClientRect();tp.style.left=Math.max(4,Math.min(innerWidth-tp.offsetWidth-4,r.left+r.width/2-tp.offsetWidth/2))+'px';tp.style.bottom=(innerHeight-r.top+3)+'px'}
