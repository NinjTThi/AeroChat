// ===== amigos (#) e presenca =====
const TAGRE=/^[a-z0-9._-]{3,24}$/;
const MYTAG=(()=>{if(!ACC)return '';if(ACC.startsWith('g:')){const t=LS.tag||'';return TAGRE.test(t)?t:''}return TAGRE.test(ACC)?ACC:''})();
me.tag=MYTAG;
let FRL=[];try{FRL=JSON.parse(LS.friends||'[]');if(!Array.isArray(FRL))FRL=[]}catch(e){FRL=[]}
FRL=FRL.filter(f=>f&&typeof f.t==='string'&&TAGRE.test(f.t)).slice(0,200).map(f=>({t:f.t,n:typeof f.n==='string'?f.n.slice(0,20):'',p:f.p&&typeof f.p==='object'?f.p:{},a:okImg(f.a)?f.a:'',ls:+f.ls||0,ad:+f.ad||0}));
const FS={},FCN={},WATCH=new Set();let idp=null,presReady=false,_fc=0,_fsv=0;
const fget=t=>FRL.find(f=>f.t===t);
function fsave(){clearTimeout(_fsv);_fsv=setTimeout(()=>{try{LS.friends=JSON.stringify(FRL.map(f=>({t:f.t,n:f.n,a:f.a,p:f.p,ls:f.ls,ad:f.ad})))}catch(e){}},400)}
function fchg(){clearTimeout(_fc);_fc=setTimeout(()=>{try{if(started)renderUsers()}catch(e){}try{window._cwr&&window._cwr()}catch(e){}try{window._fwr&&window._fwr()}catch(e){}},60)}
function finfo(f){const s=FS[f.t]||{},r=Object.values(users).find(u=>u&&u.tag===f.t&&u!==users[me.id]),p=Object.assign({},f.p||{},s.p||{},r?pick(r):{});
 const on=(!!s.on||!!r)&&SK(p.stat)!=='off';
 return{tag:f.t,alias:f.n||p.name||f.t,real:p.name||'',avatar:(r&&okImg(r.avatar)?r.avatar:'')||s.a||f.a||'',on,p,ls:s.ts||f.ls||0,ad:f.ad||0,banner:okImg(p.banner)?p.banner:''}}
const fAgo=ts=>{if(!ts)return 'nunca visto';const s=(Date.now()-ts)/1000;if(s<60)return 'agora há pouco';if(s<3600)return 'há '+Math.floor(s/60)+' min';if(s<86400)return 'há '+Math.floor(s/3600)+' h';return new Date(ts).toLocaleDateString('pt-BR')};
function mePkt(full){const pf=getProf();if(!full)delete pf.banner;pf.tag=MYTAG;return{t:'me',tag:MYTAG,name:me.name||ACC,avatar:AV(),prof:pf}}
function presPush(){try{if(!MYTAG)return;WATCH.forEach(c=>{if(c.open)try{c.send(mePkt(0))}catch(e){}})}catch(e){}}
function presFull(tag){const c=FCN[tag];if(c&&c.open)try{c.send({t:'who',tag:MYTAG,full:1})}catch(e){}}
function pgot(d,hint){if(!d||typeof d!=='object')return;const t=String(d.tag||'');if(!TAGRE.test(t)||(hint&&hint!==t))return;const f=fget(t);if(!f)return;
 const prev=FS[t]||{},was=!!prev.on,p=pick(d.prof||{});if(p.banner&&!okImg(p.banner))delete p.banner;
 FS[t]={on:true,p:Object.assign({},prev.p||{},p),a:okImg(d.avatar)&&d.avatar.length<80000?d.avatar:'',ts:Date.now()};
 if(_ptag===t&&!$('profm').hidden&&okImg(FS[t].p.banner))setBanner(FS[t].p.banner,okCol(FS[t].p.color));
 const q=Object.assign({},FS[t].p);delete q.banner;f.p=q;if(FS[t].a)f.a=FS[t].a;f.ls=FS[t].ts;fsave();
 if(!was&&presReady){play('online');toast(finfo(f).alias+' ficou online')}
 fchg()}
