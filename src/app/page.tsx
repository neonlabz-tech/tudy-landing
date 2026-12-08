import Link from "next/link";
import { Check } from "lucide-react";
import { DashboardPreview } from "@/components/preview";
import { DemoBand, Schema } from "@/components/layout";
import { HeroEntrance, Reveal } from "@/components/motion";
import { FAQ, Setup } from "@/components/sections";
import { ClassWalkthrough, FeatureHighlights, PortalShowcase } from "@/components/home-showcase";
import { Pricing } from "@/components/pricing";
import { faqs } from "@/content/content";
import { plans } from "@/config/pricing";
import { site } from "@/config/site";
import { absolute, metadata as pageMetadata, organizationId, softwareId } from "@/lib/seo";

const title = "Tuition management software for Sri Lanka";
const description = "Manage students, teachers, attendance, tuition fees and class schedules in one workspace built for private tutors and tuition institutes in Sri Lanka.";
export const metadata = pageMetadata(title,description,"/");
export default function Home() {
  return <>
    <section className="hero"><span className="hero-watermark" aria-hidden="true">Tudy</span><div className="shell hero-grid">
      <HeroEntrance className="hero-copy"><p className="eyebrow"><span/>BUILT FOR SRI LANKAN TUITION</p>
        <h1>Run your tuition institute from <em>one workspace.</em></h1>
        <p>{description}</p>
        <div className="button-row"><Link className="button primary" href="/book-demo" data-event="book_demo_click">Book a demo</Link><a className="button secondary" href="#class-day">See how it works</a></div>
        <div className="hero-benefits"><span><Check size={16} aria-hidden/> QR attendance</span><span><Check size={16} aria-hidden/> Tuition fee tracking</span><span><Check size={16} aria-hidden/> Three portals</span></div>
      </HeroEntrance>
      <DashboardPreview/>
    </div></section>
    <section className="overview"><Reveal className="shell overview-grid"><h2>One workspace for the whole institute</h2><p>{site.name} is tuition management software developed by {site.company} for private tutors, tuition institutes and education centres in Sri Lanka. It brings enrolments, batches, attendance and tuition payment records into one workspace with separate portals for administrators, teachers and students.</p></Reveal></section>
    <ClassWalkthrough />
    <FeatureHighlights />
    <PortalShowcase />
    <section className="section shell"><Reveal><div className="section-head"><p className="eyebrow">GETTING STARTED</p><h2>How it works</h2></div><Setup/></Reveal></section>
    <section className="section pale"><Reveal className="shell"><div className="section-head split"><div><p className="eyebrow">SUBSCRIPTIONS</p><h2>Choose a package for your class size</h2></div><Link href="/pricing" className="button secondary">Compare packages</Link></div><Pricing approved={site.pricingApproved} compact /></Reveal></section>
    <section className="section shell faq-section"><Reveal><div><p className="eyebrow">FAQS</p><h2>Common questions</h2><Link href="/faq" className="text-link">See all FAQs</Link></div></Reveal><FAQ items={faqs.slice(0,5)}/></section>
    <DemoBand/>
    <Schema data={{"@context":"https://schema.org","@type":"SoftwareApplication","@id":softwareId,name:site.name,description,url:site.url,applicationCategory:"EducationalApplication",operatingSystem:"Web",publisher:{"@id":organizationId},...(site.pricingApproved ? {offers:plans.flatMap((plan)=>plan.monthly === null ? [] : [{"@type":"Offer",name:plan.name,price:plan.monthly,priceCurrency:"LKR",url:absolute("/pricing"),priceSpecification:{"@type":"UnitPriceSpecification",price:plan.monthly,priceCurrency:"LKR",unitText:"month"}}])} : {})}}/>
  </>;
}
