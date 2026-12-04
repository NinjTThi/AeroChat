// Mensagens diretas entre amigos via PeerJS (fora do chat geral)
function dmKey(t){return 'dm_'+[MYTAG,t].sort().join('_')}
function dmRead(t){try{const a=JSON.parse(LS[dmKey(t)]||'[]');return Array.isArray(a)?a.slice(-200):[]}catch(e){return[]}}
function dmWrite(t,a){try{LS[dmKey(t)]=JSON.stringify(a.slice(-200))}catch(e){}}
function dmAdd(t,m){const a=dmRead(t);if(a.some(x=>x.id===m.id))return;a.push(m);dmWrite(t,a);const w=FW[t];if(w&&w.isConnected&&w.querySelector('.dm-log'))dmRender(w,t);if(m.from!==MYTAG){const f=fget(t);toast('Mensagem direta de '+(f?finfo(f).alias:t))}}
function dmReceive(c,d,hint){const peer=String(c&&c.peer||'').replace(/^aerochat-u-/,'');const tag=hint||peer;if(!MYTAG||d.to!==MYTAG||!TAGRE.test(tag)||d.from!==tag||typeof d.txt!=='string')return;dmAdd(tag,{id:String(d.id||''),from:tag,txt:d.txt.slice(0,2000),ts:+d.ts||Date.now()})}
function dmRender(el,tag){const log=el.querySelector('.dm-log');if(!log)return;log.textContent='';const items=dmRead(tag);if(!items.length)log.append(E('div','dm-empty','Ainda não há mensagens. Escreva algo para começar.'));items.forEach(m=>{const row=E('div','dm-line'+(m.from===MYTAG?' own':'')),meta=E('div','dm-meta',m.from===MYTAG?'Você':((fget(tag)&&finfo(fget(tag)).alias)||tag)),body=E('div','',m.txt);meta.textContent+=' · '+new Date(m.ts).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});row.append(meta,body);log.append(row)});log.scrollTop=log.scrollHeight}
function openDm(el,tag){const f=fget(tag);if(!f)return;const bd=el.querySelector('.fwb');bd.textContent='';const screen=E('div','dm-screen'),head=E('div','dm-head'),back=E('button','','← Perfil'),title=E('b','','Mensagem direta · '+finfo(f).alias),log=E('div','dm-log'),form=E('div','dm-compose'),input=E('input'),send=E('button','','Enviar');input.type='text';input.maxLength=2000;input.placeholder='Escreva uma mensagem privada…';send.type=back.type='button';back.onclick=()=>fwFill(el,tag);const submit=()=>{const txt=input.value.trim();if(!txt)return;const c=FCN[tag];if(!c||!c.open){toast('Seu amigo precisa estar online para receber mensagens.');return}const m={id:MYTAG+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),from:MYTAG,txt:txt.slice(0,2000),ts:Date.now()};try{c.send({t:'dm',id:m.id,from:MYTAG,to:tag,txt:m.txt,ts:m.ts});dmAdd(tag,m);input.value='';input.focus()}catch(e){toast('Não foi possível enviar. Tente novamente.')}};send.onclick=submit;input.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submit()}};head.append(back,title);form.append(input,send);screen.append(head,log,form);bd.append(screen);dmRender(el,tag);setTimeout(()=>input.focus(),50)}
function fwFill(el,tag){const f=fget(tag);if(!f){el.remove();delete FW[tag];return}const i=finfo(f),p=i.p,bd=el.querySelector('.fwb');
 el.querySelector('.fwt').textContent='Perfil de '+i.alias;
 const mk=(t,c,x)=>{const e=E(t,c);if(x!=null)e.textContent=x;return e};bd.textContent='';
 const bn=mk('div','fwbn');bn.style.background=bgOf(p.color,p.sc);if(i.banner){const im=E('img');im.src=i.banner;bn.append(im)}
 const hd=mk('div','fwhd'),fr=E('span','fr big '+(i.on?stc(p.stat):'s-off')),av=E('img','av');av.src=i.avatar||DEF;fr.append(av);
 const h=mk('h2','',i.alias);h.style.color=okNC(p.nc)||'';hd.append(fr,h);
 if(i.real&&i.real!==i.alias)hd.append(mk('div','fwsub','Nome no perfil: '+i.real));
 const tg=mk('div','fwtag');tg.append(mk('b','','#'+i.tag));const cb=mk('button','','📋');cb.type='button';cb.title='Copiar #';cb.style.cssText='padding:0 7px;font-size:11px';cb.onclick=()=>copyTag(i.tag);tg.append(cb);hd.append(tg);
 const st=mk('div','fwst');st.append(E('i','orb o-'+(i.on?SBASE[SK(p.stat)]:'off')),mk('span','',(i.on?STL[SK(p.stat)]:'Offline')+(i.on&&p.st?' — '+p.st:'')));hd.append(st);
 if(i.on&&p.mu)hd.append(mk('div','fwmu','♫ '+p.mu));
 const s1=mk('div','fwsec');s1.append(mk('h4','','Sobre'),mk('div','fwbio',p.bio||'Sem descrição.'));
 const s2=mk('div','fwsec'),g=mk('div','fwgrid');s2.append(mk('h4','','Informações'));
 [['Situação',i.on?'Online agora':'Offline'],[i.on?'Visto':'Visto por último',i.on?'agora':fAgo(i.ls)],['Contato desde',i.ad?new Date(i.ad).toLocaleDateString('pt-BR'):'—']].forEach(([a,c])=>g.append(mk('span','',a),mk('span','',c)));s2.append(g);
 const ac=mk('div','fwact'),rb=mk('button','','✏ Renomear'),db=mk('button','red','🗑 Remover');rb.type=db.type='button';rb.onclick=()=>renFriend(tag);db.onclick=()=>delFriend(tag);ac.append(rb,db);
 bd.append(bn,hd,s1,s2,ac);const dmButton=mk('button','','✉ Mensagem direta');dmButton.type='button';dmButton.onclick=()=>openDm(el,tag);ac.insertBefore(dmButton,rb)}
