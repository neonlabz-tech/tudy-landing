import { BentoHighlights } from "@/components/bento-highlights";
import { ClassDayShowcase } from "@/components/class-day-showcase";
import { PortalWorkTree } from "@/components/portal-work-tree";

export function ClassWalkthrough() {
  return <ClassDayShowcase />;
}

export function PortalShowcase() {
  return <PortalWorkTree />;
}

export function FeatureHighlights() {
  return <BentoHighlights />;
}
