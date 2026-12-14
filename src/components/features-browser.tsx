"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, Bell, CalendarDays, ChevronDown, GraduationCap, Layers3, QrCode, Users, UserRound, WalletCards } from "lucide-react";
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
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState("");
  const current = categories.find((c) => c.id === active);
  const items = active === "all" || !current || !("slugs" in current)
    ? features
    : features.filter((f) => (current.slugs as readonly string[]).includes(f.slug));
  const hasMore = items.length > 4;
  const visibleItems = expanded || !hasMore ? items : items.slice(0, 4);

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter feature modules">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className="filter-pill"
            aria-pressed={active === cat.id}
            onClick={(event) => {
              if (window.matchMedia("(max-width: 880px)").matches) {
                event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }
              setActive(cat.id);
              setExpanded(false);
              setSelected("");
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="feature-tiles">
        {items.map(({slug,name,description}, i) => {
          const Icon = icons[slug as keyof typeof icons] || Layers3;
          const open = selected === slug;
          return <Fragment key={slug}>
            <button type="button" aria-expanded={open} aria-controls={"info-"+slug}
              style={{gridRow: Math.floor(i / 2) * 2 + 1}}
              onClick={() => setSelected(open ? "" : slug)}>
              <Icon size={21} /><ChevronDown size={16} />{name}
            </button>
            <div id={"info-"+slug} hidden={!open} style={{gridRow: Math.floor(i / 2) * 2 + 2}}>
              <p>{description}</p>
              <Link href={"/features/"+slug}>Explore {name} →</Link>
            </div>
          </Fragment>;
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          className="feature-grid features-glass-grid"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
        >
          {visibleItems.map(({ slug, name, description }) => {
            const Icon = icons[slug as keyof typeof icons] || Layers3;
            return (
              <motion.article
                key={slug}
                className="feature-card features-glass-card"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="tile-icon"><Icon size={23} aria-hidden /></div>
                <h3><Link href={"/features/" + slug}>{name}</Link></h3>
                <p>{description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>
      {hasMore && (
        <div className="features-expand-wrap">
          <button
            type="button"
            className="features-expand-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>
              {expanded
                ? "Show less"
                : `Show all ${items.length} modules (+${items.length - 4} more)`}
            </span>
            <ChevronDown
              size={17}
              aria-hidden
              className={expanded ? "features-expand-icon is-open" : "features-expand-icon"}
            />
          </button>
        </div>
      )}
    </>
  );
}
