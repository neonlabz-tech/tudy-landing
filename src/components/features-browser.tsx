"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BarChart3, Bell, CalendarDays, GraduationCap, Layers3, QrCode, Users, UserRound, WalletCards } from "lucide-react";
import { features } from "@/content/content";

const icons = {
  "student-management": Users,
  "teacher-management": UserRound,
  "qr-attendance": QrCode,
  "fee-management": WalletCards,
  "class-scheduling": CalendarDays,
  "module-management": Layers3,
  "student-portal": GraduationCap,
  "teacher-portal": UserRound,
  "financial-management": WalletCards,
  analytics: BarChart3,
  "notices-and-notifications": Bell,
};

const categories = [
  { id: "all", label: "All modules" },
  { id: "operations", label: "Classes & attendance", slugs: ["student-management", "teacher-management", "qr-attendance", "class-scheduling", "module-management"] },
  { id: "finance", label: "Fees & analytics", slugs: ["fee-management", "financial-management", "analytics"] },
  { id: "portals", label: "Portals & notices", slugs: ["student-portal", "teacher-portal", "notices-and-notifications"] },
] as const;

export function FeaturesBrowser() {
  const [active, setActive] = useState<(typeof categories)[number]["id"]>("all");
  const current = categories.find((c) => c.id === active);
  const items = active === "all" || !current || !("slugs" in current)
    ? features
    : features.filter((f) => (current.slugs as readonly string[]).includes(f.slug));

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter feature modules">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="filter-pill"
            aria-pressed={active === cat.id}
            onClick={() => setActive(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="feature-grid">
        {items.map(({ slug, name, description }) => {
          const Icon = icons[slug as keyof typeof icons] || Layers3;
          return (
            <motion.article
              layout
              key={slug}
              className="feature-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="tile-icon"><Icon size={23} aria-hidden /></div>
              <h3><Link href={"/features/" + slug}>{name}</Link></h3>
              <p>{description}</p>
              <span className="feature-bento-meta">Explore module →</span>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}
