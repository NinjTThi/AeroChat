// ===== menu de contexto (fixar / desafixar) =====
const ctx=E('div');ctx.id='ctx';ctx.hidden=true;document.body.append(ctx);
function showCtx(a,x,y){const id=a[0],p=getPins(),pn=p.includes(id),op=isOpen(id);ctx.textContent='';
 const it=(h,f)=>{const d=E('div','ci',h);d.onclick=e=>{e.stopPropagation();ctx.hidden=true;f()};ctx.append(d)};
 const hd=E('div','ch',a[1]+'<span></span>');hd.querySelector('span').textContent=a[2];ctx.append(hd);
 it(op?'Mostrar '+a[2]:'Abrir '+a[2],()=>{sm7.classList.remove('open');openApp(a)});
 if(op)it('Fechar janela',()=>closeById(id));
 ctx.append(E('div','cs'));
 it(pn?'Desafixar este programa da barra de tarefas':'Fixar este programa na barra de tarefas',()=>{setPins(pn?p.filter(i=>i!==id):[...p,id]);render();buildList()});
 if(window.dskHas&&id!=='trash'&&a[6]!=='hid'){const on=window.dskHas(id);it(on?'Remover da área de trabalho':'Adicionar à área de trabalho',()=>on?window.dskRm(id):window.dskAdd(id))}
 ctx.hidden=false;ctx.style.left=Math.max(4,Math.min(innerWidth-ctx.offsetWidth-4,x))+'px';ctx.style.top=Math.max(4,Math.min(innerHeight-ctx.offsetHeight-4,y>innerHeight-120?y-ctx.offsetHeight:y))+'px'}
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
// ===== bandeja: telas, som, data e hora =====
const vbtn=E('div','tt1',SVOL);vbtn.title='Volume';const clk=E('div','tt1');clk.id='clk';const sdk=E('div');sdk.id='sdk';sdk.title='Mostrar a área de trabalho';
tray.append(vbtn,clk,sdk);
let sdMsn=false;sdk.onclick=e=>{e.stopPropagation();const open=APPS.filter(a=>a[0]!=='chat'&&W[a[0]].el);const vis=open.filter(a=>W[a[0]].el.style.display!=='none');
 if(vis.length||msnVisible()){sdMsn=msnVisible();vis.forEach(a=>minApp(W[a[0]],true));if(sdMsn)minMsn()}else{open.forEach(a=>{restoreWindow(W[a[0]])});if(sdMsn){sdMsn=false;restoreApp()}}};
const h24=()=>LS.h24!=='0',MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DIA=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const pad=n=>String(n).padStart(2,'0');
function tmStr(d,s){const h=d.getHours();let hh=h24()?pad(h):String(h%12||12);return hh+':'+pad(d.getMinutes())+(s?':'+pad(d.getSeconds()):'')+(h24()?'':(h<12?' AM':' PM'))}
function tick(){const d=new Date(),t=tmStr(d),da=pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear();const k=t+'|'+da;if(clk._k!==k){clk._k=k;clk.innerHTML='<span>'+t+'</span><span>'+da+'</span>'}
 if(fly.classList.contains('open')&&fly.dataset.k==='cal')calTick(d)}
