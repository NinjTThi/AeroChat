// ===== area de trabalho (Windows 7) =====
// Jukebox Party: a sala do MSN confirma inscrições e encaminha contribuições ao líder.
const hostSessions=new Map();
const party={state:null,list:[],host:null,tracks:[],incoming:new Map(),calls:new Map(),receiver:null,audio:new Audio(),remote:new Audio(),context:null,output:null,url:null,current:null};
document.body.append(party.remote);
const partyMax=100*1024*1024,partyChunkSize=48*1024,partyFailedUploads=new Set(),partyUploads=new Map(),partyCommands=new Set(['select','play','pause','stop','seek']);
function partyLink(text){
 let url;try{url=new URL(String(text).trim())}catch(e){return null}
 if(url.protocol!=='https:'||url.username||url.password||url.port)return null;
 const host=url.hostname,path=url.pathname.split('/').filter(Boolean);
 if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtu.be'].includes(host)){
  const id=host==='youtu.be'?path[0]:['shorts','embed','live'].includes(path[0])?path[1]:url.searchParams.get('v');
  const list=url.searchParams.get('list'),okV=/^[A-Za-z0-9_-]{11}$/.test(id||''),okL=/^[A-Za-z0-9_-]{13,64}$/.test(list||'')&&!/^RD/.test(list);
  if(okL)return {provider:'youtube',name:'YouTube',kind:'playlist',id:list,video:okV?id:null,url:okV?'https://www.youtube.com/watch?v='+id+'&list='+list:'https://www.youtube.com/playlist?list='+list};
  if(okV)return {provider:'youtube',name:'YouTube',id,url:'https://www.youtube.com/watch?v='+id};
  return null;
 }
 if(host==='open.spotify.com'){
  const index=path.findIndex(x=>['track','album','playlist','episode'].includes(x)),kind=path[index],id=path[index+1];
  if(index>=0&&/^[A-Za-z0-9]{22}$/.test(id||''))return {provider:'spotify',name:'Spotify',id,kind,url:'https://open.spotify.com/'+kind+'/'+id};
  return null;
 }
 if(['music.apple.com','embed.music.apple.com'].includes(host)&&path.length>=4&&/^[a-z]{2}$/i.test(path[0])&&['album','song','playlist'].includes(path[1])){
  const canonical=new URL('https://music.apple.com'+url.pathname);
  const song=url.searchParams.get('i');if(/^\d+$/.test(song||''))canonical.searchParams.set('i',song);
  return {provider:'apple',name:'Apple Music',id:canonical.pathname+canonical.search,url:canonical.href};
 }
 if(/\.(mp3|wav|ogg|oga|opus|flac|aac|m4a|mp4|m4v|webm|ogv)$/i.test(url.pathname)){url.hash='';return {provider:'audio',name:'Mídia direta',id:url.href,url:url.href}}
 return null;
}
const partyKind=l=>({playlist:'playlist',album:'álbum',episode:'episódio'})[l.kind]||'';
const partyLibraries={};
let partyWeb=null,partyVideoMin=false;
function loadPartyLibrary(provider){
 if(provider==='youtube'&&window.YT?.Player)return Promise.resolve(window.YT);
 if(partyLibraries[provider])return partyLibraries[provider];
 const youtube=provider==='youtube',callback=youtube?'onYouTubeIframeAPIReady':'onSpotifyIframeApiReady';
 partyLibraries[provider]=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  const fail=()=>{clearTimeout(timeout);script.remove();delete window[callback];delete partyLibraries[provider];reject(new Error('Player indisponível'))};
  const timeout=setTimeout(fail,15000);
  window[callback]=api=>{clearTimeout(timeout);delete window[callback];resolve(youtube?window.YT:api)};
  script.onerror=fail;script.src=youtube?'https://www.youtube.com/iframe_api':'https://open.spotify.com/embed/iframe-api/v1';
  document.head.append(script);
 });
 return partyLibraries[provider];
}
function clearPartyWeb(){
 const entry=partyWeb;partyWeb=null;
 entry?.player?.destroy?.();
 if(entry?.audio){entry.audio.pause();entry.audio.removeAttribute('src');entry.audio.load()}

 const panel=$('partyPanel')?.querySelector('.party-web');
 if(panel){panel.replaceChildren();panel.hidden=true}
}
function applyPartyWeb(){
 const panel=$('partyPanel')?.querySelector('.party-web'),state=party.state;
 const row=state?.queue?.find(t=>t?.id===state.now),link=row?.link&&partyLink(row.link);
 if(!panel||!partyJoined()||!link){if(partyWeb)clearPartyWeb();return}
 if(document.getElementById('partyPanel').hidden&&!partyWeb)return;
 if((link.provider==='apple'||partyWeb?.manual&&partyWeb.id===row.id&&partyWeb.provider!=='youtube')&&!state.playing){clearPartyWeb();return}
 if(partyWeb?.id!==row.id){
  clearPartyWeb();panel.hidden=false;
  const mount=E('div','party-embedded'+(link.provider==='youtube'?' yt':'')+(link.provider==='audio'&&/\.(mp4|m4v|webm|ogv)$/i.test(new URL(link.url).pathname)?' vid':'')),fallback=E('a');
  fallback.href=link.url;fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.textContent='Abrir em '+link.name;
  const wbar=E('div','party-webbar'),wlab=E('span','',link.provider==='youtube'?'Vídeo':link.name),wbtn=E('button','','');wbtn.type='button';
  const paintMin=()=>{panel.classList.toggle('vmin',partyVideoMin);wbtn.textContent=partyVideoMin?'▢ Mostrar':'▁ Minimizar';wbtn.title=partyVideoMin?'Mostrar o vídeo':'Minimizar o vídeo (o som continua)'};
  wbtn.onclick=()=>{partyVideoMin=!partyVideoMin;paintMin()};wbar.append(wlab,wbtn);paintMin();
  panel.append(wbar,mount,fallback);
  const entry={id:row.id,provider:link.provider,player:null,audio:null};partyWeb=entry;
  const live=()=>partyWeb===entry&&partyJoined();
  function frame(url,height){
   const iframe=E('iframe');iframe.title=link.name;iframe.src=url;iframe.height=height;iframe.allow='autoplay; encrypted-media; fullscreen';iframe.referrerPolicy='strict-origin-when-cross-origin';mount.append(iframe);return iframe;
  }
  if(link.provider==='apple'){
   frame('https://embed.music.apple.com'+link.id,175);
   mount.append(E('small','','Use o botão do Apple Music para ouvir. A pausa da sala encerra o player incorporado.'));
  }else if(link.provider==='audio'){
   const isVideo=/\.(mp4|m4v|webm|ogv)$/i.test(new URL(link.url).pathname);
   const audio=entry.audio=E(isVideo?'video':'audio');audio.preload='metadata';audio.src=link.url;audio.controls=true;audio.playsInline=true;
   const unlock=E('button','','Ativar áudio deste link');unlock.onclick=()=>{if(!party.state.playing)partyCommand('play');audio.play().catch(()=>toast('O link não pôde ser reproduzido.'))};
   audio.onloadedmetadata=()=>live()&&applyPartyWeb();
   audio.onplaying=()=>unlock.hidden=true;audio.onerror=()=>{unlock.hidden=false;unlock.textContent='Tentar reproduzir o link'};
   audio.onended=()=>{if(live()&&partyLead())partyPublishQueue({playing:false,position:audio.duration||0})};
   mount.append(audio,unlock);
  }else if(link.provider==='youtube'){
   const explain=message=>{mount.replaceChildren(E('small','',message));entry.ready=false;entry.manual=true};
   if(!/^https?:$/.test(location.protocol)){
    explain('O YouTube só toca aqui dentro quando o AeroChat é aberto pelo endereço do site (https). Neste arquivo local, abra a faixa pelo link abaixo.');
   }else{
    const playerUrl=new URL('https://www.youtube.com/embed/'+(link.kind==='playlist'?(link.video||'videoseries'):link.id));if(link.kind==='playlist')playerUrl.searchParams.set('list',link.id);
    playerUrl.searchParams.set('enablejsapi','1');playerUrl.searchParams.set('origin',location.origin);playerUrl.searchParams.set('playsinline','1');
    const iframe=frame(playerUrl.href,235);iframe.allowFullscreen=true;
    loadPartyLibrary('youtube').then(api=>{
     if(!live())return;
     entry.player=new api.Player(iframe,{events:{
      onReady:event=>{if(live()){entry.player=event.target;entry.ready=true;applyPartyWeb()}},
      onError:event=>{if(live())explain(event.data===153?'O YouTube não recebeu a identificação deste endereço. Use o link abaixo.':'Este vídeo não pôde tocar incorporado. Use o link abaixo.')},
      onAutoplayBlocked:()=>{if(live()&&!mount.querySelector('.party-unlock'))mount.append(E('small','party-unlock','Clique em Reproduzir no player do YouTube para liberar o áudio.'))},
      onStateChange:event=>{if(event.data===0&&live()&&partyLead()){let last=true;if(link.kind==='playlist'){try{const pl=entry.player.getPlaylist()||[];last=!pl.length||entry.player.getPlaylistIndex()>=pl.length-1}catch(e){}}if(last)partyPublishQueue({playing:false,position:0})}}
     }});
    }).catch(()=>{if(live()){entry.manual=true;mount.append(E('small','','Use os controles do vídeo para reproduzir.'))}});
   }
  }else{
   const target=E('div');mount.append(target);
   loadPartyLibrary('spotify').then(api=>{
    if(!live())return;
    api.createController(target,{height:152,width:'100%',uri:'spotify:'+link.kind+':'+link.id},controller=>{
     if(!live()){controller.destroy();return}
     entry.player=controller;
     controller.addListener('ready',()=>{if(live()){entry.ready=true;applyPartyWeb()}});
    });
   }).catch(()=>{if(live()){target.remove();entry.manual=true;if(party.state.playing)frame('https://open.spotify.com/embed/'+link.kind+'/'+link.id,152)}});
  }
 }
 const entry=partyWeb,time=partyPosition(state);
 if(entry.audio){
  if(Number.isFinite(entry.audio.duration)&&Math.abs(entry.audio.currentTime-time)>.8)entry.audio.currentTime=Math.min(time,entry.audio.duration);
  if(state.playing)entry.audio.play().catch(()=>{});else entry.audio.pause();
 }
 if(entry.ready&&entry.revision!==state.revision){
  entry.revision=state.revision;
  if(entry.provider==='youtube'){
   if((link.kind!=='playlist'||time<1)&&Math.abs((entry.player.getCurrentTime()||0)-time)>.8)entry.player.seekTo(time,true);
   if(state.playing)entry.player.playVideo();else entry.player.pauseVideo();
  }else{
   try{entry.player.seek(time)}catch(e){}if(state.playing)entry.player.play();else entry.player.pause();
  }
 }
}
function partyPosition(state){return Math.max(0,(state.position||0)+(state.playing?Math.max(0,Date.now()-(state.at||Date.now()))/1000:0))}