function poff(t){const s=FS[t];if(s&&s.on){s.on=false;const f=fget(t);if(f){f.ls=Date.now();fsave()}if(presReady)play('offline');fchg()}}
function pdata(c,d,hint){if(!d||typeof d!=='object')return;if(d.t==='dm'){dmReceive(c,d,hint);return}
 if(d.t==='who'){try{c.send(mePkt(d.full))}catch(e){}WATCH.add(c);if(typeof d.tag==='string'&&TAGRE.test(d.tag)&&fget(d.tag))pconn(d.tag);return}
 if(d.t==='me')pgot(d,hint)}
function pconn(tag){if(!idp||idp.destroyed||!idp.open||!TAGRE.test(tag))return;const old=FCN[tag];
 if(old){if(old.open){const s=FS[tag];if(s&&Date.now()-s.ts>70000){try{old.close()}catch(e){}delete FCN[tag];poff(tag)}else try{old.send({t:'who',tag:MYTAG})}catch(e){}return}if(old._t&&Date.now()-old._t<9000)return}
 let c;try{c=idp.connect('aerochat-u-'+tag,{reliable:true})}catch(e){return}
 c._t=Date.now();FCN[tag]=c;const gone=()=>{if(FCN[tag]===c){delete FCN[tag];poff(tag)}};
 c.on('open',()=>{try{c.send({t:'who',tag:MYTAG,full:!(FS[tag]&&FS[tag].p&&okImg(FS[tag].p.banner))})}catch(e){}});c.on('data',d=>pdata(c,d,tag));c.on('close',gone);c.on('error',gone);
 setTimeout(()=>{if(FCN[tag]===c&&!c.open){try{c.close()}catch(e){}gone()}},9000)}
function presPoll(){FRL.forEach(f=>pconn(f.t))}
function presBoot(){if(!ACC||!MYTAG||window._pb)return;
 if(typeof Peer==='undefined'){presBoot.n=(presBoot.n||0)+1;if(presBoot.n<60)setTimeout(presBoot,500);return}
 window._pb=1;
 const hook=(p,anon)=>{idp=p;
  p.on('open',()=>{setTimeout(()=>{presReady=true},9000);presPoll()});
  p.on('connection',c=>{c.on('data',d=>pdata(c,d));c.on('close',()=>WATCH.delete(c));c.on('error',()=>WATCH.delete(c))});
  p.on('disconnected',()=>{try{p.reconnect()}catch(e){}});
  p.on('error',e=>{
   if(e.type==='unavailable-id'&&!anon){try{p.destroy()}catch(_){}toast('Sua # (#'+MYTAG+') já está online em outro lugar. Aqui você vê seus contatos, mas eles não veem você.');hook(new Peer(undefined,PC),true);return}
   if(e.type==='peer-unavailable'){const m=/aerochat-u-([a-z0-9._-]+)/.exec(e.message||'');if(m){const t=m[1],c=FCN[t];if(c&&!c.open){delete FCN[t];try{c.close()}catch(_){}}poff(t)}}})};
 hook(new Peer('aerochat-u-'+MYTAG,PC),false);
 wInt(presPoll,20000)}
function tagFree(t){return new Promise(res=>{if(typeof Peer==='undefined')return res(true);let done=0,p;const fin=v=>{if(done)return;done=1;try{p&&p.destroy()}catch(e){}res(v)};
 try{p=new Peer('aerochat-u-'+t,PC)}catch(e){return res(true)}p.on('open',()=>fin(true));p.on('error',e=>fin(e.type==='unavailable-id'?false:true));setTimeout(()=>fin(true),6000)})}
