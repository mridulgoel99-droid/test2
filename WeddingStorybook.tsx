import {useRef,useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {events} from '../data';
const turn={enter:(d:number)=>({rotateY:d<0?-105:0,zIndex:d<0?3:1,opacity:1}),show:{rotateY:0,zIndex:2,opacity:1},exit:(d:number)=>({rotateY:d>0?-105:0,zIndex:d>0?3:1,opacity:.99})};
export default function WeddingStorybook(){
 const [[i,d],set]=useState([0,1]),start=useRef<[number,number]|null>(null),calm=useReducedMotion(),e=events[i];
 const go=(n:number)=>{const j=i+n;if(j>=0&&j<events.length)set([j,n])};
 return <section className="book"><h2>The wedding storybook</h2>
  <div className="pages" onPointerDown={v=>start.current=[v.clientX,v.clientY]} onPointerCancel={()=>start.current=null}
   onPointerUp={v=>{if(!start.current)return;const x=v.clientX-start.current[0],y=v.clientY-start.current[1];start.current=null;if(Math.abs(x)>50&&Math.abs(x)>1.5*Math.abs(y))go(x<0?1:-1)}}>
   <AnimatePresence initial={false} custom={d}>
    <motion.article key={e.id} custom={d} variants={turn} initial="enter" animate="show" exit="exit" transition={{duration:calm?0:.9,ease:[.45,.05,.3,1]}}>
     <img src={`./images/${e.id}.webp`} alt={e.title} width={1080} height={1080} draggable={false}/>
     <div className="info"><h3>{e.title}</h3><p>{e.text}</p>
      <p className="when">{e.day} January 2027<br/>{e.label}</p>
      <p><b>{e.venue}</b><br/>{e.address}</p>
      <a className="route" href={e.route} target="_blank" rel="noreferrer">See the route</a></div>
    </motion.article>
   </AnimatePresence>
  </div>
  {i===0&&<p className="hint">Swipe left to turn the page</p>}
  <nav><button onClick={()=>go(-1)} disabled={!i} aria-label="Previous page">‹</button><span>Page {i+1} of 6<progress value={i+1} max={6}/></span><button onClick={()=>go(1)} disabled={i===5} aria-label="Next page">›</button></nav>
 </section>;
}
