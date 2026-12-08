import { site } from "@/config/site";
import { DemoBand,PageIntro } from "@/components/layout";
import { PortalCards,Setup } from "@/components/sections";
import { metadata as pageMetadata } from "@/lib/seo";
const title="How " + site.name + " works";
const description="See how an institute sets up its classes and shares responsibilities across three portals.";
export const metadata=pageMetadata(title,description,"/how-it-works");
export default function HowItWorks(){
  return <><PageIntro title={title} description={description} path="/how-it-works"/><section className="shell section"><h2 className="section-head">Three steps to organise a class day</h2><Setup/></section><section className="section pale"><div className="shell"><h2 className="section-head">What each role can see</h2><PortalCards/></div></section><DemoBand/></>;
}

