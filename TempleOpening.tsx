import {useState} from 'react';
export default function TempleOpening({onOpen}:{onOpen:()=>void}){
 const [open,set]=useState(false);
 return <header className={'temple'+(open?' open':'')}>
  <div className="shrine">
   <div className="glow"/>
   {/* Add your Ganesha artwork as public/images/ganesh.webp */}
   <div className="ganesh"><span>ॐ</span><img src="./images/ganesh.webp" alt="Lord Ganesha" onError={e=>e.currentTarget.remove()}/></div>
   <p className="shri">॥ श्री गणेशाय नमः ॥</p>
   <p className="shloka">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br/>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
   <h1>MRIDUL<small>WEDS</small>MANYA</h1>
   <p>S/o Smt. Manju &amp; Rajesh Goel<br/>D/o Smt. Hema &amp; Vipin</p>
  </div>
  <div className="door l"/><div className="door r"/>
  <div className="bells">{[0,1,2,3].map(i=><i key={i}>🔔</i>)}</div>
  <div className="diyas">{[0,1,2,3,4].map(i=><i key={i} style={{animationDelay:i*.35+'s'}}>🪔</i>)}</div>
  {open?<div className="petals">{Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37)%100+'%',animationDelay:(i%9)*.5+'s'}}/>)}</div>
  :<button className="enter" onClick={()=>{set(true);onOpen()}}>Open the temple doors</button>}
 </header>;
}
