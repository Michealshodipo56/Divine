"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShoppingBag, Gem, CircleDot, Ribbon, Hand, Infinity as Loop, Leaf, Mail, Sparkles, Briefcase, Flower2, Waves } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionMedia } from "@/lib/motion";
import { siteConfig } from "@/lib/content";

const scenes = [
  {label:"Bags", title:"Beaded Bags", slug:"bags", asset:"studio", Icon:ShoppingBag, copy:"Statement bags handcrafted with beads, blending elegance and creativity."},
  {label:"Necklaces", title:"Beaded Necklaces", slug:"necklaces", asset:"necklace", Icon:Gem, copy:"Layered strands and sculptural collars that frame the neckline."},
  {label:"Waist Beads", title:"Waist Beads", slug:"waist-beads", asset:"waist", Icon:Waves, copy:"Delicate strands with repeating accents of colour around the waist."},
  {label:"Ties", title:"Beaded Ties", slug:"ties", asset:"tie", Icon:Ribbon, copy:"Graphic rows of beadwork bring texture to a formal collar."},
  {label:"Bangles", title:"Bangles & Bracelets", slug:"bangles", asset:"bangle", Icon:CircleDot, copy:"Colourful wrist pieces to wear on their own or together."},
];
const values = [[Hand,"Handcrafted","Made with care and skill"],[Gem,"Unique Designs","Distinctive shapes and patterns"],[Loop,"Versatile Pieces","From everyday to special moments"],[Leaf,"Culturally Inspired","Colour, rhythm and expression"]] as const;
const occasions = ["Statement","Everyday","Formal","Special Events"];
const occasionIcons = [Sparkles,Waves,Briefcase,Flower2];
const chapterIds = ["artistry","creations","occasions","craft","custom"];

