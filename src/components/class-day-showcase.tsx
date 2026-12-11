"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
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
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setActive((s) => (s + 1) % steps.length), 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const screen = screenRef.current;
    if (!stage || !screen) return;

    function fitScreen() {
      if (!stage || !screen || !screen.offsetHeight) return;
      const scale = Math.min(1, stage.clientHeight / screen.offsetHeight);
      screen.style.setProperty("--classday-screen-scale", String(scale));
    }

    const observer = new ResizeObserver(fitScreen);
    observer.observe(stage);
    observer.observe(screen);
    fitScreen();
    return () => observer.disconnect();
  }, []);

  const current = steps[active];
  const ActiveScreen = current.Screen;

  // Order slots so the active step sits in the center spotlight and items rotate bottom-to-top
  const orderedSlots = [-1, 0, 1, 2].map((offset) => {
    const stepIndex = (active + offset + steps.length) % steps.length;
    return { step: steps[stepIndex], stepIndex, offset };
  });

  return (
    <section className="walkthrough-sticky-wrap classday-auto-wrap" id="class-day" aria-labelledby="class-day-heading">
      <div className="shell classday-3col">
        {/* Left: Copy & CTA */}
        <div className="bill9-left">
          <p className="eyebrow" style={{ color: "#93c5fd" }}><span />CLASS DAY WORKFLOW</p>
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
          <Image
            className="classday-qr-mascot"
            src="/images/tudy-qr-mascot.webp"
            alt=""
            width={600}
            height={647}
            sizes="(max-width: 880px) 155px, 260px"
          />
        </div>

        {/* Center: Live Code-Recreated Screen */}
        <div className="bill9-right" ref={stageRef}>
          <span className="bill9-watermark" aria-hidden="true">{current.watermark}</span>
          <div className="classday-screen-fit" ref={screenRef}>
            <AnimatePresence mode="wait">
              <ActiveScreen key={current.id} />
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Bottom-to-Top Auto-Scrolling Step Wheel (Active Clear, Others Blurred) */}
        <fieldset className="cd-wheel" aria-label="Class day workflow">
          <legend className="sr-only">Class day workflow</legend>
          <div className="cd-wheel-track">
            {orderedSlots.map(({ step, stepIndex, offset }) => {
              const isClear = offset === 0;
              return (
                <motion.label
                  key={step.id}
                  layout
                  initial={{ opacity: 0, y: 26 }}
                  animate={{
                    opacity: isClear ? 1 : 0.4,
                    y: 0,
                    scale: isClear ? 1.04 : 0.94,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={"cd-wheel-item" + (isClear ? " is-clear" : " is-blurred")}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="Class day workflow"
                    checked={active === stepIndex}
                    onChange={() => setActive(stepIndex)}
                  />
                  <span className="cd-wheel-dot" aria-hidden="true" />
                  <span className="cd-wheel-label">{step.tab}</span>
                </motion.label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </section>
  );
}
