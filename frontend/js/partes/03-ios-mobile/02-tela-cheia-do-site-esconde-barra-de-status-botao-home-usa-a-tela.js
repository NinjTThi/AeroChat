// tela cheia do site (esconde barra de status/botão Home; usa a tela cheia do navegador quando existir)
function setFull(on){
 // a barra de status (em cima) e o botão Home (embaixo) continuam visíveis na tela cheia
 root.classList.remove('ios-full');
 if(on){if(!root.requestFullscreen){say('Este navegador não permite tela cheia aqui.');return}
  try{const r=root.requestFullscreen({navigationUI:'hide'});r&&r.catch&&r.catch(()=>{})}catch(e){}}
 else{try{if(document.fullscreenElement){const r=document.exitFullscreen();r&&r.catch&&r.catch(()=>{})}}catch(e){}}
 dispatchEvent(new Event('resize'));
}
window.__setIosFull=setFull;
$('ios-fs').addEventListener('click',()=>setFull(!document.fullscreenElement));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&root.classList.contains('ios-full'))setFull(false)});

function room(){
 if(app.hidden){say('Entre em uma sala primeiro.');return false}
 if(app.classList.contains('appoff')||app.classList.contains('appmin')){A()&&A().restoreApp()}
 return true}
function icon(parent,label,inner,action){
 const b=mk('button',null,'<div class="ios-tile"><span class="fr s-on"><span class="ios-in"></span></span></div><span></span>');b.type='button';b.className='ios-ic';b.setAttribute('aria-label',label);
 b.querySelector('.ios-in').insertAdjacentHTML('beforeend',inner);b.lastChild.textContent=label;b.addEventListener('click',action);parent.append(b);return b}
const apps=A()?A().APPS():[];
const add=(parent,id,action)=>{const a=apps.find(x=>x[0]===id);if(a)icon(parent,id==='chat'?'MSN':a[2],a[1],action||(()=>A().openApp(a)))};
