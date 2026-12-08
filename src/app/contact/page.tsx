import { site } from "@/config/site";
import { PageIntro } from "@/components/layout";
import { LeadForm } from "@/components/lead-form";
import { ContactOptions } from "@/components/contact";
import { selectedPlan } from "@/lib/validation";
import { leadsConfigured } from "@/lib/leads";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Contact " + site.name;
const description="Ask about packages, larger-scale requirements or getting started with your tuition institute.";
export const metadata=pageMetadata(title,description,"/contact");
export default async function Page({searchParams}:{searchParams:Promise<{plan?:string|string[]}>}){
  const plan=selectedPlan((await searchParams).plan);
  return <><PageIntro title={title} description={description} path="/contact"/><section className="shell section form-layout"><LeadForm kind="contact" plan={plan} configured={leadsConfigured}/><ContactOptions/></section></>;
}

