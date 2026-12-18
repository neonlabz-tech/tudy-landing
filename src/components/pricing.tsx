"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Headphones, Layers3, Tag, Users, Wallet, X } from "lucide-react";
import { annualDiscount, annualPrice, lkr, plans, recommendedPlan } from "@/config/pricing";
import { track } from "@/lib/analytics";
import { SlideSelector, useCardRail } from "./home-slides";

const PLAN_FIT: Record<string, { title: string; body: string }> = {
  starter: {
    title: "I run a few classes myself",
    body: "Start here if you mainly need a student register, a class schedule, manual attendance and tuition fee records.",
  },
  growth: {
    title: "My front desk checks in students",
    body: "Compare this package if you need QR attendance, a student portal and income and expense tracking.",
  },
  professional: {
    title: "Several teachers run their own batches",
    body: "Consider the teacher portal and teacher payment tools when teachers need separate access to their work.",
  },
  enterprise: {
    title: "Our institute has additional requirements",
    body: "Discuss higher capacity, onboarding or custom requirements with the team before choosing a package.",
  },
};

const comparePlans = plans.filter((p) => p.id !== "enterprise");

const COMPARISON_GROUPS = [
  {
    title: "Capacity & limits",
    icon: Users,
    rows: [
      {
        label: "Student limit",
        values: plans.map((p) => (p.students === null ? "Custom" : p.students.toLocaleString("en-LK"))),
      },
      {
        label: "Teacher limit",
        values: plans.map((p) => (p.teachers === null ? "Custom" : String(p.teachers))),
      },
    ],
  },
  {
    title: "Academics & attendance",
    icon: BookOpen,
    rows: [
      { label: "Student and teacher management", minCol: 0 },
      { label: "Modules and batches", minCol: 0 },
      { label: "Manual attendance", minCol: 0 },
      { label: "Class scheduling", minCol: 0 },
      { label: "QR attendance and student QR cards", minCol: 1 },
      { label: "Learning materials", minCol: 1 },
    ],
  },
  {
    title: "Portals & communication",
    icon: Users,
    rows: [
      { label: "Student portal", minCol: 1 },
      { label: "Notices and notifications", minCol: 1 },
      { label: "Teacher portal", minCol: 2 },
    ],
  },
  {
    title: "Fees, finance & analytics",
    icon: Wallet,
    rows: [
      { label: "Tuition fee tracking and payment history", minCol: 0 },
      { label: "PDF receipts", minCol: 0 },
      { label: "Income and expense management", minCol: 1 },
      { label: "Additional reporting", minCol: 1 },
      { label: "Teacher payment management", minCol: 2 },
      { label: "Detailed financial reporting", minCol: 2 },
      { label: "Advanced analytics", minCol: 2 },
    ],
  },
  {
    title: "Support",
    icon: Headphones,
    rows: [
      { label: "Standard support", minCol: 0 },
      { label: "Priority support", minCol: 2 },
    ],
  },
] as const;