function partyDeliver(id,packet){
 const envelope={t:'party',...packet};
 if(id===me.id){partyReceive(envelope);return}
 const c=conns[id];if(c?.open)c.send(envelope);
}
const partyOf=uid=>[...hostSessions.values()].find(x=>x.members.has(uid));
function partyLeaveAll(uid){
 for(const x of [...hostSessions.values()]){if(x.leader===uid)hostSessions.delete(x.id);else x.members.delete(uid)}
}
function partyPacketFor(uid){
 const mine=partyOf(uid);
 return {op:'state',state:mine?{...mine,members:[...mine.members]}:null,list:[...hostSessions.values()].map(x=>({id:x.id,name:x.name,leader:x.leader,count:x.members.size}))};
}
function partySendState(id){
 if(id){partyDeliver(id,partyPacketFor(id));return}
 partyDeliver(me.id,partyPacketFor(me.id));
 for(const k of Object.keys(conns))if(k!==me.id)partyDeliver(k,partyPacketFor(k));
}
function partySend(data){
 if(!started)return false;
 if(isHost){partyHostReceive(me.id,data);return true}
 if(!hostConn?.open){
  // conexao com a sala caiu: tenta reconectar e reenvia o pedido (exceto pedacos de arquivo, que o envio ja controla)
  if(data.op==='chunk'){toast('A conexão com a sala está indisponível.');return false}
  try{reconn()}catch(e){}
  toast('Reconectando à sala…');const t0=Date.now();
  const wait=()=>{if(!started)return;if(hostConn?.open){try{hostConn.send({t:'party',...data})}catch(e){}return}
   if(Date.now()-t0>12000){toast('A conexão com a sala está indisponível. Tente de novo em instantes.');return}
   if(Date.now()-t0>3000&&!(Math.round((Date.now()-t0)/400)%8))try{reconn()}catch(e){}
   setTimeout(wait,400)};
  setTimeout(wait,400);return true}
 hostConn.send({t:'party',...data});return true;
}
function partyHostReceive(from,d){
 if(d.op==='create'){
  if(hostSessions.size>=20&&!partyOf(from)){partySendState(from);return}
  partyLeaveAll(from);
  const name=String(d.name||'').replace(/\s+/g,' ').trim().slice(0,40)||'Sessão '+(hostSessions.size+1);
  const created={id:fid(),name,leader:from,members:new Set([from]),queue:[],now:null,playing:false,position:0,at:0,revision:0};
  hostSessions.set(created.id,created);partySendState();return;
 }
 if(d.op==='leave'){partyLeaveAll(from);partySendState();return}
 const session=hostSessions.get(d.id);
 if(!session)return;
 if(d.op==='join'){if(!session.members.has(from)){partyLeaveAll(from);session.members.add(from)}partySendState();return}
 if(d.op==='queue'&&from===session.leader&&Array.isArray(d.queue)){
  session.queue=d.queue.slice(0,50).filter(row=>row&&typeof row.id==='string'&&row.id.length<180).map(row=>({
   id:row.id,title:String(row.title).slice(0,180),link:row.link?partyLink(row.link)?.url||null:null
  }));
  const now=session.queue.find(row=>row.id===d.now)?.id||null;
  Object.assign(session,{now,playing:!!now&&!!d.playing,position:Number.isFinite(d.position)?Math.max(0,Math.min(86400,d.position)):0,at:Date.now(),revision:session.revision+1});
  partySendState();return;
 }
 if(!session.members.has(from))return;
 if(d.op==='upload'&&from===session.leader&&session.members.has(d.to)){
  partyDeliver(d.to,{op:'upload',key:d.key,ok:d.ok===true});return;
 }
 if(d.op==='control'&&partyCommands.has(d.command)){
  if(d.command==='select'&&!session.queue.some(t=>t.id===d.track))return;
  partyDeliver(session.leader,{op:'control',id:session.id,from,command:d.command,track:d.track,position:d.position});return;
 }
 if(d.op==='link'){
  const link=partyLink(d.url);if(link)partyDeliver(session.leader,{op:'link',id:session.id,from,url:link.url,title:typeof d.title==='string'?d.title.slice(0,150):''});return;
 }
 if(d.op==='chunk'&&session.members.has(from)&&from!==session.leader){
  const c=conns[session.leader];
  if(c?.dataChannel?.bufferedAmount>3*1024*1024){partyDeliver(from,{op:'busy',key:d.key});return}
  partyDeliver(session.leader,{op:d.op,id:d.id,from,key:d.key,title:d.title,mime:d.mime,size:d.size,offset:d.offset,bytes:d.bytes});
 }
}
function partyLead(){return party.state?.leader===me.id}
function partyJoined(){return !!party.state?.members.includes(me.id)}
function partyClearAudio(){
 for(const c of party.calls.values())c.close();party.calls.clear();
 if(party.receiver){const c=party.receiver;party.receiver=null;c.close()}
 for(const audio of [party.audio,party.remote]){audio.pause();audio.removeAttribute('src');audio.srcObject=null}
 if(party.url)URL.revokeObjectURL(party.url);
 party.url=null;party.current=null;party.tracks.length=0;party.incoming.clear();partyFailedUploads.clear();for(const timer of partyUploads.values())clearTimeout(timer);partyUploads.clear();clearPartyWeb();
}
function partyReceive(d){
 if(d.op==='upload'){
  if(!partyUploads.has(d.key))return;
  clearTimeout(partyUploads.get(d.key));partyUploads.delete(d.key);
  if(!d.ok)partyFailedUploads.add(d.key);
  toast(d.ok?'Faixa adicionada à fila.':'O líder não conseguiu receber a faixa.');return;
 }
 if(d.op==='busy'){if(partyUploads.has(d.key)){partyFailedUploads.add(d.key);clearTimeout(partyUploads.get(d.key));partyUploads.delete(d.key)}toast('A conexão do líder está ocupada. Tente enviar a faixa novamente.');return}
 if(d.op==='state'){
  const old=party.state;party.state=d.state;party.list=Array.isArray(d.list)?d.list:[];
  if(old&&(old.id!==d.state?.id||old.members.includes(me.id)&&!partyJoined()))partyClearAudio();
  if(!old&&partyLead())party.context?.resume().catch(()=>{});
  if(partyLead()){
   for(const [id,c] of party.calls)if(!party.state.members.includes(id)){party.calls.delete(id);c.close()}
   for(const [id,entry] of party.incoming)if(!party.state.members.includes(entry.from))party.incoming.delete(id);
   for(const id of party.state.members)if(id!==me.id&&!party.calls.has(id))setTimeout(()=>{if(partyLead()&&party.state.members.includes(id))partyCall(id)},200);
  }
  if(partyJoined()&&(old?.revision!==d.state.revision||old?.id!==d.state.id||!old?.members.includes(me.id)))applyPartyWeb();
  partyDraw();return;
 }
 if(!partyLead()||d.id!==party.state?.id||!party.state.members.includes(d.from))return;
 if(d.op==='control'){partyControl(d);return}
 if(d.op==='link'){
  const link=partyLink(d.url);
  if(link&&party.tracks.length<50){party.tracks.push({id:fid(),title:d.title?.trim()||link.name+' · '+(partyKind(link)||(link.provider==='audio'?new URL(link.url).pathname.split('/').pop():link.id.split('/').pop())),link});partyPublishQueue()}
  return;
 }
 if(d.op==='chunk'&&partyLead()&&d.id===party.state.id&&party.state.members.includes(d.from))partyReadTrack(d);
}
function partyCall(id){
 if(!party.output||!peer?.open||party.calls.has(id))return;
 const session=party.state.id;
 let c;try{c=peer.call(id,party.output.stream,{metadata:{kind:'party',id:session}})}catch(e){return}
 if(!c)return;
 party.calls.set(id,c);
 const disconnected=()=>{if(party.calls.get(id)!==c)return;party.calls.delete(id);
  setTimeout(()=>{if(partyLead()&&party.state.id===session&&party.state.members.includes(id))partyCall(id)},1500)};
 c.on('close',disconnected);c.on('error',disconnected);
}
function partyAnswer(c){
 if(!partyJoined()||partyLead()||party.state.id!==c.metadata.id||party.state.leader!==c.peer){c.close();return}
 if(party.receiver)party.receiver.close();party.receiver=c;
 c.on('stream',stream=>{if(party.receiver!==c||!partyJoined())return;party.remote.srcObject=stream;party.remote.play().catch(()=>partyDraw());partyDraw()});
 const disconnected=()=>{if(party.receiver!==c)return;party.receiver=null;party.remote.pause();party.remote.srcObject=null;partyDraw()};
 c.on('close',disconnected);c.on('error',disconnected);c.answer();
}
function partyReadTrack(d){
 const bytes=d.bytes instanceof ArrayBuffer?new Uint8Array(d.bytes):d.bytes;
 if(!(bytes instanceof Uint8Array)||!bytes.length||bytes.length>partyChunkSize||!Number.isInteger(d.size)||d.size<=0||d.size>partyMax||!Number.isInteger(d.offset)||d.offset<0||d.offset+bytes.length>d.size||typeof d.key!=='string'||d.key.length>60)return;
 const id=d.from+'|'+d.key,ack=ok=>partySend({op:'upload',id:party.state.id,to:d.from,key:d.key,ok});
 let entry=party.incoming.get(id);
 if(d.offset===0&&(party.incoming.size>=3||party.tracks.length>=50)){ack(false);return}
 if(d.offset===0&&party.incoming.size<3&&party.tracks.length<50){
  entry={from:d.from,title:String(d.title||'Faixa').slice(0,180),mime:String(d.mime||'').slice(0,90),size:d.size,total:0,parts:[]};
  party.incoming.set(id,entry);
  const expire=()=>{if(party.incoming.get(id)!==entry)return;const left=120000-(Date.now()-entry.last);if(left>0)setTimeout(expire,left);else party.incoming.delete(id)};
  entry.last=Date.now();setTimeout(expire,120000);
 }
 if(!entry||entry.size!==d.size||entry.total!==d.offset)return;
 entry.parts.push(bytes);entry.total+=bytes.length;entry.last=Date.now();
 if(entry.total===entry.size){party.incoming.delete(id);party.tracks.push({id,title:entry.title,file:new Blob(entry.parts,{type:entry.mime})});partyPublishQueue();ack(true)}
}
async function partyOfferTrack(item){
 if(!partyJoined()){showParty();return toast('Entre no Jukebox Party antes de adicionar faixas.')}
 const file=item.d,title=item.n;if(!isAud({...item,k:'f'}))return toast('Adicione um arquivo de áudio à sessão.');
 if(item.u){const l=partyLink(item.d);if(!l)return toast('Esse link não pode ir para o Jukebox Party (precisa ser https e um arquivo de áudio).');partySend({op:'link',id:party.state.id,url:l.url,title:title.replace(/\.[^.]+$/,'')});return}
 if(!(file instanceof Blob)||!file.size||file.size>partyMax)return toast('Escolha um arquivo de áudio de até 100 MiB.');
 if(partyLead()){
  if(party.tracks.length>=50)return toast('A playlist da sessão atingiu 50 faixas.');
  party.tracks.push({id:fid(),title,file});partyPublishQueue();return;
 }
 const id=party.state.id,key=fid();let sent=false;
 partyUploads.set(key,null);
 try{
  for(let offset=0;offset<file.size;offset+=partyChunkSize){
   if(!partyJoined()||party.state.id!==id||partyFailedUploads.has(key))return;
   const conn=isHost?conns[party.state.leader]:hostConn;
   while(conn?.open&&conn.dataChannel?.bufferedAmount>700000&&!partyFailedUploads.has(key))await sleep(40);
   if(!conn?.open)return toast('Conexão perdida durante o envio.');
   const bytes=new Uint8Array(await file.slice(offset,offset+partyChunkSize).arrayBuffer());
   if(!partyJoined()||party.state.id!==id||partyFailedUploads.has(key))return;
   if(offset+bytes.length===file.size)partyUploads.set(key,setTimeout(()=>{partyUploads.delete(key);toast('O líder ainda não confirmou a faixa.')},30000));
   if(!partySend({op:'chunk',id,key,title,mime:file.type,size:file.size,offset,bytes}))return;
  }
  sent=true;
 }finally{
  if(!sent){clearTimeout(partyUploads.get(key));partyUploads.delete(key)}
  partyFailedUploads.delete(key);
 }
}
function partyInitAudio(){
 if(!party.context){
  const ac=party.context=new AudioContext(),source=ac.createMediaElementSource(party.audio);
  party.output=ac.createMediaStreamDestination();source.connect(party.output);party.gain=ac.createGain();party.gain.gain.value=partyMuted?0:partyVolume;source.connect(party.gain);party.gain.connect(ac.destination);
 }
 return party.context.resume();
}
function partyPublishQueue(state){
 if(!partyLead())return;
 const online=party.current?.link,prior=party.state;
 const playback=state||(online?{playing:prior.playing,position:partyPosition(prior)}:{playing:!!party.current&&!party.audio.paused,position:party.audio.currentTime||0});
 partySend({op:'queue',id:prior.id,queue:party.tracks.map(t=>({id:t.id,title:t.title,link:t.link?.url||null})),now:party.current?.id,...playback});
}
function partyControl(d){
 const audio=party.audio,track=party.current;
 if(d.command==='select'){partyPlay(party.tracks.find(t=>t.id===d.track));return}
 if(!track)return;
 const position=d.command==='stop'?0:d.command==='seek'?Math.min(86400,Math.max(0,Number(d.position)||0)):partyPosition(party.state);
 if(track.link){
  const playing=d.command==='play'||d.command==='seek'&&party.state.playing;
  partyPublishQueue({playing,position});return;
 }
 if(d.command==='play'){partyInitAudio().then(()=>audio.play()).catch(()=>toast('Clique em Reproduzir para liberar o áudio.'));return}
 if(d.command==='stop'||d.command==='pause')audio.pause();
 if(d.command==='stop'||d.command==='seek'){if(audio.readyState)audio.currentTime=Math.min(position,audio.duration||position)}
 partyPublishQueue();
}
function partyCommand(command,extra={}){
 if(!partyJoined())return;
 if(party.remote.srcObject)party.remote.play().catch(()=>{});
 if(partyLead()&&command==='play')party.context?.resume().catch(()=>{});
 partySend({op:'control',id:party.state.id,command,...extra});
}
function partyPlay(track){
 if(!partyLead()||!track)return;
 const audio=party.audio;
 party.current=track;audio.pause();audio.removeAttribute('src');audio.load();
 if(party.url)URL.revokeObjectURL(party.url);party.url=null;
 if(track.link){partyPublishQueue({playing:true,position:0});return}
 party.url=URL.createObjectURL(track.file);audio.src=party.url;
 partyPublishQueue({playing:false,position:0});
 partyInitAudio().then(()=>{if(party.current===track)return audio.play()}).catch(()=>toast('Não foi possível tocar a faixa.'));
}
party.audio.onended=()=>{if(!partyLead()||party.current?.link)return;const next=party.tracks[party.tracks.indexOf(party.current)+1];if(next)partyPlay(next);else partyPublishQueue()};
party.audio.onplay=party.audio.onpause=()=>{if(partyLead()&&party.current&&!party.current.link)partyPublishQueue()};
party.remote.onplay=party.remote.onpause=()=>partyDraw();
party.audio.ontimeupdate=()=>{const p=$('partyPanel'),s=p?.querySelector('.p-seek'),t=p?.querySelector('.p-time'),d=party.audio.duration;
 if(s&&Number.isFinite(d)&&document.activeElement!==s){s.max=d;s.value=party.audio.currentTime}
 if(t&&partyLead())t.textContent=partyFmt(party.audio.currentTime)+' / '+partyFmt(d)};
