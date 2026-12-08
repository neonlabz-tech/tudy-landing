import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/layout";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Request received";
const description="Your request has been accepted for delivery to the Tudy team.";
export const metadata=pageMetadata(title,description,"/book-demo/thanks",false);
export default async function Thanks(){
  if ((await cookies()).get("tudy-lead-accepted")?.value !== "1") redirect("/book-demo");
  return <><PageIntro title={title} description={description} path="/book-demo/thanks"/><section className="shell section content"><p>The team can contact you using the details you submitted.</p><div className="button-row"><Link className="button primary" href="/features">Explore features</Link></div></section></>;
}