const fly=E('div');fly.id='fly';fly.onclick=e=>e.stopPropagation();document.body.append(fly);
function closeFly(){fly.classList.remove('open');fly.dataset.k=''}
function openFly(k){hideTp();ctx.hidden=true;sm7.classList.remove('open');if(fly.dataset.k===k&&fly.classList.contains('open'))return closeFly();fly.dataset.k=k;fly.textContent='';fly.className='';(k==='vol'?buildVol:buildCal)();void fly.offsetWidth;fly.classList.add('open');fly.style.right=k==='vol'?'86px':'6px'}
vbtn.onclick=e=>{e.stopPropagation();openFly('vol')};clk.onclick=e=>{e.stopPropagation();openFly('cal')};
function buildVol(){fly.classList.add('vol');fly.innerHTML='<div class="fh">Volume</div><div class="fb"><div class="fr1"><span class="vpc">100%</span><input type="range" min="0" max="100" class="vs"></div><label><input type="checkbox" class="vm"> Mudo</label><label><input type="checkbox" class="vn"> Sons do MSN</label><button class="vcfg">Configurações de som…</button></div>';
 const s=fly.querySelector('.vs'),pc=fly.querySelector('.vpc'),m=fly.querySelector('.vm'),n=fly.querySelector('.vn');s.value=mvol();pc.textContent=s.value+'%';m.checked=mmut();n.checked=$('sndOn').checked;
 s.oninput=()=>{LS.mvol=s.value;pc.textContent=s.value+'%';if(mmut()&&+s.value>0){LS.mmute='0';m.checked=false}applyMaster()};
 m.onchange=()=>{LS.mmute=m.checked?'1':'0';applyMaster()};n.onchange=()=>{$('sndOn').checked=n.checked;$('sndOn').dispatchEvent(new Event('change',{bubbles:true}))};
 fly.querySelector('.vcfg').onclick=()=>{closeFly();openG('gp_s')}}
let cm=new Date();cm.setDate(1);
function buildCal(){fly.classList.add('cal');fly.innerHTML='<div class="fh"><span class="ft"></span><span class="fd"></span></div><div class="fb2"><div class="cal7"><div class="chd"><b class="cp">◀</b><span class="cmn"></span><b class="cn">▶</b></div><div class="cg"></div></div><div class="ck"><svg viewBox="0 0 100 100" width="118" height="118"><defs><radialGradient id="kf" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#bcd8f2"/></radialGradient></defs><circle cx="50" cy="50" r="47" fill="url(#kf)" stroke="#3b6ea8" stroke-width="2"/><g class="tk"></g><line class="hh" x1="50" y1="50" x2="50" y2="26" stroke="#123" stroke-width="3.5" stroke-linecap="round"/><line class="hm" x1="50" y1="50" x2="50" y2="14" stroke="#123" stroke-width="2.5" stroke-linecap="round"/><line class="hs" x1="50" y1="56" x2="50" y2="10" stroke="#d22" stroke-width="1.2"/><circle cx="50" cy="50" r="3" fill="#d22"/></svg></div></div><label class="f24"><input type="checkbox"> Formato de 24 horas</label>';
 const tk=fly.querySelector('.tk');for(let i=0;i<12;i++){const a=i*30*Math.PI/180;tk.innerHTML+='<line x1="'+(50+Math.sin(a)*40)+'" y1="'+(50-Math.cos(a)*40)+'" x2="'+(50+Math.sin(a)*44)+'" y2="'+(50-Math.cos(a)*44)+'" stroke="#245" stroke-width="2"/>'}
 cm=new Date();cm.setDate(1);fly.querySelector('.cp').onclick=()=>{cm.setMonth(cm.getMonth()-1);calGrid()};fly.querySelector('.cn').onclick=()=>{cm.setMonth(cm.getMonth()+1);calGrid()};fly.querySelector('.cmn').onclick=()=>{cm=new Date();cm.setDate(1);calGrid()};
 const f=fly.querySelector('.f24 input');f.checked=h24();f.onchange=()=>{LS.h24=f.checked?'1':'0';clk._k='';tick()};calGrid();calTick(new Date())}
function calGrid(){const g=fly.querySelector('.cg'),t=new Date();fly.querySelector('.cmn').textContent=MES[cm.getMonth()]+' de '+cm.getFullYear();g.textContent='';['Do','Se','Te','Qu','Qu','Se','Sá'].forEach(l=>g.append(E('i','dw',l)));
 const st=new Date(cm.getFullYear(),cm.getMonth(),1-cm.getDay());for(let i=0;i<42;i++){const d=new Date(st.getFullYear(),st.getMonth(),st.getDate()+i),e=E('i','dd'+(d.getMonth()!==cm.getMonth()?' ot':'')+(d.toDateString()===t.toDateString()?' td':''),String(d.getDate()));g.append(e)}}
