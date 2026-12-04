(function(){
const KEY='aerochat-force-mobile',root=document.documentElement;
const orig=new Map();let on=false,land=false;const LQ=matchMedia('(orientation:landscape) and (max-height:500px) and (pointer:coarse)'),LQ2=matchMedia('(orientation:landscape) and (pointer:coarse)'),TOUCH=()=>matchMedia('(pointer:coarse)').matches&&matchMedia('(hover:none)').matches,wantLand=()=>LQ.matches||(on&&LQ2.matches),eff=()=>on||land;
function walk(rules){for(const r of rules){
 if(r.cssRules&&!r.media){walk(r.cssRules);continue}
 if(!r.media)continue;
 const t=r.media.mediaText.replace(/\s+/g,'');
 if(eff()){
  if(t==='(max-width:700px)'){if(!orig.has(r))orig.set(r,r.media.mediaText);r.media.mediaText='all'}
  else if(t==='(min-width:701px)'){if(!orig.has(r))orig.set(r,r.media.mediaText);r.media.mediaText='not all'}
 }
 if(r.cssRules)walk(r.cssRules);
}}
function sweep(){for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules}catch(e){continue}walk(rules)}}
const rm=()=>root.classList.toggle('realmob',matchMedia('(max-width:700px)').matches||LQ.matches);
function apply(){
 land=wantLand();root.classList.toggle('fm',on&&!land);root.classList.toggle('land',land);
 if(!on&&root.classList.contains('ios-full')&&window.__setIosFull)window.__setIosFull(false);
 if(eff())sweep();else{for(const[r,t]of orig)try{r.media.mediaText=t}catch(e){}orig.clear()}
 const c=document.getElementById('mobSet');if(c)c.checked=on;
 rm();dispatchEvent(new Event('resize'));
}
function toggle(){on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}apply()}
window.__toggleMobile=toggle;
const cb=document.getElementById('mobSet');if(cb)cb.addEventListener('change',()=>{if(cb.checked!==on)toggle()});
let t;new MutationObserver(m=>{if(!eff())return;if(m.some(x=>[...x.addedNodes].some(n=>n.tagName==='STYLE'))){clearTimeout(t);t=setTimeout(sweep,30)}}).observe(document.head,{childList:true});
addEventListener('resize',rm);rm();
{let sv=null;try{sv=localStorage.getItem(KEY)}catch(e){}on=sv==='1'||(sv===null&&TOUCH())}
if(on||wantLand())apply();
function landSync(){if(wantLand()!==land)apply()}
addEventListener('resize',landSync);addEventListener('orientationchange',landSync);
})();