"use client";

import { useRef, useState } from "react";

// Native scroll snapping keeps vertical page scrolling and keyboard focus intact.
export function useCardRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  function sync() {
    const rail = ref.current;
    if (!rail || !rail.scrollLeft) return setIndex(0);
    const stride = rail.children[1].getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left;
    if (stride > 0) setIndex(Math.max(0, Math.min(rail.children.length - 1, Math.round(rail.scrollLeft / stride))));
  }
  function select(i: number) {
    const rail = ref.current;
    if (!rail) return;
    rail.scrollTo({ left: rail.children[i].getBoundingClientRect().left - rail.children[0].getBoundingClientRect().left });
  }
  return { ref, index, select, onScroll: sync };
}

type SelectorProps = {
  label: string;
  names: readonly string[];
  active: number;
  onSelect: (index: number) => void;
  dots?: boolean;
};

export function SlideSelector({ label, names, active, onSelect, dots }: SelectorProps) {
  return (
    <div className={dots ? "home-dots" : "home-switch"} role="group" aria-label={label}>
      {names.map((name, i) => (
        <button type="button" key={name} aria-label={name} aria-pressed={active === i}
          onClick={() => onSelect(i)}>
          {dots ? <span /> : name}
        </button>
      ))}
    </div>
  );
}
