import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { PageIntro } from "@/components/layout";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Request received";
const description="Your request has been accepted for delivery to the Tudy team.";
export const metadata=pageMetadata(title,description,"/book-demo/thanks",false);
export default async function Thanks(){
  if ((await cookies()).get("tudy-lead-accepted")?.value !== "1") redirect("/book-demo");
  return <><PageIntro title={title} description={description} path="/book-demo/thanks"/><section className="shell section content thanks-card-wrap">
    <div className="thanks-card">
      <div className="thanks-visual" aria-hidden="true">
        <span className="thanks-badge"><CheckCircle2 size={22} /></span>
        <Image src="/images/tudy-contact-bot.webp" alt="" width={640} height={761} sizes="110px" />
      </div>
      <h2>We&apos;ve received your request</h2>
      <p>The Tudy team will contact you using the details you submitted.</p>
      <div className="button-row"><Link className="button primary" href="/features">Explore features</Link></div>
    </div>
  </section></>;
}