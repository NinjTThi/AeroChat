// configuracoes do MSN
{const _sb=$('setBtn').onclick;$('setBtn').onclick=e=>{_sb(e);$('rm_cur').textContent=room;$('rm_new').value=''}}
{const F=$('mf_f'),S=$('mf_s'),B=$('mf_b'),I=$('mf_i'),C=$('mf_c'),PV=$('mf_pv'),Tm=$('mf_t');
 FONTS.forEach(f=>{const o=document.createElement('option');o.value=o.textContent=f;F.append(o)});
 let cur=(()=>{try{return JSON.parse(LS.mf||'null')||{}}catch(e){return{}}})();
 F.value=FONTS.includes(cur.f)?cur.f:'Segoe UI';S.value=String(cur.s||13);B.checked=!!cur.b;I.checked=!!cur.i;C.value=/^#[0-9a-f]{6}$/i.test(cur.c||'')?cur.c:'#000000';
 const pv=()=>{PV.removeAttribute('style');fontSty(PV,{f:F.value,s:+S.value,c:cur.c||'',b:B.checked,i:I.checked})};
 const sv=()=>{LS.mf=JSON.stringify({f:F.value,s:+S.value,c:cur.c||'',b:B.checked?1:0,i:I.checked?1:0});pv()};
 [F,S,B,I].forEach(e=>e.onchange=sv);C.oninput=()=>{cur.c=C.value;sv()};
 $('mf_rst').onclick=()=>{delete LS.mf;cur={};F.value='Segoe UI';S.value='13';B.checked=I.checked=false;C.value='#000000';pv()};
 pv();Tm.checked=LS.mts!=='0';$('msgs').classList.toggle('nots',!Tm.checked);Tm.onchange=()=>{LS.mts=Tm.checked?'1':'0';$('msgs').classList.toggle('nots',!Tm.checked)}}
