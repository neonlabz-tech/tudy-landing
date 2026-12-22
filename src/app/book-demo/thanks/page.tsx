import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock3, MessageSquare, Sparkles } from "lucide-react";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Request received";
const description="Your request has been accepted for delivery to the Tudy team.";
export const metadata=pageMetadata(title,description,"/book-demo/thanks",false);
export default async function Thanks(){
  if ((await cookies()).get("tudy-lead-accepted")?.value !== "1") redirect("/book-demo");
  return <section className="thanks-page">
    <div className="shell thanks-card-wrap">
      <div className="thanks-card">
        <span className="thanks-pill"><Sparkles size={13} aria-hidden /> Request received</span>
        <div className="thanks-visual">
          <Image src="/images/tudy-contact-bot.webp" alt="Tudy assistant" width={640} height={761} sizes="120px" />
          <span className="thanks-badge" aria-hidden="true"><CheckCircle2 size={20} /></span>
        </div>
        <h1>We&apos;ve received your request</h1>
        <p className="thanks-sub">Thank you for reaching out. Our team will review your details and get back to you shortly.</p>
        <div className="thanks-steps">
          <div className="thanks-step"><Clock3 size={15} aria-hidden /><span>We review your institute size &amp; requirements</span></div>
          <div className="thanks-step"><MessageSquare size={15} aria-hidden /><span>We contact you via WhatsApp, phone, or email</span></div>
        </div>
        <div className="button-row">
          <Link className="button primary" href="/features">Explore features <ArrowRight size={16} aria-hidden /></Link>
          <Link className="button secondary" href="/">Back to home</Link>
        </div>
      </div>
    </div>
  </section>;
}