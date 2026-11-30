// faz o codificador de video comecar ja em bitrate alto (sem isso a imagem demora a "abrir")
function sdpBR(sdp,kb){try{return sdp.replace(/m=video[\s\S]*?(?=\r?\nm=|$)/,sec=>{
 const add='x-google-start-bitrate='+Math.round(kb*.6)+';x-google-min-bitrate='+Math.round(kb*.25)+';x-google-max-bitrate='+kb;
 [...sec.matchAll(/a=rtpmap:(\d+) (VP8|VP9|H264|AV1)\//g)].forEach(m=>{const pt=m[1],re=new RegExp('a=fmtp:'+pt+' ([^\\r\\n]*)');
  if(re.test(sec))sec=sec.replace(re,(x,a)=>'a=fmtp:'+pt+' '+a+';'+add);
  else sec=sec.replace(new RegExp('(a=rtpmap:'+pt+' [^\\r\\n]*)'),x=>x+'\r\na=fmtp:'+pt+' '+add)});
 return sec})}catch(e){return sdp}}