function calTick(d){const q=s=>fly.querySelector(s);if(!q('.ft'))return;q('.ft').textContent=tmStr(d,true);q('.fd').textContent=DIA[d.getDay()]+', '+d.getDate()+' de '+MES[d.getMonth()]+' de '+d.getFullYear();
 q('.hh').setAttribute('transform','rotate('+((d.getHours()%12)*30+d.getMinutes()/2)+' 50 50)');q('.hm').setAttribute('transform','rotate('+(d.getMinutes()*6+d.getSeconds()/10)+' 50 50)');q('.hs').setAttribute('transform','rotate('+d.getSeconds()*6+' 50 50)')}
setInterval(tick,1000);tick();applyMaster();render();
function tbarSync(){const fs=isFS()||$('app').classList.contains('focus')||!!document.fullscreenElement;document.documentElement.classList.toggle('fsmode',fs);if(fs){sm7.classList.remove('open');closeFly();ctx.hidden=true;hideTp()}}
addEventListener('resize',tbarSync);document.addEventListener('fullscreenchange',tbarSync);new MutationObserver(tbarSync).observe($('app'),{attributes:true,attributeFilter:['class']});tbarSync();
addEventListener('keydown',e=>{if(e.key==='Escape'){sm7.classList.remove('open');closeFly();ctx.hidden=true}});

