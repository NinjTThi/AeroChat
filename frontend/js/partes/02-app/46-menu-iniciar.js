// ===== menu Iniciar =====
const sm7=E('div');sm7.id='sm7';
sm7.innerHTML='<div class="sml"><div class="smlist"></div><div class="smsr"><input type="text" placeholder="Pesquisar programas"></div></div><div class="smr"><div class="smu"><span class="fr"><img alt=""></span><b></b></div><div class="smk"></div><div class="smf"><button class="smoff">Sair</button></div></div>';
document.body.append(sm7);const smL=sm7.querySelector('.smlist'),smQ=sm7.querySelector('input');
function buildList(){const q=smQ.value.trim().toLowerCase(),p=getPins();smL.textContent='';
 APPS.filter(a=>a[6]!=='hid'&&(!q||a[2].toLowerCase().includes(q))).forEach(a=>{const d=E('div','smi'+(p.includes(a[0])?' pin':''),a[1]+'<span></span><i title="Fixado na barra de tarefas"></i>');d.querySelector('span').textContent=a[2];
  d.onclick=e=>{e.stopPropagation();sm7.classList.remove('open');openApp(a)};d.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();showCtx(a,e.clientX,e.clientY)};smL.append(d)});
 if(!smL.children.length)smL.append(E('div','smn','Nenhum resultado'))}
smQ.oninput=buildList;
const links=[[IMG(PNG.users),'Contatos',()=>openContacts()],[IMG(PNG.gear),'Configurações',()=>openG()],['<svg viewBox="0 0 16 16" style="background:radial-gradient(#5aa8ee,#1c5aa8);border-radius:4px">'+SPK.replace('#fff','#fff')+'<path d="M11 5.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>','Som',()=>openFly('vol')],[IMG(PNG.clock),'Data e hora',()=>openFly('cal')]];
const smK=sm7.querySelector('.smk');links.forEach(l=>{const d=E('div','smk1',l[0]+'<span>'+l[1]+'</span>');d.onclick=e=>{e.stopPropagation();sm7.classList.remove('open');setTimeout(l[2],60)};smK.append(d)});
sm7.querySelector('.smoff').onclick=()=>location.reload();sm7.onclick=e=>e.stopPropagation();
orb.onclick=e=>{e.stopPropagation();hideTp();ctx.hidden=true;closeFly();const o=sm7.classList.toggle('open');if(o){sm7.querySelector('.smu b').textContent=me.name||'Usuário';const im=sm7.querySelector('.smu img');if(im._s!==me.avatar){im._s=me.avatar;im.src=me.avatar}if(smQ.value){smQ.value='';buildList()}setTimeout(()=>smQ.focus(),50)}};
buildList();setTimeout(()=>{sm7.classList.add('warm');requestAnimationFrame(()=>requestAnimationFrame(()=>sm7.classList.remove('warm')))},1500);
document.addEventListener('click',()=>{sm7.classList.remove('open');ctx.hidden=true;closeFly()});
