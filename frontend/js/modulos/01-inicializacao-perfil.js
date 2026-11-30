
const REAL=window.localStorage,ACC=sessionStorage.acc||REAL.ac_keep||'',SEEN=new Set();
if(REAL.ac_v!=='2'){Object.keys(REAL).filter(k=>!/^ac_|^u:/.test(k)).forEach(k=>REAL.removeItem(k));REAL.ac_v='2'}
const PFX=ACC?'u:'+ACC+':':'_:';
const LS=new Proxy({},{get:(t,k)=>REAL.getItem(PFX+String(k)),set:(t,k,v)=>{try{REAL.setItem(PFX+String(k),v)}catch(e){}return true},deleteProperty:(t,k)=>{REAL.removeItem(PFX+String(k));return true}});
let GC={};try{GC=JSON.parse(LS.gc||'{}')}catch(e){}
const PC={config:{iceCandidatePoolSize:4,iceServers:[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun2.l.google.com:19302'},{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:'stun:global.stun.twilio.com:3478'},{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}]}};
let lastPong=Date.now();const outq={},FB={},FR={},FUI={},pend=[],CH=48000,MAXF=30e6;
const $=id=>document.getElementById(id);
const DEF=$('myav').src;const AV=()=>me.avatar===DEF?'':me.avatar;
let me={name:LS.n||'',avatar:LS.a||DEF,id:''},peer,isHost=false,hostConn,conns={},users={},hist=[],mic=null,calls={},screenStream=null,screenCalls={},audios={},vol={},room='',started=false;
$('name').value=me.name||ACC;$('myav').src=me.avatar;$('room').value=LS.r||'';
let camStream=null,camCalls={},hovRow=null,hovT=0;
const P=(()=>{try{return JSON.parse(LS.p||'{}')}catch(e){return{}}})();
me.bio=P.bio||'';me.st=P.st||'';me.banner=P.banner||'';me.color=P.color||'#3c7fb1';me.mu=P.mu||'';me.nc=P.nc||'';me.sc=P.sc||'0';
const STL={on:'Online',aw:'Ausente',bz:'Não perturbe',off:'Offline'},SKL=['on','aw','bz','off'],SK=s=>SKL.includes(s)?s:(SBASE[s]||'on'),SBASE={on:'on',aw:'aw',bz:'bz',be:'aw',ph:'bz',lu:'aw',off:'off'},stc=s=>'s-'+SBASE[SK(s)];me.stat=SK(P.stat);const lfr=()=>{$('myav').parentNode.className='fr big '+stc(me.stat)};lfr();
const getProf=()=>({bio:me.bio,st:me.st,banner:me.banner,color:me.color,stat:me.stat,mu:me.mu,nc:me.nc,sc:String(me.sc),name:me.name,tag:me.tag||''});
const okImg=x=>/^data:image\//.test(x||''),okCol=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#3c7fb1';
function pick(q){const o={};['bio','st','banner','color','stat','mu','nc','sc','name','tag'].forEach(k=>{if(q&&typeof q[k]==='string')if(k==='banner'){if(q[k].length<=200000)o[k]=q[k]}else o[k]=q[k].slice(0,300)});if(o.tag!==undefined&&!/^[a-z0-9._-]{3,24}$/.test(o.tag))delete o.tag;if(o.name!==undefined){o.name=o.name.trim().slice(0,20);if(!o.name)delete o.name}return o}
function saveProf(){try{LS.p=JSON.stringify(getProf())}catch(e){}
 if(started&&users[me.id]){Object.assign(users[me.id],getProf(),{avatar:AV()});isHost?pushUsers():(hostConn.send({t:'profile',avatar:AV(),prof:getProf()}),renderUsers())}
 updMe();presPush()}
function updMe(){const s=SK(me.stat),a=act({voice:!!mic,muted:me.muted,deaf:me.deaf,cam:!!camStream});$('mest').textContent=a||'('+(me.st||STL[s])+')';$('mest').title=$('mest').textContent;['meav'].forEach(i=>{const f=$(i).parentNode;if(f)f.className='fr '+stc(s)})}
function markStat(){document.querySelectorAll('#pstat .ow').forEach(w=>w.classList.toggle('sel',w.dataset.s===SK(me.stat)))}
let _sc=0;const SCN=[['Padrão',''],['Céu','#4cb4f4,#e6f7ff'],['Aurora','#2ad6a0,#7a6cf0'],['Praia','#ffd27a,#3cc4e8'],['Pôr do sol','#ff7a59,#8a4fd6'],['Noite','#0b1f4a,#4b6bb8'],['Rosa','#ff8fc2,#fff0f7'],['Floresta','#2f9e44,#c7f0a8']],okNC=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'',bgOf=(c,sc)=>{sc=+sc||0;return sc>0&&SCN[sc]?'linear-gradient(135deg,'+SCN[sc][1]+')':'linear-gradient(135deg,'+okCol(c)+',#fff8)'};
function setBanner(b,c){$('pbn').style.background=bgOf(c,_sc);const i=$('pbimg');if(okImg(b)){i.src=b;i.hidden=false}else i.hidden=true}
let _ptag='';
function openProf(u,own){_ptag='';if(!own&&u&&u.tag){_ptag=u.tag;try{const f=fget(u.tag);if(f&&!okImg(u.banner)){const b=finfo(f).banner;if(b)u=Object.assign({},u,{banner:b})}presFull(u.tag)}catch(e){}}
 $('ptt').textContent=own?'Meu perfil':'Perfil de '+u.name;const c=okCol(u.color);_sc=+(u.sc||0);setBanner(u.banner,c);$('pav').src=u.avatar||DEF;$('pfr').className='fr big '+stc(u.stat);
 $('pnm').textContent=u.name;$('pnm').style.color=okNC(u.nc);$('pmu').textContent=u.mu?'♫ '+u.mu:'';$('pmu').hidden=!u.mu;$('ptag').textContent=u.tag?'#'+u.tag:'';$('ptag').hidden=!u.tag;$('pst').textContent=STL[SK(u.stat)]+(u.st?' — '+u.st:'');$('pbio').textContent=u.bio||(own?'Escreva algo sobre você abaixo ↓':'Sem descrição.');$('pedit').hidden=!own;$('pstat').hidden=!own;if(own)markStat();
 if(own){$('est').value=me.st;$('ebio').value=me.bio;$('eco').value=okCol(me.color);$('enm').value=me.name;$('emu').value=me.mu;$('enc').value=okNC(me.nc)||'#000000';$('enc').dataset.on=okNC(me.nc)?'1':'';markScn()}$('profm').hidden=false}
$('pcl').onclick=()=>$('profm').hidden=true;$('profm').onclick=e=>{if(e.target===$('profm'))$('profm').hidden=true};
$('ebn').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){const out=await cropImage(f,{w:700,h:230,max:110000,title:'Recortar banner'});if(out){me.banner=out;setBanner(me.banner,$('eco').value)}}};
$('eav').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(f){await setAvatar(f);$('pav').src=me.avatar}};
$('ebnx').onclick=()=>{me.banner='';setBanner('',$('eco').value)};$('eco').oninput=()=>{if(!me.banner)setBanner('',$('eco').value)};
$('esv').onclick=()=>{const nn=$('enm').value.trim().slice(0,20);if(nn&&nn!==me.name){me.name=nn;LS.n=nn;$('mename').textContent=nn;$('name').value=nn}me.mu=$('emu').value.trim().slice(0,60);me.nc=$('enc').dataset.on==='1'?$('enc').value:'';me.sc=String(_sc);me.st=$('est').value.trim().slice(0,40);me.bio=$('ebio').value.trim().slice(0,200);me.color=$('eco').value;saveProf();$('profm').hidden=true;toast('Perfil atualizado!')};
$('me').onclick=()=>openProf(me,1);
