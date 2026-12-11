"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  AdminPortalDashboard,
  MobilePhoneDashboard,
  StudentPortalDashboard,
  TeacherPortalDashboard,
} from "@/components/hero-dashboards";

const slides = [
  { id: "admin", Component: AdminPortalDashboard },
  { id: "teacher", Component: TeacherPortalDashboard },
  { id: "student", Component: StudentPortalDashboard },
] as const;

const particles = Array.from({length: 18}, (_, index) => ({
  top: `${8 + ((index * 19) % 85)}%`,
  left: `${((index * 11) % 24) - 12}px`,
  animationDelay: `${(index % 6) * 55}ms`,
}));

export function DashboardPreview() {
  const [{ active, previous }, setPreview] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null });
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setPreview(({ active }) => ({ active: (active + 1) % slides.length, previous: active }));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);
  const ActivePortal = slides[active].Component;
  const PreviousPortal = previous !== null && !reducedMotion ? slides[previous].Component : null;

  return (
    <motion.figure
      className="dashboard-figure hero-laptop-figure"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-devices-stage">
        {/* 3D Laptop Angled Lightly Right */}
        <div className="laptop-3d-wrap">
          <div className="laptop-image-frame">
            <div className="laptop-screen">
              {PreviousPortal && <div className="laptop-portal-layer"><PreviousPortal /></div>}
              <div
                key={slides[active].id}
                className={PreviousPortal ? "laptop-portal-reveal" : "laptop-portal-current"}
                onAnimationEnd={(event) => {
                  if (event.target === event.currentTarget && event.animationName === "laptop-reveal") {
                    setPreview((current) => ({ ...current, previous: null }));
                  }
                }}
              >
                <div className="laptop-portal-layer laptop-portal-incoming"><ActivePortal /></div>
                {PreviousPortal && <div className="laptop-reveal-front" aria-hidden="true">
                  {particles.map((style, index) => <span key={index} style={style} />)}
                </div>}
              </div>
            </div>
            <Image
              className="laptop-reading-sticker"
              src="/images/tudy-reading-3d.webp"
              alt=""
              width={360}
              height={652}
              sizes="(max-width: 880px) 19vw, 150px"
            />
          </div>
        </div>

        {/* Standing Code-Recreated Mobile Phone Next to Laptop */}
        <motion.div
          className="hero-phone-stand"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="phone-image-frame">
            <div className="phone-screen">
              <MobilePhoneDashboard />
            </div>
          </div>
        </motion.div>
      </div>

    </motion.figure>
  );
}
