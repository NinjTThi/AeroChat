// users list
const typing={};
function updateTyping(){const now=Date.now(),nm=[];Object.entries(typing).forEach(([id,t])=>{if(t<now)delete typing[id];else if(users[id])nm.push(users[id].name)});
 document.querySelectorAll('#users .user').forEach(r=>r.classList.toggle('typing',!!r.dataset.id&&!!typing[r.dataset.id]));
 $('typing').textContent=nm.length?nm.join(', ')+(nm.length>1?' estão escrevendo uma mensagem...':' está escrevendo uma mensagem...'):'\u00a0'}
function setTyping(id){typing[id]=Date.now()+3500;updateTyping()}
setInterval(updateTyping,1000);
let lastT=0;$('txt').addEventListener('input',()=>{const n=Date.now();if(n-lastT<2500||!$('txt').value||!started)return;lastT=n;if(isHost)bcast({t:'typing',id:me.id});else if(hostConn&&hostConn.open)hostConn.send({t:'typing'})});
$('find').oninput=()=>renderUsers();
