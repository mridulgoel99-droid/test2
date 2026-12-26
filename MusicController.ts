let ctx:AudioContext|undefined,timer=0;
function note(f:number,len:number,vol:number){const o=ctx!.createOscillator(),g=ctx!.createGain(),t=ctx!.currentTime;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(ctx!.destination);o.start(t);o.stop(t+len)}
/* Synthesised bells and soft melody; no audio file needed */
export function setMusic(on:boolean){clearInterval(timer);if(!on){ctx?.suspend();return}ctx??=new AudioContext();ctx.resume();let i=0;const s=[261.6,293.7,329.6,392,440,392,329.6,293.7];
 const tick=()=>{note(s[i%8],2,.07);if(i%8===0){note(130.8,6,.05);note(1046,3,.04)}i++};tick();timer=window.setInterval(tick,750)}
