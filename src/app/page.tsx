import Link from "next/link";
import { ArrowRight, Layers3, QrCode, WalletCards } from "lucide-react";
import "./home-mobile.css";
import { DemoBand, Schema } from "@/components/layout";
import { HeroEntrance, Reveal } from "@/components/motion";

import { ClassWalkthrough, FeatureHighlights, HeroPreview, PortalShowcase } from "@/components/home-showcase";
// import { Pricing } from "@/components/pricing";
import { plans } from "@/config/pricing";
import { site } from "@/config/site";
import { absolute, metadata as pageMetadata, organizationId, softwareId } from "@/lib/seo";

const title = "Tuition management software for Sri Lanka";
const description = "Manage students, teachers, attendance, tuition fees and class schedules in one workspace built for private tutors and tuition institutes in Sri Lanka.";
export const metadata = pageMetadata(title,description,"/");
export default function Home() {
  return <>
    <section className="hero"><span className="hero-watermark" aria-hidden="true">Tudy</span><div className="shell hero-grid">
      <HeroEntrance className="hero-copy">
        <h1>Run your institute<br /><span className="hero-subline">from <em>one workspace.</em></span></h1>
        <p><span className="home-wide-copy">{description}</span><span className="home-small-copy">Manage classes, QR attendance and tuition fees in one place, built for Sri Lankan tutors.</span></p>
        <div className="button-row"><Link className="button primary" href="/book-demo" data-event="book_demo_click">Book a demo</Link><Link className="button secondary" href="/how-it-works">See how it works <ArrowRight size={16} aria-hidden/></Link></div>
        <div className="hero-metrics">
          <div className="hero-metric"><span className="hm-ico"><QrCode size={16} aria-hidden/></span><div><strong>QR</strong><small>Front-desk check-in</small></div></div>
          <div className="hero-metric"><span className="hm-ico"><WalletCards size={16} aria-hidden/></span><div><strong>LKR</strong><small>Fee &amp; receipt tracking</small></div></div>
          <div className="hero-metric"><span className="hm-ico"><Layers3 size={16} aria-hidden/></span><div><strong>3 Portals</strong><small>Admin, Teacher, Student</small></div></div>
        </div>
      </HeroEntrance>
      <HeroPreview/>
    </div></section>
    <section className="overview"><Reveal className="shell overview-grid"><h2>One workspace for the whole institute</h2><p>{site.name} is tuition management software developed by {site.company} for private tutors, tuition institutes and education centres in Sri Lanka. It brings enrolments, smart QR attendance, class scheduling, tuition fees &amp; PDF receipts, institute finance, teacher payouts, study materials, notices, live analytics and much more into one workspace, with dedicated portals for administrators, teachers and students.</p></Reveal></section>
    <ClassWalkthrough />
    <FeatureHighlights />
    <PortalShowcase />
    {/* Hidden for now — re-enable when pricing is shown on home page
    <section className="section pale home-packages"><Reveal className="shell"><div className="section-head"><div><p className="eyebrow">SUBSCRIPTIONS</p><h2>Choose a package for your class size</h2></div></div><Pricing approved={site.pricingApproved} compact /></Reveal></section>
    */}
    <DemoBand/>
    <Schema data={{"@context":"https://schema.org","@type":"SoftwareApplication","@id":softwareId,name:site.name,description,url:site.url,applicationCategory:"EducationalApplication",operatingSystem:"Web",publisher:{"@id":organizationId},...(site.pricingApproved ? {offers:plans.flatMap((plan)=>plan.monthly === null ? [] : [{"@type":"Offer",name:plan.name,price:plan.monthly,priceCurrency:"LKR",url:absolute("/pricing"),priceSpecification:{"@type":"UnitPriceSpecification",price:plan.monthly,priceCurrency:"LKR",unitText:"month"}}])} : {})}}/>
  </>;
}
