(function(){
const app=document.getElementById('app');if(!app)return;
const $=id=>document.getElementById(id),A=()=>window.__aero,root=document.documentElement;
const mk=(tag,id,html)=>{const e=document.createElement(tag);if(id)e.id=id;if(html!=null)e.innerHTML=html;return e};
function say(t){const e=$('ios-toast');e.textContent=t;e.style.display='block';clearTimeout(say._t);say._t=setTimeout(()=>{e.style.display='none'},2200)}
const st=mk('div','ios-status','<span><span class="ios-sig"><i style="height:3px"></i><i style="height:5px"></i><i style="height:7px"></i><i style="height:9px"></i></span>AeroChat</span><span id="ios-clock"></span><span><button id="ios-desk" type="button" title="Voltar ao modo desktop">🖥️</button><button id="ios-fs" type="button" title="Tela cheia">⛶</button><i class="ios-bat"></i></span>');
const hb=mk('div','ios-homebar','<button id="ios-backbtn" type="button" aria-label="Fechar app" title="Fechar app"></button><button id="ios-homebtn" type="button" aria-label="Início"><i></i></button>');
const pill=mk('div','ios-fpill','<button type="button" data-a="back" title="Voltar">‹</button><button type="button" data-a="home" title="Início">⌂</button><button type="button" data-a="exit" title="Sair da tela cheia">⤡</button>');
const toast=mk('div','ios-toast');
const fbar=mk('button','ios-fbar','<span>👥 Amigos</span><i style="font-style:normal">▾</i>');fbar.type='button';app.append(fbar);
fbar.addEventListener('click',()=>{app.toggleAttribute('data-fcol');fbar.querySelector('i').textContent=app.hasAttribute('data-fcol')?'▸':'▾'});
const home=mk('div','ios-home','<div class="ios-grid"></div><div class="ios-dots">●</div><div class="ios-dock"></div>');
const grid=home.querySelector('.ios-grid'),dock=home.querySelector('.ios-dock');
const dsk=$('dsk');dsk?dsk.after(home):document.body.prepend(home);
document.body.append(st,hb,pill,toast);
function clk(){const c=$('ios-clock');if(c)c.textContent=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
clk();setInterval(clk,15000);
$('ios-desk').addEventListener('click',()=>window.__toggleMobile&&window.__toggleMobile());

