"use client";

import { forwardRef } from "react";
import { BookOpen, CalendarDays, CreditCard, GraduationCap, Layers3, Users } from "lucide-react";
import type { WorkflowCardData } from "@/config/portal-workflows";

const iconMap = {
  users: Users,
  calendar: CalendarDays,
  wallet: CreditCard,
  layers: Layers3,
  book: BookOpen,
  graduation: GraduationCap,
} as const;

const roleLabel = {
  admin: "Administrator",
  teacher: "Teacher",
  student: "Student",
} as const;

interface WorkflowCardProps {
  card: WorkflowCardData;
  state: "source" | "destination" | "highlighted" | "dimmed" | "idle";
  resultBadge?: string;
  onSelect: () => void;
}

export const WorkflowCard = forwardRef<HTMLButtonElement, WorkflowCardProps>(function WorkflowCard(
  { card, state, resultBadge, onSelect },
  ref
) {
  const Icon = iconMap[card.icon];

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      className={`wf-card wf-role-${card.role} wf-state-${state}`}
      aria-pressed={state === "source"}
    >
      <div className="wf-card-head">
        <span className={`wf-card-ico wf-ico-${card.role}`}>
          <Icon size={17} aria-hidden="true" />
        </span>
        <span className={`wf-role-tag wf-tag-${card.role}`}>{roleLabel[card.role]}</span>
        {card.exampleBadge && !resultBadge && <span className="wf-example-chip">{card.exampleBadge}</span>}
      </div>
      <strong className="wf-card-title">{card.title}</strong>
      <ul className="wf-card-list">
        {card.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {resultBadge && (
        <div className="wf-result-banner" role="status">
          <span>{resultBadge}</span>
        </div>
      )}
    </button>
  );
});
