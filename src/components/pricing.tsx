"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Check, Headphones, Layers3, Users, Wallet } from "lucide-react";
import { annualDiscount, annualPrice, lkr, plans, recommendedPlan } from "@/config/pricing";
import { track } from "@/lib/analytics";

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

export function Pricing({ approved: _approved, comparison = false, compact = false }: { approved: boolean; comparison?: boolean; compact?: boolean }) {
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const annual = period === "annual";
  const pillId = useId();
  const visiblePlans = compact ? plans.filter((p) => p.id !== "enterprise") : plans;

  return (
    <>
      <div className="pricing-board">
        <div className="pricing-board-head">
          <div>
            <fieldset className="billing">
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
                    {value === "monthly" ? "Monthly" : "Annual · Save " + annualDiscount + "%"}
                  </span>
                </label>
              ))}
            </fieldset>
          </div>
        </div>

        <div className={compact ? "pricing-grid is-three" : "pricing-grid"}>
          {visiblePlans.map((plan, index) => {
            const isRecommended = plan.id === recommendedPlan;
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
                    {plan.monthly === null ? (
                      "Contact sales"
                    ) : (
                      <>
                        {lkr(annual ? annualPrice(plan.monthly) / 12 : plan.monthly)}
                        <small> / month</small>
                      </>
                    )}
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
                  <th scope="col" className="compare-feature-col" />
                  {comparePlans.map((plan) => {
                    const isRecommended = plan.id === recommendedPlan;
                    return (
                      <th
                        scope="col"
                        key={plan.id}
                        className={isRecommended ? "is-highlighted" : ""}
                      >
                        <span className="compare-plan-name">{plan.name}</span>
                        <Link
                          className={"button small " + (isRecommended ? "primary" : "secondary")}
                          href={"/book-demo?plan=" + plan.id}
                        >
                          {"Choose " + plan.name}
                        </Link>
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
            </table>
          </div>
        </section>
      )}
    </>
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
        <th scope="colgroup" colSpan={comparePlans.length + 1}>
          <span className="compare-group-title">
            <Icon size={16} aria-hidden />
            {title}
          </span>
        </th>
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
                    —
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
