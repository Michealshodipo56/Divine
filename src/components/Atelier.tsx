"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { photoCount, products } from "@/lib/content";
import Playground from "./Playground";

import { atelierHero, atelierGallery, atelierDetail, atelierFinal } from "@/lib/home";
const heroPieces = atelierHero;
const gallery = atelierGallery;
const detailPiece = atelierDetail;
const designPhoto = atelierFinal;

function subscribe(update: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change",update);
  document.addEventListener("beadivine-motion-change",update);
  document.addEventListener("visibilitychange",update);
  return () => { mq.removeEventListener("change",update); document.removeEventListener("beadivine-motion-change",update); document.removeEventListener("visibilitychange",update); };
}
const canMove = () => !document.hidden && document.documentElement.dataset.motion !== "reduced" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function useMotion() { return useSyncExternalStore(subscribe, canMove, () => false); }
function useVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    if(!ref.current) return;
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting), {threshold: 0.08});
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return {ref,visible};
}
function MotionSwitch({paused, toggle}:{paused:boolean,toggle:()=>void}) {
  return <button type="button" className="bv-round bv-pause" aria-label={paused?"Resume animation":"Pause animation"} aria-pressed={paused} onClick={toggle}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>;
}
function BeadOrbit() {
  return <svg className="bv-orbit" viewBox="0 0 600 600" aria-hidden="true">
    <defs><radialGradient id="bv-pearl" cx="29%" cy="23%" r="75%"><stop stopColor="#fffbea"/><stop offset=".35" stopColor="#c6e3b8"/><stop offset=".78" stopColor="#5c8964"/><stop offset="1" stopColor="#1f4936"/></radialGradient></defs>
    <circle cx="300" cy="300" r="279" fill="none" stroke="#ced6bc" strokeOpacity=".33" strokeWidth="1"/>
    <g className="bv-orbit-beads">{Array.from({length:32},(_,i)=>{const angle=i*Math.PI*2/32;return <circle key={i} cx={300+279*Math.cos(angle)} cy={300+279*Math.sin(angle)} r={i%4===0?9:4.5} fill="url(#bv-pearl)"/>})}</g>
  </svg>;
}
function ArchiveHero() {
  const {ref,visible}=useVisible<HTMLElement>();
  const motion=useMotion();
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false);
  const tick=()=>setIndex(i=>(i+1)%heroPieces.length);
  useEffect(()=>{ if(!visible||!motion||paused||hovered) return; const timer=window.setInterval(()=>setIndex(i=>(i+1)%heroPieces.length),6500); return ()=>window.clearInterval(timer); },[visible,motion,paused,hovered,index]);
  useEffect(()=>{
    const root=ref.current;
    if(!root||!visible||!motion) return;
    let frame=0;
    const update=()=>{frame=0;root.style.setProperty("--view-progress", String(Math.min(1,Math.max(0,-root.getBoundingClientRect().top/root.offsetHeight))));};
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    window.addEventListener("scroll",onScroll,{passive:true}); update();
    return()=>{window.removeEventListener("scroll",onScroll);cancelAnimationFrame(frame);root.style.removeProperty("--view-progress")};
  },[visible,motion,ref]);
  const active=heroPieces[index];
  return <section className="bv-hero" ref={ref} data-live={visible&&motion&&!paused} aria-label="Beadivine handcrafted elegance">
    <div className="bv-hero-copy">
      <div className="bv-overline"><span className="bv-bead-dot"/> HANDCRAFTED ELEGANCE <span> / 01</span></div>
      <h1>Small things.<br/><i>Remarkable</i><br/>by nature.</h1>
      <p>Beaded bags, jewellery and accessories with personality. Every little detail has a part to play.</p>
      <Link className="bv-action" href="/collections/">Discover the collection <ArrowUpRight size={21}/></Link>
      <div className="bv-hero-bottom"><span>NIGERIA · NATIONWIDE DELIVERY</span><a href="#the-archive" aria-label="Scroll to the collection"><ArrowDown size={19}/></a></div>
    </div>
    <div className="bv-hero-scene" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setHovered(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHovered(false)}}>
      <span className="bv-hero-caption">THE BEADIVINE ARCHIVE<br/> OBJECTS OF ADORNMENT</span>
      <span className="bv-edition">NO. 0{index+1}</span>
      <div className="bv-hero-art">
        <BeadOrbit/>
        <Link href={`/products/${active.slug}/`} className="bv-hero-frame" aria-label={`Explore ${active.name}`}>
          {heroPieces.map((piece,i)=><div key={piece.id} className="bv-hero-exposure" data-active={i===index}><Image src={piece.image} alt={i===index?piece.imageAlt:""} fill priority={i===0} loading={i===0?undefined:"eager"} sizes="(max-width: 760px) 85vw, 45vw" /></div>)}
          <span className="bv-photo-grain" aria-hidden="true"/>
        </Link>
      </div>
      <div className="bv-hero-selector">
        <div><span>GALLERY PIECE / {active.id}</span><Link href={`/products/${active.slug}/`}>{active.name} <ArrowUpRight size={15}/></Link></div>
        <div className="bv-hero-controls">
          <button className="bv-round" aria-label="Previous featured piece" onClick={()=>setIndex(i=>(i+heroPieces.length-1)%heroPieces.length)}><ArrowLeft size={18}/></button>
          <button className="bv-round" aria-label="Next featured piece" onClick={tick}><ArrowRight size={18}/></button>
          <MotionSwitch paused={paused} toggle={()=>setPaused(v=>!v)}/>
        </div>
      </div>
    </div>
  </section>;
}
function MovingRibbon() {
  const {ref,visible}=useVisible<HTMLDivElement>();
  const motion=useMotion();
  const words=["HANDCRAFTED","BAGS","JEWELLERY","WAIST BEADS","NECK BEADS","BANGLES","TIES"];
  return <div className="bv-ribbon" ref={ref} data-live={visible&&motion} aria-label="Handcrafted bags, jewellery and accessories"><div aria-hidden="true">{[0,1].map(n=><span className="bv-ribbon-group" key={n}>{words.map((word,i)=><span key={word}>{word}<span className="bv-ribbon-gem" style={{"--gem-hue":i%2?"-26deg":"0deg"} as CSSProperties}/></span>)}</span>)}</div></div>;
}
function ArchiveGallery() {
  const {ref,visible}=useVisible<HTMLElement>(), motion=useMotion();
  const track=useRef<HTMLDivElement>(null);
  const [paused,setPaused]=useState(false),[interacting,setInteracting]=useState(false);
  const [active,setActive]=useState(0);
  useEffect(()=>{if(!visible||!motion||paused||interacting)return;const timer=window.setInterval(()=>{const node=track.current;if(!node)return;const cards=node.querySelectorAll<HTMLElement>(".bv-archive-card");const step=cards[1]?.offsetLeft-cards[0]?.offsetLeft||300;const end=node.scrollWidth-node.clientWidth;node.scrollTo({left:node.scrollLeft>=end-5?0:Math.min(end,node.scrollLeft+step),behavior:"smooth"});},4500);return()=>clearInterval(timer)},[visible,motion,paused,interacting]);
  const scroll=(delta:number)=>{const node=track.current;if(!node)return;const cards=node.querySelectorAll<HTMLElement>(".bv-archive-card");const step=cards[1]?.offsetLeft-cards[0]?.offsetLeft||300;node.scrollBy({left:delta*step,behavior:motion?"smooth":"instant"});};
  return <section className="bv-archive" id="the-archive" ref={ref} data-live={visible&&motion}>
    <div className="bv-section-top"><div><span className="bv-kicker">01 / THE COLLECTIONS</span><h2>Wear your <i>wonders.</i></h2></div><div className="bv-archive-intro"><p>From an everyday detail to the piece that starts a conversation. Explore the beadwork archive, one collection at a time.</p><Link className="bv-text-action" href="/collections/">Browse all {photoCount} photographs <ArrowUpRight size={19}/></Link></div></div>
    <div className="bv-archive-bar"><span>THE SHOWROOM <b>{String(active+1).padStart(2,"0")} — {String(gallery.length).padStart(2,"0")}</b></span><div><button className="bv-round" onClick={()=>scroll(-1)} aria-label="Previous collection"><ArrowLeft size={20}/></button><button className="bv-round" onClick={()=>scroll(1)} aria-label="Next collection"><ArrowRight size={20}/></button><MotionSwitch paused={paused} toggle={()=>setPaused(v=>!v)}/></div></div>
    <div className="bv-archive-window">
      <div className="bv-archive-track" ref={track} onScroll={e=>{const node=e.currentTarget;const cards=node.querySelectorAll<HTMLElement>(".bv-archive-card");const step=cards[1]?.offsetLeft-cards[0]?.offsetLeft||1;setActive(Math.max(0,Math.min(gallery.length-1,Math.round(node.scrollLeft/step))))}} onMouseEnter={()=>setInteracting(true)} onMouseLeave={()=>setInteracting(false)} onFocusCapture={()=>setInteracting(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setInteracting(false)}} onTouchStart={()=>setInteracting(true)} onTouchEnd={()=>setInteracting(false)}>
        {gallery.map((entry,i)=><Link key={entry.id} href={`/collections/${entry.slug}/`} className="bv-archive-card"><div className="bv-archive-image"><Image src={entry.item.image} alt={entry.item.imageAlt} fill sizes="(max-width: 760px) 73vw, 29vw"/><span className="bv-card-number">0{i+1}</span><span className="bv-card-enter"><ArrowUpRight size={24}/></span></div><div className="bv-card-label"><h3>{entry.title}</h3><span>{products.filter(p=>p.category===entry.slug).length} pieces</span></div></Link>)}
      </div>
    </div>
    <div className="bv-archive-progress" aria-hidden="true"><span style={{width:`${(active+1)/gallery.length*100}%`}}/></div>
  </section>;
}