const partyButton=E('button','party-button','♪');partyButton.type='button';partyButton.title='Jukebox Party';partyButton.setAttribute('aria-label',partyButton.title);
$('top').prepend(partyButton);partyButton.onclick=showParty;
const partyFmt=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
let partyVolume=.8,partyMuted=false;{const v=parseFloat(LS.partyVol);if(v>=0&&v<=1)partyVolume=v;partyMuted=LS.partyMute==='1'}
function partyApplyVolume(){
 const v=partyMuted?0:partyVolume;
 party.remote.volume=v;if(party.gain)party.gain.gain.value=v;
 $('partyPanel')?.querySelectorAll('.party-web audio,.party-web video').forEach(el=>{el.volume=v});
 try{partyWeb?.player?.setVolume?.(v*100)}catch(e){}
}
const partyVolBox=(()=>{
 const box=E('div','p-vol'),mute=E('button','p-mute'),range=E('input'),out=E('output');
 mute.type='button';range.type='range';range.min=0;range.max=100;range.setAttribute('aria-label','Volume');
 const sync=()=>{range.value=Math.round(partyVolume*100);out.textContent=partyMuted?'mudo':Math.round(partyVolume*100)+'%';mute.textContent=partyMuted||partyVolume===0?'◖×':partyVolume<.5?'◖)':'◖))';mute.title=partyMuted?'Ativar som':'Silenciar';mute.setAttribute('aria-label',mute.title)};
 range.oninput=()=>{partyVolume=range.value/100;partyMuted=false;LS.partyVol=String(partyVolume);LS.partyMute='0';sync();partyApplyVolume()};
 mute.onclick=()=>{partyMuted=!partyMuted;LS.partyMute=partyMuted?'1':'0';sync();partyApplyVolume()};
 box.append(mute,range,out);box.sync=sync;sync();return box;
})();
function partyChip(){
 const mid=$('tmid'),panel=$('partyPanel');if(!mid)return;
 const show=!!panel&&(!panel.hidden&&!panel.classList.contains('party-bg')||partyJoined()||panel.classList.contains('party-bg'));
 let chip=$('partyChip');
 if(!show){chip?.remove();return}
 if(!chip){
  chip=E('div','ti party-ti','♪');chip.id='partyChip';chip.title='Jukebox Party';
  chip.onclick=e=>{e.stopPropagation();hideTp();const p=$('partyPanel'),open=p&&!p.hidden&&!p.classList.contains('party-bg');if(open&&+p.style.zIndex===z)partyMin();else showParty()};
 }
 if(chip.parentNode!==mid)mid.append(chip);
 chip.classList.toggle('on',!panel.hidden&&!panel.classList.contains('party-bg'));
}
{const baseRender=render;render=function(){baseRender.apply(this,arguments);partyChip()}}
function partyMin(){
 const p=$('partyPanel');if(!p||p.hidden||p.classList.contains('wmin'))return;
 clearTimeout(p._t);p.classList.add('wmin');
 p._t=setTimeout(()=>{p.classList.remove('wmin');if(partyWeb&&partyJoined())p.classList.add('party-bg');else p.hidden=true;partyChip()},180);
}
function showParty(){
 if(!started)return toast('Entre no MSN para abrir o Jukebox Party.');
 if(!$('partyPanel')){
  const panel=E('section','xw party-panel');panel.id='partyPanel';
  panel.innerHTML='<div class="tb"><span>♪ Jukebox Party</span><i class="wb"><u data-g="min" title="Minimizar (a música continua tocando)"></u><u class="x" title="Fechar painel (a música continua tocando)"></u></i></div><div class="party-body"></div><div class="party-web" hidden></div>';
  panel.querySelector('.wb .x').onclick=()=>{if(partyWeb&&partyJoined())panel.classList.add('party-bg');else panel.hidden=true;partyChip()};
  panel.querySelector('.wb [data-g=min]').onclick=partyMin;
  document.body.append(panel);
  panel.style.width=Math.min(440,innerWidth-16)+'px';panel.style.height=Math.min(500,Math.max(260,AH()-110))+'px';rzify(panel,300,230);
  panel.onpointerdown=()=>panel.style.zIndex=++z;
  const bar=panel.querySelector('.tb');
  bar.onpointerdown=e=>{
   if(e.button||e.target.closest('.wb'))return;
   const r=panel.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;panel.style.zIndex=++z;
   pdrag(e,ev=>{panel.style.left=Math.max(0,Math.min(innerWidth-Math.min(r.width,innerWidth),ev.clientX-dx))+'px';panel.style.top=Math.max(0,Math.min(AH()-32,ev.clientY-dy))+'px'});
  };
  bar.ondblclick=e=>{if(!e.target.closest('.wb'))partyMin()};
  bar.style.touchAction='none';
 }
 const panel=$('partyPanel');clearTimeout(panel._t);panel.classList.remove('wmin');
 const wasOff=panel.hidden||panel.classList.contains('party-bg');
 panel.hidden=false;panel.classList.remove('party-bg');panel.style.zIndex=++z;if(wasOff)pop(panel);applyPartyWeb();partyDraw();partyChip();
}
function partyAskLink(session,isList){
 const value=prompt(isList?'Link da playlist ou álbum (YouTube, Spotify ou Apple Music)':'Link do YouTube, Spotify, Apple Music ou de um arquivo de áudio HTTPS (também aceita playlists e álbuns)');
 if(!value)return;const link=partyLink(value);
 if(!link)return toast('O link não é de uma faixa, álbum, playlist, vídeo ou arquivo compatível.');
 if(isList&&!partyKind(link)&&link.provider!=='apple')toast('Esse link é de uma faixa só — ela foi adicionada como faixa.');
 const title=prompt('Nome na fila',link.name+(partyKind(link)?' · '+partyKind(link):''));
 if(title!==null)partySend({op:'link',id:session.id,url:link.url,title});
}
function partyMediaLists(){
 let lists=[];try{lists=JSON.parse(LS.mediaLists||'[]')}catch(e){}
 return lists.map(l=>({name:String(l.name||'Playlist'),items:(l.ids||[]).map(id=>FSD.a.find(i=>i.id===id)).filter(i=>i&&isAud(i)).map(i=>({d:i.d,n:i.n}))})).filter(l=>l.items.length);
}
async function partyAddMany(items){
 if(!partyJoined())return toast('Entre no Jukebox Party antes de adicionar faixas.');
 if(!items.length)return toast('Nenhuma música de áudio encontrada.');
 const room=50-(partyLead()?party.tracks.length:(party.state?.queue?.length||0));
 if(room<=0)return toast('A fila da sessão atingiu 50 faixas.');
 const list=items.slice(0,room);
 toast('Adicionando '+list.length+' música(s) à fila…');
 for(const item of list)await partyOfferTrack(item);
 if(items.length>room)toast('Só couberam '+room+' faixas (limite de 50 por sessão).');
}
function partyDraw(){
 partyButton.classList.toggle('on',partyJoined());
 partyChip();partyApplyVolume();
 const body=$('partyPanel')?.querySelector('.party-body');if(!body||$('partyPanel').hidden)return;
 body.replaceChildren();
 const button=(label,fn,parent=body,cls='')=>{const b=E('button',cls);b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b};
 const session=party.state;
 const display=(title,sub)=>{const d=E('div','p-display');d.append(E('span','p-note','♪'));const n=E('div','p-now');n.textContent=title;if(sub)n.title=sub;d.append(n);body.append(d)};
 if(!session){
  display('Jukebox Party');
  const box=E('div','p-empty');
  if(party.list.length){
   box.append(E('p','','Sessões abertas nesta sala:'));
   const ul=E('ul','party-sessions');box.append(ul);
   for(const x of party.list){
    const li=E('li');ul.append(li);
    const who=x.leader===me.id?'Você':users[x.leader]?.name||'Amigo';
    button(x.name+' · líder: '+who+' · '+x.count+' participante'+(x.count===1?'':'s'),()=>partySend({op:'join',id:x.id}),li);
   }
  }else box.append(E('p','','Nenhuma sessão aberta. Crie uma e convide quem estiver na sala do MSN.'));
  button('Criar nova sessão',()=>{
   const name=prompt('Nome da sessão',party.list.length?'Sessão '+(party.list.length+1):'Minha sessão');
   if(name===null)return;
   partyInitAudio().then(()=>partySend({op:'create',name})).catch(()=>toast('Este navegador não conseguiu iniciar o áudio.'));
  },box);body.append(box);return;
 }
 const leader=session.leader===me.id?'Você':users[session.leader]?.name||'Amigo';
 const nav=E('div','p-nav');body.append(nav);
 const info=E('span','p-info');info.textContent=(session.name?session.name+' · ':'')+'Líder: '+leader+' · '+session.members.length+' participante'+(session.members.length===1?'':'s');
 if(!partyJoined()){
  nav.append(info);display('Jukebox Party');
  const box=E('div','p-empty');box.append(E('p','','Você ainda não está nesta sessão.'));button('Entrar',()=>partySend({op:'join',id:session.id}),box);body.append(box);return;
 }
 // adicionar: um único ícone simples (+) com menu
 const add=E('button','p-add');add.type='button';add.title='Adicionar à fila';add.setAttribute('aria-label','Adicionar à fila');
 add.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';
 add.onclick=()=>{const r=add.getBoundingClientRect();ctxm(r.left,r.bottom+2,[
  ['Arquivos de áudio…',()=>{const file=E('input');file.type='file';file.accept='audio/*';file.multiple=true;file.onchange=async()=>{for(const item of file.files)await partyOfferTrack({d:item,n:item.name})};file.click()}],
  ['Link (YouTube, Spotify, Apple Music)…',()=>partyAskLink(session)],
  ['',null],
  ['Pasta de músicas do computador…',()=>{const dir=E('input');dir.type='file';dir.multiple=true;dir.setAttribute('webkitdirectory','');dir.onchange=()=>partyAddMany([...dir.files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/i.test(f.name)).sort((a,b)=>(a.webkitRelativePath||a.name).localeCompare(b.webkitRelativePath||b.name,undefined,{numeric:true})).map(f=>({d:f,n:f.name})));dir.click()}],
  ['Link de playlist ou álbum…',()=>partyAskLink(session,true)],
  ...partyMediaLists().map(l=>['Playlist do Media Player: '+l.name,()=>partyAddMany(l.items)])
 ])};
 nav.append(add,info);
 button(partyLead()?'Encerrar':'Sair',()=>partySend({op:'leave',id:session.id}),nav);
 const queue=(session.queue||[]).filter(t=>t&&typeof t==='object');
 const current=queue.find(t=>t.id===session.now),idx=queue.indexOf(current);
 display(current?.title||'Nenhuma faixa em reprodução',current?.title);
 const list=E('ol','party-tracks');body.append(list);
 if(!queue.length){const li=E('li');li.append(E('span','p-empty','A fila está vazia. Use + para adicionar músicas.'));list.append(li)}
 for(const track of queue){
  const row=E('li');list.append(row);const play=button(track.title,()=>partyCommand('select',{track:track.id}),row);play.title=track.title;
  if(track.id===session.now)play.setAttribute('aria-current','true');
  if(partyLead()){
   const remove=button('✕',()=>{
    const i=party.tracks.findIndex(t=>t.id===track.id);if(i<0)return;party.tracks.splice(i,1);
    if(party.current?.id===track.id){party.current=null;party.audio.pause();party.audio.removeAttribute('src');party.audio.load();if(party.url)URL.revokeObjectURL(party.url);party.url=null}
    partyPublishQueue();
   },row);remove.setAttribute('aria-label','Remover '+track.title);
  }
 }
 const foot=E('div','p-foot');body.append(foot);
 const seekRow=E('div','p-seekrow');foot.append(seekRow);
 const seek=E('input','p-seek');seek.type='range';seek.min=0;seek.step=.1;seek.setAttribute('aria-label','Posição da faixa');
 const time=E('output','p-time');
 if(partyLead()&&current&&!current.link){seek.max=party.audio.duration||0;seek.value=party.audio.currentTime;seek.onchange=()=>partyCommand('seek',{position:Number(seek.value)});time.textContent=partyFmt(party.audio.currentTime)+' / '+partyFmt(party.audio.duration)}
 else{seek.max=1;seek.value=0;seek.disabled=true;time.textContent=session.playing?'tocando':current?'pausado':'0:00'}
 seekRow.append(seek,time);
 const ctl=E('div','p-ctl');foot.append(ctl);
 const go=(i)=>{const t=queue[i];if(t)partyCommand('select',{track:t.id})};
 button('■',()=>partyCommand('stop'),ctl).disabled=!current;ctl.lastChild.title='Parar';
 button('◀◀',()=>go(idx-1),ctl).disabled=!(idx>0);ctl.lastChild.title='Anterior';
 const pp=button(session.playing?'❚❚':'▶',()=>current?partyCommand(session.playing?'pause':'play'):go(0),ctl,'p-play');pp.disabled=!current&&!queue.length;pp.setAttribute('aria-label',session.playing?'Pausar':'Reproduzir');
 button('▶▶',()=>go(idx+1),ctl).disabled=!(idx>=0&&idx<queue.length-1);ctl.lastChild.title='Próxima';
 partyVolBox.sync();ctl.append(partyVolBox);
 if(!partyLead()&&party.remote.srcObject&&party.remote.paused&&!current?.link)button('Ativar áudio',()=>party.remote.play().catch(()=>toast('O áudio ainda está indisponível.')),foot);
}

