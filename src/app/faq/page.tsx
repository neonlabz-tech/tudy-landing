import { Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { DemoBand, PageIntro, Schema } from "@/components/layout";
import { site } from "@/config/site";
import { faqs } from "@/content/content";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Frequently asked questions";
const description = `Common questions about ${site.name}, QR attendance, tuition fee records, and packages in Sri Lanka.`;
export const metadata = pageMetadata(title, description, "/faq");

export default function FaqPage() {
  return (
    <>
      <PageIntro title={title} description={description} path="/faq" />
      <section className="shell section">
        <div className="faq-list">
          {faqs.map(({ question, answer }, index) => (
            <details key={question} className="faq-item" open={index === 0}>
              <summary>
                <span>{question}</span>
                <span className="mp-plus" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="button-row" style={{ marginTop: "24px", justifyContent: "center" }}>
          <a
            className="button whatsapp-btn"
            href={site.whatsapp || "/contact"}
            target={site.whatsapp ? "_blank" : undefined}
            rel={site.whatsapp ? "noopener noreferrer" : undefined}
            data-event="whatsapp_click"
          >
            <WhatsAppIcon size={17} />
            WhatsApp us
          </a>
          {site.email && (
            <a
              className="button secondary"
              href={"mailto:" + site.email}
              data-event="contact_click"
            >
              <Mail size={16} aria-hidden />
              {site.email}
            </a>
          )}
        </div>
      </section>
      <DemoBand />
      <Schema
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          })),
        }}
      />
    </>
  );
}