const phases = [
  {title:"The single bead",note:"Colour, shape and finish each change the character of a piece."},
  {title:"Follow the thread",note:"A thread joins separate beads into a repeating rhythm."},
  {title:"Build the pattern",note:"Rows meet and a small motif becomes part of a larger structure."},
  {title:"Make it yours",note:"A finished object brings the relationship of colour and form to life."},
];
function WeaveDiagram({phase}:{phase:number}) {
  return <svg viewBox="0 0 620 420" className="bv-weave-diagram" role="img" aria-label={`Illustration of beadwork: ${phases[phase].title}`}>
    <defs>
      <radialGradient id="bv-green-bead" cx="27%" cy="24%" r="78%"><stop stopColor="#d5e9a8"/><stop offset=".24" stopColor="#85b888"/><stop offset=".65" stopColor="#3a754c"/><stop offset="1" stopColor="#142c23"/></radialGradient>
      <radialGradient id="bv-light-bead" cx="28%" cy="22%" r="80%"><stop stopColor="#fffce3"/><stop offset=".48" stopColor="#e2d5ab"/><stop offset="1" stopColor="#927e57"/></radialGradient>
    </defs>
    <path d="M35 210H585M310 30V390" stroke="currentColor" strokeWidth=".7" strokeDasharray="4 8" opacity=".19"/>
    <ellipse cx="310" cy="215" rx="271" ry="178" fill="none" stroke="currentColor" opacity=".15" strokeWidth=".8"/>
    <path className="bv-weave-thread" d="M-20 308C75 352 130 90 254 144S410 369 502 178S599 75 650 113" stroke="#d0d9a6" strokeWidth="1.4" fill="none" opacity={phase===1?.95:.18}/>
    {Array.from({length:126},(_,i)=>{
      const col=i%14,row=Math.floor(i/14);
      const a=i*2.399963, r=22+Math.sqrt(i)*19;
      let x=310+Math.cos(a)*r,y=210+Math.sin(a)*r*.72;
      if(phase===1){x=64+col*37;y=68+row*35+(Math.sin(col*.8+row*.5)*22)}
      if(phase===2){x=76+col*36+(row%2)*9;y=65+row*36}
      if(phase===3){x=76+col*36+(row%2)*9;y=65+row*36+(Math.abs(col-6.5)*4)}
      const lit=(col+row)%5===0|| (phase>=2&&Math.abs(col-6.5)+Math.abs(row-4)<4.5);
      return <g className="bv-weave-bead" key={i} style={{transform:`translate(${x}px,${y}px)`,"--delay":`${i%14*36}ms`} as CSSProperties}><circle r="15" fill={lit?"url(#bv-light-bead)":"url(#bv-green-bead)"}/><circle cx="-3.6" cy="-4.5" r="2.9" fill="#fffbe2" opacity=".58"/><circle cx="2.7" cy="3.5" r="2.3" fill="#15291b" opacity=".68"/></g>
    })}
  </svg>;
}
export function WeaveChapter() {
  const {ref,visible}=useVisible<HTMLElement>(), motion=useMotion();
  const [phase,setPhase]=useState(0),[paused,setPaused]=useState(false);
  useEffect(()=>{if(!motion||!visible||paused)return;const timer=window.setInterval(()=>setPhase(i=>(i+1)%phases.length),3400);return()=>clearInterval(timer)},[motion,visible,paused,phase]);
  return <section className="bv-weave" ref={ref} data-live={motion&&visible&&!paused} id="the-thread">
    <div className="bv-weave-copy"><span className="bv-kicker">02 / THE CRAFT</span><h2>One bead.<br/>A thousand <i>possibilities.</i></h2><p>What makes beadwork special is the relationship between the smallest parts. Watch a loose collection become a woven pattern.</p><Link className="bv-text-action" href="/craft/">Inside the making <ArrowUpRight size={19}/></Link>
      <div className="bv-weave-detail"><Image src={detailPiece.thumbnail} alt={detailPiece.imageAlt} width={130} height={110}/><span>THE DETAILS<br/><b>Look closer at the pattern.</b><Link href={`/products/${detailPiece.slug}/`}>Gallery {detailPiece.id} <ArrowUpRight size={12}/></Link></span></div></div>
    <div className="bv-weave-stage"><div className="bv-weave-head"><span>LIVE PATTERN STUDY</span><MotionSwitch paused={paused} toggle={()=>setPaused(p=>!p)}/></div><WeaveDiagram phase={phase}/><div className="bv-weave-foot"><b>{phases[phase].title}</b><span>{phases[phase].note}</span></div><div className="bv-phase-controls" role="group" aria-label="Beadwork pattern stage">{phases.map((p,i)=><button key={p.title} aria-label={p.title} aria-pressed={phase===i} onClick={()=>{setPhase(i);setPaused(true)}}><span>0{i+1}</span><span>{p.title}</span></button>)}</div><p className="bv-disclosure">Digital illustration of bead assembly, not documentary footage.</p></div>
  </section>;
}
function StudioSection(){
  const {ref,visible}=useVisible<HTMLElement>(), motion=useMotion();
  return <section className="bv-studio" ref={ref} data-live={motion&&visible}><div className="bv-studio-head"><span className="bv-kicker">03 / YOUR IMAGINATION</span><h2>Make it <i>personal.</i></h2><p>Choose a design from the real gallery, explore colour, and create a brief for the maker.</p></div><div className="bv-studio-body"><Playground compact/></div></section>;
}
function FinalScene() {
  const {ref,visible}=useVisible<HTMLElement>(), motion=useMotion();
  return <section className="bv-final" ref={ref} data-live={motion&&visible}><div className="bv-final-media"><Image src={designPhoto.image} alt={designPhoto.imageAlt} fill sizes="(max-width: 760px) 100vw, 45vw"/><span>FROM THE GALLERY / {designPhoto.id}</span></div><div className="bv-final-copy"><span className="bv-kicker">04 / A PIECE OF YOU</span><h2>Let’s make<br/>something <i>beautiful.</i></h2><p>Choose a piece you love. Tell us about a colour, an occasion, or a detail you have in mind. We’ll discuss the possibilities with you.</p><Link href="/contact/" className="bv-action">Contact the maker <ArrowUpRight size={21}/></Link><p className="bv-final-meta">HANDCRAFTED ELEGANCE · DELIVERY NATIONWIDE</p></div></section>;
}
export default function Atelier() {
  return <div className="bv-home"><ArchiveHero/><MovingRibbon/><ArchiveGallery/><WeaveChapter/><StudioSection/><FinalScene/></div>;
}
