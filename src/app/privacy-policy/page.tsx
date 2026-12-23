import { DemoBand, PageIntro } from "@/components/layout";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Privacy Policy";
const description = `How ${site.name} (${site.company}) collects, uses, and protects your information.`;
export const metadata = pageMetadata(title, description, "/privacy-policy");

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro title={title} description={description} path="/privacy-policy" />
      <section className="shell section content">
        <h2>Information we collect</h2>
        <p>
          When you submit a contact or demo request on {site.name}, we collect the details you provide - such as your
          name, institute name, email address, phone or WhatsApp number, and message—solely to respond to your enquiry
          and set up your walkthrough or trial.
        </p>

        <h2>How we use your data</h2>
        <p>
          Your contact details are used to communicate with you about {site.name}, provide support, and share requested
          product information. We do not sell or rent your personal or institute contact information to third parties.
        </p>

        <h2>Institute &amp; student records</h2>
        <p>
          Please avoid sharing private student records, payment receipts, or sensitive personal data through public
          contact forms. All institute operational data inside the {site.name} workspace is managed under strict
          role-based access controls for administrators, teachers, and students.
        </p>

        <h2>Contact us</h2>
        <p>
          For privacy questions or data removal requests, email us at{" "}
          {site.email ? <a className="text-link" href={"mailto:" + site.email}>{site.email}</a> : "our support email"}.
        </p>
      </section>
      <DemoBand />
    </>
  );
}
