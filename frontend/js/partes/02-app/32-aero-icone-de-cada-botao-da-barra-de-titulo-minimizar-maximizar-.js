// ===== Aero: icone de cada botao da barra de titulo (minimizar / maximizar / restaurar / fechar) =====
function glyph(){document.querySelectorAll('.wb u').forEach(u=>{const t=u.textContent.trim(),g=u.classList.contains('x')?'x':t==='–'?'min':t==='□'?'max':t==='▭'?'res':'';if(g&&u.dataset.g!==g)u.dataset.g=g})}
glyph();
new MutationObserver(records=>{
 for(const record of records){
  if(record.target.nodeName==='U'&&record.target.parentElement?.matches('.wb')){glyph();return}
  for(const node of record.addedNodes)if(node.nodeType===1&&(node.matches('.wb u')||node.querySelector('.wb u'))){glyph();return}
 }
}).observe(document.body,{childList:true,subtree:true});

