// click sound
let ac;function blip(){try{ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.type='sine';g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.12);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.12)}catch(e){}}

