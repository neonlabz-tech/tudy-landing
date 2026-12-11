import { site } from "@/config/site";
import { ContactExperience } from "@/components/contact";
import { selectedPlan } from "@/lib/validation";
import { leadsConfigured } from "@/lib/leads";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Contact " + site.name;
const description = "Ask about packages, larger-scale requirements or getting started with your tuition institute.";
export const metadata = pageMetadata(title, description, "/contact");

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
        <ContactExperience plan={plan} configured={leadsConfigured} />
      </div>
    </section>
  );
}
