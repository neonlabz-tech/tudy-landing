import { DemoBand,PageIntro } from "@/components/layout";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/sections";
import { faqs } from "@/content/content";
import { annualDiscount } from "@/config/pricing";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Tuition software pricing in Sri Lanka";
const description="Compare Starter, Growth, Professional and Enterprise packages, with monthly and annual billing in LKR.";
export const metadata=pageMetadata(title,description,"/pricing");
export default function PricingPage(){
  return <><PageIntro title={title} description={description} path="/pricing"/><section className="shell section"><Pricing approved={site.pricingApproved} comparison/></section>
    <section className="shell section"><div className="pricing-faq-box"><h2>Frequently asked questions</h2><FAQ items={[...faqs.slice(6,8),
      {question:"How is the annual rate calculated?",answer:"Multiply the monthly rate by twelve and apply the " + annualDiscount + "% annual discount. The annual total shows the full yearly charge."},
      {question:"Are setup, taxes or storage included?",answer:"Ask sales to confirm any onboarding charges, applicable taxes, storage limits and support terms for your institute."},
      {question:"Can Enterprise include migration or custom integrations?",answer:"Discuss migration, branding, onboarding, capacity, support and integration needs with sales to confirm what can be offered."},
    ]}/></div></section><DemoBand/></>;
}