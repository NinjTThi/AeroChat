// ===== v4: sons Aero dos jogos, menus, dificuldade, configuracoes separadas, ordem da barra =====
const GAMES=new Set(['snake','dama','xad','sol']),GDFN=['','Fácil','Médio','Difícil'];
function gdf(k){const v=+LS['gd_'+k];if(v>=1&&v<=3)return v;const q=+LS.gdf;return q>=1&&q<=3?q:2}
let GAC=null;
function gS(k){if(LS.gsnd==='0')return;try{GAC=GAC||new AudioContext();if(GAC.state==='suspended')GAC.resume();
 const A=GAC,T=(f,t0,d,v)=>{const n=A.currentTime+t0;[[1,1],[2.76,.28],[5.4,.1]].forEach(([m,a])=>{const o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime((v||.2)*a,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+d/Math.pow(m,.3));o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+d+.05)})},
 Bb=(f0,f1,t0,d,v)=>{const n=A.currentTime+t0,o=A.createOscillator(),g=A.createGain();o.type='sine';o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d*.8);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.18,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+d+.03)};
 switch(k){
 case 'open':[784,988,1175].forEach((f,i)=>T(f,i*.11,.4,.22));T(1568,.33,.9,.18);break;
 case 'start':T(880,0,.25,.16);T(1319,.1,.5,.16);break;
 case 'sel':T(1568,0,.16,.1);break;
 case 'move':T(1047,0,.2,.13);T(1319,.06,.3,.1);break;
 case 'cap':Bb(420,1100,0,.14,.2);T(1760,.06,.35,.13);break;
 case 'eat':Bb(500,1300,0,.12,.2);T(1976,.05,.25,.1);break;
 case 'found':T(1319,0,.2,.14);T(1760,.09,.4,.14);break;
 case 'flip':Bb(300,800,0,.08,.14);break;
 case 'undo':Bb(1000,380,0,.16,.16);break;
 case 'err':T(330,0,.2,.1);break;
 case 'win':[659,784,988,1319,1568].forEach((f,i)=>T(f,i*.1,.5,.18));T(2093,.55,1.1,.16);break;
 case 'over':T(1175,0,.25,.16);T(880,.12,.25,.16);T(659,.24,.6,.16);break}}catch(e){}}
