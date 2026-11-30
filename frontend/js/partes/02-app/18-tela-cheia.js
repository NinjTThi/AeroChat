// tela cheia
function toggleFS(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('Não deu para entrar em tela cheia aqui. Aperte F11.'))}
$('fsMin').onclick=toggleFS;$('tb').ondblclick=toggleFS;

try{if(window.top!==window.self)$('warn').hidden=false}catch(e){$('warn').hidden=false}

