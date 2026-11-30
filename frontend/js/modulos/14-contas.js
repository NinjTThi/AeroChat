// ===== v3: conta =====
const REALU=()=>JSON.parse(REAL.ac_users||'{}');
async function HP(p,sl){try{const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(sl),iterations:100000,hash:'SHA-256'},k,256);return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of p+sl)h=(h*33^c.charCodeAt(0))>>>0;return'f'+h}}
async function sign(cr){const u=$('au').value.trim().toLowerCase().replace(/[^\w.-]/g,''),p=$('ap').value,us=REALU(),st=$('ast');
 if(u.length<3||p.length<4)return st.textContent='Usuário (mín. 3) e senha (mín. 4).';
 if(cr){if(us[u])return st.textContent='Esse usuário já existe.';st.style.color='#0a5a9c';st.textContent='Verificando se a # está livre...';if(!(await tagFree(u))){st.style.color='#a02020';return st.textContent='Essa # (#'+u+') já está em uso por alguém online. Escolha outro usuário.'}st.style.color='#a02020';const sl=Math.random().toString(36).slice(2);us[u]={s:sl,h:await HP(p,sl)};REAL.ac_users=JSON.stringify(us)}
 else if(!us[u]||us[u].h!==await HP(p,us[u].s))return st.textContent='Usuário ou senha incorretos.';
 sessionStorage.acc=u;if($('akeep').checked)REAL.ac_keep=u;else REAL.removeItem('ac_keep');location.reload()}
const outAcc=()=>{sessionStorage.removeItem('acc');REAL.removeItem('ac_keep');location.reload()};
$('acct').hidden=!!ACC;$('roomPad').hidden=!ACC;const ACCL=ACC.startsWith('g:')?((REALU()[ACC]||{}).email||'Google'):ACC;$('accn').textContent=$('accn2').textContent=ACCL;
$('alog').onclick=()=>sign(0);$('areg').onclick=()=>sign(1);$('ap').onkeydown=e=>{if(e.key==='Enter')sign(0)};
$('logout').onclick=e=>{e.preventDefault();outAcc()};$('outA').onclick=outAcc;
presBoot();

$('exA').onclick=()=>{const d={};Object.keys(REAL).filter(k=>k.startsWith(PFX)).forEach(k=>d[k]=REAL[k]);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({acc:ACC,cred:REALU()[ACC],data:d})]));a.download='aerochat-'+ACC+'.json';a.click()};
$('aimp').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text()),us=REALU();us[j.acc]=j.cred;REAL.ac_users=JSON.stringify(us);Object.entries(j.data).forEach(([k,v])=>REAL.setItem(k,v));$('ast').style.color='#1a7a1a';$('ast').textContent='Conta importada! Entre com a senha dela.'}catch(x){$('ast').textContent='Arquivo inválido.'}};
$('delA').onclick=()=>{if(!confirm('Apagar a conta "'+ACC+'" e todos os dados salvos?'))return;const us=REALU();delete us[ACC];REAL.ac_users=JSON.stringify(us);Object.keys(REAL).filter(k=>k.startsWith(PFX)).forEach(k=>REAL.removeItem(k));outAcc()};
