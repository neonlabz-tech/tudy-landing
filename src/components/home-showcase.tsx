"use client";

import { useSyncExternalStore } from "react";
import { DashboardPreview } from "@/components/preview";
import { PhonePreview, PhoneClassDay, PhoneConnections } from "@/components/home-phone";
import { BentoHighlights } from "@/components/bento-highlights";
import { ClassDayShowcase } from "@/components/class-day-showcase";
import { PortalWorkTree } from "@/components/portal-work-tree";

const phoneQuery = "(max-width: 767px)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(phoneQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

// CSS picks the first paint. Unmount inactive demos after hydration so their timers stop.
function usePhoneLayout() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(phoneQuery).matches, () => null);
}

export function HeroPreview() {
  const phone = usePhoneLayout();
  return <>{phone !== true && <DashboardPreview />}{phone !== false && <PhonePreview />}</>;
}

export function ClassWalkthrough() {
  const phone = usePhoneLayout();
  return (
    <section className="walkthrough-sticky-wrap classday-auto-wrap" id="class-day" aria-label="Follow one student through a class day">
      {phone !== true && <ClassDayShowcase />}
      {phone !== false && <PhoneClassDay />}
    </section>
  );
}

export function PortalShowcase() {
  const phone = usePhoneLayout();
  return <>{phone !== true && <PortalWorkTree />}{phone !== false && <PhoneConnections />}</>;
}

export function FeatureHighlights() {
  return <BentoHighlights />;
}
