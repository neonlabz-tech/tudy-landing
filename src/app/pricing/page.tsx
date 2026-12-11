import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, QrCode, Users } from "lucide-react";
import { DemoBand, PageIntro } from "@/components/layout";
import { Pricing } from "@/components/pricing";
import { plans, recommendedPlan } from "@/config/pricing";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";
const title = "Tuition software pricing in Sri Lanka";
const description = "Compare Starter, Growth, Professional and Enterprise packages, with monthly and annual billing in LKR.";
export const metadata = pageMetadata(title, description, "/pricing");

const planExamples = [
  { icon: GraduationCap, title: "I run a few classes myself", body: "Start here if you mainly need a student register, a class schedule, manual attendance and tuition fee records." },
  { icon: QrCode, title: "My front desk checks in students", body: "Compare this package if you need QR attendance, a student portal and income and expense tracking." },
  { icon: Users, title: "Several teachers run their own batches", body: "Consider the teacher portal and teacher payment tools when teachers need separate access to their work." },
  { icon: Building2, title: "Our institute has additional requirements", body: "Discuss higher capacity, onboarding or custom requirements with the team before choosing a package." },
];

export default function PricingPage() {
  return (
    <>
      <PageIntro title={title} description={description} path="/pricing" />
      <section className="shell section"><Pricing approved={site.pricingApproved} comparison /></section>
      <section className="section inner-plan-section">
        <div className="shell">
          <div className="inner-section-heading">
            <h2>Which plan fits the way you teach?</h2>
            <p>Start with the features you use on a typical class day, then check the student and teacher limits above.</p>
          </div>
          <div className="inner-plan-grid">
            {plans.map((plan, index) => {
              const Icon = planExamples[index].icon;
              const isRecommended = plan.id === recommendedPlan;
              return (
                <article key={plan.id} className={"plan-guide-card" + (isRecommended ? " is-featured" : "")}>
                  <div className="pgc-top">
                    <span className="pgc-ico"><Icon size={18} aria-hidden /></span>
                    <span className="inner-plan-name">{plan.name}</span>
                  </div>
                  <h3>{planExamples[index].title}</h3>
                  <p>{planExamples[index].body}</p>
                </article>
              );
            })}
          </div>
          <div className="inner-pricing-help-v2">
            <div>
              <h3>Bring your current workflow to the demo</h3>
              <p>Share your approximate student count, who records attendance and who handles fees. The team can walk through those tasks and help you compare packages.</p>
            </div>
            <Link className="button primary" href="/book-demo" data-event="book_demo_click">
              Book a demo <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
      <DemoBand />
    </>
  );
}
