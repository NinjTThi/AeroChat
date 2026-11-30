// ===== status (bolinhas no perfil) =====
$('pstat').onclick=e=>{const w=e.target.closest('.ow');if(!w)return;me.stat=SK(w.dataset.s);saveProf();markStat();
 $('pfr').className='fr big '+stc(me.stat);lfr();$('pst').textContent=STL[me.stat]+(me.st?' — '+me.st:'')};

// ===== configuracoes =====
$('setBtn').onclick=e=>{e.stopPropagation();$('setm').hidden=false};
$('scl').onclick=()=>$('setm').hidden=true;$('setm').onclick=e=>{if(e.target===$('setm'))$('setm').hidden=true};



