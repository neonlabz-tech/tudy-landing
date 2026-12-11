import { site } from "@/config/site";
import { ContactExperience } from "@/components/contact";
import { selectedPlan } from "@/lib/validation";
import { leadsConfigured } from "@/lib/leads";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Book a " + site.name + " demo";
const description =
  "Request a walkthrough focused on how your institute handles classes, attendance and tuition fees.";
export const metadata = pageMetadata(title, description, "/book-demo");

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string | string[] }>;
}) {
  const plan = selectedPlan((await searchParams).plan);
  return (
    <section className="contact-v2-page">
      <div className="contact-v2-bg" aria-hidden="true">
        <span className="contact-v2-orb contact-v2-orb-1" />
        <span className="contact-v2-orb contact-v2-orb-2" />
      </div>
      <div className="shell">
        <ContactExperience
          kind="demo"
          plan={plan}
          configured={leadsConfigured}
        />
      </div>
    </section>
  );
}