function parseFr(v){v=(v||'').trim();let m=/^.*[-–—]\s*#([A-Za-z0-9._-]+)\s*$/.exec(v),n='',t='';
 if(m){t=m[1]}else{m=/^#?([A-Za-z0-9._-]+)$/.exec(v);if(!m)return null;t=m[1]}
 t=t.toLowerCase();if(!TAGRE.test(t))return{err:'A # deve ter de 3 a 24 caracteres (letras, números, ponto, traço ou _).'};return{n:n.slice(0,20),t}}
function addFriend(v){const r=parseFr(v);if(!r)return{err:'Digite a # do seu amigo (ex.: #AeroChat)'};if(r.err)return r;
 if(!MYTAG)return{err:'Entre em uma conta para adicionar contatos.'};if(r.t===MYTAG)return{err:'Essa é a sua própria #.'};
 if(fget(r.t))return{err:'Esse contato já foi adicionado.'};if(FRL.length>=200)return{err:'Limite de 200 contatos.'};
 FRL.push({t:r.t,n:r.n,p:{},a:'',ls:0,ad:Date.now()});fsave();pconn(r.t);fchg();return{ok:1,t:r.t}}
function copyTag(t){const x='#'+t,ok=()=>toast('Copiado: '+x);try{navigator.clipboard.writeText(x).then(ok,()=>toast('Sua # é '+x))}catch(e){toast('Sua # é '+x)}}
function renFriend(t){const f=fget(t);if(!f)return;const v=prompt('Nome de exibição para #'+t+' (só você vê):',f.n||finfo(f).alias);if(v===null)return;f.n=v.trim().slice(0,20);fsave();fchg()}
function delFriend(t){const f=fget(t);if(!f)return;if(!confirm('Remover '+finfo(f).alias+' (#'+t+') dos seus contatos?'))return;
 FRL=FRL.filter(x=>x.t!==t);const c=FCN[t];if(c){try{c.close()}catch(e){}delete FCN[t]}delete FS[t];fsave();try{window._fwclose&&window._fwclose(t)}catch(e){}fchg()}
function openAdd(){if(!MYTAG)return toast('Entre em uma conta para adicionar contatos.');$('afme').textContent='#'+MYTAG;$('afst').textContent='';$('afin').value='';$('afm').hidden=false;setTimeout(()=>$('afin').focus(),50)}
$('addFr').onclick=openAdd;$('afcl').onclick=()=>$('afm').hidden=true;$('afm').onclick=e=>{if(e.target===$('afm'))$('afm').hidden=true};$('afcp').onclick=()=>copyTag(MYTAG);
$('afin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('afgo').click()};
$('afgo').onclick=async()=>{const st=$('afst');st.style.color='#a02020';const r=addFriend($('afin').value);if(r.err){st.textContent=r.err;return}
 st.style.color='#0a5a9c';st.textContent='Procurando #'+r.t+'...';$('afin').value='';
 for(let n=0;n<16;n++){await sleep(500);const f=fget(r.t);if(!f||finfo(f).on)break}
 const f=fget(r.t);if(!f)return;const i=finfo(f);st.style.color=i.on?'#1a7a1a':'#9a5a00';
 st.textContent=i.on?'✔ '+i.alias+' (#'+r.t+') adicionado — está online!':'✔ #'+r.t+' adicionado. Não está online agora (ou a # está errada); aparece quando entrar.'};
function row(id,u,on){const d=document.createElement('div');d.className='user'+(on?'':' off');d.dataset.id=id;
 const f=document.createElement('span');f.className='fr '+(on?stc(u.stat):'s-off');const a=document.createElement('img');a.className='av';a.src=u.avatar||DEF;f.append(a);
 const w=document.createElement('div');w.style.flex=1;const n=document.createElement('b');n.textContent=u.name+(id===me.id?' (você)':'');n.style.color=okNC(u.nc);
 const st=document.createElement('small');st.className='st';st.textContent=on?(act(u)||u.st||(u.mu?'♫ '+u.mu:'')||STL[SK(u.stat)]):'Offline';st.title=st.textContent;
 const tp=document.createElement('small');tp.className='tp';tp.textContent='✎ digitando...';w.append(n,st,tp);
 if(on&&id!==me.id&&u.voice){const r=document.createElement('input');r.type='range';r.min=0;r.max=1;r.step=.01;r.value=vol[id]??1;r.title='Volume';r.onclick=e=>e.stopPropagation();r.oninput=()=>{vol[id]=+r.value;if(audios[id])audios[id].volume=vol[id]};w.append(r)}
 d._p=id===me.id?me:u;d._on=on;d._own=id===me.id;d.onclick=()=>{if(id!==me.id&&u.tag&&window.openFriendWin)return window.openFriendWin(u.tag);openProf(id===me.id?me:u,id===me.id)};d.append(f,w);return d}
function renderUsers(){const box=$('users'),q=($('find').value||'').toLowerCase();box.innerHTML='';
 const items=[];
 if(users[me.id]&&(me.name||'').toLowerCase().includes(q))items.push({id:me.id,u:users[me.id],on:SK(users[me.id].stat)!=='off'});
 FRL.map(f=>({f,fi:finfo(f)})).sort((x,y)=>x.fi.alias.localeCompare(y.fi.alias)).forEach(({f,fi})=>{
  if(q&&!(fi.alias.toLowerCase().includes(q)||f.t.includes(q)||fi.real.toLowerCase().includes(q)))return;
  const r=Object.entries(users).find(([i,u])=>u&&u.tag===f.t&&i!==me.id);
  const u=Object.assign({},fi.p,r?r[1]:{},{name:fi.alias,avatar:fi.avatar,tag:f.t});
  items.push({id:r?r[0]:'',u,on:!!r||fi.on})});
 const known=new Set(FRL.map(f=>f.t));
 const guests=Object.entries(users).filter(([id,u])=>id!==me.id&&!known.has(u.tag)&&(!q||[u.name,u.tag].some(value=>String(value||'').toLowerCase().includes(q))));
 guests.sort(([,a],[,b])=>String(a.name||'').localeCompare(String(b.name||''))).forEach(([id,u])=>items.push({id,u,on:true}));
 if(users[me.id]){const vs={};items.forEach(x=>{if(x.id&&x.id!==me.id)vs[x.u.name]=!!x.u.voice});if(window.prevV)Object.keys(vs).forEach(n=>{if(prevV[n]!==undefined&&vs[n]!==prevV[n])play(vs[n]?'call':'offline')});window.prevV=vs}
 const on=items.filter(x=>x.on),off=items.filter(x=>!x.on);
 const gh=(k,n)=>{const g=document.createElement('div');g.className='grp';g.style.cursor='pointer';g.textContent=(GC[k]?'▸ ':'▾ ')+(k==='on'?'Online':'Offline')+' ('+n+')';g.onclick=()=>{GC[k]=!GC[k];LS.gc=JSON.stringify(GC);renderUsers()};box.append(g)};
 gh('on',on.length);if(!GC.on)on.forEach(x=>box.append(row(x.id,x.u,true)));
 if(off.length){gh('off',off.length);if(!GC.off)off.forEach(x=>box.append(row(x.id,x.u,false)))}
 if(!FRL.length&&!guests.length){const h=document.createElement('div');h.className='fhint';h.textContent='Você ainda não tem contatos. Clique em ➕ e digite a # do amigo, por exemplo:  #AeroChat';box.append(h)}
 updateTyping();
 if(screenStream)Object.keys(users).forEach(id=>{if(id!==me.id&&!screenCalls[id])shareTo(id)});if(mic)Object.keys(users).forEach(id=>{if(id!==me.id&&users[id].voice&&!calls['voice'+id])reg(peer.call(id,mic,{metadata:{kind:'voice'}}),'voice')});
  if(camStream)Object.keys(users).forEach(id=>{if(id!==me.id&&!camCalls[id])camTo(id)});refreshCard()}
