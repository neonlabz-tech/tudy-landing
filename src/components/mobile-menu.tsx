"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";

export function MobileMenu({children}: {children:React.ReactNode}) {
  const menu=useRef<HTMLDetailsElement>(null);
  const toggle=useRef<HTMLElement>(null);
  return <details className="mobile-nav" ref={menu} onKeyDown={(event)=>{
    if (event.key === "Escape" && menu.current?.open) {
      menu.current.open=false;
      toggle.current?.focus();
    }
  }} onClick={(event)=>{
    if (event.target instanceof Element && event.target.closest("a") && menu.current) menu.current.open=false;
  }}>
    <summary ref={toggle} aria-label="Menu"><Menu size={22} aria-hidden /></summary>
    <nav aria-label="Mobile navigation">{children}</nav>
  </details>;
}