// ===== apps =====
const EXAPP='assets/imagens/aplicativos/imagem-096.png',NAVB='assets/imagens/aplicativos/imagem-097.png',NAVF='assets/imagens/aplicativos/imagem-098.png',NICP={star:'assets/imagens/aplicativos/imagem-099.png',desk:'assets/imagens/aplicativos/imagem-100.png',recent:'assets/imagens/aplicativos/imagem-101.png',lib:'assets/imagens/aplicativos/imagem-102.png',docs:'assets/imagens/aplicativos/imagem-103.png',music:'assets/imagens/aplicativos/imagem-104.png',pics:'assets/imagens/aplicativos/imagem-105.png',vids:'assets/imagens/aplicativos/imagem-106.png',pc:'assets/imagens/aplicativos/imagem-107.png',net:'assets/imagens/aplicativos/imagem-108.png'},FIC={x:'assets/imagens/aplicativos/imagem-109.png',w:'assets/imagens/aplicativos/imagem-110.png',p:'assets/imagens/aplicativos/imagem-111.png'};
const fico=i=>{const e=((i.n||'').split('.').pop()||'').toLowerCase();return /^(xls|xlsx|xlsm|csv|ods)$/.test(e)?FIC.x:/^(doc|docx|rtf|odt|txt)$/.test(e)?FIC.w:/^(ppt|pptx|pps|odp)$/.test(e)?FIC.p:DOCI};
const GALI='assets/imagens/aplicativos/imagem-112.png';const APPS=[['calc',ICO.calc,'Calculadora',calc,330,440],['note',ICO.note,'Bloco de Notas',note,920,640],['paint',ICO.paint,'Paint',paint,660,490],['wmp',IMG(WMPI),'Media Player',wmp,760,480],['cal',CALSVG,'Calendário',calApp,940,600],['snake',ICO.snake,'Cobrinha',snake,540,610],['dama',ICO.dama,'Damas',dama,840,640],['xad',ICO.xad,'Xadrez',xad,780,650],['sol',ICO.sol,'Paciência',sol,820,680],['files',IMG(EXAPP),'Arquivos',filesWin,720,470],['gal',IMG(GALI),'Galeria de Fotos',galApp,860,600],['trash',IMG(PNG.bine),'Lixeira',trashWin,620,420],['chat',ICO.chat,'MSN',null,0,0],['contacts',IMG(PNG.users),'Contatos',contactsWin,580,500,'hid']];
const NOTEX=/\.(txt|md|log|csv|tsv|json|xml|ini|cfg|conf|yml|yaml|rtf|html?|docx?|odt)$/i;const W={};APPS.forEach(a=>W[a[0]]={});let z=8000,chatFl=false;
const getPins=()=>{try{const p=JSON.parse(LS.pins2||'null');if(Array.isArray(p))return p}catch(e){}return['chat','files','wmp']};
const setPins=p=>{LS.pins2=JSON.stringify(p)};
const isOpen=id=>id==='chat'?(!$('app').hidden&&!$('app').classList.contains('appoff')):!!W[id].el;
const bar=E('div');bar.id='tbar';const orb=E('div');orb.id='orb';orb.textContent='⊞';orb.title='Iniciar';
const mid=E('div');mid.id='tmid';const tray=E('div');tray.id='tray';bar.append(orb,mid,tray);document.body.append(bar);
const pop=el=>{el.classList.remove('wopen');void el.offsetWidth;el.classList.add('wopen');setTimeout(()=>el.classList.remove('wopen'),300)};
const ordApps=()=>{let o=[];try{o=JSON.parse(LS.tbo||'["chat","files","note"]')}catch(e){}if(!Array.isArray(o))o=[];return[...APPS].sort((x,y)=>{const i=o.indexOf(x[0]),j=o.indexOf(y[0]);return(i<0?99+APPS.indexOf(x):i)-(j<0?99+APPS.indexOf(y):j)})};
function render(){if(window._tbd)return;const p=getPins();mid.textContent='';
 ordApps().forEach(a=>{const id=a[0];if(!p.includes(id)&&!isOpen(id))return;
  const t=E('div','ti'+(isOpen(id)?' on':'')+(id==='chat'&&chatFl?' flash':''),a[1]);t.dataset.id=id;
  t.onclick=e=>{if(t._dd)return;e.stopPropagation();hideTp();ctx.hidden=true;closeFly();sm7.classList.remove('open');toggleApp(a)};
  t.onmouseenter=()=>{clearTimeout(tpT);if(!tp.hidden||!isOpen(id))showTp(a,t);else tpT=setTimeout(()=>showTp(a,t),160)};t.onmouseleave=schedHide;
  t.oncontextmenu=e=>{e.preventDefault();hideTp();showCtx(a,e.clientX,e.clientY)};
  t.onmousemove=e=>{t._x=e.clientX;if(t._r)return;t._r=requestAnimationFrame(()=>{t._r=0;t.style.setProperty('--mx',(t._x-t.getBoundingClientRect().left)+'px')})};
  tbDrag(t);W[id].t=t;mid.append(t)})}
function bounce(id){const t=W[id].t;if(t){t.classList.add('new');setTimeout(()=>t.classList.remove('new'),600)}}
// ===== janelas dos apps =====
const FIT={
 dama:b=>{const g=b.querySelector('.gbd'),l=b.querySelector('.dl'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g||!l)return;g.style.setProperty('--q',Math.max(22,Math.min(120,Math.floor(Math.min(b.clientWidth-2*l.offsetWidth-76,b.clientHeight-m.offsetHeight-s.offsetHeight-68)/8)))+'px')},
 xad:b=>{const g=b.querySelector('.gbd'),s=b.querySelector('.gst'),m=b.querySelector('.gmn');if(!g)return;g.style.setProperty('--q',Math.max(22,Math.min(110,Math.floor(Math.min((b.clientWidth-52)/8,(b.clientHeight-m.offsetHeight-s.offsetHeight-76)/6.3))))+'px')},
 sol:b=>{const S=b.querySelector('.sol'),m=b.querySelector('.gmn'),q=b.querySelector('.gsb');if(!S)return;S.style.zoom=Math.max(.7,Math.min(3.2,Math.min(b.clientWidth/570,(b.clientHeight-(m?m.offsetHeight:0)-(q?q.offsetHeight:0))/470)))},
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
const closeById=id=>id==='chat'?closeMsn():closeApp(W[id]);
