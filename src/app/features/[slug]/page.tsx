import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoBand,PageIntro } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { WorkflowScreen, type WorkflowScreenData } from "@/components/workflow-screen";
import { features } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";
type Props={params:Promise<{slug:string}>};

const previews: Record<string, WorkflowScreenData> = {
  "qr-attendance": {area:"Administrator · QR Scanner",title:"Student verified",rows:[
    {label:"Student",value:"Sample Student"},{label:"Class",value:"Mathematics · Grade 09"},{label:"Attendance",value:"Present"},
  ]},
  "fee-management": {area:"Administrator · Tuition Fees",title:"Student fee record",rows:[
    {label:"Monthly fee",value:"LKR 5,000"},{label:"Recorded payment",value:"LKR 3,000"},{label:"Outstanding",value:"LKR 2,000"},
  ]},
  "teacher-portal": {area:"Teacher · My Batches",title:"Assigned batches",rows:[
    {label:"Mathematics",value:"Grade 09 · Tuesday"},{label:"Science",value:"Grade 09 · Thursday"},{label:"Class materials",value:"Open from the assigned batch"},
  ]},
  "student-portal": {area:"Student · My Modules",title:"Mathematics · Grade 09",rows:[
    {label:"Next class",value:"Tuesday · 4:00 pm"},{label:"Learning materials",value:"Open from My Modules"},{label:"Tuition payments",value:"Open Payments"},
  ]},
  analytics: {area:"Administrator · Analytics",title:"Monthly institute overview",rows:[
    {label:"Recorded income",value:"LKR 75,000"},{label:"Recorded expenses",value:"LKR 20,000"},{label:"Average attendance",value:"92%"},
  ]},
};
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
  const {slug,name,description,steps}=await getFeature(params);
  return <><PageIntro title={name} description={description} path={"/features/" + slug} parent={{href:"/features",label:"Features"}}/>
    <section className="shell section inner-feature-detail">
      <Reveal className="inner-feature-workflow">
        <div><h2>How it works</h2><ol className="inner-feature-steps">{steps.map((step)=><li key={step}>{step}</li>)}</ol></div>
        {previews[slug] && <WorkflowScreen {...previews[slug]} />}
      </Reveal>
      <Reveal className="content"><div className="button-row"><Link className="button secondary" href="/pricing">Compare packages</Link>{slug.endsWith("-portal") && <Link className="button secondary" href="/login">Portal login</Link>}</div></Reveal>
    </section><DemoBand/>
  </>;
}
