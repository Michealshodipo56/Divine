"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShoppingBag, Gem, CircleDot, Ribbon, Hand, Infinity as Loop, Leaf, Mail, Sparkles, Briefcase, Flower2, Waves, Pause, Play, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionMedia } from "@/lib/motion";
import { siteConfig, productById } from "@/lib/content";

const base = "/images/artistry/";
const scenes = [
  {label:"Bags", title:"Beaded Bags", slug:"bags", asset:"bag", Icon:ShoppingBag, copy:"Statement bags handcrafted with beads, blending elegance and creativity.", ids:["BD-0125","BD-0123","BD-0191"]},
  {label:"Necklaces", title:"Beaded Necklaces", slug:"necklaces", asset:"necklace", Icon:Gem, copy:"Layered strands and sculptural collars that frame the neckline.", ids:["BD-0067","BD-0069","BD-0094"]},
  {label:"Waist Beads", title:"Waist Beads", slug:"waist-beads", asset:"waist", Icon:Waves, copy:"Delicate strands with repeating accents of colour around the waist.", ids:["BD-0048","BD-0057","BD-0045"]},
  {label:"Ties", title:"Beaded Ties", slug:"ties", asset:"tie", Icon:Ribbon, copy:"Graphic rows of beadwork bring texture to a formal collar.", ids:["BD-0033","BD-0043","BD-0029"]},
  {label:"Bangles", title:"Bangles & Bracelets", slug:"bangles", asset:"bangle", Icon:CircleDot, copy:"Colourful wrist pieces to wear on their own or together.", ids:["BD-0005","BD-0004","BD-0015"]},
] as const;
const values = [[Hand,"Handcrafted","Made with care and skill"],[Gem,"Unique Designs","Distinctive shapes and patterns"],[Loop,"Versatile Pieces","From everyday to special moments"],[Leaf,"Culturally Inspired","Colour, rhythm and expression"]] as const;
const occasions = ["Statement","Everyday","Formal","Special Events"];
const occasionIcons = [Sparkles,Waves,Briefcase,Flower2];
const chapterIds = ["artistry","creations","occasions","craft","custom"];
const heroObjects = [{name:"bag",alt:"Burgundy and champagne pearl beaded handbag"},{name:"necklace",alt:"Layered garnet and pearl necklace on a velvet bust"},{name:"tie",alt:"Diamond-pattern beaded tie"},{name:"bangle",alt:"Stacked beaded bangles"}];
const beadColors = ["#6f1723","#f3c992","#a8303a","#eedfc4","#6f1723","#f3c992","#a8303a","#eedfc4"];
function subscribe(update:()=>void) {
  const m=window.matchMedia("(prefers-reduced-motion: reduce)");
  m.addEventListener("change",update);
  document.addEventListener("beadivine-motion-change",update);
  document.addEventListener("visibilitychange",update);
  return ()=>{m.removeEventListener("change",update);document.removeEventListener("beadivine-motion-change",update);document.removeEventListener("visibilitychange",update)};
}
function motionEnabled(){return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.documentElement.dataset.motion!=="reduced" && !document.hidden}
function useVisible(ref:React.RefObject<HTMLElement|null>) {
  const [visible,setVisible]=useState(false);
  useEffect(()=>{const node=ref.current;if(!node)return;const io=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.08});io.observe(node);return ()=>io.disconnect()},[ref]);
  return visible;
}
function CraftDemo({open,onClose}:{open:boolean;onClose:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{const el=dialog.current;if(!el)return;if(open&&!el.open)el.showModal();if(!open&&el.open)el.close()},[open]);
  return <dialog className="craft-demo" ref={dialog} onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    <button className="craft-close" aria-label="Close craft demonstration" onClick={onClose}><X/></button>
    <p className="overline">The craft · illustrated demonstration</p>
    <h2>One bead at a time.</h2>
    <svg viewBox="0 0 520 220" role="img" aria-label="Animated illustration of a thread joining alternating pearl and burgundy beads">
      <defs><radialGradient id="pearl-light" cx="32%" cy="26%"><stop stopColor="#fff6de" stopOpacity=".85"/><stop offset=".33" stopColor="#fff6de" stopOpacity=".15"/><stop offset="1" stopColor="#2a080c" stopOpacity=".4"/></radialGradient></defs>
      <path className="demo-thread" d="M -10 170 C 40 28 155 35 255 112 S 400 190 530 60" fill="none" stroke="#d6ab6a" strokeWidth="2"/>
      {beadColors.map((color,i)=><g key={i} className="demo-bead" style={{"--delay":`${i*.13}s`} as React.CSSProperties} transform={`translate(${60+i*55} ${103+Math.sin(i*.78-1.3)*40})`}><circle r="21" fill={color}/><circle r="21" fill="url(#pearl-light)"/><ellipse rx="3.2" ry="8" fill="#38170f" opacity=".6"/></g>)}
      <g className="demo-needle"><path d="M 390 50 L 492 31" stroke="#eac898" strokeWidth="3" strokeLinecap="round"/><ellipse cx="394" cy="49" rx="5" ry="2" fill="none" stroke="#eac898"/></g>
    </svg>
    <p>Colour, pattern and tension come together as individual beads are joined into a finished piece.</p>
    <Link href="/craft/" className="gold-action" onClick={onClose}>Explore our craft <ArrowRight/></Link>
  </dialog>
}
export default function Artistry({pieces}:{pieces:{name:string;image:string;slug:string}[]}) {
  const [active,setActive]=useState(0);
  const [detail,setDetail]=useState<number|null>(null);
  const [offset,setOffset]=useState(0);
  const [email,setEmail]=useState("");
  const [paused,setPaused]=useState(false);
  const [engaged,setEngaged]=useState(false);
  const [chapter,setChapter]=useState(0);
  const [showCraft,setShowCraft]=useState(false);
  const allow = useSyncExternalStore(subscribe,motionEnabled,()=>false);
  const root=useRef<HTMLElement>(null);
  const hero=useRef<HTMLElement>(null);
  const display=useRef<HTMLElement>(null);
  const occasion=useRef<HTMLElement>(null);
  const making=useRef<HTMLElement>(null);
  const updates=useRef<HTMLElement>(null);
  const inHero=useVisible(hero),inDisplay=useVisible(display),inOccasion=useVisible(occasion),inMaking=useVisible(making),inUpdates=useVisible(updates);
  const swipe=useRef<number|null>(null);
  useEffect(()=>{if(!allow||!occasion.current)return;const tween=gsap.fromTo(occasion.current.querySelectorAll(".occasion-row a"),{opacity:.45},{opacity:1,duration:.45,stagger:.045,ease:"power2.out"});return ()=>{tween.revert()}},[offset,allow]);
  const scene=scenes[active];
  const variants=scene.ids.map(productById);
  const selected=detail===null?null:variants[detail];
  function select(index:number){setActive((index+scenes.length)%scenes.length);setDetail(null);}
  useEffect(()=>{
    if(!allow||!inDisplay||paused||engaged||detail!==null)return;
    const t=window.setTimeout(()=>{setActive(x=>(x+1)%scenes.length);setDetail(null)},8000);
    return ()=>clearTimeout(t);
  },[allow,inDisplay,paused,engaged,active,detail]);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=motionMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const ctx=gsap.context(()=>{
        gsap.fromTo(".campaign-copy > *",{y:16},{y:0,duration:1.05,stagger:.09,ease:"power3.out"});
        gsap.fromTo(".stage-entry",{y:30,scale:.97},{y:0,scale:1,duration:1.25,stagger:.11,ease:"power3.out"});
        gsap.to(".hero-stage",{yPercent:8,ease:"none",scrollTrigger:{trigger:".campaign",start:"top top",end:"bottom top",scrub:true}});
        gsap.fromTo(".discovery .halo",{rotation:-35,scale:.88},{rotation:45,scale:1.08,ease:"none",scrollTrigger:{trigger:".discovery",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.fromTo(".showcase-plinth",{y:15},{y:-10,ease:"none",scrollTrigger:{trigger:".discovery",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.fromTo(".custom-line > div",{x:-16},{x:0,ease:"power2.out",scrollTrigger:{trigger:".custom-line",start:"top 96%",end:"top 68%",scrub:true}});
        gsap.fromTo(".update-decor",{scale:1.025},{scale:1.12,ease:"none",scrollTrigger:{trigger:".updates",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.fromTo(".occasion-row",{xPercent:3},{xPercent:-1,ease:"none",scrollTrigger:{trigger:".occasion",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.fromTo(".making-photo",{scale:1.04,yPercent:-3},{scale:1.14,yPercent:3,ease:"none",scrollTrigger:{trigger:".making",start:"top bottom",end:"bottom top",scrub:true}});
        gsap.fromTo(".book-photo",{xPercent:3},{xPercent:-3,ease:"none",scrollTrigger:{trigger:".making",start:"top bottom",end:"bottom top",scrub:true}});
      },root);
      return ()=>ctx.revert();
    });
    const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setChapter(chapterIds.indexOf(entry.target.id))},{rootMargin:"-20% 0px -55% 0px"});
    for(const id of chapterIds){const el=document.getElementById(id);if(el)observer.observe(el)}
    return ()=>{media.revert();observer.disconnect()};
  },[]);
  return <main id="main" className="artistry" ref={root} data-playing={allow}>
    <section id="artistry" className="campaign" ref={hero} data-ambient={allow&&inHero}>
      <div className="hero-stage" aria-label="Editorial collection concept with separately photographed beadwork studies">
        <div className="hero-room" />
        <div className="hero-ring" aria-hidden="true"/>
        <span className="stage-slab slab-main" aria-hidden="true"/><span className="stage-slab slab-small" aria-hidden="true"/>
        {heroObjects.map(({name,alt})=><div key={name} className={"stage-entry entry-"+name}><div className={"stage-object object-"+name}><Image src={base+"piece-"+name+".webp"} alt={alt} fill sizes={name==="bag"?"(max-width:700px) 62vw, 31vw":"30vw"} preload={name==="bag"} unoptimized/></div></div>)}
        <div className="stage-glint" aria-hidden="true"/>
        <span className="campaign-caption">Editorial design studies</span>
      </div>
      <nav className="chapters" aria-label="Page sections">{chapterIds.map((id,i)=><a key={id} href={'#'+id} aria-current={i===chapter?"location":undefined} aria-label={'Go to '+id}>0{i+1}</a>)}</nav>
      <div className="campaign-copy"><p className="overline">Handcrafted with beads</p><h1>Artistry<br/> in <em>Beads</em></h1><p>Jewellery, bags, ties, waist beads and more — thoughtfully crafted with beads to express style, culture and individuality.</p><div className="campaign-actions"><Link className="gold-action" href="/collections/">Explore Collections <ArrowRight/></Link><button type="button" onClick={()=>setShowCraft(true)} className="plain-action"><span><Play/></span> Watch the Craft</button></div></div>
    </section>
    <div className="values">{values.map(([Icon,title,copy])=><div key={title}><Icon/><p><b>{title}</b><small>{copy}</small></p></div>)}</div>
    <section id="creations" className="discovery" ref={display} data-ambient={allow&&inDisplay} onMouseEnter={()=>setEngaged(true)} onMouseLeave={()=>setEngaged(false)} onFocusCapture={()=>setEngaged(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setEngaged(false)}}>
      <header><p className="overline">Our collections</p><h2>Discover Our Bead Creations</h2></header>
      <div className="discovery-body"><nav className="arc" aria-label="Collection showcase">{scenes.map(({label,Icon},i)=><button key={label} aria-pressed={active===i} onClick={()=>select(i)}><span><Icon/></span>{label}</button>)}</nav>
      <div className="display-piece" onTouchStart={e=>{swipe.current=e.touches[0].clientX}} onTouchEnd={e=>{if(swipe.current!==null){const dx=e.changedTouches[0].clientX-swipe.current;if(Math.abs(dx)>45){select(active+(dx<0?1:-1));setPaused(true)}swipe.current=null}}}>
        <span className="halo" aria-hidden="true"/><div className="showcase-ribbon" aria-hidden="true"><svg viewBox="0 0 600 330" preserveAspectRatio="none"><defs><linearGradient id="satin"><stop stopColor="#46101a"/><stop offset=".4" stopColor="#a74b54"/><stop offset=".63" stopColor="#67202c"/><stop offset="1" stopColor="#300a15"/></linearGradient></defs><path stroke="url(#satin)" strokeWidth="32" fill="none" d="M 630 270 C 440 380 525 157 376 198 S 60 315 94 126 S 310 36 353 96"/></svg></div>
        <span className="showcase-plinth" aria-hidden="true"/>
        <div className={"showcase-image"+(selected?" real-piece":"")} key={selected?.id??scene.asset}>
          <Image src={selected?.image??base+"piece-"+scene.asset+".webp"} alt={selected?.name??scene.title+" editorial study"} fill sizes="(max-width:700px) 86vw, 43vw" unoptimized/>
        </div>
        <span className="showcase-caption">{selected?"From the Beadivine catalogue":"Editorial study · explore real pieces →"}</span>
        <div className="scene-pages"><button aria-label="Previous collection" onClick={()=>select(active-1)}><ArrowLeft/></button><span aria-live="polite">0{active+1} / 05</span><button aria-label="Next collection" onClick={()=>select(active+1)}><ArrowRight/></button><button aria-label={paused?"Resume collection rotation":"Pause collection rotation"} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?<Play/>:<Pause/>}</button></div>
      </div>
      <div className="scene-notes" key={scene.slug}><scene.Icon/><h3>{selected?.name??scene.title}</h3><p>{scene.copy}</p><Link className="gold-action" href={selected?'/products/'+selected.slug+'/':'/collections/'+scene.slug+'/'}>{selected?'View this piece':'Explore '+scene.label} <ArrowRight/></Link><div className="detail-views">{variants.map((p,i)=><button key={p.id} aria-label={'Preview '+p.name} aria-pressed={detail===i} onClick={()=>setDetail(detail===i?null:i)}><Image src={p.thumbnail} alt={p.name} width={140} height={140} unoptimized/></button>)}</div></div></div>
    </section>
    <section className="occasion" id="occasions" ref={occasion} data-ambient={allow&&inOccasion}>
      <svg className="occasion-thread" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true"><path d="M-30 150 Q180 30 335 94 T665 82 T1000 80 T1250 20" fill="none" stroke="#c56e55" strokeWidth="1.4"/></svg>
      <div><p className="overline">Explore by style</p><h2>Find Pieces for<br/> Every Occasion</h2></div><div className="occasion-row">{occasions.map((_,i)=>{const j=(i+offset)%4,p=pieces[j],Icon=occasionIcons[j];return <Link key={p.slug} href={'/products/'+p.slug+'/'} aria-label={occasions[j]+' · '+p.name}><Image src={p.image} alt={p.name} fill sizes="(max-width:700px) 45vw,16vw"/><span><Icon/>{occasions[j]}</span></Link>})}</div><button className="turn" aria-label="Rotate occasion pieces" onClick={()=>setOffset((offset+1)%4)}><ArrowRight/></button>
    </section>
    <section id="craft" className="making" ref={making} data-ambient={allow&&inMaking}>
      <button type="button" className="making-image" aria-label="Watch illustrated beadwork process" onClick={()=>setShowCraft(true)}><Image className="making-photo" src={base+"craft-macro.webp"} alt="Editorial photograph of a hand threading ruby and pearl beads" fill sizes="(max-width:700px) 90vw, 40vw" unoptimized/><span><Play/></span></button>
      <div><p className="overline">The craft</p><h2>The Art Behind<br/> Beadivine</h2><p>Every Beadivine piece begins with a simple idea, brought to life with hand-selected beads, skilful technique and a love for detail.</p><Link className="gold-action" href="/craft/">Our Process <ArrowRight/></Link></div>
      <div className="book-art"><Image className="book-photo" src={base+"craft-table.webp"} alt="Editorial still life of a design sketchbook and beads" fill sizes="(max-width:700px) 95vw, 30vw" unoptimized/></div>
    </section>
    <section className="custom-line" id="custom"><div><p className="overline">Custom orders</p><h2>Made Just for You</h2></div><p>Have a unique idea or special request? Bring it to the maker for a personal design brief.</p><Link className="wine-action" href="/playground/">Request a Custom Piece <ArrowRight/></Link></section>
    <section className="updates" ref={updates} data-ambient={allow&&inUpdates}><div className="update-decor" aria-hidden="true"/><p className="overline">Stay connected</p><h2>Get Beadivine Updates</h2><p>Ask the maker about new collections and special pieces.</p><form onSubmit={e=>{e.preventDefault();window.location.href='mailto:'+siteConfig.email+'?subject=Collection%20updates&body='+encodeURIComponent('Please send me Beadivine collection updates at '+email);}}><Mail/><input type="email" required placeholder="Enter your email" aria-label="Email for collection updates" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Prepare update request by email"><ArrowRight/></button></form></section>
    <CraftDemo open={showCraft} onClose={()=>setShowCraft(false)}/>
  </main>;
}
