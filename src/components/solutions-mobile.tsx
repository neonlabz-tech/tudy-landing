"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/content/content";

export function MobileSolutionsSelector() {
  const [active, setActive] = useState(0);
  const current = solutions[active];

  return (
    <div className="sol-mobile-wrap">
      <div className="sol-mobile-tabs" role="tablist" aria-label="Institute types">
        {solutions.map((item, idx) => (
          <button
            key={item.slug}
            type="button"
            role="tab"
            aria-selected={active === idx}
            className={active === idx ? "is-active" : ""}
            onClick={() => setActive(idx)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={current.slug}
          role="tabpanel"
          className="inner-showcase-card sol-mobile-card"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <h3>{current.name}</h3>
          <p>{current.description}</p>
          <div className="sol-mobile-example">
            <small>Example workflow</small>
            <p>{current.example}</p>
          </div>
          <Link className="button secondary sol-mobile-link" href={"/solutions/" + current.slug}>
            View this setup <ArrowRight size={15} aria-hidden />
          </Link>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export function MobileSolutionFeatures({
  items,
}: {
  items: readonly { slug: string; name: string; description: string }[];
}) {
  return (
    <div className="sol-mobile-features">
      {items.map((feature, idx) => (
        <details key={feature.slug} className="mp-inline-details" open={idx === 0}>
          <summary>
            <span>{feature.name}</span>
            <span className="mp-plus" aria-hidden="true" />
          </summary>
          <div className="sol-mobile-feature-body">
            <p>{feature.description}</p>
            <Link className="text-link" href={"/features/" + feature.slug}>
              Explore {feature.name.toLowerCase()} →
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}
