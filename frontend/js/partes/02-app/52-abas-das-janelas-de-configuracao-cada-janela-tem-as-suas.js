// abas das janelas de configuracao (cada janela tem as suas)
document.querySelectorAll('.stabs').forEach(bar=>{const box=bar.parentNode;bar.querySelectorAll('.stab').forEach(t=>t.onclick=()=>{bar.querySelectorAll('.stab').forEach(x=>x.classList.toggle('on',x===t));box.querySelectorAll('.spn').forEach(p=>p.classList.toggle('on',p.id===t.dataset.p))})});
function gtab(id){const t=document.querySelector('#gsw .stab[data-p="'+id+'"]');t&&t.click()}
function gsync(){const v=mvol();$('g_vol').value=v;$('g_vp').textContent=v+'%';$('g_mut').checked=mmut();$('g_gsnd').checked=LS.gsnd!=='0';$('g_scs').checked=LS.scsnd!=='0';$('g_gdf').value=String((+LS.gdf>=1&&+LS.gdf<=3)?+LS.gdf:2)}
function openG(tab){$('setm').hidden=true;gsync();$('gsetm').hidden=false;if(tab)gtab(tab)}
$('gscl').onclick=()=>$('gsetm').hidden=true;$('gsetm').onclick=e=>{if(e.target===$('gsetm'))$('gsetm').hidden=true};
$('g_vol').oninput=e=>{LS.mvol=e.target.value;$('g_vp').textContent=e.target.value+'%';if(mmut()&&+e.target.value>0){LS.mmute='0';$('g_mut').checked=false}applyMaster()};
$('g_mut').onchange=e=>{LS.mmute=e.target.checked?'1':'0';applyMaster()};
$('g_gsnd').onchange=e=>{LS.gsnd=e.target.checked?'1':'0';if(e.target.checked)gS('open')};
$('g_scs').onchange=e=>{LS.scsnd=e.target.checked?'1':'0'};
$('g_gdf').onchange=e=>{LS.gdf=e.target.value;['snake','dama','xad','sol'].forEach(k=>{try{delete LS['gd_'+k]}catch(_){}})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('gsetm').hidden=true;gmClose()}});
