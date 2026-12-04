// ===== contatos: janela, dica ao passar o mouse e perfil flutuante =====
$('chatBtn').onclick=()=>openChat();
const CAPP=APPS.find(a=>a[0]==='contacts');
function openContacts(){if(!MYTAG)return toast('Entre em uma conta para ver seus contatos.');openApp(CAPP)}
const ftip=E('div');ftip.id='ftip';document.body.append(ftip);let ftT;
function hideFTip(){clearTimeout(ftT);ftip.classList.remove('show')}
function showFTip(tag,el){const f=fget(tag);if(!f)return;const i=finfo(f);ftip.textContent='';
 const mk=(c,t)=>{const e=E('div',c);if(t!=null)e.textContent=t;return e};
 const top=mk('ftt'),fr=E('span','fr '+(i.on?stc(i.p.stat):'s-off')),im=E('img','av');im.src=i.avatar||DEF;fr.append(im);
 const nb=mk('ftn'),n1=mk('ftb',i.alias);n1.style.color=okNC(i.p.nc)||'';nb.append(n1,mk('fts','#'+i.tag+(i.real&&i.real!==i.alias?' · '+i.real:'')));top.append(fr,nb);ftip.append(top);
 ftip.append(mk('ftl',(i.on?STL[SK(i.p.stat)]:'Offline')+(i.on&&i.p.st?' — '+i.p.st:'')));
 if(i.on&&i.p.mu)ftip.append(mk('ftm','♫ '+i.p.mu));
 if(i.p.bio)ftip.append(mk('ftbio',i.p.bio.length>140?i.p.bio.slice(0,140)+'…':i.p.bio));
 ftip.append(mk('ftf',i.on?'Clique para ver o perfil completo':'Visto por último: '+fAgo(i.ls)+' · clique para ver o perfil'));
 const r=el.getBoundingClientRect();let x=r.right+8;if(x+ftip.offsetWidth>innerWidth-8)x=r.left-ftip.offsetWidth-8;if(x<8)x=Math.max(8,Math.min(r.left,innerWidth-ftip.offsetWidth-8));
 let y=r.top;if(y+ftip.offsetHeight>innerHeight-8)y=innerHeight-ftip.offsetHeight-8;ftip.style.left=x+'px';ftip.style.top=Math.max(8,y)+'px';
 clearTimeout(ftT);ftT=setTimeout(()=>ftip.classList.add('show'),120)}
let FM=null;function fmClose(){if(FM){FM.remove();FM=null}}
function fMenu(x,y,tag){fmClose();const m=E('div','gdd');
 const it=(t,fn)=>{const d=E('div','gdi','<i></i>'),sp=E('span');sp.textContent=t;d.append(sp);d.onclick=e=>{e.stopPropagation();fmClose();fn()};m.append(d)};
 it('👤 Ver perfil',()=>openFriendWin(tag));it('✏ Renomear',()=>renFriend(tag));it('📋 Copiar #',()=>copyTag(tag));it('🗑 Remover contato',()=>delFriend(tag));
 document.body.append(m);m.style.left=Math.max(4,Math.min(x,innerWidth-m.offsetWidth-4))+'px';m.style.top=Math.max(4,Math.min(y,innerHeight-m.offsetHeight-4))+'px';FM=m}
document.addEventListener('pointerdown',e=>{if(FM&&!e.target.closest('.gdd'))fmClose()},true);
function contactsWin(b,w){
 b.style.cssText+=';padding:0;gap:0;justify-content:flex-start;align-items:stretch;background:#e8f1fa';
 const hd=E('div','cwh'),m1=E('div','cwme'),mb=E('b'),cp=E('button'),sr=E('div','cwsr'),inp=E('input'),ad=E('button','green'),gr=E('div','cwg'),ft=E('div','cws');
 m1.append(document.createTextNode('Sua #: '));mb.textContent='#'+MYTAG;cp.type='button';cp.textContent='📋 Copiar';cp.style.cssText='padding:1px 8px;font-size:11px';cp.onclick=()=>copyTag(MYTAG);m1.append(mb,cp);
 inp.type='text';inp.placeholder='Pesquisar contatos...';inp.oninput=()=>cwr();
 ad.type='button';ad.innerHTML='<svg class="pls" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="plg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6ffc0"/><stop offset=".5" stop-color="#7fdc52"/><stop offset=".51" stop-color="#36a824"/><stop offset="1" stop-color="#5fcf3c"/></linearGradient></defs><path d="M6 1.5h4v4.5h4.5v4H10v4.5H6V10H1.5V6H6z" fill="url(#plg)" stroke="#24731a" stroke-width="1" stroke-linejoin="round"/><path d="M6.8 2.4h2.4v4.4h4.4" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".9" stroke-linecap="round"/></svg>Adicionar';ad.onclick=()=>openAdd();sr.append(inp,ad);hd.append(m1,sr);
 const tile=x=>{const i=x.i,t=E('div','cwt'+(i.on?'':' off'));
  const fr=E('span','fr big '+(i.on?stc(i.p.stat):'s-off')),im=E('img','av');im.src=i.avatar||DEF;fr.append(im);
  const nm=E('b');nm.textContent=i.alias;nm.style.color=okNC(i.p.nc)||'';const sm=E('small');sm.textContent=i.on?(i.p.st||STL[SK(i.p.stat)]):'Offline';
  t.append(fr,nm,sm);t.onmouseenter=()=>showFTip(i.tag,t);t.onmouseleave=hideFTip;
  t.onclick=()=>{hideFTip();openFriendWin(i.tag)};t.oncontextmenu=e=>{e.preventDefault();hideFTip();fMenu(e.clientX,e.clientY,i.tag)};return t};
 function cwr(){hideFTip();const q=inp.value.trim().toLowerCase();gr.textContent='';
  const L=FRL.map(f=>({f,i:finfo(f)})).filter(x=>!q||x.i.alias.toLowerCase().includes(q)||x.f.t.includes(q)||x.i.real.toLowerCase().includes(q)).sort((a,c)=>a.i.alias.localeCompare(c.i.alias));
  if(!FRL.length){const e=E('div','fhint');e.textContent='Você ainda não tem contatos. Clique em ➕ Adicionar e digite a # do amigo, por exemplo:  #AeroChat';gr.append(e)}
  else if(!L.length){const e=E('div','fhint');e.textContent='Nenhum contato encontrado.';gr.append(e)}
  [['Online',L.filter(x=>x.i.on)],['Offline',L.filter(x=>!x.i.on)]].forEach(([n,a])=>{if(!a.length)return;const h=E('div','cwgh');h.textContent=n+' ('+a.length+')';const g=E('div','cwgrid');a.forEach(x=>g.append(tile(x)));gr.append(h,g)});
  ft.textContent=FRL.length+' contato'+(FRL.length===1?'':'s')+' · '+FRL.filter(f=>finfo(f).on).length+' online'}
 b.append(hd,gr,ft);window._cwr=cwr;w.stop=()=>{if(window._cwr===cwr)window._cwr=null;hideFTip()};cwr();presPoll()}
const FW={};
