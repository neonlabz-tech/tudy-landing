import { FeaturesBrowser } from "@/components/features-browser";
import "./mobile.css";
import { FeaturesWorkflowFilm } from "@/components/features-workflow-film";
import { DemoBand, PageIntro } from "@/components/layout";
import { metadata as pageMetadata } from "@/lib/seo";
const title="Tuition management features";
const description="Explore student records, QR attendance, tuition payments, schedules, finance, and the teacher and student portals.";
export const metadata=pageMetadata(title,description,"/features");

export default function Features() {
  return <div className="features-page-bg feature-index">
    <PageIntro title={title} description={description} path="/features" />
    <section className="shell section">
      <div className="inner-section-heading">
        <h2>Overall Tudy workflow</h2>
        <p>Follow the complete flow from institute setup, student registration, and module scheduling to QR attendance, notices, payments, and student &amp; teacher portals.</p>
      </div>
      <FeaturesWorkflowFilm />
    </section>
    <section className="shell section inner-directory"><div className="inner-section-heading"><h2>Explore all features</h2><p>Browse the tools by the type of work you need to do.</p></div><FeaturesBrowser/></section>
    <DemoBand/>
  </div>;
}
