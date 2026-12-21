import { site } from "@/config/site";
import { LeadForm } from "@/components/lead-form";
import { ContactExperienceClient } from "@/components/contact-client";

type Channel = {
  href: string;
  label: string;
  event: string;
  kind: "email" | "phone" | "whatsapp" | "booking";
};

function contactChannels(): Channel[] {
  const list: (Channel | null)[] = [
    site.email
      ? { href: "mailto:" + site.email, label: site.email, event: "contact_click", kind: "email" }
      : null,
    site.phone
      ? {
          href: "tel:" + site.phone.replace(/[^\d+]/g, ""),
          label: site.phone,
          event: "contact_click",
          kind: "phone",
        }
      : null,
    {
      href: site.whatsapp || "/contact",
      label: "WhatsApp us",
      event: "whatsapp_click",
      kind: "whatsapp",
    },
    site.booking
      ? { href: site.booking, label: "Open demo calendar", event: "book_demo_click", kind: "booking" }
      : null,
  ];
  return list.filter((item): item is Channel => item !== null);
}

export function ContactOptions() {
  const channels = contactChannels();
  return <aside className="contact-box">
    <h2>{channels.length ? "Other ways to reach us" : "What to include"}</h2>
    {channels.length > 0 && <ul>{channels.map(({href,label,event}) => <li key={href}><a className="text-link" href={href} data-event={event}>{label}</a></li>)}</ul>}
    <p>Share the workflows you want to discuss. Leave student names, payments and other private records out of the message.</p>
  </aside>;
}

export function ContactExperience({
  plan,
  configured,
  kind = "contact",
}: {
  plan: string;
  configured: boolean;
  kind?: "contact" | "demo";
}) {
  const channels = contactChannels();
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  return (
    <ContactExperienceClient
      channels={channels}
      variant={kind}
      formSlot={<LeadForm kind={kind} plan={plan} configured={configured} web3FormsKey={web3FormsKey} />}
    />
  );
}