let GM=null;
function gmClose(){if(GM){GM._a.classList.remove('gopen');GM.remove();GM=null}}
function gmenu(a,items){gmClose();const m=document.createElement('div');m.className='gdd';items.forEach(it=>{if(!it){const x=document.createElement('div');x.className='gds';m.append(x);return}const d=document.createElement('div');d.className='gdi'+(it[3]===false?' dis':'');const i=document.createElement('i');i.textContent=it[2]?'✔':'';const sp=document.createElement('span');sp.textContent=it[0];d.append(i,sp);if(it[3]!==false)d.onclick=e=>{e.stopPropagation();gmClose();it[1]()};m.append(d)});document.body.append(m);const r=a.getBoundingClientRect();m.style.left=Math.max(4,Math.min(r.left,innerWidth-m.offsetWidth-4))+'px';m.style.top=r.bottom+'px';m._a=a;a.classList.add('gopen');GM=m}
document.addEventListener('pointerdown',e=>{if(GM&&!e.target.closest('.gdd')&&!e.target.closest('.gmn span'))gmClose()},true);
function gbar(key,o){const mn=E('div','gmn');const mk=(t,fn)=>{const s=E('span','',t);s.onclick=e=>{e.stopPropagation();if(GM&&GM._a===s)return gmClose();gmenu(s,fn())};s.onmouseenter=()=>{if(GM&&GM._a!==s)gmenu(s,fn())};mn.append(s)};
 mk('Jogo',o.game);mk('Dificuldade',()=>[1,2,3].map(v=>[GDFN[v],()=>{LS['gd_'+key]=String(v);o.onDiff(v)},gdf(key)===v]));if(o.help)mk('Ajuda',()=>[['Como jogar',()=>toast(o.help)]]);return mn}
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
// abas das janelas de configuracao (cada janela tem as suas)
document.querySelectorAll('.stabs').forEach(bar=>{const box=bar.parentNode;bar.querySelectorAll('.stab').forEach(t=>t.onclick=()=>{bar.querySelectorAll('.stab').forEach(x=>x.classList.toggle('on',x===t));box.querySelectorAll('.spn').forEach(p=>p.classList.toggle('on',p.id===t.dataset.p))})});
function gtab(id){const t=document.querySelector('#gsw .stab[data-p="'+id+'"]');t&&t.click()}
function gsync(){const v=mvol();$('g_vol').value=v;$('g_vp').textContent=v+'%';$('g_mut').checked=mmut();$('g_gsnd').checked=LS.gsnd!=='0';$('g_scs').checked=LS.scsnd!=='0';$('g_gdf').value=String((+LS.gdf>=1&&+LS.gdf<=3)?+LS.gdf:2)}
function openG(tab){$('setm').hidden=true;gsync();$('gsetm').hidden=false;if(tab)gtab(tab)}
$('gscl').onclick=()=>$('gsetm').hidden=true;$('gsetm').onclick=e=>{if(e.target===$('gsetm'))$('gsetm').hidden=true};
$('g_vol').oninput=e=>{LS.mvol=e.target.value;$('g_vp').textContent=e.target.value+'%';if(mmut()&&+e.target.value>0){LS.mmute='0';$('g_mut').checked=false}applyMaster()};
$('g_mut').onchange=e=>{LS.mmute=e.target.checked?'1':'0';applyMaster()};
$('g_gsnd').onchange=e=>{LS.gsnd=e.target.checked?'1':'0';if(e.target.checked)gS('open')};
$('g_scs').onchange=e=>{LS.scsnd=e.target.checked?'1':'0'};
$('g_gdf').onchange=e=>{LS.gdf=e.target.value;['snake','dama','xad','sol'].forEach(k=>{try{delete LS['gd_'+k]}catch(_){}})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('gsetm').hidden=true;gmClose()}});
// configuracoes do MSN
{const _sb=$('setBtn').onclick;$('setBtn').onclick=e=>{_sb(e);$('rm_cur').textContent=room;$('rm_new').value=''}}
{const F=$('mf_f'),S=$('mf_s'),B=$('mf_b'),I=$('mf_i'),C=$('mf_c'),PV=$('mf_pv'),Tm=$('mf_t');
 FONTS.forEach(f=>{const o=document.createElement('option');o.value=o.textContent=f;F.append(o)});
 let cur=(()=>{try{return JSON.parse(LS.mf||'null')||{}}catch(e){return{}}})();
 F.value=FONTS.includes(cur.f)?cur.f:'Segoe UI';S.value=String(cur.s||13);B.checked=!!cur.b;I.checked=!!cur.i;C.value=/^#[0-9a-f]{6}$/i.test(cur.c||'')?cur.c:'#000000';
 const pv=()=>{PV.removeAttribute('style');fontSty(PV,{f:F.value,s:+S.value,c:cur.c||'',b:B.checked,i:I.checked})};
 const sv=()=>{LS.mf=JSON.stringify({f:F.value,s:+S.value,c:cur.c||'',b:B.checked?1:0,i:I.checked?1:0});pv()};
 [F,S,B,I].forEach(e=>e.onchange=sv);C.oninput=()=>{cur.c=C.value;sv()};
 $('mf_rst').onclick=()=>{delete LS.mf;cur={};F.value='Segoe UI';S.value='13';B.checked=I.checked=false;C.value='#000000';pv()};
 pv();Tm.checked=LS.mts!=='0';$('msgs').classList.toggle('nots',!Tm.checked);Tm.onchange=()=>{LS.mts=Tm.checked?'1':'0';$('msgs').classList.toggle('nots',!Tm.checked)}}
// sair da sala / ir para outra
function Gleave(r){try{if(r){LS.r=r;sessionStorage.autogo='1'}else{LS.r='';sessionStorage.removeItem('autogo')}}catch(e){}try{peer&&peer.destroy()}catch(e){}setTimeout(()=>location.reload(),150)}
$('leaveRoom').onclick=$('rm_out').onclick=()=>{if(confirm('Sair da sala "'+room+'"?'))Gleave('')};
$('rm_go').onclick=()=>{const r=($('rm_new').value||'').trim().toLowerCase().replace(/\W/g,'');if(!r)return toast('Digite o nome da sala.');if(r===room)return toast('Você já está nessa sala.');Gleave(r)};
$('rm_new').onkeydown=e=>{if(e.key==='Enter')$('rm_go').click()};
if(sessionStorage.autogo&&ACC){sessionStorage.removeItem('autogo');let n=0;const iv=setInterval(()=>{n++;if(typeof Peer!=='undefined'||n>40){clearInterval(iv);if(!$('login').hidden)$('go').click()}},250)}
