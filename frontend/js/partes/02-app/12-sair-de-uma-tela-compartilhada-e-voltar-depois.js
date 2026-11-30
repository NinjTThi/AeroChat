// sair de uma tela compartilhada (e voltar depois)
const NOSH=new Set(),LEFT={};
function lvBtn(id){const b=document.createElement('button');b.className='lvs';b.type='button';b.textContent=id?'⏏ Sair da tela':'⏹ Parar';b.title=id?'Sair desta tela compartilhada':'Parar de compartilhar';b.onclick=e=>{e.stopPropagation();id?leaveScr(id):stopShare()};return b}
function sclSend(id,on){if(isHost){const c=conns[id];c&&c.open&&c.send({t:'scl',from:me.id,on})}else hostConn&&hostConn.open&&hostConn.send({t:'scl',to:id,on})}
function sclApply(from,on){if(on){NOSH.add(from);const c=screenCalls[from];if(c){delete screenCalls[from];try{c.close()}catch(e){}}}else{NOSH.delete(from);if(screenStream&&users[from])shareTo(from)}}
function leaveScr(id){if(LEFT[id])return;const nm=(users[id]||{}).name||'Amigo';sclSend(id,1);const c=calls['inscreen'+id];try{c&&c.close()}catch(e){}detach(id,'screen',true);
  const b=document.createElement('button');b.className='green';b.textContent='🖥 Entrar na tela de '+nm;b.onclick=()=>{sclSend(id,0);b.remove();delete LEFT[id]};LEFT[id]=b;$('top').append(b);toast('Você saiu da tela de '+nm+'.')}
