// ===== volume geral (afeta audios, videos e sons sinteticos do app) =====
let MASTER=1;const CTXS=new Set();
(()=>{const d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'volume');
 Object.defineProperty(HTMLMediaElement.prototype,'volume',{configurable:true,get(){return this._uv!=null?this._uv:d.get.call(this)},set(v){this._uv=v;d.set.call(this,Math.max(0,Math.min(1,v*MASTER)))}});
 const cn=AudioNode.prototype.connect;
 AudioNode.prototype.connect=function(t,...r){if(typeof AudioDestinationNode!=='undefined'&&t instanceof AudioDestinationNode){const c=t.context;if(!c._mg){c._mg=c.createGain();c._mg.gain.value=MASTER;cn.call(c._mg,t);CTXS.add(c)}return cn.call(this,c._mg,...r)}return cn.call(this,t,...r)}})();
const mvol=()=>{const v=LS.mvol;return v==null?100:+v},mmut=()=>LS.mmute==='1';
function applyMaster(){MASTER=mmut()?0:mvol()/100;CTXS.forEach(c=>{try{c._mg.gain.value=MASTER}catch(e){}});document.querySelectorAll('audio,video').forEach(e=>{e.volume=e._uv!=null?e._uv:1});if(typeof vbtn!=='undefined')vbtn.innerHTML=MASTER?SVOL:SMUT}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;(n.matches('audio,video')?[n]:[...n.querySelectorAll('audio,video')]).forEach(e=>{e.volume=e._uv!=null?e._uv:1})}))).observe(document.body,{childList:true,subtree:true});