export default function Artistry({pieces}:{pieces:{name:string;image:string;slug:string}[]}) {
  const [active,setActive]=useState(0);
  const [detail,setDetail]=useState(0);
  const [offset,setOffset]=useState(0);
  const [email,setEmail]=useState("");
  const reduced=useReducedMotion();
  const root=useRef<HTMLElement>(null);
  const scene=scenes[active];
  function select(index:number){setActive((index+scenes.length)%scenes.length);setDetail(0);}
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const media=motionMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const ctx=gsap.context(()=>{
        gsap.to(".campaign-art",{scale:1.035,ease:"none",scrollTrigger:{trigger:".campaign",start:"top top",end:"bottom top",scrub:true}});
        gsap.fromTo(".making-image",{backgroundPosition:"50% 40%"},{backgroundPosition:"50% 70%",ease:"none",scrollTrigger:{trigger:".making",start:"top bottom",end:"bottom top",scrub:true}});
      },root);
      return ()=>ctx.revert();
    });
    return ()=>media.revert();
  },[]);
  return <main id="main" className="artistry" ref={root}>
    <section id="artistry" className="campaign">
      <Image className="campaign-art" src="/images/artistry/hero.webp" alt="Burgundy and pearl beadwork campaign featuring a handbag, necklaces, tie and bangles" width={659} height={295} preload/>
      <nav className="chapters" aria-label="Page sections">{chapterIds.map((id,i)=><a key={id} href={'#'+id} aria-label={'Go to '+id}>0{i+1}</a>)}</nav>
      <div className="campaign-copy"><p className="overline">Handcrafted with beads</p><h1>Artistry<br/> in <em>Beads</em></h1><p>Jewellery, bags, ties, waist beads and more — thoughtfully crafted with beads to express style, culture and individuality.</p><div className="campaign-actions"><Link className="gold-action" href="/collections/">Explore Creation <ArrowRight/></Link><Link href="/contact/" className="plain-action"><span><Mail/></span> Contact Us</Link></div></div>
    </section>
    <div className="values">{values.map(([Icon,title,copy])=><div key={title}><Icon/><p><b>{title}</b><small>{copy}</small></p></div>)}</div>
    <section id="creations" className="discovery">
      <header><p className="overline">Our collections</p><h2>Discover Our Bead Creations</h2></header>
      <div className="discovery-body"><nav className="arc" aria-label="Collection showcase">{scenes.map(({label,Icon},i)=><button key={label} aria-pressed={active===i} onClick={()=>select(i)}><span><Icon/></span>{label}</button>)}</nav>
      <div className="display-piece"><motion.div className="scene-image" key={active} initial={{opacity:.85}} animate={{opacity:1}} transition={{duration:reduced?0:.45}}><Image src={'/images/artistry/'+scene.asset+'.webp'} alt={scene.title+' campaign study'} fill sizes="(max-width:700px) 100vw, 55vw" style={{transform:'scale('+[1,1.45,1.75][detail]+')',transformOrigin:['50% 50%','50% 36%','60% 70%'][detail]}}/></motion.div><div className="scene-pages"><button aria-label="Previous collection" onClick={()=>select(active-1)}><ArrowLeft/></button><span>0{active+1} / 05</span><button aria-label="Next collection" onClick={()=>select(active+1)}><ArrowRight/></button></div></div>
      <div className="scene-notes"><scene.Icon/><h3>{scene.title}</h3><p>{scene.copy}</p><Link className="gold-action" href={'/collections/'+scene.slug+'/'}>Explore {scene.label} <ArrowRight/></Link><div className="detail-views">{["Whole piece","Upper detail","Lower detail"].map((s,i)=><button key={s} aria-label={s} aria-pressed={detail===i} onClick={()=>setDetail(i)} style={{backgroundImage:'url(/images/artistry/'+scene.asset+'.webp)',backgroundSize:[150,270,350][i]+'%',backgroundPosition:['50% 50%','50% 30%','58% 72%'][i]}}/>)}</div></div></div>
    </section>
    <section className="occasion" id="occasions"><div><p className="overline">Explore by style</p><h2>Find Pieces for<br/> Every Occasion</h2></div><div className="occasion-row">{occasions.map((_,i)=>{const j=(i+offset)%4,p=pieces[j],Icon=occasionIcons[j];return <Link key={p.slug} href={'/products/'+p.slug+'/'} aria-label={occasions[j]+' · '+p.name}><Image src={p.image} alt={p.name} fill sizes="(max-width:700px) 45vw,16vw"/><span><Icon/>{occasions[j]}</span></Link>})}</div><button className="turn" aria-label="Rotate occasion pieces" onClick={()=>setOffset((offset+1)%4)}><ArrowRight/></button></section>
    <section id="craft" className="making"><Link className="making-image" aria-label="Explore the beadwork process" href="/craft/"><span>↗</span></Link><div><p className="overline">The craft</p><h2>The Art Behind<br/> Beadivine</h2><p>Every Beadivine piece begins with a simple idea, brought to life with hand-selected beads, skilful technique and a love for detail.</p><Link className="gold-action" href="/craft/">Our Process <ArrowRight/></Link></div><div className="book-art" role="img" aria-label="Beaded bag sketches and a bowl of ruby beads"/></section>
    <section className="custom-line" id="custom"><div><p className="overline">Custom orders</p><h2>Made Just for You</h2></div><p>Have a unique idea or special request? Bring it to the maker for a personal design brief.</p><Link className="wine-action" href="/playground/">Request a Custom Piece <ArrowRight/></Link></section>
    <section className="updates"><p className="overline">Stay connected</p><h2>Get Beadivine Updates</h2><p>Ask the maker about new collections and special pieces.</p><form onSubmit={e=>{e.preventDefault();window.location.href='mailto:'+siteConfig.email+'?subject=Collection%20updates&body='+encodeURIComponent('Please send me Beadivine collection updates at '+email);}}><Mail/><input type="email" required placeholder="Enter your email" aria-label="Email for collection updates" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Prepare update request by email"><ArrowRight/></button></form></section>
  </main>;
}

