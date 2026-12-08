"use client";

import { type KeyboardEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { WorkflowCard } from "@/components/workflow-card";
import {
  portalLinks,
  type RoleKey,
  type TabKey,
  workflowCards,
  type WorkflowCardId,
  workflowScenarios,
} from "@/config/portal-workflows";

interface PathSegment {
  id: string;
  d: string;
  role: RoleKey;
  active: boolean;
}

const tabs: readonly { id: TabKey; label: string }[] = [
  { id: "all", label: "All Connected" },
  { id: "admin", label: "Administrator" },
  { id: "teacher", label: "Teacher" },
  { id: "student", label: "Student" },
];

export function PortalWorkTree() {
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paths, setPaths] = useState<PathSegment[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 1000, height: 500 });

  const diagramRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Partial<Record<WorkflowCardId, HTMLButtonElement | null>>>({});

  const activeScenario = workflowScenarios[scenarioIdx];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const id = window.setInterval(() => {
      setScenarioIdx((i) => (i + 1) % workflowScenarios.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [isPaused, reducedMotion]);

  const computePaths = useCallback(() => {
    const container = diagramRef.current;
    const hub = hubRef.current;
    if (!container || !hub) return;

    const cRect = container.getBoundingClientRect();
    const hRect = hub.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const hubLeftX = hRect.left - cRect.left;
    const hubRightX = hRect.right - cRect.left;
    const hubCenterY = hRect.top - cRect.top + hRect.height / 2;

    const nextPaths: PathSegment[] = [];

    for (const card of workflowCards) {
      const el = cardRefs.current[card.id];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const cardCenterY = r.top - cRect.top + r.height / 2;

      const isSource = activeScenario.sourceId === card.id;
      const isDest = activeScenario.destinationIds.includes(card.id);
      const isTabMatch = activeTab !== "all" && card.role === activeTab;
      const active = activeTab === "all" ? isSource || isDest : isTabMatch || isSource || isDest;

      if (card.column === "left") {
        const x1 = r.right - cRect.left;
        const y1 = cardCenterY;
        const x2 = hubLeftX;
        const y2 = hubCenterY;
        const dx = (x2 - x1) * 0.52;
        nextPaths.push({
          id: `path-${card.id}`,
          d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
          role: card.role,
          active,
        });
      } else {
        const x1 = hubRightX;
        const y1 = hubCenterY;
        const x2 = r.left - cRect.left;
        const y2 = cardCenterY;
        const dx = (x2 - x1) * 0.52;
        nextPaths.push({
          id: `path-${card.id}`,
          d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
          role: card.role,
          active,
        });
      }
    }

    setSvgSize({ width: cRect.width, height: cRect.height });
    setPaths(nextPaths);
  }, [activeScenario, activeTab]);

  useEffect(() => {
    const container = diagramRef.current;
    if (!container) return;
    computePaths();
    const ro = new ResizeObserver(() => computePaths());
    ro.observe(container);
    window.addEventListener("resize", computePaths);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, [computePaths]);

  function handleCardClick(cardId: WorkflowCardId) {
    setIsPaused(true);
    const matchIndex = workflowScenarios.findIndex(
      (s) => s.sourceId === cardId || s.destinationIds.includes(cardId)
    );
    if (matchIndex >= 0) setScenarioIdx(matchIndex);
  }

  function handleTabClick(tab: TabKey) {
    setIsPaused(tab !== "all");
    setActiveTab(tab);
    if (tab === "teacher") setScenarioIdx(1);
    else if (tab === "student") setScenarioIdx(0);
    else if (tab === "admin") setScenarioIdx(2);
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleTabClick(tabs[(index + 1) % tabs.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleTabClick(tabs[(index - 1 + tabs.length) % tabs.length].id);
    }
  }

  const leftCards = useMemo(() => workflowCards.filter((c) => c.column === "left"), []);
  const rightCards = useMemo(() => workflowCards.filter((c) => c.column === "right"), []);

  function getCardState(cardId: WorkflowCardId, role: RoleKey) {
    if (activeScenario.sourceId === cardId) return "source" as const;
    if (activeScenario.destinationIds.includes(cardId)) return "destination" as const;
    if (activeTab === "all") return "dimmed" as const;
    return role === activeTab ? ("highlighted" as const) : ("dimmed" as const);
  }

  return (
    <section className="section wt-section" aria-labelledby="wt-heading">
      <div className="shell">
        <div className="wt-header">
          <p className="eyebrow"><span />INTERACTIVE PRODUCT DEMO</p>
          <h2 id="wt-heading">How Tudy connects your institute</h2>
          <p>
            See how administrators, teachers, and students work together, from enrolment and attendance to learning
            materials and payments.
          </p>

          <div className="wt-toggle" role="tablist" aria-label="Tudy portal">
            {tabs.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  className={"wt-toggle-btn" + (isSelected ? " is-active" : "")}
                  onClick={() => handleTabClick(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="wt-tab-pill"
                      className="wt-toggle-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={diagramRef} className="wt-diagram">
          <svg
            className="wt-svg-dynamic"
            width={svgSize.width}
            height={svgSize.height}
            viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
            fill="none"
            aria-hidden="true"
          >
            {paths.map((seg) => (
              <g key={seg.id}>
                <path
                  d={seg.d}
                  className={`wf-svg-path wf-path-${seg.role}${seg.active ? " is-active" : ""}`}
                />
                {seg.active && !reducedMotion && (
                  <circle r="5" className={`wf-svg-dot wf-dot-${seg.role}`}>
                    <animateMotion dur="2.1s" repeatCount="indefinite" path={seg.d} />
                  </circle>
                )}
              </g>
            ))}
          </svg>

          <div className="wt-col wt-col-admin">
            <div className="wt-col-heading is-admin">Administrator</div>
            {leftCards.map((card) => (
              <WorkflowCard
                key={card.id}
                ref={(el) => {
                  cardRefs.current[card.id] = el;
                }}
                card={card}
                state={getCardState(card.id, card.role)}
                resultBadge={activeScenario.resultCardId === card.id ? activeScenario.resultBadge : undefined}
                onSelect={() => handleCardClick(card.id)}
              />
            ))}
          </div>

          <div className="wt-col-hub">
            <div ref={hubRef} className="wt-center-hub">
              <div className="wt-hub-brand">
                <Image src="/icon.svg" alt="" width={34} height={34} />
                <div>
                  <strong>Tudy Workspace</strong>
                  <span className="wt-hub-live"><i aria-hidden="true" /> Connected</span>
                </div>
              </div>
              <div className="wt-hub-status-box" role="status" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeScenario.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeScenario.hubStatus}
                  </motion.span>
                </AnimatePresence>
              </div>
              <small className="wt-hub-note">Click any card to trace</small>
            </div>
          </div>

          <div className="wt-col wt-col-right-stack">
            <div className="wt-col-heading is-teacher">Teacher &amp; Student</div>
            {rightCards.map((card) => (
              <WorkflowCard
                key={card.id}
                ref={(el) => {
                  cardRefs.current[card.id] = el;
                }}
                card={card}
                state={getCardState(card.id, card.role)}
                resultBadge={activeScenario.resultCardId === card.id ? activeScenario.resultBadge : undefined}
                onSelect={() => handleCardClick(card.id)}
              />
            ))}
          </div>
        </div>

        <div className="wt-bottom-cta">
          <div>
            <h3>Explore Tudy&apos;s portals</h3>
            <p>See the dedicated tools built for administrators, teachers, and students.</p>
          </div>
          <div className="wt-cta-buttons">
            {portalLinks.map(({ label, href, role }) => (
              <Link key={href} href={href} className={`button small wt-cta-btn wt-cta-${role}`}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
