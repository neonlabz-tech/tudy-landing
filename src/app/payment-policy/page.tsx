import { DemoBand, PageIntro } from "@/components/layout";
import { site } from "@/config/site";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Payment Policy";
const description = `Billing, subscription renewals, and refund guidelines for ${site.name} in Sri Lanka.`;
export const metadata = pageMetadata(title, description, "/payment-policy");

export default function PaymentPolicyPage() {
  return (
    <>
      <PageIntro title={title} description={description} path="/payment-policy" />
      <section className="shell section content">
        <h2>Currency &amp; billing</h2>
        <p>
          All {site.name} subscription packages are billed in Sri Lankan Rupees (LKR) on either a monthly or annual
          billing cycle, as agreed during onboarding.
        </p>

        <h2>Free trials &amp; plan changes</h2>
        <p>
          Institutes may start with a trial walkthrough before committing to a paid package. You can request a package
          upgrade or capacity adjustment at any time as your student and teacher counts grow.
        </p>

        <h2>Billing support</h2>
        <p>
          For invoice copies, payment verification, or billing questions, contact our team at{" "}
          {site.email ? <a className="text-link" href={"mailto:" + site.email}>{site.email}</a> : "our support email"}.
        </p>
      </section>
      <DemoBand />
    </>
  );
}