Object.assign(partyBridge,{receive:partyReceive,hostReceive:partyHostReceive,sendState:partySendState,answer:partyAnswer});
window.partyChatLink=url=>{
 const pl=partyLink(url);
 if(!pl)return null;
 const wrap=document.createElement('span');
 if(pl.provider==='youtube'||pl.provider==='spotify'){
  const play=document.createElement('button');play.type='button';play.className='cpy';play.textContent='▶ Tocar';play.title='Tocar aqui no AeroChat';
  const box=document.createElement('div');box.style.cssText='display:none;margin:6px 0 2px;max-width:100%';
  let open=false;
  play.onclick=()=>{
   open=!open;
   if(!open){box.innerHTML='';box.style.display='none';play.textContent='▶ Tocar';return}
   let src,h;
   if(pl.provider==='youtube'){
    src='https://www.youtube.com/embed/'+(pl.kind==='playlist'?(pl.video||'videoseries'):pl.id)+'?autoplay=1&rel=0'+(pl.kind==='playlist'?'&list='+encodeURIComponent(pl.id):'');h=200;
   }else{
    src='https://open.spotify.com/embed/'+pl.kind+'/'+pl.id;h=pl.kind==='track'||pl.kind==='episode'?152:352;
   }
   const fr=document.createElement('iframe');fr.src=src;fr.width='100%';fr.height=h;fr.style.cssText='border:0;border-radius:8px;display:block;max-width:360px';
   fr.allow='autoplay; encrypted-media; fullscreen; clipboard-write; picture-in-picture';fr.referrerPolicy='strict-origin-when-cross-origin';fr.loading='lazy';fr.title=pl.name;
   box.innerHTML='';box.append(fr);box.style.display='block';play.textContent='■ Fechar';
  };
  wrap.append(play,box);
 }
 const b=document.createElement('button');b.type='button';b.className='cpy';b.textContent='♪ Jukebox';b.title='Adicionar este link à fila do Jukebox Party';
 b.onclick=()=>{if(!started)return;if(!partyJoined()){showParty();return toast('Crie ou entre numa sessão do Jukebox Party para adicionar o link.')}const l=partyLink(url);if(l)partySend({op:'link',id:party.state.id,url:l.url,title:''})};
 wrap.prepend(b);return wrap;
};

