// ===== v3: som da chamada =====
$('callSnd').onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>700e3)return toast('Som grande demais (máx. 700 KB).');const r=new FileReader;r.onload=()=>{LS.sndcall=r.result;if(LS.sndcall!==r.result)toast('Sem espaço para salvar.');else{toast('Som salvo!');play('call')}};r.readAsDataURL(f)};
$('callTest').onclick=()=>play('call');$('callRst').onclick=()=>{delete LS.sndcall;toast('Som padrão restaurado.')};
