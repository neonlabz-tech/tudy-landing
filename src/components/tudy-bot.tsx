"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Send, Sparkles, X } from "lucide-react";
import { faqs, features } from "@/content/content";
import { annualDiscount, lkr, plans } from "@/config/pricing";

interface Message {
  id: string;
  role: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
}

interface KnowledgeItem {
  keywords: string[];
  answer: string;
  link?: { label: string; href: string };
}

const KNOWLEDGE: KnowledgeItem[] = [
  {
    keywords: ["hi", "hello", "hey", "ayubowan", "vanakkam", "help", "start"],
    answer:
      "Hello! I'm Tudy Bot. Ask me about QR attendance, tuition fees, Student/Teacher/Admin portals, pricing in LKR, or booking a demo.",
  },
  {
    keywords: ["price", "pricing", "cost", "lkr", "plan", "package", "monthly", "annual", "discount", "starter", "growth", "professional", "enterprise"],
    answer: `Tudy offers 4 packages in LKR: Starter (${lkr(plans[0].monthly!)}/mo, up to 100 students), Growth (${lkr(plans[1].monthly!)}/mo, up to 300 students, most popular), Professional (${lkr(plans[2].monthly!)}/mo, up to 1,000 students), and custom Enterprise. Annual billing saves ${annualDiscount}%.`,
    link: { label: "Compare all packages", href: "/pricing" },
  },
  {
    keywords: ["demo", "book", "try", "trial", "contact", "sales", "call"],
    answer:
      "You can book a personalised walkthrough on our demo page. Just share your institute name, location, and approximate student count.",
    link: { label: "Book a demo", href: "/book-demo" },
  },
  {
    keywords: ["qr", "scan", "scanner", "attendance", "check in", "card"],
    answer:
      "Each student gets a QR card. Staff scan it in the administrator portal at class entrance to mark attendance automatically and review attendance history by batch.",
    link: { label: "Explore QR attendance", href: "/features/qr-attendance" },
  },
  {
    keywords: ["fee", "fees", "payment", "payments", "receipt", "pdf", "invoice", "unpaid", "outstanding", "balance"],
    answer:
      "Tudy tracks tuition payments, pending balances, and payment history per student, and generates PDF receipts in one place.",
    link: { label: "Explore fee management", href: "/features/fee-management" },
  },
  {
    keywords: ["portal", "portals", "admin", "administrator", "teacher", "student", "role"],
    answer:
      "Tudy includes three dedicated portals in one workspace: Administrator (full institute, fees & finance), Teacher (assigned batches, attendance & notices), and Student (enrolled modules, QR card & payment history).",
  },
  {
    keywords: ["finance", "income", "expense", "expenses", "salary", "salaries", "analytics", "report"],
    answer:
      "Administrators can record institute income, expenses, and teacher payouts alongside tuition fees, and review trends in Analytics.",
    link: { label: "Explore financial management", href: "/features/financial-management" },
  },
  ...features.map((f) => ({
    keywords: [
      f.name.toLowerCase(),
      f.slug.replace(/-/g, " "),
      ...f.question.toLowerCase().replace(/[?.,]/g, "").split(/\s+/).filter((w) => w.length > 3),
    ],
    answer: f.answer,
    link: { label: `Learn about ${f.name}`, href: `/features/${f.slug}` },
  })),
  ...faqs.map((item) => ({
    keywords: item.question
      .toLowerCase()
      .replace(/[?.,]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3),
    answer: item.answer,
  })),
];

const INITIAL_CHIPS = [
  "How does QR attendance work?",
  "What are the pricing plans?",
  "How can I book a demonstration?",
];

const RELATED_CHIPS: { match: string[]; questions: string[] }[] = [
  {
    match: ["qr", "scan", "attendance", "check in", "card"],
    questions: [
      "Can I track unpaid tuition fees?",
      "What portals are included?",
      "How can I book a demonstration?",
    ],
  },
  {
    match: ["fee", "fees", "payment", "receipt", "pdf", "unpaid", "finance", "income", "expense"],
    questions: [
      "How does QR attendance work?",
      "What are the pricing plans?",
      "Can I track institute income and expenses?",
    ],
  },
  {
    match: ["price", "pricing", "cost", "lkr", "plan", "package", "monthly", "annual", "discount"],
    questions: [
      "Do you offer an annual discount?",
      "How many students can each plan hold?",
      "How can I book a demonstration?",
    ],
  },
  {
    match: ["portal", "portals", "teacher", "student", "admin", "classes"],
    questions: [
      "Can teachers see their assigned classes?",
      "How does QR attendance work?",
      "What are the pricing plans?",
    ],
  },
  {
    match: ["demo", "book", "try", "contact", "sales", "call"],
    questions: [
      "What are the pricing plans?",
      "What portals are included?",
      "How does QR attendance work?",
    ],
  },
];

