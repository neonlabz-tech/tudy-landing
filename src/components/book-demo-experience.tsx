import Image from "next/image";
import { CalendarCheck, CheckCircle2, Clock, Layers3, QrCode, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { site } from "@/config/site";

const AGENDA = [
  {
    icon: Layers3,
    title: "Your class & batch structure",
    body: "See how subjects, teachers, and student batches stay organised in one workspace.",
  },
  {
    icon: QrCode,
    title: "QR check-in & LKR fee receipts",
    body: "Watch a live door scan, payment entry, and instant PDF receipt generation.",
  },
  {
    icon: ShieldCheck,
    title: "Portal access & right package",
    body: "Compare Admin, Teacher, and Student portals and pick the best LKR plan.",
  },
] as const;

export function BookDemoExperience({
  plan,
  configured,
}: {
  plan: string;
  configured: boolean;
}) {
  return (
    <div className="demo-v2-page">
      {/* Dark-navy top banner distinct from Contact */}
      <section className="demo-v2-hero">
        <div className="shell demo-v2-hero-grid">
          <div className="demo-v2-hero-copy">
            <span className="demo-v2-badge">
              <Clock size={13} aria-hidden /> Live 20-minute walkthrough
            </span>
            <h1>
              See Tudy run on <span>your class day</span>
            </h1>
            <p>
              Tell us about your institute and we&apos;ll tailor a live session around your classes, QR attendance, and LKR fee workflow.
            </p>
            <div className="demo-v2-chips">
              <span><CheckCircle2 size={14} aria-hidden /> Tailored to your timetable</span>
              <span><CheckCircle2 size={14} aria-hidden /> Sample Sri Lankan class data</span>
            </div>
          </div>

          <div className="demo-v2-hero-preview" aria-hidden="true">
            <div className="demo-v2-preview-card">
              <small>WALKTHROUGH FLOW</small>
              <strong>Admin → Teacher → Student</strong>
              <ul>
                <li><span>1</span> Student QR check-in</li>
                <li><span>2</span> Tuition payment &amp; PDF receipt</li>
                <li><span>3</span> Notes &amp; batch roster sync</li>
              </ul>
            </div>
            <Image
              src="/images/tudy-laptop-presenter.webp"
              alt=""
              width={560}
              height={603}
              sizes="150px"
              className="demo-v2-hero-bot"
            />
          </div>
        </div>
      </section>

      {/* Main booking grid: Agenda sidebar + Elevated form card */}
      <section className="shell demo-v2-main">
        <div className="demo-v2-grid">
          <div className="demo-v2-form-card">
            <div className="demo-v2-form-accent" aria-hidden="true" />
            <div className="demo-v2-form-head">
              <h2>Request your live demo</h2>
              <p>Fill in your institute details and we&apos;ll confirm a time slot.</p>
            </div>
            <LeadForm kind="demo" plan={plan} configured={configured} />
          </div>

          <aside className="demo-v2-aside" aria-label="Walkthrough agenda">
            <div className="demo-v2-agenda-card">
              <h3>What we&apos;ll cover</h3>
              <ol className="demo-v2-agenda-list">
                {AGENDA.map(({ icon: Icon, title, body }) => (
                  <li key={title}>
                    <span className="demo-v2-agenda-ico" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {(site.whatsapp || site.booking) && (
                <div className="demo-v2-quick-links">
                  {site.whatsapp && (
                    <a
                      href={site.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="demo-v2-quick-link is-whatsapp"
                      data-event="whatsapp_click"
                    >
                      <WhatsAppIcon size={16} />
                      <span>Prefer WhatsApp? Chat with us</span>
                    </a>
                  )}
                  {site.booking && (
                    <a
                      href={site.booking}
                      className="demo-v2-quick-link"
                      data-event="book_demo_click"
                    >
                      <CalendarCheck size={15} aria-hidden />
                      <span>Open demo calendar</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <details className="demo-v2-mobile-agenda">
              <summary>
                <span>What we&apos;ll cover in 20 mins</span>
                <span className="mp-plus" aria-hidden="true" />
              </summary>
              <ol className="demo-v2-agenda-list">
                {AGENDA.map(({ icon: Icon, title, body }) => (
                  <li key={title}>
                    <span className="demo-v2-agenda-ico" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <div>
                      <strong>{title}</strong>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          </aside>
        </div>
      </section>
    </div>
  );
}
