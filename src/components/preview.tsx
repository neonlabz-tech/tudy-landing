"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AdminPortalDashboard,
  StudentPortalDashboard,
  TeacherPortalDashboard,
} from "@/components/hero-dashboards";

const PORTALS = [
  { id: "admin", label: "Admin Portal", Component: AdminPortalDashboard },
  { id: "teacher", label: "Teacher Portal", Component: TeacherPortalDashboard },
  { id: "student", label: "Student Portal", Component: StudentPortalDashboard },
] as const;

const SIDEBAR_COLORS = ["#0f2357", "#16337d", "#1b3e96", "#60a5fa", "#93c5fd"];
const MAIN_COLORS = ["#ffffff", "#e2e8f0", "#1d4ed8", "#132a63", "#38bdf8", "#0f172a"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

const WIPE_DURATION_MS = 1200;
const HOLD_DURATION_MS = 2400;

export function DashboardPreview() {
  const [activeIndex, setActiveIndex] = useState(0); // Default: Admin Portal
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const outgoingRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);

  const triggerTransition = useCallback((nextIndex: number) => {
    const current = activeIndexRef.current;
    if (nextIndex === current || isTransitioningRef.current) return;

    isTransitioningRef.current = true;
    activeIndexRef.current = nextIndex;
    setOutgoingIndex(current);
    setActiveIndex(nextIndex);
  }, []);

  // Run the left-to-right mask wipe + particle burst whenever outgoingIndex is set
  useEffect(() => {
    if (outgoingIndex === null) return;

    const stage = stageRef.current;
    const outgoingEl = outgoingRef.current;
    const canvas = canvasRef.current;
    if (!stage || !outgoingEl || !canvas) {
      isTransitioningRef.current = false;
      setOutgoingIndex(null);
      return;
    }

    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      isTransitioningRef.current = false;
      setOutgoingIndex(null);
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles: Particle[] = [];
    let rafId: number | null = null;
    let startTime: number | null = null;
    let lastTime = 0;

    // Ensure outgoing layer starts fully visible
    outgoingEl.style.maskImage = "linear-gradient(to right, black 0%, black 100%)";
    outgoingEl.style.webkitMaskImage = "linear-gradient(to right, black 0%, black 100%)";

    const tick = (now: number) => {
      if (startTime === null) {
        startTime = now;
        lastTime = now;
      }
      const elapsed = now - startTime;
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      const rawP = Math.min(elapsed / WIPE_DURATION_MS, 1);
      const p = rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;

      const maskPct = p * 108;
      const startPct = Math.max(0, maskPct - 7);
      const endPct = Math.min(100, maskPct + 1);
      const mask = `linear-gradient(to right, transparent ${startPct}%, black ${endPct}%)`;
      outgoingEl.style.maskImage = mask;
      outgoingEl.style.webkitMaskImage = mask;

      if (rawP < 1) {
        const frontX = p * width;
        const spawnCount = 46;
        for (let i = 0; i < spawnCount; i++) {
          const px = frontX + (Math.random() - 0.5) * 18;
          const py = Math.random() * height;
          const palette = px < 114 ? SIDEBAR_COLORS : MAIN_COLORS;
          particles.push({
            x: px,
            y: py,
            vx: 0.5 + Math.random() * 2.1,
            vy: (Math.random() - 0.52) * 1.5,
            size: 1.2 + Math.random() * 1.8, // very small particles
            alpha: 0.85 + Math.random() * 0.15,
            decay: 0.018 + Math.random() * 0.022,
            color: palette[Math.floor(Math.random() * palette.length)],
          });
        }
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.alpha -= pt.decay * dt;

        if (pt.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = pt.alpha;
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      if (rawP < 1 || particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        isTransitioningRef.current = false;
        setOutgoingIndex(null);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
      isTransitioningRef.current = false;
    };
  }, [outgoingIndex]);

  // Auto-loop through Admin -> Teacher -> Student -> Admin
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      const next = (activeIndexRef.current + 1) % PORTALS.length;
      triggerTransition(next);
    }, HOLD_DURATION_MS + WIPE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, triggerTransition]);

  const ActiveComponent = PORTALS[activeIndex].Component;
  const OutgoingComponent = outgoingIndex !== null ? PORTALS[outgoingIndex].Component : null;

  return (
    <figure
      className="dashboard-figure hero-stack-figure"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="hero-portal-stage"
        data-portal={PORTALS[activeIndex].id}
        ref={stageRef}
      >
        <div className="hero-portal-sizer" aria-hidden="true">
          <AdminPortalDashboard />
        </div>

        <div className="hero-portal-layer is-incoming">
          <ActiveComponent />
        </div>

        {OutgoingComponent && (
          <div ref={outgoingRef} className="hero-portal-layer is-outgoing">
            <OutgoingComponent />
          </div>
        )}

        <canvas ref={canvasRef} className="hero-particle-canvas" aria-hidden="true" />
      </div>

      <div className="hero-slide-dots" role="tablist" aria-label="Portal slides">
        {PORTALS.map(({ id, label }, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={label}
              className={`hero-slide-dot${active ? " is-active" : ""}`}
              onClick={() => triggerTransition(index)}
            />
          );
        })}
      </div>
    </figure>
  );
}