function getRelatedChips(rawInput: string): string[] {
  const input = rawInput.toLowerCase().trim();
  const group = RELATED_CHIPS.find((g) => g.match.some((kw) => input.includes(kw)));
  const candidates = group ? group.questions : INITIAL_CHIPS;
  return candidates.filter((q) => q.toLowerCase() !== input).slice(0, 3);
}

function findBotReply(rawInput: string): { text: string; link?: { label: string; href: string } } {
  const input = rawInput.toLowerCase().trim();
  const words = input.replace(/[?.,!]/g, "").split(/\s+/).filter(Boolean);

  let bestScore = 0;
  let bestMatch: KnowledgeItem | null = null;

  for (const item of KNOWLEDGE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (input.includes(kw)) {
        score += kw.includes(" ") ? 4 : 2;
      } else if (words.some((w) => w.length > 2 && kw.includes(w))) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && bestScore >= 2) {
    return { text: bestMatch.answer, link: bestMatch.link };
  }

  return {
    text: "I didn't find an exact match for that. Try one of the main questions below, or reach out to our team.",
    link: { label: "Contact us", href: "/contact" },
  };
}

/** Full-body standing robot mascot inspired by the graduation-cap sticker. */
function TudyBotMascot({
  size = 84,
  animated = false,
  thinking = false,
}: {
  size?: number;
  animated?: boolean;
  thinking?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`tudy-mascot${animated ? " is-animated" : ""}${thinking ? " is-thinking" : ""}`}
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse className="tudy-mascot-shadow" cx="32" cy="68" rx="15" ry="3" fill="rgba(15, 31, 75, 0.18)" />

      <g className="tudy-mascot-body">
        {/* Graduation cap */}
        <path d="M32 4L10 13L32 21L54 13L32 4Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M19 17V23C19 25.5 24.8 28 32 28C39.2 28 45 25.5 45 23V17" fill="#334155" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
        {/* Cap tassel */}
        <g className="tudy-mascot-tassel">
          <path d="M51 14V23" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
          <circle cx="51" cy="24.5" r="2" fill="#4ade80" stroke="#0f172a" strokeWidth="1.2" />
        </g>

        {/* Robot head */}
        <rect x="14" y="19" width="36" height="23" rx="11" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
        {/* Side ear pods */}
        <rect x="10" y="27" width="4" height="8" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="50" y="27" width="4" height="8" rx="2" fill="#64748b" stroke="#0f172a" strokeWidth="1.5" />

        {/* Dark visor */}
        <rect x="18" y="23" width="28" height="15" rx="7" fill="#1e293b" />
        {/* Blinking glowing green eyes & smile */}
        <g className="tudy-mascot-eyes">
          <circle cx="26.5" cy="30" r="2.6" fill="#a3e635" />
          <circle cx="37.5" cy="30" r="2.6" fill="#a3e635" />
        </g>
        <path d="M29 34.2C30.3 35.8 33.7 35.8 35 34.2" stroke="#ecfccb" strokeWidth="1.8" strokeLinecap="round" />

        {/* Torso */}
        <rect x="20" y="42" width="24" height="15" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
        {/* Book held in front */}
        <rect x="21" y="44" width="15" height="11" rx="2.5" fill="#1e293b" stroke="#0f172a" strokeWidth="1.8" />
        <path d="M23 46.5H34" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" />
        {/* Left arm holding book */}
        <path d="M16 45C15 49 18 52 21 51" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" fill="#ffffff" />

        {/* Waving hand pivots at the wrist. */}
        <path d="M43 46L51 44Q55 42 56 37" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M43 46L51 44Q55 42 56 37" stroke="#cbd5e1" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
        <g className="tudy-mascot-wave-arm">
          <path d="M54.5 37.5 51 33.6C49.9 32.4 51.4 31 52.5 32L54.2 33.5 53.4 27.9C53.2 26.5 55 26.2 55.3 27.6L56 31 55.9 25.8C55.9 24.4 57.8 24.4 57.8 25.8L58 31 58.6 26.8C58.8 25.5 60.6 25.7 60.4 27L60 31.5 61.2 29C61.8 27.9 63.2 28.5 62.8 29.8L61.7 34.6C61.2 36.5 59.7 38 57.7 38.3Z" fill="#fff" stroke="#0f172a" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M55.2 33.7Q57.6 32.7 59.1 34.5" stroke="#94a3b8" strokeWidth=".85" strokeLinecap="round" />
        </g>

        {/* Standing legs & feet */}
        <rect x="23" y="57" width="5" height="6" rx="2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.8" />
        <rect x="36" y="57" width="5" height="6" rx="2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.8" />
        <rect x="21" y="62" width="9" height="4.5" rx="2.2" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
        <rect x="34" y="62" width="9" height="4.5" rx="2.2" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export function TudyBot() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [formFocused, setFormFocused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [input, setInput] = useState("");
  const [chips, setChips] = useState<string[]>(INITIAL_CHIPS);
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hi! I'm Tudy Bot. Pick a main question below or type a keyword (like QR, fees, portals, or pricing).",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 880px)");
    const sync = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) {
        setFormFocused(false);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    let clearTimer = 0;
    const isFormField = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      Boolean(el.closest("input, textarea, select")) &&
      !el.closest(".tudy-bot-root");

    const onFocusIn = (e: FocusEvent) => {
      window.clearTimeout(clearTimer);
      if (isFormField(e.target)) setFormFocused(true);
    };
    const onFocusOut = () => {
      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => {
        if (!isFormField(document.activeElement)) setFormFocused(false);
      }, 120);
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.clearTimeout(clearTimer);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [isMobile]);

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root || open) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function syncPosition() {
      if (!video || !root) return;
      const time = video.currentTime;
      const progress = Math.max(0, Math.min(time / 1.2, 1, (4.45 - time) / 1.2));
      root.style.setProperty("--tudy-walk-progress", String(progress));
      root.dataset.greeting = time >= 1.2 && time < 3 ? "hi" : "ask";
      frame = window.requestAnimationFrame(syncPosition);
    }

    function updatePlayback() {
      if (!video || !root) return;
      window.cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        video.pause();
        return;
      }
      void video.play().catch(() => undefined);
      frame = window.requestAnimationFrame(syncPosition);
    }

    updatePlayback();
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      reducedMotion.removeEventListener("change", updatePlayback);
      window.cancelAnimationFrame(frame);
      video.pause();
    };
  }, [open, isMobile]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const reply = findBotReply(trimmed);
    const id = (nextIdRef.current += 1);
    setMessages((prev) => [...prev, { id: `u-${id}`, role: "user", text: trimmed }]);
    setInput("");
    setChips(getRelatedChips(trimmed));
    setThinking(true);

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `b-${id}`, role: "bot", text: reply.text, link: reply.link },
      ]);
      setThinking(false);
    }, 280);
  };

  const rootClass = [
    "tudy-bot-root",
    "tudy-video-launcher",
    isMobile && formFocused && !open ? "is-form-minimized" : "",
    open ? "is-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} className={rootClass}>
      {open && (
        <div
          className="tudy-bot-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
      {open && (
        <section className="tudy-bot-panel" aria-label="Tudy Q&A assistant">
          <div className="tudy-bot-sheet-handle" aria-hidden="true" />
          <header className="tudy-bot-head">
            <div className="tudy-bot-title">
              <div className="tudy-bot-avatar">
                <TudyBotMascot size={34} thinking={thinking} />
              </div>
              <div>
                <strong>Tudy Assistant</strong>
                <small><Sparkles size={11} aria-hidden /> Instant FAQ &amp; keyword answers</small>
              </div>
            </div>
            <button
              type="button"
              className="tudy-bot-close"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <X size={18} />
            </button>
          </header>

          <div className="tudy-bot-messages" ref={listRef}>
            {messages.map((m) => (
              <div key={m.id} className={`tudy-bot-msg is-${m.role}`}>
                <p>{m.text}</p>
                {m.link && (
                  <Link href={m.link.href} className="tudy-bot-link" onClick={() => setOpen(false)}>
                    {m.link.label} →
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="tudy-bot-chips" aria-label="Suggested questions">
            {chips.map((q) => (
              <button key={q} type="button" onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>

          <form
            className="tudy-bot-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about QR, fees, plans..."
              aria-label="Ask a question"
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}>
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="tudy-bot-standing"
        onClick={() => {
          if (!open) videoRef.current?.pause();
          setOpen((value) => !value);
        }}
        aria-expanded={open}
        aria-label={open ? "Close Tudy Bot" : "Ask Tudy Bot"}
      >
        {!open && (
          <span className="tudy-bot-hi-bubble" aria-hidden="true">
            <span className="tudy-bot-greeting">Hi!</span>
            <span className="tudy-bot-invitation">Ask me</span>
          </span>
        )}
        <span className="tudy-bot-mobile-mascot" aria-hidden="true" />
        <span className="tudy-bot-visual" aria-hidden="true">
          <Image src="/tudy-standing.webp" alt="" width={64} height={80} unoptimized />
          <video ref={videoRef} muted playsInline loop preload="none" width={64} height={80}
            onPlaying={(event) => { event.currentTarget.dataset.playing = "true"; }}
            onPause={(event) => { delete event.currentTarget.dataset.playing; }}
            onError={(event) => { delete event.currentTarget.dataset.playing; }}
          >
            <source src="/tudy-walk-loop.webm" type="video/webm" />
          </video>
        </span>
      </button>
    </div>
  );
}
