import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { MobileMenu } from "@/components/mobile-menu";
import { DemoBandInteractive } from "@/components/demo-band";
import { InnerMascot } from "@/components/inner-mascot";
import { HeroEntrance, Reveal } from "@/components/motion";
import { NavLinks, StickyHeader } from "@/components/nav-client";
import { site } from "@/config/site";
import { absolute } from "@/lib/seo";

const links: readonly [string, string][] = [
  ["Home", "/"], ["Features", "/features"],
  // ["Pricing", "/pricing"],
  ["How it works", "/how-it-works"], ["Contact", "/contact"],
];

function navigation() { return <NavLinks links={links} />; }

export function Brand({ variant = "default" }: { variant?: "default" | "footer" }) {
  const src = variant === "footer" ? "/images/tudy-footer-logo.png" : "/images/tudy-logo.png";
  return (
    <Link href="/" className="brand" aria-label={site.name}>
      <Image
        src={src}
        alt={site.name}
        width={1024}
        height={583}
        className="brand-logo"
        priority={variant === "default"}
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
const socials = [
  {
    name: "Instagram",
    href: site.socials.instagram,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: site.socials.tiktok,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: site.socials.facebook,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: site.socials.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
].filter((item): item is { name: string; href: string; icon: React.JSX.Element } => Boolean(item.href));

function FooterSocials() {
  return (
    <div className="footer-socials" aria-label="Social media">
      {socials.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="footer-social-link"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-glow" aria-hidden="true" />
    <div className="shell footer-inner">
    <div className="footer-grid">
      <div className="footer-brand">
        <Brand variant="footer" />
        <p>Tuition management software for Sri Lankan tutors and institutes, developed by {site.company}.</p>
      </div>
      <div><h2>Product</h2>{links.slice(1,5).map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
      <div><h2>Explore</h2><Link href="/features/qr-attendance">QR attendance</Link><Link href="/features/fee-management">Tuition fees</Link><Link href="/features/student-management">Student management</Link><Link href="/features/class-scheduling">Class scheduling</Link></div>
      <div><h2>Get in touch</h2><Link href="/contact">Contact</Link><Link href="/book-demo" data-event="book_demo_click">Book a demo</Link>{site.email && <a href={"mailto:" + site.email} data-event="contact_click">{site.email}</a>}{site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click">WhatsApp</a>}<FooterSocials /></div>
    </div>

    <div className="footer-mobile">
      <div className="footer-mobile-head">
        <Brand variant="footer" />
      </div>
      <div className="footer-mobile-groups">
        <details className="footer-mobile-group">
          <summary><span>Product</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links">{links.slice(1,5).map(([label,href]) => <Link key={href} href={href}>{label}</Link>)}</div>
        </details>
        <details className="footer-mobile-group">
          <summary><span>Explore</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links"><Link href="/features/qr-attendance">QR attendance</Link><Link href="/features/fee-management">Tuition fees</Link><Link href="/features/student-management">Student management</Link><Link href="/features/class-scheduling">Class scheduling</Link></div>
        </details>
        <details className="footer-mobile-group">
          <summary><span>Get in touch</span><span className="footer-plus" aria-hidden="true" /></summary>
          <div className="footer-mobile-links"><Link href="/contact">Contact</Link><Link href="/book-demo" data-event="book_demo_click">Book a demo</Link>{site.email && <a href={"mailto:" + site.email} data-event="contact_click">{site.email}</a>}{site.whatsapp && <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click">WhatsApp</a>}<FooterSocials /></div>
        </details>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
    </div>
    </div></footer>;
}
export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={site.whatsapp || "/contact"}
      target={site.whatsapp ? "_blank" : undefined}
      rel={site.whatsapp ? "noopener noreferrer" : undefined}
      aria-label="Chat on WhatsApp"
      data-event="whatsapp_click"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
export function Schema({data}: {data: object}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g,"\\u003c")}} />;
}
export function Breadcrumb({items}: {items: {label:string;href:string}[]}) {
  const all = [{ label:"Home", href:"/" }, ...items];
  return <Schema data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:all.map(({label,href},i)=>({"@type":"ListItem",position:i+1,name:label,item:absolute(href)}))}} />;
}
export function PageIntro({title, heading, description, path, parent, mascot = false}: {title:string;heading?:React.ReactNode;description:string;path:string;parent?:{label:string;href:string};mascot?:boolean}) {
  const showMascot = mascot || ["/book-demo", "/book-demo/thanks", "/contact"].includes(path);
  const dark = ["/login", "/how-it-works"].includes(path);
  return <section className={dark ? "page-intro page-intro-dark" : "page-intro"} data-page={path}>
    <div className="shell">
      <HeroEntrance className={showMascot ? "inner-intro-copy with-mascot" : "inner-intro-copy"}>
        <div><Breadcrumb items={[...(parent ? [parent] : []),{label:title,href:path}]} /><h1>{heading ?? title}</h1><p>{description}</p></div>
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
