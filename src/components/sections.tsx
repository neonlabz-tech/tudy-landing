import Link from "next/link";
import { BarChart3, Bell, CalendarDays, ChevronDown, GraduationCap, Layers3, QrCode, Users, UserRound, WalletCards } from "lucide-react";
import { Reveal } from "@/components/motion";
import { faqs, features, setup } from "@/content/content";
import { portals } from "@/config/site";

const icons = {"student-management":Users,"teacher-management":UserRound,"qr-attendance":QrCode,"fee-management":WalletCards,"class-scheduling":CalendarDays,"module-management":Layers3,"student-portal":GraduationCap,"teacher-portal":UserRound,"financial-management":WalletCards,analytics:BarChart3,"notices-and-notifications":Bell};

export function FeatureGrid({items = features}: {items?: typeof features}) {
  return <div className="feature-grid">{items.map(({slug,name,description}, i) => {
    const Icon = icons[slug as keyof typeof icons] || Layers3;
    return <Reveal key={slug} delay={Math.min(i * 0.04, 0.2)}><article className="feature-card"><div className="tile-icon"><Icon size={23} aria-hidden /></div><h3><Link href={"/features/" + slug}>{name}</Link></h3><p>{description}</p><span className="feature-bento-meta">Explore module →</span></article></Reveal>;
  })}</div>;
}

export function FAQ({items = faqs}: {items?: readonly {question:string;answer:string}[]}) {
  return <div className="faq-list">{items.map(({question,answer}) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden /></summary><p>{answer}</p></details>)}</div>;
}

export function Setup() {
  return <Reveal><ol className="step-grid">{setup.map(({title,body}) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol></Reveal>;
}

export function PortalCards() {
  const portalIcons = [Layers3,UserRound,GraduationCap];
  return <div className="portal-grid">{portals.map(({title,items}, index) => {
    const Icon = portalIcons[index];
    return <Reveal key={title} delay={index * 0.08}><article className="feature-card role-card"><div className="tile-icon"><Icon size={23} aria-hidden /></div><h3>{title}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></article></Reveal>;
  })}</div>;
}
