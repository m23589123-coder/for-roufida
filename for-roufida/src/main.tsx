import {useEffect,useRef,useState,ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import letter from './letter.txt?raw'
import './style.css'

// Edit this list to remove or reorder photos
const PHOTOS=[2,4,7,6,3,5,1].map(n=>`./media/p${n}.jpg`)

function Dust(){const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const c=ref.current!,x=c.getContext('2d');if(!x||matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const size=()=>{c.width=innerWidth;c.height=innerHeight};size();addEventListener('resize',size)
  const d=Array.from({length:innerWidth<600?40:80},()=>({x:Math.random(),y:Math.random(),z:Math.random()}));let id=0
  const draw=()=>{x.clearRect(0,0,c.width,c.height);for(const p of d){p.y=(p.y-.0002-p.z*.0005+1)%1;x.fillStyle=p.z>.5?'#e3c58f':'#d99aa5';x.globalAlpha=.15+p.z*.5;x.beginPath();x.arc(p.x*c.width,p.y*c.height,.5+p.z*1.8,0,7);x.fill()}id=requestAnimationFrame(draw)};draw()
  return()=>{cancelAnimationFrame(id);removeEventListener('resize',size)}},[])
 return <canvas ref={ref} className="dust" aria-hidden/>}

function Reveal({children,className=''}:{children:ReactNode,className?:string}){const r=useRef<HTMLDivElement>(null);const [on,set]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);o.disconnect()}},{threshold:.08});o.observe(r.current!);return()=>o.disconnect()},[])
 return <div ref={r} className={`reveal ${on?'on':''} ${className}`}>{children}</div>}

// Original soft pad made in the browser, so no music file or rights needed
function Sound(){const a=useRef<AudioContext>();const [on,set]=useState(false)
 const toggle=()=>{if(!a.current){const c=a.current=new AudioContext(),g=c.createGain();g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.05,c.currentTime+3);g.connect(c.destination)
   ;[146.8,220,277.2,370].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),l=c.createOscillator(),d=c.createGain();o.frequency.value=f;v.gain.value=.3;l.frequency.value=.05+i*.03;d.gain.value=.2;l.connect(d).connect(v.gain);o.connect(v).connect(g);o.start();l.start()})}
  on?a.current.suspend():a.current.resume();set(!on)}
 useEffect(()=>()=>{a.current?.close()},[])
 return <button className="sound" onClick={toggle} aria-pressed={on}>{on?'♪ إيقاف الصوت':'♪ شغّلي الصوت'}</button>}

function Viewer({i,set}:{i:number,set:(n:number|null)=>void}){const x=useRef(0);const go=(d:number)=>set((i+d+PHOTOS.length)%PHOTOS.length)
 useEffect(()=>{const k=(e:KeyboardEvent)=>{if(e.key==='Escape')set(null);if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1)};addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}})
 return <div className="viewer" role="dialog" aria-modal onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-x.current;if(Math.abs(d)>50)go(d>0?1:-1)}}>
  <img key={i} src={PHOTOS[i]} alt="ذكرى"/><button className="close" onClick={()=>set(null)} aria-label="إغلاق">✕</button>
  <nav><button onClick={()=>go(-1)}>السابقة</button><button onClick={()=>go(1)}>التالية</button></nav></div>}

const Photo=({n,open,cls=''}:{n:number,open:(n:number)=>void,cls?:string})=><Reveal className={'photo '+cls}><button onClick={()=>open(n)} aria-label="افتحي الصورة"><img src={PHOTOS[n]} alt="ذكرى" loading="lazy"/></button></Reveal>

function App(){const [entered,enter]=useState(false),[view,setView]=useState<number|null>(null)
 useEffect(()=>{document.body.style.overflow=entered?'':'hidden'},[entered])
 const start=()=>{enter(true);setTimeout(()=>document.getElementById('world')?.scrollIntoView({behavior:'smooth'}),900)}
 const rich=(t:string)=>t.split(/(\*\*.*?\*\*|\*[^*]+\*)/).map((s,i)=>s.startsWith('**')?<strong key={i}>{s.slice(2,-2)}</strong>:s.startsWith('*')?<em key={i}>{s.slice(1,-1)}</em>:s)
 return <main><Dust/><Sound/>
  <header className={entered?'hero go':'hero'}>
   {PHOTOS.slice(0,4).map((s,i)=><img key={s} className={'float f'+i} src={s} alt=""/>)}
   <div className="title" dir="ltr"><h1>For Roufida</h1><p>A little universe made just for you.</p><p>“Some people make the world feel more beautiful just by being in it.”</p><p>Welcome to your little universe, Riri.</p><button onClick={start}>Enter my world</button></div></header>
  <section id="world"><h2>عالم ذكرياتنا</h2><div className="gallery">{PHOTOS.map((_,n)=><Photo key={n} n={n} open={setView}/>)}</div></section>
  <section><h2>حكايتنا</h2><Reveal><p className="big">إنتِ مش مجرد حد في حياتي. إنتِ حد وجوده بيخلّي الأيام العادية ليها طعم مختلف.</p><p>حكاية حب لسه بتتكتب.</p></Reveal><Photo n={1} open={setView} cls="solo"/></section>
  <section><h2>رسالة ليكي</h2><article>{letter.trim().split(/\n\s*\n/).map((p,i)=><Reveal key={i}><p dir="auto">{rich(p)}</p></Reveal>)}<Reveal><p className="love">بحبك يا ريري ❤️</p></Reveal></article></section>
  <section><h2>تفاصيل صغيرة</h2>{['يا ريري ❤️','إنتِ غالية أوي.','كل تفصيلة معاكي ليها معنى.','نفسي أشوفك دايمًا مبسوطة.','لسه قدامنا ذكريات كتير.'].map((t,i)=><Reveal key={t} className={'word w'+i%2}>{t}</Reveal>)}</section>
  <section><h2>لحظات بتتحرك</h2>{[1,2].map(n=><Reveal key={n}><video controls playsInline preload="none" poster={`./media/v${n}.jpg`} src={`./media/v${n}.mp4`} onPlay={e=>document.querySelectorAll('video').forEach(v=>v!==e.currentTarget&&v.pause())}/></Reveal>)}</section>
  <section className="year"><Reveal><h2 dir="ltr">Happy New Year <b>2027</b></h2><p className="big">سنة جديدة، وأمنيات كتير، ونفسي تكوني فيها أسعد واحدة في الدنيا.</p><p dir="ltr">Here's to more memories, more dreams, and everything beautiful yet to come.</p></Reveal></section>
  <section className="final"><div className="ring">{[0,6,4,5].map(n=><Photo key={n} n={n} open={setView}/>)}</div><Reveal><h2 dir="ltr">For my Riri</h2><p className="big">ولو كان ليا أمنية واحدة في السنة دي، فهي إن الأيام الجاية تشيل لينا كل اللي بنحلم بيه.</p><p className="love">كل سنة وإنتِ حبيبتي يا روفيدة ❤️</p><p dir="ltr">Made with love, just for you.</p><button onClick={()=>{enter(false);scrollTo(0,0)}}>من الأول تاني</button></Reveal></section>
  {view!==null&&<Viewer i={view} set={setView}/>}
 </main>}
createRoot(document.getElementById('root')!).render(<App/>)
