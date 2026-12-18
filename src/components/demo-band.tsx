"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Calendar, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type DemoBandProps = {
  brandName: string;
  whatsappUrl?: string;
};

const springConfig = { stiffness: 220, damping: 28, mass: 0.6 };

export function DemoBandInteractive({ brandName, whatsappUrl }: DemoBandProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(280);
  const mouseY = useMotionValue(150);

  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Cursor-following multi-layered spotlight in Tudy's blue & teal theme
  const cursorSpotlight = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(59, 130, 246, 0.36), rgba(29, 78, 216, 0.18) 42%, transparent 74%)`;
  // Cursor-following fluted glass rib illumination mask
  const ribMask = useMotionTemplate`radial-gradient(320px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 48%, transparent 80%)`;
  // Cursor-following border sheen
  const borderGlow = useMotionTemplate`radial-gradient(380px circle at ${smoothX}px ${smoothY}px, rgba(96, 165, 250, 0.62), rgba(45, 212, 191, 0.24) 45%, transparent 72%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handlePointerEnter() {
    setHovered(true);
  }

  function handlePointerLeave() {
    setHovered(false);
  }

  return (
    <div
      ref={cardRef}
      className="demo-band"
      data-hovered={hovered ? "true" : "false"}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Ambient left-center blue/teal glow */}
      <div className="demo-band-ambient" aria-hidden="true" />

      {/* Base vertical fluted glass ribs */}
      <div className="demo-band-ribs" aria-hidden="true" />

      {/* Cursor-reactive spotlight & illuminated fluted ribs */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="demo-band-spotlight"
            aria-hidden="true"
            style={{
              background: cursorSpotlight,
              opacity: hovered ? 1 : 0,
            }}
          />
          <motion.div
            className="demo-band-ribs-active"
            aria-hidden="true"
            style={{
              WebkitMaskImage: ribMask,
              maskImage: ribMask,
              opacity: hovered ? 1 : 0,
            }}
          />
          <motion.div
            className="demo-band-border-glow"
            aria-hidden="true"
            style={{
              background: borderGlow,
              opacity: hovered ? 1 : 0,
            }}
          />
        </>
      )}

      <div className="demo-band-content">
        <div className="demo-band-eyebrow">
          <span className="demo-band-line" aria-hidden="true" />
          <Sparkles size={12} aria-hidden="true" />
          <span>LET&apos;S CONNECT</span>
          <span className="demo-band-line demo-band-line-right" aria-hidden="true" />
        </div>

        <h2>
          Ready to start your free trial{" "}
          <span className="demo-band-accent">with {brandName}?</span>
        </h2>

        <p>
          Set up your institute in minutes - try QR attendance, tuition fee tracking,
          and dedicated portals with your own batches.
        </p>

        <div className="demo-band-actions">
          <Link
            className="demo-pill demo-pill-primary"
            href="/book-demo"
            data-event="book_demo_click"
          >
            <span className="demo-pill-badge" aria-hidden="true">
              <Calendar size={15} />
            </span>
            <span>Start Free Trial</span>
          </Link>

          {whatsappUrl && (
            <Link
              className="demo-pill demo-pill-secondary"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-event="contact_click"
            >
              <span className="demo-pill-teal-icon" aria-hidden="true">
                <WhatsAppIcon size={16} />
              </span>
              <span>Connect on WhatsApp</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
