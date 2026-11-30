// audio da tela em estereo e bitrate alto (musica/jogo)
function sdpAu(sdp){try{return sdp.replace(/m=audio[\s\S]*?(?=\r?\nm=|$)/,sec=>{const m=sec.match(/a=rtpmap:(\d+) opus\//);if(!m)return sec;return sec.replace(new RegExp('(a=fmtp:'+m[1]+' [^\\r\\n]*)'),'$1;stereo=1;sprop-stereo=1;maxaveragebitrate=128000')})}catch(e){return sdp}}

