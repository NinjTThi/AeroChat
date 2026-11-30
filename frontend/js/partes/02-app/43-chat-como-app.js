// ===== chat como app =====
function msnVisible(){const A=$('app');return !A.hidden&&!A.classList.contains('appoff')&&!A.classList.contains('appmin')}
function toggleChat(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');msnVisible()?minMsn():restoreApp()}
function minMsn(){const A=$('app');if(A.hidden||A.classList.contains('appmin')||A.classList.contains('amin'))return;
 const go=()=>{if(isFS()||A.classList.contains('focus'))return toast('Saia da tela cheia (F11) para minimizar o MSN.');
  hideTp();A.classList.add('amin');setTimeout(()=>{A.classList.remove('amin');A.classList.add('appmin');render()},180)};
 if(document.fullscreenElement)document.exitFullscreen().then(()=>setTimeout(go,150)).catch(go);else go()}
function restoreApp(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');const was=A.classList.contains('appmin')||A.classList.contains('appoff');
 A.classList.remove('appmin','appoff','amin');if(was){A.classList.add('aopen');setTimeout(()=>A.classList.remove('aopen'),300)}
 if(!A.classList.contains('chatoff')){chatFl=false;$('ctb').classList.remove('new')}hideTp();render();bounce('chat')}
function closeMsn(){$('app').classList.remove('appmin');$('app').classList.add('appoff');hideTp();toast('MSN fechado. Você continua conectado. Clique em MSN na barra de tarefas para voltar.')}
function openChat(){const A=$('app');if(A.hidden)return toast('Entre em uma sala primeiro.');const cl=A.classList;cl.remove('chatoff');
 if(cl.contains('appmin')){chatFR=true;syncChat();$('chat').classList.remove('min');pop($('chat'))}
 else{const was=cl.contains('appoff');cl.remove('appoff','amin');if(was){cl.add('aopen');setTimeout(()=>cl.remove('aopen'),300)}
  syncChat();pop($('chat'))}
 $('ctb').classList.remove('new');chatFl=false;render();bounce('chat');setTimeout(()=>$('txt').focus(),60)}
function closeChat(){const c=$('chat');if(c._m==='float')chatGeo={left:c.style.left,top:c.style.top,width:c.style.width,height:c.style.height};chatFR=false;c._m='none';$('app').classList.add('chatoff');hideTp();render()}
$('appX').onclick=closeMsn;
const _am=addMsg;addMsg=function(m){_am.apply(this,arguments);if(($('app').classList.contains('chatoff')||$('app').classList.contains('appoff')||$('app').classList.contains('appmin'))&&m&&m.n!==me.name){chatFl=true;render()}};
new MutationObserver(()=>{render();tbarSync()}).observe($('app'),{attributes:true,attributeFilter:['class','hidden']});
