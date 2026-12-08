import Link from "next/link";
import { DemoBand,PageIntro } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { solutions } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Tuition software for different class sizes";
const description="Find out how independent tutors, tuition institutes and education centres can use the platform in day-to-day operations.";
export const metadata=pageMetadata(title,description,"/solutions");
export default function Solutions(){
  return <><PageIntro title={title} description={description} path="/solutions"/><section className="shell section"><h2 className="section-head">Find your setup</h2><div className="feature-grid">{solutions.map(({slug,name,description}, i)=><Reveal key={slug} delay={i * 0.06}><article className="feature-card"><h3><Link href={"/solutions/" + slug}>{name}</Link></h3><p>{description}</p><span className="feature-bento-meta">View setup →</span></article></Reveal>)}</div></section><DemoBand/></>;
}