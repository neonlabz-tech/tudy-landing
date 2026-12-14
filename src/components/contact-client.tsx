"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  CalendarCheck,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type Channel = {
  href: string;
  label: string;
  event: string;
  kind: "email" | "phone" | "whatsapp" | "booking";
};

const ease = [0.22, 1, 0.36, 1] as const;

type Variant = "contact" | "demo";

const copyByVariant = {
  contact: {
    pill: "Typically replies within 1 business day",
    headingLead: "Let\u2019s talk about",
    headingAccent: "your institute",
    intro:
      "Have a question about Tudy, packages, or getting started? Send us a note and we\u2019ll help you map out the right setup.",
    cardKicker: "Direct message",
    cardTitle: "Send us a note",
    cardBody:
      "Tell us what you\u2019d like to simplify—attendance, fees, or batch scheduling.",
    heroTag: "Tudy Support",
    heroTitle: "Friendly guidance, zero pressure",
    heroBody:
      "Whether you run a single batch or a multi-branch institute, we\u2019ll help you see how Tudy fits.",
    stepsKicker: "What happens next",
    steps: [
      {
        title: "Share your setup",
        body: "Tell us your batch sizes, subjects, or any specific workflow questions.",
        icon: MessageSquare,
      },
      {
        title: "We review your needs",
        body: "Our team maps out the right package and portal setup for your institute.",
        icon: Sparkles,
      },
      {
        title: "Quick reply or walkthrough",
        body: "Get a direct answer by email/WhatsApp or schedule a live class-day demo.",
        icon: CalendarCheck,
      },
    ],
    privacy:
      "Please leave student names, payment receipts, and private records out of your message.",
  },
  demo: {
    pill: "Live 20-minute walkthrough",
    headingLead: "See Tudy run on",
    headingAccent: "your class day",
    intro:
      "Request a guided walkthrough focused on how your institute handles classes, QR attendance, and tuition fees.",
    cardKicker: "Book a walkthrough",
    cardTitle: "Schedule your demo",
    cardBody:
      "Share your batch count and the workflows you want to see—we\u2019ll tailor the session to your setup.",
    heroTag: "Live Demo",
    heroTitle: "Tailored to your timetable",
    heroBody:
      "Walk through Admin, Teacher, and Student portals using a real Sri Lankan tuition workflow.",
    stepsKicker: "What to bring to your demo",
    steps: [
      {
        title: "Class structure",
        body: "How many subjects, batches, and teachers you manage each week.",
        icon: MessageSquare,
      },
      {
        title: "Attendance and fees",
        body: "Who checks in students, when fees are due, and who records payments.",
        icon: Sparkles,
      },
      {
        title: "Portal access",
        body: "Which tasks teachers and students need to handle on their own.",
        icon: CalendarCheck,
      },
    ],
    privacy:
      "No live student data needed—we walk through with sample Sri Lankan class records.",
  },
} as const;

function channelIcon(kind: Channel["kind"]) {
  switch (kind) {
    case "email":
      return <Mail size={16} aria-hidden="true" />;
    case "phone":
      return <Phone size={16} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle size={16} aria-hidden="true" />;
    case "booking":
      return <CalendarCheck size={16} aria-hidden="true" />;
  }
}

export function ContactExperienceClient({
  channels,
  formSlot,
  variant = "contact",
}: {
  channels: Channel[];
  formSlot: ReactNode;
  variant?: Variant;
}) {
  const copy = copyByVariant[variant];
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(240);
  const mouseY = useMotionValue(180);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 28, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 28, mass: 0.6 });
  const cardSpotlight = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(59, 130, 246, 0.09), rgba(20, 184, 166, 0.04) 45%, transparent 72%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <div className="contact-v2-shell">
      {/* Animated header */}
      <motion.header
        className="contact-v2-intro"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="contact-v2-intro-row">
          <div>
            <h1>
              {copy.headingLead}{" "}
              <span className="contact-v2-accent">{copy.headingAccent}</span>
            </h1>
            <p>{copy.intro}</p>
          </div>
          <div className="contact-v2-mobile-bot" aria-hidden="true">
            <Image
              src="/images/tudy-contact-bot.webp"
              alt=""
              width={640}
              height={761}
              sizes="64px"
            />
          </div>
        </div>
      </motion.header>

      {/* Main 2-column grid */}
      <div className="contact-v2-grid">
        {/* Left: Form Card */}
        <motion.div
          ref={cardRef}
          className="contact-v2-form-card"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          onPointerMove={handlePointerMove}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          {!prefersReducedMotion && (
            <motion.div
              className="contact-v2-card-glow"
              aria-hidden="true"
              style={{ background: cardSpotlight, opacity: hovered ? 1 : 0 }}
            />
          )}

          <div className="contact-v2-card-head">
            <span className="contact-v2-kicker">{copy.cardKicker}</span>
            <h2>{copy.cardTitle}</h2>
            <p>{copy.cardBody}</p>
          </div>

          <div className="contact-v2-form-body">{formSlot}</div>
        </motion.div>

        {/* Right: Mascot + Channels + Next Steps */}
        <div className="contact-v2-side">
          <motion.div
            className="contact-v2-hero-card"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease }}
          >
            <div className="contact-v2-hero-ribs" aria-hidden="true" />
            <div className="contact-v2-hero-inner">
              <div className="contact-v2-hero-copy">
                <span className="contact-v2-hero-tag">{copy.heroTag}</span>
                <h2>{copy.heroTitle}</h2>
                <p>{copy.heroBody}</p>
              </div>

              <motion.div
                className="contact-v2-mascot-wrap"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <Image
                  className="contact-v2-mascot"
                  src="/images/tudy-contact-bot.webp"
                  alt=""
                  width={640}
                  height={761}
                  sizes="(max-width: 860px) 130px, 170px"
                />
              </motion.div>
            </div>

            {channels.length > 0 && (
              <nav
                className="contact-v2-channels"
                aria-label="Other ways to contact Tudy"
              >
                {channels.map(({ href, label, event, kind }) => (
                  <a
                    key={href}
                    href={href}
                    data-event={event}
                    target={kind === "whatsapp" ? "_blank" : undefined}
                    rel={kind === "whatsapp" ? "noopener noreferrer" : undefined}
                    className="contact-v2-channel-link"
                  >
                    <span className="contact-v2-channel-ico">
                      {channelIcon(kind)}
                    </span>
                    <span>{label}</span>
                  </a>
                ))}
              </nav>
            )}
          </motion.div>

          <details className="contact-v2-mobile-steps">
            <summary>
              <span>{copy.stepsKicker}</span>
              <span className="mp-plus" aria-hidden="true" />
            </summary>
            <ol className="contact-v2-steps">
              {copy.steps.map(({ title, body, icon: Icon }) => (
                <li key={title}>
                  <span className="contact-v2-step-icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </details>

          <motion.div
            className="contact-v2-steps-card"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease }}
          >
            <span className="contact-v2-kicker">{copy.stepsKicker}</span>
            <ol className="contact-v2-steps">
              {copy.steps.map(({ title, body, icon: Icon }, i) => (
                <motion.li
                  key={title}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease }}
                >
                  <span className="contact-v2-step-icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