const DK=E('div');DK.id='dsk';document.body.prepend(DK);
const CW=88,CH=94,CORE=['chat','wmp','paint','cal'];
let DX=[],DR=[];try{DX=JSON.parse(LS.dadd||'[]');if(!Array.isArray(DX))DX=[]}catch(e){}try{DR=JSON.parse(LS.drem||'[]');if(!Array.isArray(DR))DR=[]}catch(e){}
const DI=[...CORE.filter(id=>!DR.includes(id)),...DX.filter(id=>!CORE.includes(id)&&id!=='trash'&&APPS.some(a=>a[0]===id&&a[6]!=='hid')),'trash'].map(id=>[id,id,APPS.find(a=>a[0]===id)[2],id!=='trash']);
let DP={};try{DP=JSON.parse(LS.dpos||'{}')}catch(e){}
const dHide=()=>LS.dhide==='1',dRows=()=>Math.max(1,Math.floor((innerHeight-48)/CH)),dPlace=(el,c,r)=>{el.style.left=6+c*CW+'px';el.style.top=4+r*CH+'px';el._c=c;el._r=r};
function dLay(){const rw=dRows(),used=new Set([...Object.values(DP).map(p=>p.join()),[0,rw-1].join()]);let n=0;DI.forEach(it=>{if(it[0]==='trash'){it.el.classList.add('trash-desktop');return}let p=DP[it[0]];if(!p){do{p=[Math.floor(n/rw),n%rw];n++}while(used.has(p.join()))}dPlace(it.el,p[0],p[1])})}
function dUpd(){DI.forEach(it=>{const a=APPS.find(x=>x[0]===it[1]);if(a&&it.el._s!==a[1]){it.el._s=a[1];it.el.firstChild.innerHTML=a[1]+(it[3]?'<i class="ar"></i>':'')}})}
const dApply=()=>DK.classList.toggle('hid',dHide()),dSel=el=>{DK.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));el&&el.classList.add('sel')};
const mk=it=>{const[id,aid,lb]=it,a=APPS.find(x=>x[0]===aid),el=E('div','di','<div class="dic"></div><span></span>');el.lastChild.textContent=lb;el.title=lb;it.el=el;DK.append(el);
 el.onpointerdown=e=>{if(e.button)return;e.stopPropagation();dSel(el);if(id==='trash')return;const sx=e.clientX,sy=e.clientY,ox=el.offsetLeft,oy=el.offsetTop;let mv=0;
  const m=ev=>{if(!mv&&Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)<5)return;mv=1;el.classList.add('dg');el.style.left=ox+ev.clientX-sx+'px';el.style.top=oy+ev.clientY-sy+'px'},
  u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);if(!mv)return;el.classList.remove('dg');const c=Math.max(0,Math.round((el.offsetLeft-6)/CW)),r=Math.max(0,Math.min(dRows()-1,Math.round((el.offsetTop-4)/CH)));
   if((c===0&&r===dRows()-1)||DI.some(o=>o!==it&&o.el._c===c&&o.el._r===r))dPlace(el,el._c,el._r);else{dPlace(el,c,r);DP[id]=[c,r];LS.dpos=JSON.stringify(DP)}};
  addEventListener('pointermove',m);addEventListener('pointerup',u)};
 el.ondblclick=()=>openApp(a);
 el.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();dSel(el);ctxm(e.clientX,e.clientY,[['Abrir',()=>openApp(a)],...(id==='trash'?[]:[[],['Remover da área de trabalho',()=>dRm(id)]])])}};
