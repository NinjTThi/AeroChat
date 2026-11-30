// ===== silenciar o audio de toda a chamada (voz de todos + som das telas) =====
function applyDeaf(){const d=!!me.deaf;Object.values(audios).forEach(a=>a.muted=d);
  document.querySelectorAll('.tile[id^=sc_]:not(#sc_me) video').forEach(v=>{if(d){if(!v.muted){v.muted=true;v._dm=1}}else if(v._dm){v.muted=false;v._dm=0}})}
const SPK='<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" style="vertical-align:-2px"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/>',SPK_LOW=SPK+'<path d="M10.2 6a3 3 0 0 1 0 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',SPK_HI=SPK+'<path d="M10.2 6a3 3 0 0 1 0 4M11.9 4.2a5.6 5.6 0 0 1 0 7.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
const SPK_MUTE=SPK+'<path d="M10.4 5.8l4 4.4M14.4 5.8l-4 4.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
function deafLabel(on){const b=$('deafBtn'),t=on?'Ativar áudio da chamada':'Silenciar chamada';b.innerHTML='<span class="ic">'+(on?SPK_HI:SPK_LOW)+'</span><span class="tx"> '+t+'</span>';b.dataset.auto='1';b.title=t}
deafLabel(false);
$('deafBtn').onclick=()=>{me.deaf=!me.deaf;applyDeaf();deafLabel(me.deaf);$('deafBtn').className=me.deaf?'red':'';sendAct()};
document.addEventListener('click',e=>{if(me.deaf&&e.target.tagName==='VIDEO'&&e.target.closest('.tile[id^=sc_]:not(#sc_me)'))e.stopImmediatePropagation()},true);
{const _at=attach,_dt=detach;
 attach=function(id,kind,s){if(kind==='cam')return attachCam(id,s);const had=kind==='screen'&&!!$('sc_'+id);_at(id,kind,s);applyDeaf();if(kind==='screen'&&!had&&LS.scsnd!=='0')play('call')};
 detach=function(id,kind,keep){if(kind==='cam'){const t=$('cam_'+id);if(t){t.querySelector('video')?._cameraEvents?.abort();t.remove()}if(!keep)delete calls['cam'+id];return}_dt(id,kind,keep)}}

