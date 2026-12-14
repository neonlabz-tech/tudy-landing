import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { DemoBandInteractive } from "@/components/demo-band";
import { InnerMascot } from "@/components/inner-mascot";
import { HeroEntrance, Reveal } from "@/components/motion";
import { NavLinks, StickyHeader } from "@/components/nav-client";
import { site } from "@/config/site";
import { absolute } from "@/lib/seo";

const links: readonly [string, string][] = [
  ["Home", "/"], ["Features", "/features"],
  ["Pricing", "/pricing"], ["How it works", "/how-it-works"], ["Contact", "/contact"],
];

function navigation() { return <NavLinks links={links} />; }

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={site.name}>
      <Image
        src="/images/tudy-logo.png"
        alt={site.name}
        width={1024}
        height={583}
        className="brand-logo"
        priority
      />
    </Link>
  );
}

export function Header() {
  return <StickyHeader><div className="shell navbar">
    <Brand />
    <nav aria-label="Main navigation" className="desktop-nav">{navigation()}</nav>
    <div className="desktop-nav actions"><Link className="button primary small" href="/book-demo" data-event="book_demo_click">Book a demo</Link></div>
    <div className="mobile-header-actions">
      <Link className="button primary small mobile-demo-cta" href="/book-demo" data-event="book_demo_click">Book a demo</Link>
      <MobileMenu>
        {navigation()}<Link className="button primary" href="/book-demo" data-event="book_demo_click">Book a demo</Link>
      </MobileMenu>
    </div>
  </div></StickyHeader>;
}
export function Footer() {
  return <footer className="footer">
    <div className="footer-glow" aria-hidden="true" />
    <div className="shell footer-inner">
    <div className="footer-grid">
      <div className="footer-brand">
        <Brand />
        <p>Tuition management software for Sri Lankan tutors and institutes, developed by {site.company}.</p>
        <div className="footer-badges">
          <span className="footer-badge"><span className="footer-badge-dot" aria-hidden="true" />Sri Lanka · LKR</span>
          <Link className="footer-cta" href="/book-demo" data-event="book_demo_click">Book a demo <ChevronRight size={14} aria-hidden /></Link>
        </div>
      </div>
      <div><h2>Product</h2>{links.slice(1,5).map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
      <div><h2>Explore</h2><Link href="/features/qr-attendance">QR attendance</Link><Link href="/features/student-portal">Student portal</Link><Link href="/features/teacher-portal">Teacher portal</Link><Link href="/blog">Blog</Link><Link href="/faq">FAQs</Link></div>
      <div><h2>Get in touch</h2><Link href="/contact">Contact</Link><Link href="/book-demo" data-event="book_demo_click">Book a demo</Link><Link href="/login">Portal login</Link>{site.email && <a href={"mailto:" + site.email} data-event="contact_click">{site.email}</a>}{site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click">WhatsApp</a>}</div>
    </div>

    <div className="footer-mobile">
      <div className="footer-mobile-head">
        <Brand />
        <span className="footer-badge"><span className="footer-badge-dot" aria-hidden="true" />Sri Lanka · LKR</span>
      </div>
      <div className="footer-mobile-groups">
        <details className="footer-mobile-group">
          <summary><span>Product</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links">{links.slice(1,5).map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
        </details>
        <details className="footer-mobile-group">
          <summary><span>Explore</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links"><Link href="/solutions">Solutions</Link><Link href="/about">About</Link><Link href="/features/qr-attendance">QR attendance</Link><Link href="/blog">Blog</Link><Link href="/faq">FAQs</Link></div>
        </details>
        <details className="footer-mobile-group">
          <summary><span>Get in touch</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links"><Link href="/contact">Contact</Link><Link href="/book-demo" data-event="book_demo_click">Book a demo</Link><Link href="/login">Portal login</Link>{site.email && <a href={"mailto:" + site.email} data-event="contact_click">{site.email}</a>}{site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click">WhatsApp</a>}</div>
        </details>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
      <div className="footer-bottom-links">
        <Link href="/faq">FAQs</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </div>
    </div></footer>;
}
export function Schema({data}: {data: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g,"\\u003c")}} />;
}
export function Breadcrumb({items}: {items: {label:string;href:string}[]}) {
  const all = [{ label:"Home", href:"/" }, ...items];
  return <Schema data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:all.map(({label,href},i)=>({"@type":"ListItem",position:i+1,name:label,item:absolute(href)}))}} />;
}
export function PageIntro({title, description, path, parent, mascot = false}: {title:string;description:string;path:string;parent?:{label:string;href:string};mascot?:boolean}) {
  const showMascot = mascot || ["/book-demo", "/book-demo/thanks", "/contact"].includes(path);
  const dark = ["/login", "/how-it-works"].includes(path);
  return <section className={dark ? "page-intro page-intro-dark" : "page-intro"} data-page={path}>
    <div className="shell">
      <HeroEntrance className={showMascot ? "inner-intro-copy with-mascot" : "inner-intro-copy"}>
        <div><Breadcrumb items={[...(parent ? [parent] : []),{label:title,href:path}]} /><h1>{title}</h1><p>{description}</p></div>
        {showMascot && <InnerMascot />}
      </HeroEntrance>
    </div>
  </section>;
}
export function DemoBand() {
  return (
    <section className="shell section demo-band-section">
      <Reveal>
        <DemoBandInteractive brandName={site.name} whatsappUrl={site.whatsapp} />
      </Reveal>
    </section>
  );
}
