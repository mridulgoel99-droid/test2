import {useEffect,useRef,useState} from 'react';
export default function ScratchDateReveal(){
 const ref=useRef<HTMLCanvasElement>(null),[done,setDone]=useState(false),[now,setNow]=useState(Date.now());
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{const c=ref.current!.getContext('2d')!,g=c.createLinearGradient(0,0,600,600);g.addColorStop(0,'#8c6a24');g.addColorStop(.5,'#ead391');g.addColorStop(1,'#96702a');c.fillStyle=g;c.fillRect(0,0,600,600);c.strokeStyle='#6b4a12';c.lineWidth=3;
  for(let i=0;i<16;i++){c.save();c.translate(300,300);c.rotate(i*Math.PI/8);c.beginPath();c.ellipse(0,-160,42,110,0,0,7);c.stroke();c.restore()}
  c.fillStyle='#4a1020';c.font='700 40px serif';c.textAlign='center';c.fillText('Scratch here',300,312)},[]);
 const scratch=(e:React.PointerEvent<HTMLCanvasElement>)=>{if(e.type==='pointermove'&&!e.buttons)return;const el=e.currentTarget,r=el.getBoundingClientRect(),c=el.getContext('2d')!;c.globalCompositeOperation='destination-out';c.beginPath();c.arc((e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height,48,0,7);c.fill()};
 const check=()=>{const d=ref.current!.getContext('2d')!.getImageData(0,0,600,600).data;let n=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(!d[i])n++}if(n/t>.4)setDone(true)};
 const s=Math.max(0,Math.floor((Date.parse('2027-01-19T10:00:00+05:30')-now)/1000));
 return <section className="center"><h2>Our auspicious date</h2>
  <div className="scratch"><strong aria-hidden={!done}>19 JANUARY<br/>2027</strong><canvas ref={ref} width={600} height={600} className={done?'gone':''} onPointerDown={scratch} onPointerMove={scratch} onPointerUp={check}/></div>
  {!done&&<button className="link" onClick={()=>setDone(true)}>Reveal the date</button>}
  {done&&<div className="count">{[['Days',s/86400],['Hours',s/3600%24],['Minutes',s/60%60],['Seconds',s%60]].map(([l,v])=><div key={l}><b>{Math.floor(v as number)}</b>{l}</div>)}</div>}
 </section>;
}
