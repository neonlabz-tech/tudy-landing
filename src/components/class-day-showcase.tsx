"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import {
  AttendanceRecordsScreen,
  ScannerIdleScreen,
  StudentQrCardScreen,
  StudentVerifiedScreen,
} from "@/components/class-day-screens";

const steps = [
  {
    id: "scanner",
    tab: "Scanner",
    watermark: "Scan.",
    heading: "Start the front-desk scanner.",
    description: "Open the administrator QR scanner before class begins. Camera is ready in one click.",
    Screen: ScannerIdleScreen,
  },
  {
    id: "qr-card",
    tab: "Scan QR card",
    watermark: "Card.",
    heading: "QR card ready to scan",
    description: "Scan the student's Tudy card at the front desk to identify their ID and batch instantly.",
    Screen: StudentQrCardScreen,
  },
  {
    id: "verify-fees",
    tab: "Verify & fees",
    watermark: "Verify.",
    heading: "Attendance recorded",
    description: "Review verified batch modules and pending LKR tuition balances, then mark present.",
    Screen: StudentVerifiedScreen,
  },
  {
    id: "records",
    tab: "Records",
    watermark: "Filed.",
    heading: "Fee record open",
    description: "Every check-in is logged into your attendance table with source, batch and exportable status.",
    Screen: AttendanceRecordsScreen,
  },
] as const;

export function ClassDayShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest <= 0.02 || latest >= 0.98) return;
    const next = Math.min(steps.length - 1, Math.floor(latest * steps.length));
    setActive((prev) => (prev !== next ? next : prev));
  });

  const current = steps[active];
  const ActiveScreen = current.Screen;

  return (
    <section ref={sectionRef} className="walkthrough-sticky-wrap" id="class-day" aria-labelledby="class-day-heading">
      <div className="walkthrough-sticky">
        <div className="shell bill9-grid">
          <div className="bill9-left">
            <p className="eyebrow" style={{ color: "#a5a0ff" }}><span />CLASS DAY WORKFLOW</p>
            <h2 id="class-day-heading">Follow one student through a class day</h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="bill9-step-copy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3>{current.heading}</h3>
                <p>{current.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="bill9-actions">
              <Link className="button primary small" href="/features/qr-attendance">Explore QR attendance</Link>
            </div>

            <fieldset className="bill9-progress-bar">
              <legend className="sr-only">Class day workflow</legend>
              {steps.map(({ id, tab }, index) => {
                const isActive = active === index;
                const isDone = index < active;
                return (
                  <label key={id} className={"bill9-tab" + (isActive ? " is-active" : isDone ? " is-done" : "")}>
                    <input
                      className="sr-only"
                      type="radio"
                      name="Class day workflow"
                      checked={isActive}
                      onChange={() => setActive(index)}
                    />
                    <span className="bill9-tab-label">{tab}</span>
                    <span className="bill9-tab-track" aria-hidden="true">
                      <span className="bill9-tab-fill" />
                    </span>
                  </label>
                );
              })}
            </fieldset>
          </div>

          <div className="bill9-right">
            <span className="bill9-watermark" aria-hidden="true">{current.watermark}</span>
            <AnimatePresence mode="wait">
              <ActiveScreen key={current.id} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
