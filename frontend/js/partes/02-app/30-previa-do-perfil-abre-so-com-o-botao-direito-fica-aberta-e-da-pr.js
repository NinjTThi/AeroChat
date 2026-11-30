// ===== previa do perfil: abre so com o botao direito, fica aberta e da pra passar o mouse nela =====
let cardKey=null;
function fillCard(r){const p=r._p;if(!p)return;const id=r.dataset.id,on=r._on,own=r._own,ud=(id&&users[id])||p,box=$('hcard');
  const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
  box.textContent='';
  const hb=mk('div','hb');hb.style.background=bgOf(p.color,p.sc);if(okImg(p.banner)){const i=mk('img');i.src=p.banner;hb.append(i)}
  const hd=mk('div','hd'),f=mk('span','fr big '+(on?stc(p.stat):'s-off')),a=mk('img','av');a.src=okImg(p.avatar)?p.avatar:DEF;f.append(a);
  hd.append(f,(()=>{const h=mk('h3','',p.name+(own?' (você)':''));h.style.color=okNC(p.nc);return h})(),mk('div','hs',on?STL[SK(p.stat)]+(p.st?' — '+p.st:''):'Offline'));
  const ac=on?act(own?{voice:!!mic,muted:me.muted,deaf:me.deaf,cam:!!camStream}:ud):'';if(ac)hd.append(mk('div','ha',ac));if(on&&p.mu)hd.append(mk('div','ha','♫ '+p.mu));
  if(on||p.bio)hd.append(mk('div','hbio',p.bio||'Sem descrição.'));
  const bt=mk('button','','Ver perfil completo');bt.onclick=()=>{hideCard();openProf(p,own)};hd.append(bt);
  if(!own&&p.tag&&typeof MYTAG!=='undefined'&&MYTAG&&p.tag!==MYTAG&&!fget(p.tag)){const ab=mk('button','green');ab.innerHTML='<svg class="pls" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="plg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ffc0"/><stop offset=".5" stop-color="#7fdc52"/><stop offset=".51" stop-color="#36a824"/><stop offset="1" stop-color="#5fcf3c"/></linearGradient></defs><path d="M6 1.5h4v4.5h4.5v4H10v4.5H6V10H1.5V6H6z" fill="url(#plg)" stroke="#24731a" stroke-width="1" stroke-linejoin="round"/><path d="M6.8 2.4h2.4v4.4h4.4" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-linecap="round"/></svg>Adicionar aos contatos';ab.style.marginLeft='6px';ab.onclick=()=>{const r=addFriend(p.tag);hideCard();toast(r.err||('Contato adicionado: #'+p.tag))};hd.append(ab)}
  box.append(hb,hd)}
function clampCard(x,y){const b=$('hcard'),w=b.offsetWidth,h=b.offsetHeight;
  b.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';b.style.top=Math.max(8,Math.min(y,innerHeight-h-8))+'px'}
function openCard(r,x,y){const b=$('hcard'),was=b.classList.contains('show');
  cardKey={id:r.dataset.id||'',own:!!r._own,name:r._p&&r._p.name};fillCard(r);clampCard(x,y);
  if(!was)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(cardKey)b.classList.add('show')}))}
function hideCard(){cardKey=null;$('hcard').classList.remove('show')}
function refreshCard(){if(!cardKey)return;let r=null;
  if(cardKey.own){r=$('me');r._p=me;r._own=true;r._on=true}
  else r=[...$('users').querySelectorAll('.user')].find(x=>x._p&&x._p.name===cardKey.name&&(x.dataset.id||'')===cardKey.id);
  if(!r)return hideCard();fillCard(r);const b=$('hcard');clampCard(parseFloat(b.style.left)||8,parseFloat(b.style.top)||8)}
$('users').addEventListener('contextmenu',e=>{const r=e.target.closest('.user');if(!r)return;e.preventDefault();openCard(r,e.clientX+2,e.clientY+2)});
$('me').addEventListener('contextmenu',e=>{e.preventDefault();const r=$('me');r._p=me;r._own=true;r._on=true;openCard(r,e.clientX+2,e.clientY+2)});
document.addEventListener('pointerdown',e=>{if(cardKey&&!e.target.closest('#hcard'))hideCard()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideCard()});
$('users').addEventListener('scroll',hideCard);addEventListener('blur',hideCard);addEventListener('resize',hideCard);

