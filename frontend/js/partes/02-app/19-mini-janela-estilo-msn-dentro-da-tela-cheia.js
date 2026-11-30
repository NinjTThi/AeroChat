// mini janela estilo MSN dentro da tela cheia
function fsPop(t,v){const own=t.id==='sc_me',mk=(a,c)=>{const e=document.createElement(a);if(c)e.className=c;return e};
 const p=mk('div','fsp'),tb=mk('div','tb'),ti=mk('span'),w=mk('i','wb'),mn=mk('u'),xx=mk('u','x');
 ti.textContent='✦ '+(own?'Sua tela':t.querySelector('b').textContent.replace('🖥 ',''));mn.textContent='–';mn.title='Minimizar';xx.textContent='✕';xx.title='Sair da tela cheia';w.append(mn,xx);tb.append(ti,w);
 const bd=mk('div','bd'),r1=mk('div','row'),lg=mk('div','fsm'),tx=mk('input');tx.type='text';tx.placeholder='Escreva uma mensagem...';
 if(!own){const sl=mk('input');sl.type='range';sl.min=0;sl.max=1;sl.step=.01;sl.value=v.volume;sl.oninput=()=>{v.muted=false;v.volume=+sl.value};const mu=mk('button');mu.innerHTML=v.muted?SPK_MUTE:SPK_HI;mu.title='Silenciar esta tela';mu.onclick=()=>{v.muted=!v.muted;mu.innerHTML=v.muted?SPK_MUTE:SPK_HI};r1.append(mu,sl);bd.append(r1)}
 tx.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&tx.value.trim()){$('txt').value=tx.value;tx.value='';sendMsg()}};
 bd.append(lg,tx);{const lv=mk('button');lv.textContent=own?'⏹ Parar de compartilhar':'⏏ Sair da tela';lv.onclick=()=>{unfocus();own?stopShare():leaveScr(t.id.slice(3))};bd.append(lv)}p.append(tb,bd);mn.onclick=()=>{p.classList.toggle('min');p.classList.remove('new')};xx.onclick=()=>unfocus();return p}
function popMsg(m){document.querySelectorAll('.fsp').forEach(p=>{const l=p.querySelector('.fsm'),d=document.createElement('div'),b=document.createElement('b');b.textContent=m.n+': ';d.append(b,emoNode(m.txt||(m.img?'📷 imagem':'')));l.append(d);while(l.children.length>30)l.firstChild.remove();l.scrollTop=l.scrollHeight;if(p.classList.contains('min')&&m.n!==me.name)p.classList.add('new')})}
