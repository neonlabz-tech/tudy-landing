import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoBand,PageIntro } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { FAQ } from "@/components/sections";
import { features } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return features.map(({slug})=>({slug}));}
async function getFeature(params:Props["params"]) {
  const {slug}=await params;
  const feature=features.find((item)=>item.slug === slug);
  if (!feature) notFound();
  return feature;
}
export async function generateMetadata({params}:Props) {
  const {slug,name,description}=await getFeature(params);
  return pageMetadata(name,description,"/features/" + slug);
}
export default async function FeaturePage({params}:Props){
  const {slug,name,description,steps,question,answer}=await getFeature(params);
  return <><PageIntro title={name} description={description} path={"/features/" + slug} parent={{href:"/features",label:"Features"}}/>
    <section className="shell section"><Reveal><h2>How it works</h2><ol className="step-grid" style={{marginTop:16,marginBottom:36}}>{steps.map((step)=><li key={step}><p>{step}</p></li>)}</ol></Reveal><Reveal className="content"><h2>Common question</h2><FAQ items={[{question,answer}]}/><div className="button-row"><Link className="button secondary" href="/pricing">Compare packages</Link>{slug.endsWith("-portal") && <Link className="button secondary" href="/login">Portal login</Link>}</div></Reveal></section><DemoBand/>
  </>;
}