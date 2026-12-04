// botões Voltar / Início (os popups não têm mais botões próprios)
const OV=[['partyPanel','#partyPanel .wb .x'],['afm','#afm .x'],['gsetm','#gscl'],['setm','#scl'],['profm','#pcl'],['pwScr','#pwScr .x'],['pwCam','#pwCam .x'],['chat','#cX']];
function vis(e){if(!e||e.hidden)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'}
function topOverlay(){{const fws=[...document.querySelectorAll('.xw.fw:not(.wcls)')].filter(vis).sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0));const fx=fws[0]&&fws[0].querySelector('.wb u');if(fx)return fx}for(const[id,sel]of OV){const e=$(id);if(!vis(e))continue;if(id==='chat'&&!e.classList.contains('pw'))continue;if(id==='partyPanel'&&e.classList.contains('party-bg'))continue;const x=document.querySelector(sel);if(x)return x}return null}
function goHome(){
  if(exitEdit())return;
 for(let n=0;n<8;n++){const x=topOverlay();if(!x)break;x.click()}
 const a=A();if(a)Object.keys(a.W).forEach(k=>{const w=a.W[k];if(w&&w.el&&w.el.style.display!=='none')a.minApp(w,true)});
 delete app.dataset.mobileView}
function goBack(){if(exitEdit())return;const x=topOverlay();if(x){x.click();return}
 const a=A();let closed=false;
 if(a&&a.W&&a.closeById){Object.keys(a.W).forEach(k=>{const w=a.W[k];if(w&&w.el&&w.el.style.display!=='none'){try{a.closeById(k)}catch(e){}closed=true}})}
 if(!closed&&app.dataset.mobileView==='msn'&&a&&a.closeById){try{a.closeById('chat')}catch(e){}}
 goHome()}
$('ios-homebtn').addEventListener('click',goHome);
$('ios-backbtn').addEventListener('click',goBack);
pill.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.a;if(k==='back')goBack();else if(k==='home')goHome();else setFull(false)});
})();