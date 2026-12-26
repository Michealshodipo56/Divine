"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import MotionControl from "./MotionControl";
import { siteConfig } from "@/lib/content";
const nav = [
  ["Collections", "/collections/"],
  ["Craft", "/craft/"],
  ["Design studio", "/playground/"],
  ["Contact", "/contact/"],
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
            aria-current={path.startsWith(url) ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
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

          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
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
    <div><Link href="/" className="brand-word">Beadivine</Link><p>Handcrafted Elegance</p></div>
    <nav aria-label="Footer navigation"><Link href="/contact/">Contact ↗</Link><a href={`https://wa.me/${siteConfig.whatsapp}`}>WhatsApp ↗</a><MotionControl /></nav>
  </footer>;
}
