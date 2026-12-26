"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Search, MessageCircle } from "lucide-react";
import MotionControl from "./MotionControl";
import { siteConfig } from "@/lib/content";
const nav = [
  ["Home", "/"],
  ["Collections", "/collections/"],
  ["Custom Orders", "/playground/"],
  ["Our Craft", "/craft/"],
  ["About", "/contact/#about-this-showroom"],
];
export function Brand() {
  return (
    <span className="brand-word">
      {siteConfig.name}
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
            aria-current={(url === "/" ? path === "/" : path.startsWith(url)) ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="header-actions"><Link href="/collections/#catalogue-search" aria-label="Search creations"><Search/></Link><a className="gold-action" href={`https://wa.me/${siteConfig.whatsapp}`}><MessageCircle/> Order on WhatsApp</a></div>
      <button
        ref={button}
        className="menu-toggle icon-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          ref={menu}
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >


          {nav.map(([name, url]) => (
            <Link key={url} href={url} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}

        </nav>
      )}
    </header>
  );
}
export function Footer() {
  return <footer className="open-footer">
    <div><Link href="/" className="brand-word">Beadivine</Link><p>Handcrafted beaded accessories</p></div>
    <nav aria-label="Explore"><b>Explore</b><Link href="/">Home</Link><Link href="/collections/">Collections</Link><Link href="/playground/">Custom orders</Link></nav>
    <nav aria-label="Company"><b>Company</b><Link href="/craft/">Our craft</Link><Link href="/contact/#about-this-showroom">About us</Link><Link href="/contact/">Contact</Link></nav>
    <nav aria-label="Connect"><b>Connect</b><a href={`mailto:${siteConfig.email}`}>Email Beadivine</a><MotionControl/></nav>
    <a className="footer-whatsapp" href={`https://wa.me/${siteConfig.whatsapp}`}>Order on WhatsApp ↗</a>
  </footer>;
}
