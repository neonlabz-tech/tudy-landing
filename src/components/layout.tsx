import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { HeroEntrance, Reveal } from "@/components/motion";
import { NavLinks, StickyHeader } from "@/components/nav-client";
import { portals, site } from "@/config/site";
import { absolute } from "@/lib/seo";

const links: readonly [string, string][] = [
  ["Features", "/features"], ["Solutions", "/solutions"], ["Pricing", "/pricing"],
  ["How it works", "/how-it-works"], ["Resources", "/guides"], ["Contact", "/contact"],
];

function navigation() { return <NavLinks links={links} />; }

export function Brand() {
  return <Link href="/" className="brand"><Image src="/icon.svg" alt="" width={37} height={37} />{site.name}<span>.</span></Link>;
}

export function Header() {
  return <StickyHeader><div className="shell navbar">
    <Brand />
    <nav aria-label="Main navigation" className="desktop-nav">{navigation()}</nav>
    <div className="desktop-nav actions"><Link href="/login">Login</Link><Link className="button primary small" href="/book-demo" data-event="book_demo_click">Book a demo</Link></div>
    <MobileMenu>
      {navigation()}<Link href="/login">Login</Link><Link className="button primary" href="/book-demo" data-event="book_demo_click">Book a demo</Link>
    </MobileMenu>
  </div></StickyHeader>;
}
export function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-grid">
      <div><Brand /><p>Tuition management software for Sri Lankan tutors and institutes, developed by {site.company}.</p></div>
      <div><h2>Product</h2>{links.slice(0,4).map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
      <div><h2>Explore</h2><Link href="/features/qr-attendance">QR attendance</Link><Link href="/features/fee-management">Tuition fees</Link><Link href="/blog">Blog</Link><Link href="/guides">Guides</Link><Link href="/faq">FAQs</Link><Link href="/about">About</Link></div>
      <div><h2>Get in touch</h2><Link href="/contact">Contact</Link><Link href="/book-demo" data-event="book_demo_click">Book a demo</Link>{site.email && <a href={"mailto:" + site.email} data-event="contact_click">{site.email}</a>}{portals.map(({title,path}) => <Link key={path} href={site.app ? site.app + path : "/login"} data-event={site.app ? "portal_login_click" : undefined}>{title} login</Link>)}</div>
    </div><div className="footer-bottom">© {new Date().getFullYear()} {site.company}</div>
  </div></footer>;
}
export function Schema({data}: {data: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g,"\\u003c")}} />;
}
export function Breadcrumb({items}: {items: {label:string;href:string}[]}) {
  const all = [{ label:"Home", href:"/" }, ...items];
  return <><nav aria-label="Breadcrumb" className="breadcrumbs">{all.map(({label,href},i) => i === all.length - 1 ? <span aria-current="page" key={href}>{label}</span> : <span key={href}><Link href={href}>{label}</Link><ChevronRight size={13} aria-hidden /></span>)}</nav>
    <Schema data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:all.map(({label,href},i)=>({"@type":"ListItem",position:i+1,name:label,item:absolute(href)}))}} />
  </>;
}
export function PageIntro({title, description, path, parent}: {title:string;description:string;path:string;parent?:{label:string;href:string}}) {
  return <section className="page-intro"><div className="shell"><HeroEntrance><Breadcrumb items={[...(parent ? [parent] : []),{label:title,href:path}]} /><h1>{title}</h1><p>{description}</p></HeroEntrance></div></section>;
}
export function DemoBand() {
  return <section className="shell section"><Reveal><div className="demo-band"><div><h2>Walk through your next class day with {site.name}</h2><p>Bring your questions about attendance, fees, or how to organise your batches.</p></div><Link className="button primary" href="/book-demo" data-event="book_demo_click">Book a demo</Link></div></Reveal></section>;
}
