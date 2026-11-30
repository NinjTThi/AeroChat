// sair da sala / ir para outra
function Gleave(r){try{if(r){LS.r=r;sessionStorage.autogo='1'}else{LS.r='';sessionStorage.removeItem('autogo')}}catch(e){}try{peer&&peer.destroy()}catch(e){}setTimeout(()=>location.reload(),150)}
$('leaveRoom').onclick=$('rm_out').onclick=()=>{if(confirm('Sair da sala "'+room+'"?'))Gleave('')};
$('rm_go').onclick=()=>{const r=($('rm_new').value||'').trim().toLowerCase().replace(/\W/g,'');if(!r)return toast('Digite o nome da sala.');if(r===room)return toast('Você já está nessa sala.');Gleave(r)};
$('rm_new').onkeydown=e=>{if(e.key==='Enter')$('rm_go').click()};
if(sessionStorage.autogo&&ACC){sessionStorage.removeItem('autogo');let n=0;const iv=setInterval(()=>{n++;if(typeof Peer!=='undefined'||n>40){clearInterval(iv);if(!$('login').hidden)$('go').click()}},250)}
