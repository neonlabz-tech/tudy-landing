import { notFound } from "next/navigation";
import { DemoBand,PageIntro } from "@/components/layout";
import { FeatureGrid } from "@/components/sections";
import { MobileSolutionFeatures } from "@/components/solutions-mobile";
import { features,solutions } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return solutions.map(({slug})=>({slug}));}
async function getSolution(params:Props["params"]){
  const {slug}=await params;
  const solution=solutions.find((item)=>item.slug === slug);
  if (!solution) notFound();
  return solution;
}
export async function generateMetadata({params}:Props){
  const {slug,name,description}=await getSolution(params);
  return pageMetadata(name,description,"/solutions/" + slug);
}
export default async function SolutionPage({params}:Props){
  const {slug,name,description,example,links}=await getSolution(params);
  const matched = features.filter((feature)=>links.includes(feature.slug));
  return <><PageIntro title={name} description={description} path={"/solutions/" + slug} parent={{href:"/solutions",label:"Solutions"}}/>
    <section className="shell section"><div className="inner-solution-example"><h2>A practical example</h2><p>{example}</p></div><h2 className="section-head">Workflows to explore</h2><MobileSolutionFeatures items={matched} /><div className="sol-desktop-features"><FeatureGrid items={matched}/></div></section><DemoBand/>
  </>;
}
