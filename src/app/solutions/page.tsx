import Link from "next/link";
import { DemoBand,PageIntro } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { MobileSolutionsSelector } from "@/components/solutions-mobile";
import { solutions } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Tuition software for different class sizes";
const description="Find out how independent tutors, tuition institutes and education centres can use the platform in day-to-day operations.";
export const metadata=pageMetadata(title,description,"/solutions",false);
export default function Solutions(){
  return <><PageIntro title={title} description={description} path="/solutions"/><section className="shell section"><h2 className="section-head">Find your setup</h2><MobileSolutionsSelector /><div className="inner-showcase-grid sol-desktop-grid">{solutions.map(({slug,name,description,example}, i)=><Reveal key={slug} delay={i * 0.06}><article className="inner-showcase-card"><h3>{name}</h3><p>{description}</p><p>{example}</p><Link className="text-link" href={"/solutions/" + slug}>View this setup</Link></article></Reveal>)}</div></section><DemoBand/></>;
}
