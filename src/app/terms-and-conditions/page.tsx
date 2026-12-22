import { DemoBand, PageIntro } from "@/components/layout";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Terms & Conditions";
const description = `Terms governing the use of ${site.name} website and tuition management services by ${site.company}.`;
export const metadata = pageMetadata(title, description, "/terms-and-conditions");

export default function TermsPage() {
  return (
    <>
      <PageIntro title={title} description={description} path="/terms-and-conditions" />
      <section className="shell section content">
        <h2>Use of service</h2>
        <p>
          By accessing {site.name} or requesting a demo or free trial, you agree to use the platform solely for lawful
          tuition and educational institute administration and to provide accurate contact information.
        </p>

        <h2>Accounts &amp; access</h2>
        <p>
          Institutes are responsible for managing user access across Administrator, Teacher, and Student portals and
          keeping login credentials confidential.
        </p>

        <h2>Intellectual property</h2>
        <p>
          All software, branding, layouts, and documentation provided under {site.name} remain the intellectual
          property of {site.company}.
        </p>

        <h2>Contact us</h2>
        <p>
          If you have questions about these terms, reach out to{" "}
          {site.email ? <a className="text-link" href={"mailto:" + site.email}>{site.email}</a> : "our support team"}.
        </p>
      </section>
      <DemoBand />
    </>
  );
}
