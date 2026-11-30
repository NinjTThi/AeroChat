
(function(){const u=['https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js'];let i=0;function n(){if(window.Peer||i>=u.length)return;const s=document.createElement('script');s.src=u[i++];s.onerror=n;document.head.append(s)}n()})();
