const home={venue:'Our Home',address:'C-1/209, Gulmohar Enclave, Nehru Nagar, Ghaziabad, Uttar Pradesh – 201001.',route:'https://www.google.com/maps/place/Gulmohar+Enclave/@28.6529598,77.4504721,17z/'};
export const events=[
{id:'sunderkand',title:'Sunderkand',day:14,time:'15:15',label:'03:15 PM',...home,route:home.route+'data=!3m1!4b1',text:'Seeking the divine blessings of Bajrangbali as we begin this beautiful new chapter of life. May Lord Hanuman bless the couple with strength, happiness and a lifetime of togetherness.'},
{id:'sagai',title:'The Ring Ceremony',day:15,time:'11:15',label:'11:15 AM',venue:'Wedding Villa Banquet Hall',address:'Pandav Nagar, Near Diamond Flyover, Ghaziabad, Uttar Pradesh – 201002.',route:'https://www.google.com/maps/place/Wedding+Villa/@28.6574489,77.4695674,17z/',text:'Two hearts, two families and a beautiful promise of forever. Join us as we celebrate the beginning of a lifetime together.'},
{id:'kirtan',title:'Krishna Bhakti & Kirtan',day:16,time:'17:15',label:'05:15 PM',venue:'Aapka Bhawan',address:'Maharana Pratap Marg, Block E, Sector 18, Kavi Nagar, Ghaziabad, Uttar Pradesh – 201002.',route:'https://www.google.com/maps/search/?api=1&query=Aapka+Bhawan,+Maharana+Pratap+Marg,+Kavi+Nagar,+Ghaziabad',text:'An evening of devotion, soulful melodies and divine blessings. Join us in celebrating the grace of Radha Krishna with beautiful kirtans and sumptuous prasad.'},
{id:'haldi',title:'Haldi',day:17,time:'12:15',label:'12:15 PM',...home,text:'Wrapped in sunshine, showered with flowers and blessed with love. Join us for a beautiful celebration filled with turmeric, laughter and golden moments.'},
{id:'mehendi',title:'Mehendi & DJ Night',day:17,time:'18:15',label:'06:15 PM',...home,text:'Intricate mehendi, endless music and unforgettable celebrations! Join us for an evening of dancing, laughter, delicious food and beautiful memories.'},
{id:'wedding',title:'The Wedding',day:19,time:'10:00',label:'Ghurchadi 10:00 AM\nDeparture of Baraat 11:00 AM\nReception 07:00 PM',venue:'The Heritage Inn',address:'Hapur Road, Durgapuram, Govindpuram, Ghaziabad, Uttar Pradesh – 201013.',route:'https://www.google.com/maps/search/?api=1&query=The+Heritage+Inn,+Hapur+Road,+Durgapuram,+Govindpuram,+Ghaziabad+201013',text:'Two souls, two families and one sacred promise. With the blessings of our elders and the divine, we invite you to witness the beginning of our forever.'}];
export type Ev=typeof events[number];
const utc=(e:Ev,h=0)=>new Date(Date.parse(`2027-01-${e.day}T${e.time}:00+05:30`)+h*36e5).toISOString().replace(/[-:]|\.000/g,'');
const end=(e:Ev)=>e.id==='wedding'?12:2;
export const gcal=(e:Ev)=>'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:`${e.title}: Mridul & Manya`,dates:`${utc(e)}/${utc(e,end(e))}`,location:`${e.venue}, ${e.address}`,details:e.label});
const esc=(s:string)=>s.replace(/[\\,;]/g,'\\$&').replace(/\n/g,'\\n');
export function downloadIcs(list:Ev[]){
 const body=list.map(e=>['BEGIN:VEVENT',`UID:${e.id}@mridul-manya`,'DTSTAMP:20261226T000000Z',`DTSTART:${utc(e)}`,`DTEND:${utc(e,end(e))}`,`SUMMARY:${esc(e.title+': Mridul & Manya')}`,`LOCATION:${esc(e.venue+', '+e.address)}`,`DESCRIPTION:${esc(e.label)}`,'END:VEVENT'].join('\r\n'));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mridul Manya//EN',...body,'END:VCALENDAR'].join('\r\n')],{type:'text/calendar'}));
 a.download=list.length>1?'mridul-weds-manya.ics':list[0].id+'.ics';a.click();
}
