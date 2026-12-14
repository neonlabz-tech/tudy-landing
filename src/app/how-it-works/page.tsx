import Image from "next/image";
import { site } from "@/config/site";
import { DemoBand, PageIntro } from "@/components/layout";
import {
  MobilePortalTabs,
  VerticalWorkflowTimeline,
  WorkflowFullscreenTrigger,
} from "@/components/how-it-works-mobile";
import { PortalCards } from "@/components/sections";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "How " + site.name + " works";
const description = "See how an institute sets up its classes and shares responsibilities across three portals.";
export const metadata = pageMetadata(title, description, "/how-it-works");

export default function HowItWorks() {
  return (
    <div className="features-page-bg">
      <PageIntro title={title} description={description} path="/how-it-works" />
      <section className="shell section inner-product-film" aria-labelledby="product-film-title">
        <div className="inner-section-heading film-heading-wrap">
          <h2 id="product-film-title" className="film-display-heading">See Tudy in action</h2>
          <p>Explore how administrators, teachers, and students stay connected from one workspace.</p>
        </div>
        <figure className="workflow-laptop">
          <div className="workflow-laptop-device">
            <div className="workflow-laptop-lid">
              <span className="workflow-laptop-camera" aria-hidden="true" />
              <div className="workflow-laptop-screen">
                <Image src="/images/tudy-logo.png" width={1024} height={583} alt={site.name}
                  sizes="(max-width: 640px) 120px, 210px" />
                <WorkflowFullscreenTrigger />
              </div>
            </div>
            <div className="workflow-laptop-base" aria-hidden="true" />
          </div>
          <Image className="workflow-laptop-presenter" src="/images/tudy-laptop-presenter.webp"
            width={560} height={603} alt="" sizes="(max-width: 640px) 24vw, 230px" />
        </figure>
      </section>
      <section className="section">
        <div className="shell">
          <h2 className="section-head">What each role can see</h2>
          <PortalCards />
          <MobilePortalTabs />
        </div>
      </section>
      <VerticalWorkflowTimeline />
      <DemoBand />
    </div>
  );
}
