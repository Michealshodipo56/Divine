"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import MotionControl from "./MotionControl";
import { siteConfig } from "@/lib/content";
const nav = [
  ["Collections", "/collections/"],
  ["Design Studio", "/playground/"],
  ["Our Craft", "/craft/"],
  ["Contact", "/contact/"],
];
export function Brand() {
  return (
    <span className="brand-word">
      {siteConfig.wordmark}
      <span className="brand-dot" />
      <small>{siteConfig.descriptor}</small>
    </span>
  );
}
export function Header() {
  const path = usePathname(),
    [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key === "Tab") {
        const items = menu.current?.querySelectorAll<HTMLAnchorElement>("a");
        if (!items?.length) return;
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          button.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          button.current?.focus();
        } else if (document.activeElement === button.current) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <header className="header">
      <Link href="/" aria-label="Beadivine home" onClick={() => setOpen(false)}>
        <Brand />
      </Link>
      <nav aria-label="Main navigation" className="desktop-nav">
        {nav.map(([name, url]) => (
          <Link
            key={url}
            href={url}
            aria-current={path.startsWith(url) ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/collections/">
        Explore Creations <span className="tiny-bead" />
      </Link>
      <button
        ref={button}
        className="menu-toggle icon-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <nav
          ref={menu}
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <p className="eyebrow">FOLLOW YOUR THREAD</p>
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          {nav.map(([name, url]) => (
            <Link key={url} href={url} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
          <p>Little pieces. Extraordinary creations.</p>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="bv-footer-intro">
          <span className="bv-kicker">BEADIVINE · HANDCRAFTED ELEGANCE</span>
          <p>A little detail makes<br/>all the difference.</p>
          <Link href="/contact/" className="bv-text-action">Make an inquiry <span aria-hidden="true">↗</span></Link>
        </div>
        <nav aria-label="Footer navigation">
          {nav.map(([n,u]) => <Link href={u} key={u}>{n}</Link>)}
          <a href={`https://wa.me/${siteConfig.whatsapp}`}>WhatsApp ↗</a>
          <span>Nationwide delivery</span>
        </nav>
      </div>
      <div className="bv-footer-signature" aria-hidden="true">
        <div>{"beadivine".split("").map((letter,index)=><span key={index} style={{"--letter":index} as React.CSSProperties}>{letter}</span>)}</div>
        <svg viewBox="0 0 100 100"><defs><radialGradient id="bv-footer-gem" cx="26%" cy="22%" r="77%"><stop stopColor="#f8fbd8"/><stop offset=".45" stopColor="#b5d18d"/><stop offset="1" stopColor="#46765b"/></radialGradient></defs><circle cx="50" cy="50" r="42" stroke="#b5d18d" strokeWidth="1" fill="none"/>{Array.from({length:19},(_,i)=><circle key={i} cx={50+42*Math.cos(i*Math.PI*2/19)} cy={50+42*Math.sin(i*Math.PI*2/19)} r={3.5} fill="url(#bv-footer-gem)"/>)}</svg>
      </div>
      <div className="footer-bottom">
        <MotionControl />
        <span>
          © {new Date().getFullYear()} {siteConfig.name} · From a single bead.
        </span>
        <span>Made by hand. Imagined by you.</span>
        <Link href="/contact/#about-this-showroom">About this showroom</Link>
      </div>
    </footer>
  );
}