function openFriendWin(tag){const f=fget(tag);if(!f)return;let el=FW[tag];
 if(el&&el.isConnected){el.style.zIndex=++z;pop(el);fwFill(el,tag);presFull(tag);return}
 el=E('div','xw fw wopen');const n=Object.keys(FW).length;
 el.style.cssText+=`left:${Math.max(4,Math.min(innerWidth-380,170+n*26))}px;top:${Math.max(4,50+n*26)}px;width:360px;height:${Math.min(540,innerHeight-90)}px`;
 el.innerHTML='<div class="tb"><span><span class="fwi">'+IMG(PNG.users)+'</span><span class="fwt"></span></span><i class="wb"><u class="x"></u></i></div><div class="xb fwb"></div>';
 FW[tag]=el;el.onpointerdown=()=>el.style.zIndex=++z;
 el.querySelector('.wb u').onclick=()=>{el.classList.add('wcls');setTimeout(()=>el.remove(),170);if(FW[tag]===el)delete FW[tag]};
 el.querySelector('.tb').onpointerdown=e=>{if(e.target.closest('.wb'))return;let _p=0,_ev;const dx=e.clientX-el.offsetLeft,dy=e.clientY-el.offsetTop,mv=ev=>{_ev=ev;if(_p)return;_p=requestAnimationFrame(()=>{_p=0;el.style.left=_ev.clientX-dx+'px';el.style.top=Math.max(0,Math.min(_ev.clientY-dy,innerHeight-80))+'px'})},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 document.body.append(el);el.style.zIndex=++z;fwFill(el,tag);presFull(tag);setTimeout(()=>el.classList.remove('wopen'),300)}

