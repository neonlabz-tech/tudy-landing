import { site } from "@/config/site";
import { PageIntro } from "@/components/layout";
import { LeadForm } from "@/components/lead-form";
import { ContactOptions } from "@/components/contact";
import { selectedPlan } from "@/lib/validation";
import { leadsConfigured } from "@/lib/leads";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Book a " + site.name + " demo";
const description="Request a walkthrough focused on how your institute handles classes, attendance and tuition fees.";
export const metadata=pageMetadata(title,description,"/book-demo");
export default async function Page({searchParams}:{searchParams:Promise<{plan?:string|string[]}>}){
  const plan=selectedPlan((await searchParams).plan);
  return <><PageIntro title={title} description={description} path="/book-demo"/><section className="shell section form-layout"><LeadForm kind="demo" plan={plan} configured={leadsConfigured}/><ContactOptions/></section></>;
}