function calc(b){b.style.cssText+=';padding:0;gap:0;justify-content:flex-start;align-items:stretch';
const mn=E('div','gmn','<span>Ver</span><span>Editar</span><span>Ajuda</span>'),d=E('div','c7'),s=E('div','c7d'),t=E('span','','0'),me=E('i','c7m');s.append(me,t);d.append(s);
let v='0',a=0,op='',nw=1,m=0;const F={'+':(x,y)=>x+y,'-':(x,y)=>x-y,'*':(x,y)=>x*y,'/':(x,y)=>x/y},R=x=>String(+x.toPrecision(12)),eq=()=>{if(op){const r=F[op](a,+v);v=isFinite(r)?R(r):'Divisão inválida'}op=''};
const press=k=>{if(/inválid/.test(v)&&k!=='C'&&k!=='CE')return;
 if(/^\d$/.test(k)){v=nw||v==='0'?k:v+k;nw=0}else if(k==='.'){if(nw){v='0.';nw=0}else if(!v.includes('.'))v+='.'}
 else if('+-*/'.includes(k)){if(op&&!nw)eq();a=+v;op=k;nw=1}else if(k==='='){eq();nw=1}
 else if(k==='C'){v='0';a=0;op='';nw=1}else if(k==='CE'){v='0';nw=1}else if(k==='←'){if(!nw)v=v.length>1?v.slice(0,-1):'0';if(v==='-')v='0'}
 else if(k==='±')v=R(-v);else if(k==='√'){v=R(Math.sqrt(+v));if(v==='NaN')v='Entrada inválida'}else if(k==='1/x'){v=isFinite(1/+v)?R(1/+v):'Divisão inválida'}else if(k==='%')v=R(a*+v/100);
 else if(k==='MC')m=0;else if(k==='MR'){v=R(m);nw=1}else if(k==='MS'){m=+v;nw=1}else if(k==='M+'){m+=+v;nw=1}else if(k==='M-'){m-=+v;nw=1}
 me.textContent=m?'M':'';t.textContent=v.replace('.',',')};
'MC MR MS M+ M- ← CE C ± √ 7 8 9 / % 4 5 6 * 1/x 1 2 3 - = 0 . +'.split(' ').forEach(k=>{const x=E('button','',k==='/'?'÷':k==='*'?'×':k);if(k==='=')x.style.gridRow='span 2';if(k==='0')x.style.gridColumn='span 2';x.onclick=()=>press(k);d.append(x)});b.append(mn,d)}
function note(b,w){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(!$('nstyle')){const s=E('style');s.id='nstyle';s.textContent=`.nw{display:flex;flex-direction:column;flex:1;min-height:0;width:100%;font:12px "Segoe UI",Tahoma,sans-serif;color:#000}.ntb{display:flex;gap:2px;padding:3px 6px 0;background:#dfe7f2;flex:none}.ntb span{padding:3px 12px;border:1px solid transparent;border-bottom:0;border-radius:3px 3px 0 0;cursor:default}.ntb span:hover{background:#eef4fb}.ntb .on{background:#fafcff;border-color:#b9c4d2}.nrb{display:flex;flex-wrap:wrap;align-items:center;gap:3px;padding:5px 6px;background:linear-gradient(#fafcff,#e9eff7);border-bottom:1px solid #b9c4d2;flex:none;min-height:34px}.nbt{position:relative;min-width:26px;height:24px;padding:0 6px;border:1px solid transparent;border-radius:3px;background:none;font:12px "Segoe UI",sans-serif;cursor:default;color:#000;display:inline-flex;align-items:center;justify-content:center}.nbt:hover{background:linear-gradient(#f3faff,#cde9fb);border-color:#9fd0f0}.nbt.on{background:#bfe0f7;border-color:#74b6e4}.nbt input[type=color]{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.nsl{height:24px;font:12px "Segoe UI",sans-serif;border:1px solid #aab7c8;border-radius:3px;max-width:120px}.nsp{width:1px;height:20px;background:#b9c4d2;margin:0 3px}.nfi{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:3px 6px;background:#f3f6fb;border-bottom:1px solid #b9c4d2;flex:none}.nfi[hidden]{display:none}.nfi input{height:22px;border:1px solid #aab7c8;border-radius:3px;padding:0 5px;width:130px}.nsc{flex:1;overflow:auto;background:#a9b4c4;padding:18px}.npg{background:#fff;box-shadow:0 2px 10px #0006;box-sizing:border-box;display:flex;flex-direction:column;color:#000;margin:0 auto}.ned{flex:1;outline:0;font:11pt Calibri,"Segoe UI",sans-serif;line-height:1.15;overflow-wrap:anywhere}.ned table{border-collapse:collapse}.ned td,.ned th{border:1px solid #666;padding:4px;min-width:30px}.ned blockquote{border-left:3px solid #9ab;margin:8px 0 8px 12px;padding-left:10px;color:#456}.ned pre{background:#f3f3f3;padding:6px;font:10pt Consolas,monospace}.ned h1{font:bold 16pt Calibri,sans-serif;color:#2f5496;margin:12pt 0 0}.ned h2{font:bold 13pt Calibri,sans-serif;color:#2f5496;margin:10pt 0 0}.ned h3{font:bold 12pt Calibri,sans-serif;color:#1f3763;margin:8pt 0 0}.ned img{max-width:100%}.nhd,.nft{outline:0;font:9pt Calibri,sans-serif;color:#667;min-height:16px}.nhd{border-bottom:1px dashed #ccd}.nft{border-top:1px dashed #ccd}.nhd:empty:before{content:'Cabeçalho';color:#bbc}.nft:empty:before{content:'Rodapé';color:#bbc}.nst{display:flex;gap:16px;padding:2px 10px;background:#dfe7f2;border-top:1px solid #b9c4d2;font-size:11px;flex:none}.nov{position:absolute;inset:0;background:#0005;display:flex;align-items:center;justify-content:center;z-index:5}.nov .bx{background:#f4f7fb;border:1px solid #6a89ab;border-radius:5px;padding:10px;min-width:260px;max-height:80%;overflow:auto}.nov .nbt{display:flex;width:100%;justify-content:flex-start;height:26px}`;document.head.append(s)}
b.style.cssText+=';padding:0;gap:0;align-items:stretch;justify-content:flex-start;background:#e8ecf2;overflow:hidden';
const R=E('div','nw'),T=E('div','ntb'),RB=E('div','nrb'),FI=E('div','nfi'),SC=E('div','nsc'),PG=E('div','npg'),HD=E('div','nhd'),ED=E('div','ned'),FT=E('div','nft'),ST=E('div','nst'),sW=E('span'),sC=E('span'),sP=E('span');
HD.contentEditable=FT.contentEditable=ED.contentEditable=true;ED.spellcheck=true;FI.hidden=true;
PG.append(HD,ED,FT);SC.append(PG);ST.append(sW,sC,sP);R.append(T,RB,FI,SC,ST);b.append(R);
const pgs={a4:[794,1123],lt:[816,1056]},tg=[],P={};let sz='a4',ori=0,mg=96,name='Documento.html',saved=0,sv=0,sr=null;
const lay=()=>{let[x,y]=pgs[sz];if(ori)[x,y]=[y,x];PG.style.width=x+'px';PG.style.minHeight=y+'px';PG.style.padding=Math.round(mg*.7)+'px '+mg+'px'};
const sg=()=>getSelection(),rs=()=>{ED.focus();if(sr){const s=sg();s.removeAllRanges();s.addRange(sr)}};
const upd=()=>{const t=ED.innerText.trim(),n=t?t.split(/\s+/).length:0;sW.textContent='Palavras: '+n;sC.textContent='Caracteres: '+t.length;sP.textContent='Páginas: '+Math.max(1,Math.ceil(ED.scrollHeight/((ori?pgs[sz][0]:pgs[sz][1])-mg*1.4)));clearTimeout(sv);sv=setTimeout(()=>{LS.notedoc=ED.innerHTML;LS.notehd=HD.innerHTML;LS.noteft=FT.innerHTML},400)};
const X=(c,v)=>{rs();document.execCommand('styleWithCSS',false,true);document.execCommand(c,false,v);upd()};
const refresh=()=>tg.forEach(([x,c])=>{let on=0;try{on=document.queryCommandState(c)}catch(e){}x.classList.toggle('on',!!on)});
const onSel=()=>{const s=sg();if(s.rangeCount&&PG.contains(s.anchorNode)){sr=s.getRangeAt(0).cloneRange();refresh()}};document.addEventListener('selectionchange',onSel);
const bt=(h,t,f,c)=>{const x=E('button','nbt',h);x.title=t;x.onmousedown=e=>e.preventDefault();x.onclick=f;if(c)tg.push([x,c]);return x};
const sl=(t,o,f)=>{const s=E('select','nsl');s.title=t;s.innerHTML='<option value="">'+t+'</option>'+o.map(a=>'<option value="'+esc(a[0])+'">'+esc(a[1])+'</option>').join('');s.onchange=()=>{const v=s.value;s.value='';if(v!==''){rs();f(v)}};return s};
const co=(h,t,f,v)=>{const l=E('label','nbt',h),i=E('input');i.type='color';i.value=v;l.title=t;i.oninput=()=>l.style.boxShadow='inset 0 -3px '+i.value;i.onchange=()=>{rs();f(i.value)};l.append(i);return l};
const sp=()=>E('i','nsp');
const blk=f=>{rs();const s=sg();if(!s.rangeCount)return;const r=s.getRangeAt(0);let a=[...ED.querySelectorAll('p,div,h1,h2,h3,li,blockquote,pre,td')].filter(e=>r.intersectsNode(e)&&!e.querySelector('p,div,h1,h2,h3,li,blockquote,pre'));if(!a.length)a=[ED];a.forEach(f);upd()};
const fs=v=>{X('fontSize',7);ED.querySelectorAll('font[size="7"],span[style*="xxx-large"]').forEach(f=>{f.removeAttribute('size');f.style.fontSize=v+'pt'});upd()};
const fq=E('input'),fr=E('input');fq.placeholder='Localizar';fr.placeholder='Substituir por';
const img=E('input');img.type='file';img.accept='image/*';img.hidden=true;img.onchange=()=>{const f=img.files[0];if(f)putImg(f);img.value=''};
const putImg=f=>{const r=new FileReader();r.onload=()=>X('insertImage',r.result);r.readAsDataURL(f)};
const op=E('input');op.type='file';op.accept='.txt,.md,.log,.csv,.json,.xml,.rtf,.html,.htm,.doc,.docx,.odt,text/*';op.hidden=true;op.onchange=()=>{const f=op.files[0];if(f)load(f,f.name);op.value=''};
const tc=f=>{rs();const s=sg();let n=s.anchorNode;n=n&&(n.nodeType===1?n:n.parentNode);const c=n&&n.closest&&n.closest('td,th');if(!c||!ED.contains(c))return toast('Clique dentro de uma tabela.');f(c,c.parentNode,c.closest('table'),c.cellIndex);upd()};
const fonts=['Arial','Calibri','Cambria','Comic Sans MS','Consolas','Courier New','Georgia','Impact','Tahoma','Times New Roman','Trebuchet MS','Verdana'].map(f=>[f,f]);
const sizes=[8,9,10,11,12,14,16,18,20,24,28,32,36,48,72].map(s=>[s,s+' pt']);
const base=()=>name.replace(/\.[^.]+$/,'');
const full=()=>'<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(base())+'</title><style>body{font:11pt Calibri,Arial,sans-serif;line-height:1.15;margin:'+(mg/96*2.54).toFixed(1)+'cm}table{border-collapse:collapse}td,th{border:1px solid #666;padding:4px}img{max-width:100%}blockquote{border-left:3px solid #9ab;padding-left:10px;color:#456}@page{size:'+(sz==='a4'?'A4':'Letter')+(ori?' landscape':'')+'}</style></head><body>'+(HD.textContent.trim()?'<div style="color:#667;font-size:9pt;border-bottom:1px solid #ccd">'+HD.innerHTML+'</div>':'')+ED.innerHTML+(FT.textContent.trim()?'<div style="color:#667;font-size:9pt;border-top:1px solid #ccd">'+FT.innerHTML+'</div>':'')+'</body></html>';
const dlf=(n,txt,type)=>{const a=E('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const dl=k=>k==='txt'?dlf(base()+'.txt',ED.innerText,'text/plain'):k==='doc'?dlf(base()+'.doc','\ufeff'+full(),'application/msword'):dlf(base()+'.html',full(),'text/html');
const prt=()=>{const f=E('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';document.body.append(f);f.contentDocument.open();f.contentDocument.write(full());f.contentDocument.close();setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),2000)},300)};
const save=async()=>{if(!saved){const n=prompt('Nome do arquivo (salvo em Documentos):',base()+'.html');if(!n)return;name=/\.\w+$/.test(n)?n:n+'.html';saved=1}const f=new File([/\.txt$/i.test(name)?ED.innerText:full()],name,{type:/\.txt$/i.test(name)?'text/plain':'text/html'});await fsReady;const o=FSD.a.find(i=>i.p==='docs'&&i.n===name&&!i.x&&i.k==='f');if(o){o.d=f;o.s=f.size;o.t=Date.now()}else FSD.a.push({id:fid(),p:'docs',n:name,k:'f',d:f,s:f.size,t:Date.now(),x:0});fsSave();fsChg();toast('Salvo em Documentos: '+name)};
const setDoc=(h,hd,ft)=>{ED.innerHTML=h||'<p><br></p>';HD.innerHTML=hd||'';FT.innerHTML=ft||'';upd()};
