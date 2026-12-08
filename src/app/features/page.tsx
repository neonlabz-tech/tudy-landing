import { FeaturesBrowser } from "@/components/features-browser";
import { DemoBand, PageIntro } from "@/components/layout";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Tuition management features";
const description="Explore student records, QR attendance, tuition payments, schedules, finance, and the teacher and student portals.";
export const metadata=pageMetadata(title,description,"/features");
export default function Features() {
  return <><PageIntro title={title} description={description} path="/features"/><section className="shell section"><h2 className="section-head">Explore the workflows</h2><FeaturesBrowser/></section><DemoBand/></>;
}
