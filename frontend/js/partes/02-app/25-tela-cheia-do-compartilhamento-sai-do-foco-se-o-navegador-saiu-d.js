// tela cheia do compartilhamento: sai do foco se o navegador saiu da tela cheia ou o video sumiu
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('app').classList.contains('focus')){focusFS=false;unfocus()}});
new MutationObserver(()=>{if(!document.querySelector('.tile.focus')){$('app').classList.remove('focus');if(focusFS&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});focusFS=false}}).observe($('screens'),{childList:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.tile.focus'))unfocus()});

