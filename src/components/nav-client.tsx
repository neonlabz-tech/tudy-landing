"use client";

import { type ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"site-header" + (scrolled ? " is-scrolled" : "")}>
      {children}
    </header>
  );
}

export function NavLinks({ links }: { links: readonly [string, string][] }) {
  const pathname = usePathname();
  return (
    <>
      {links.map(([label, href]) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={active ? "nav-active" : undefined}>
            {label}
          </Link>
        );
      })}
    </>
  );
}
