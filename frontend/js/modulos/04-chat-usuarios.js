// chat
function handleMsg(m){hist.push(m);hist=hist.slice(-40);hist.forEach((q,i)=>{if(q.img&&i<hist.length-4){q.img=null;q.txt=q.txt||'📷 imagem'}});const sv=()=>JSON.stringify(hist.map(q=>q.img?{...q,img:null,txt:q.txt||'📷 imagem'}:q));try{LS['h_'+room]=sv()}catch(e){hist=hist.slice(-15);try{LS['h_'+room]=sv()}catch(x){}}addMsg(m)}
function addMsg(m){if(m.id){if(SEEN.has(m.id))return;SEEN.add(m.id)}Object.keys(typing).forEach(i=>{if(users[i]&&users[i].name===m.n)delete typing[i]});updateTyping();const d=document.createElement('div');d.className='msg';if(m.id)d.dataset.id=m.id;const a=document.createElement('img');a.className='av';a.src=m.a||DEF;const b=document.createElement('div');b.className='bub';
 const n=document.createElement('b');n.textContent=m.n+' ';const t=document.createElement('time');t.textContent=new Date(m.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});b.append(n,t);
 if(m.txt){const p=document.createElement('div');p.append(emoNode(m.txt));fontSty(p,m.f);b.append(p)}
 if(m.img){const i=document.createElement('img');i.className='pic';i.src=m.img;i.onclick=()=>lbox(m.img);b.append(i);const cb=document.createElement('button');cb.className='cpy';cb.textContent='📋 Copiar';cb.onclick=()=>copyImg(m.img);b.append(cb)}if(m.file)b.append(fileEl(m));
 d.append(a,b);const box=$('msgs');box.append(d);while(box.children.length>150)box.firstChild.remove();box.scrollTop=box.scrollHeight;popMsg(m)}
function sendMsg(extra){const txt=$('txt').value.trim(),at=pend.splice(0);if(!txt&&!extra&&!at.length)return;$('txt').value='';renderPend();
 const mk=o=>({id:me.id+'-'+Date.now()+Math.random().toString(36).slice(2,6),n:me.name,a:AV(),txt:'',img:null,ts:Date.now(),f:MF(),...o}),out=[];
 if(txt||extra)out.push([mk({txt,img:extra||null})]);at.forEach(f=>out.push(f.img?[mk({img:f.img})]:[mk({file:{name:f.file.name,size:f.file.size,type:f.file.type}}),f.file]));
 out.forEach(([m,fl])=>{if(fl)FB[m.id]={blob:fl};if(isHost){handleMsg(m);bcast({t:'msg',m})}else{addMsg(m);gsend(m)}if(fl)sendFile(m.id,fl)})}
$('send').onclick=()=>sendMsg();$('txt').onkeydown=e=>{if(e.key==='Enter')sendMsg()};
$('imgfile').onchange=async e=>{await addFiles([...e.target.files]);e.target.value=''};
// users list
const typing={};
function updateTyping(){const now=Date.now(),nm=[];Object.entries(typing).forEach(([id,t])=>{if(t<now)delete typing[id];else if(users[id])nm.push(users[id].name)});
 document.querySelectorAll('#users .user').forEach(r=>r.classList.toggle('typing',!!r.dataset.id&&!!typing[r.dataset.id]));
 $('typing').textContent=nm.length?nm.join(', ')+(nm.length>1?' estão escrevendo uma mensagem...':' está escrevendo uma mensagem...'):'\u00a0'}
function setTyping(id){typing[id]=Date.now()+3500;updateTyping()}
setInterval(updateTyping,1000);
let lastT=0;$('txt').addEventListener('input',()=>{const n=Date.now();if(n-lastT<2500||!$('txt').value||!started)return;lastT=n;if(isHost)bcast({t:'typing',id:me.id});else if(hostConn&&hostConn.open)hostConn.send({t:'typing'})});
$('find').oninput=()=>renderUsers();