DI.forEach(mk);
const dSave=()=>{LS.dadd=JSON.stringify(DX);LS.drem=JSON.stringify(DR)},dFree=(c,r)=>!(c===0&&r===dRows()-1)&&!DI.some(o=>o.el&&o.el._c===c&&o.el._r===r);
function dAdd(id,pos){if(DI.some(i=>i[0]===id)||!APPS.some(a=>a[0]===id&&a[6]!=='hid'))return;if(CORE.includes(id))DR=DR.filter(x=>x!==id);else if(!DX.includes(id))DX.push(id);dSave()
 const it=[id,id,APPS.find(a=>a[0]===id)[2],true];DI.splice(DI.length-1,0,it);mk(it);
 if(pos&&dFree(pos[0],pos[1])){DP[id]=pos;LS.dpos=JSON.stringify(DP)}dUpd();dLay()}
function dRm(id){const k=DI.findIndex(i=>i[0]===id);if(k<0||id==='trash')return;DI[k].el.remove();DI.splice(k,1);if(CORE.includes(id)){if(!DR.includes(id))DR.push(id)}else DX=DX.filter(x=>x!==id);dSave();delete DP[id];LS.dpos=JSON.stringify(DP)}
window.dskHas=id=>DI.some(i=>i[0]===id);window.dskAdd=dAdd;window.dskRm=dRm;
DK.onpointerdown=()=>dSel(null);
DK.oncontextmenu=e=>{e.preventDefault();dSel(null);const pc=Math.max(0,Math.floor((e.clientX-6)/CW)),pr=Math.max(0,Math.min(dRows()-1,Math.floor((e.clientY-4)/CH))),miss=APPS.filter(a=>a[6]!=='hid'&&a[0]!=='trash'&&!DI.some(i=>i[0]===a[0])).map(a=>['Adicionar '+a[2],()=>dAdd(a[0],[pc,pr])]);ctxm(e.clientX,e.clientY,[...miss,...(miss.length?[[]]:[]),[dHide()?'Mostrar ícones da área de trabalho':'Ocultar ícones da área de trabalho',()=>{LS.dhide=dHide()?'0':'1';dApply()}],[],['Organizar ícones',()=>{DP={};LS.dpos='{}';dLay()}],['Atualizar',dUpd],[],['Personalizar',()=>openG()]])};
dUpd();dLay();dApply();addEventListener('resize',dLay);
{const _r=render;render=function(){_r.apply(this,arguments);dUpd()}}
$('cX').onclick=e=>{e.stopPropagation();closeChat()};
syncChat();
})();
