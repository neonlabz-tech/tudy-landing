import { DemoBand,PageIntro,Schema } from "@/components/layout";
import { FAQ } from "@/components/sections";
import { faqs } from "@/content/content";
import { lkr, plans } from "@/config/pricing";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Frequently asked questions";
const description="Answers about tuition management software, attendance, fees, batch scheduling, portals, and requesting a Tudy demo.";
export const metadata=pageMetadata(title,description,"/faq");
const items=[...faqs,{question:"How much does Tudy cost in Sri Lanka?",answer:(site.pricingApproved ? "Monthly packages start at " : "Proposed monthly rates start at ") + lkr(plans[0].monthly) + ". Compare the four packages or ask sales for Enterprise pricing."}];
export default function FAQPage(){
  const schemaItems = site.pricingApproved ? items : faqs;
  return <><PageIntro title={title} description={description} path="/faq"/><section className="shell section content"><h2>Using Tudy for tuition classes</h2><FAQ items={items}/></section><DemoBand/>
    <Schema data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:schemaItems.map(({question,answer})=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))}}/>
  </>;
}