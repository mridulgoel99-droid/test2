import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import TempleOpening from './components/TempleOpening';
import ScratchDateReveal from './components/ScratchDateReveal';
import WeddingStorybook from './components/WeddingStorybook';
import {setMusic} from './components/MusicController';
import {events,gcal,downloadIcs} from './data';
import './style.css';
function App(){
 const [open,setOpen]=useState(false),[music,set]=useState(false);
 const play=(on:boolean)=>{set(on);setMusic(on)};
 return <main><TempleOpening onOpen={()=>{setOpen(true);play(true)}}/>
 {open&&<>
  <button className="music" onClick={()=>play(!music)}>{music?'Music on':'Music off'}</button>
  <ScratchDateReveal/>
  <section className="center"><h2>Little moments, forever memories</h2><p>A glimpse of us</p>
   {/* Put couple1.webp to couple3.webp in public/images */}
   <div className="gallery">{[1,2,3].map(n=><figure key={n}><span>Photo {n}</span><img src={`./images/couple${n}.webp`} alt="Mridul and Manya" loading="lazy" onError={e=>e.currentTarget.remove()}/></figure>)}</div></section>
  <WeddingStorybook/>
  <section className="center"><h2>Mark your calendar</h2><p>January 2027</p>
   <div className="cal">{'SMTWTFS'.split('').map((x,i)=><b key={i}>{x}</b>)}{Array.from({length:36},(_,i)=>i<5?<span key={i}/>:<span key={i} className={events.some(e=>e.day===i-4)?'hit':''}>{i-4}</span>)}</div>
   <ul>{events.map(e=><li key={e.id}><span>{e.day} Jan, {e.title}</span><a href={gcal(e)} target="_blank" rel="noreferrer">Google</a><button className="link" onClick={()=>downloadIcs([e])}>.ics</button></li>)}</ul>
   <button className="route" onClick={()=>downloadIcs(events)}>Save all events (.ics)</button></section>
  <footer className="center"><h2>With love and blessings</h2>
   <p>Manju Goel &amp; Rajesh Goel<br/>Rakesh Goel &amp; Veena Goel<br/>Jitender Goel &amp; Bhawna Goel<br/>Jayant, Shaurya &amp; Kanika<br/>Sameeksha &amp; Saksham</p>
   <p>Your presence and blessings will make our celebrations even more special.</p><p>We look forward to celebrating this beautiful beginning with you.</p></footer>
 </>}</main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