export function Pricing({
  comparison = false,
  compact = false,
  showHero = false,
}: {
  approved: boolean;
  comparison?: boolean;
  compact?: boolean;
  showHero?: boolean;
}) {
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const annual = period === "annual";
  const pillId = useId();
  const visiblePlans = compact ? plans.filter((p) => p.id !== "enterprise") : plans;
  const { ref, onScroll, index: selectedPlan, select } = useCardRail();

  const billingFieldset = (heroMode: boolean) => (
    <fieldset className={heroMode ? "billing is-hero-billing" : "billing"}>
      <legend className="sr-only">Billing period</legend>
      {(["monthly", "annual"] as const).map((value) => (
        <label key={value}>
          <input
            type="radio"
            name="billing-period"
            value={value}
            checked={period === value}
            onChange={() => {
              setPeriod(value);
              track("billing_period_change", { billing_period: value });
            }}
          />
          <span>
            {period === value && (
              <motion.span
                layoutId={"billing-" + pillId}
                className="pill-bg"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            {value === "monthly"
              ? "Monthly"
              : heroMode
                ? "Annual"
                : "Annual · Save " + annualDiscount + "%"}
          </span>
        </label>
      ))}
    </fieldset>
  );

  return (
    <>
      {showHero && (
        <section className="pricing-hero" data-page="/pricing">
          <div className="pricing-hero-waves" aria-hidden="true">
            <svg viewBox="0 0 1440 460" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pricing-wave-tl" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#cfe2ff" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#e0edff" stopOpacity="0.65" />
                </linearGradient>
                <linearGradient id="pricing-wave-br" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#cfe2ff" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#e0edff" stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <path
                d="M-40 310 C 130 245, 230 95, 310 -30 L -40 -30 Z"
                fill="url(#pricing-wave-tl)"
              />
              <path
                d="M1480 110 C 1290 165, 1190 310, 1080 470 L 1480 470 Z"
                fill="url(#pricing-wave-br)"
              />
            </svg>
          </div>
          <div className="shell pricing-hero-inner">
            <span className="pricing-hero-pill">Pricing</span>
            <h1>
              Simple, transparent pricing
              <br />
              for your <em>tuition institute.</em>
            </h1>
            <p>Choose a plan that fits your institute&apos;s size and grow with Tudy.</p>
            <div className="pricing-hero-toggle">
              <div className="pricing-hero-toggle-wrap">
                <svg
                  className="pricing-toggle-spark"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 2.5L17.4 9M8 7L12 12M2 15.5L8.2 17"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                {billingFieldset(true)}
              </div>
              <span className="pricing-save-pill">
                <Tag size={14} aria-hidden />
                Save {annualDiscount}% annually
              </span>
            </div>
          </div>
        </section>
      )}
      <div className={showHero ? "shell section pricing-main-section" : undefined}>
        <div className="pricing-board">
          {!showHero && (
            <div className="pricing-board-head">
              <div className="home-billing-row">
                {billingFieldset(true)}
                <span className="pricing-save-pill">
                  <Tag size={14} aria-hidden />
                  Save {annualDiscount}% annually
                </span>
              </div>
            </div>
          )}

        <div className={compact ? undefined : "mp-only-selector"}>
          <SlideSelector
            label="Select package"
            names={visiblePlans.map((plan) => (plan.id === "professional" ? "Pro" : plan.name))}
            active={selectedPlan}
            onSelect={select}
          />
        </div>
        <div
          className={compact ? "pricing-grid is-three" : "pricing-grid"}
          ref={ref}
          onScroll={onScroll}
        >
          {visiblePlans.map((plan, index) => {
            const isRecommended = plan.id === recommendedPlan;
            const fit = PLAN_FIT[plan.id];
            return (
              <motion.article
                key={plan.id}
                className={"plan " + (isRecommended ? "recommended" : "")}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {isRecommended && <div className="recommendation-bar">Most popular</div>}
                <div className="plan-inner">
                  <h3>{plan.name}</h3>
                  <p className="plan-audience">{plan.audience}</p>

                  <div className="plan-price" aria-live="polite">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${plan.id}-${period}`}
                        className="plan-price-anim"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                      >
                        {plan.monthly === null ? (
                          "Contact sales"
                        ) : (
                          <>
                            {lkr(annual ? annualPrice(plan.monthly) / 12 : plan.monthly)}
                            <small> / month</small>
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <p className="annual-total">
                    {annual && plan.monthly !== null
                      ? lkr(annualPrice(plan.monthly)) + " charged annually"
                      : plan.monthly === null
                      ? "Custom billing for your institute"
                      : "Billed monthly in LKR"}
                  </p>

                  <Link
                    className={"button " + (isRecommended ? "primary" : "secondary")}
                    href={(plan.id === "enterprise" ? "/contact" : "/book-demo") + "?plan=" + plan.id}
                    data-event="pricing_plan_select"
                    data-plan={plan.id}
                  >
                    {plan.id === "enterprise" ? "Contact sales" : "Choose " + plan.name}
                  </Link>

                  <div className="plan-divider" />

                  <p className="plan-group-label">CAPACITY</p>
                  <ul>
                    <li>
                      <Check size={15} aria-hidden />
                      {plan.students === null
                        ? "Custom student capacity"
                        : "Up to " + plan.students.toLocaleString("en-LK") + " students"}
                    </li>
                    <li>
                      <Check size={15} aria-hidden />
                      {plan.teachers === null
                        ? "Custom teacher capacity"
                        : "Up to " + plan.teachers + " teachers"}
                    </li>
                  </ul>

                  {!compact && (
                    <>
                      <div className="plan-desktop-included">
                        <p className="plan-group-label">INCLUDED</p>
                        <ul>
                          {index > 0 && (
                            <li>
                              <Check size={15} aria-hidden />
                              Everything in {plans[index - 1].name}
                            </li>
                          )}
                          {plan.features.map((feature) => (
                            <li key={feature}>
                              <Check size={15} aria-hidden />
                              {feature}
                            </li>
                          ))}
                          {plan.id === "enterprise" && (
                            <li>
                              <Check size={15} aria-hidden />
                              Additional options discussed with sales
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="plan-mobile-extra">
                        {fit && (
                          <div className="plan-mobile-fit">
                            <strong>{fit.title}</strong>
                            <p>{fit.body}</p>
                          </div>
                        )}
                        <details className="mp-inline-details">
                          <summary>
                            <span>Included features</span>
                            <span className="mp-plus" aria-hidden="true" />
                          </summary>
                          <ul>
                            {index > 0 && (
                              <li>
                                <Check size={15} aria-hidden />
                                Everything in {plans[index - 1].name}
                              </li>
                            )}
                            {plan.features.map((feature) => (
                              <li key={feature}>
                                <Check size={15} aria-hidden />
                                {feature}
                              </li>
                            ))}
                            {plan.id === "enterprise" && (
                              <li>
                                <Check size={15} aria-hidden />
                                Additional options discussed with sales
                              </li>
                            )}
                          </ul>
                        </details>
                      </div>
                    </>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {compact && (
          <motion.div
            className="pricing-board-foot"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pricing-foot-copy">
              <span className="pricing-foot-icon" aria-hidden="true">
                <Layers3 size={18} />
              </span>
              <div>
                <strong>Full feature breakdown &amp; Enterprise</strong>
                <p>See every feature, portal permission, and custom institute option.</p>
              </div>
            </div>
            <Link href="/pricing" className="pricing-compare-btn">
              <span>Compare packages</span>
              <ArrowRight size={16} className="pricing-compare-arrow" aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </div>

      {comparison && (
        <section className="section comparison">
          <div className="comparison-head">
            <h2>Compare features</h2>
            <p>Student and teacher limits refer to the proposed number of records supported by each package.</p>
          </div>

          <div className="compare-table-wrap" role="region" aria-label="Scrollable plan comparison" tabIndex={0}>
            <table className="compare-table">
              <caption className="sr-only">Tudy subscription package comparison</caption>
              <thead>
                <tr>
                  <th scope="col" className="compare-feature-col">
                    <span className="compare-key-title">Key Features</span>
                  </th>
                  {comparePlans.map((plan) => {
                    const isRecommended = plan.id === recommendedPlan;
                    return (
                      <th
                        scope="col"
                        key={plan.id}
                        className={isRecommended ? "is-highlighted" : ""}
                      >
                        <span className="compare-plan-name">{plan.name}</span>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_GROUPS.map((group) => {
                  const Icon = group.icon;
                  return (
                    <FragmentGroup key={group.title} title={group.title} Icon={Icon} rows={group.rows} />
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" aria-label="Select a package" />
                  {comparePlans.map((plan) => {
                    const isRecommended = plan.id === recommendedPlan;
                    return (
                      <td
                        key={plan.id}
                        className={isRecommended ? "is-highlighted" : ""}
                      >
                        <Link
                          className={"compare-cta " + (isRecommended ? "is-primary" : "is-outline")}
                          href={"/book-demo?plan=" + plan.id}
                        >
                          {"Choose " + plan.name}
                        </Link>
                      </td>
                    );
                  })}
                </tr>
              </tfoot>
            </table>
          </div>

          <MobilePricingAccordions />
        </section>
      )}
      </div>
    </>
  );
}

function MobilePricingAccordions() {
  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(1);

  return (
    <div className="mp-accordions">
      <details className="mp-accordion" open>
        <summary>
          <span>Compare packages</span>
          <span className="mp-plus" aria-hidden="true" />
        </summary>
        <div className="mp-accordion-body">
          <div className="mp-compare-selectors">
            <label>
              <span>Package A</span>
              <select
                value={leftIdx}
                onChange={(e) => setLeftIdx(Number(e.target.value))}
                aria-label="First package to compare"
              >
                {comparePlans.map((p, idx) => (
                  <option key={p.id} value={idx}>{p.name}</option>
                ))}
              </select>
            </label>
            <span className="mp-vs" aria-hidden="true">vs</span>
            <label>
              <span>Package B</span>
              <select
                value={rightIdx}
                onChange={(e) => setRightIdx(Number(e.target.value))}
                aria-label="Second package to compare"
              >
                {comparePlans.map((p, idx) => (
                  <option key={p.id} value={idx}>{p.name}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mp-compare-groups">
            {COMPARISON_GROUPS.map((group, gIdx) => {
              const Icon = group.icon;
              return (
                <details key={group.title} className="mp-compare-group" open={gIdx === 0}>
                  <summary>
                    <span className="mp-compare-group-title">
                      <Icon size={15} aria-hidden />
                      {group.title}
                    </span>
                    <span className="mp-plus" aria-hidden="true" />
                  </summary>
                  <div className="mp-compare-rows">
                    {group.rows.map((row) => {
                      const leftVal = "values" in row ? row.values[leftIdx] : leftIdx >= row.minCol;
                      const rightVal = "values" in row ? row.values[rightIdx] : rightIdx >= row.minCol;
                      return (
                        <div key={row.label} className="mp-compare-row">
                          <span className="mp-compare-label">{row.label}</span>
                          <div className="mp-compare-pair">
                            <span>
                              <small>{comparePlans[leftIdx].name}</small>
                              {typeof leftVal === "boolean" ? (
                                leftVal ? <Check size={14} className="mp-yes" aria-label="Included" /> : <X size={14} className="mp-no" aria-label="Not included" />
                              ) : (
                                <strong>{leftVal}</strong>
                              )}
                            </span>
                            <span>
                              <small>{comparePlans[rightIdx].name}</small>
                              {typeof rightVal === "boolean" ? (
                                rightVal ? <Check size={14} className="mp-yes" aria-label="Included" /> : <X size={14} className="mp-no" aria-label="Not included" />
                              ) : (
                                <strong>{rightVal}</strong>
                              )}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </details>

      <details className="mp-accordion">
        <summary>
          <span>Which plan suits me?</span>
          <span className="mp-plus" aria-hidden="true" />
        </summary>
        <div className="mp-accordion-body mp-fit-list">
          {plans.map((plan) => {
            const fit = PLAN_FIT[plan.id];
            return (
              <div key={plan.id} className="mp-fit-item">
                <div className="mp-fit-head">
                  <strong>{plan.name}</strong>
                  <Link href={(plan.id === "enterprise" ? "/contact" : "/book-demo") + "?plan=" + plan.id}>
                    {plan.id === "enterprise" ? "Contact sales" : "Choose"} →
                  </Link>
                </div>
                {fit && (
                  <>
                    <div className="mp-fit-title">{fit.title}</div>
                    <p>{fit.body}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </details>
    </div>
  );
}

type ComparisonRow =
  | { label: string; values: readonly string[] }
  | { label: string; minCol: number };

function FragmentGroup({
  title,
  Icon,
  rows,
}: {
  title: string;
  Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  rows: readonly ComparisonRow[];
}) {
  return (
    <>
      <tr className="compare-group-row">
        <th scope="rowgroup">
          <span className="compare-group-title">
            <Icon size={16} aria-hidden />
            {title}
          </span>
        </th>
        {comparePlans.map((plan) => (
          <td
            key={plan.id}
            className={plan.id === recommendedPlan ? "is-highlighted" : ""}
            aria-hidden="true"
          />
        ))}
      </tr>
      {rows.map((row) => (
        <tr key={row.label}>
          <th scope="row">{row.label}</th>
          {comparePlans.map((plan, colIdx) => {
            const isHighlighted = plan.id === recommendedPlan;
            if ("values" in row) {
              return (
                <td key={plan.id} className={isHighlighted ? "is-highlighted" : ""}>
                  <span className="compare-val">{row.values[colIdx]}</span>
                </td>
              );
            }
            const included = colIdx >= row.minCol;
            return (
              <td key={plan.id} className={isHighlighted ? "is-highlighted" : ""}>
                {included ? (
                  <span className="compare-check" aria-label="Included">
                    <Check size={12} aria-hidden />
                  </span>
                ) : (
                  <span className="compare-dash" aria-label="Not included">
                    -
                  </span>
                )}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
