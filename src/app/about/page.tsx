import { Layers3, QrCode, Users } from "lucide-react";
import { DemoBand,PageIntro } from "@/components/layout";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";
const title="About " + site.name;
const description=site.name + " is tuition management software developed by " + site.company + " for Sri Lankan tutors, tuition institutes and education centres.";
export const metadata=pageMetadata(title,description,"/about");
export default function About(){
  return <><PageIntro title={title} description={description} path="/about"/>
    <section className="shell section content">
      <div className="about-highlights">
        <article className="about-highlight-card">
          <span className="tile-icon" aria-hidden="true"><Layers3 size={20} /></span>
          <h3>Built for Sri Lankan classes</h3>
          <p>Subjects, batches, schedules, attendance, and LKR fee records stay connected in one workspace.</p>
        </article>
        <article className="about-highlight-card">
          <span className="tile-icon" aria-hidden="true"><Users size={20} /></span>
          <h3>Three connected portals</h3>
          <p>Administrators manage operations, teachers work with assigned batches, and students view modules and fees.</p>
        </article>
        <article className="about-highlight-card">
          <span className="tile-icon" aria-hidden="true"><QrCode size={20} /></span>
          <h3>Front desk to classroom</h3>
          <p>QR check-in at the door updates batch attendance while notes and receipts flow straight to students.</p>
        </article>
      </div>
      <div className="about-prose">
        <h2>Built around the way tuition classes run</h2><p>A single subject can have several batches, with different teachers, schedules and groups of students. {site.name} keeps these relationships in one place so the institute can find attendance and tuition payment records for the right groups.</p><h2>Separate access for each role</h2><p>The administrator portal covers office workflows, teachers use their portal to work with assigned batches, and students use theirs to find enrolled modules and payment history.</p><h2>From the front desk to the classroom</h2><p>At check-in, office staff can verify the student and mark attendance. A teacher can open their assigned batch to see who is enrolled and share materials. The student can find those materials and their tuition records in their own portal.</p>
      </div>
    </section>
    <DemoBand/></>;
}
