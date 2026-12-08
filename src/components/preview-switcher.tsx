"use client";

import { useId, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";

type Preview = { label: string; content: ReactNode };

export function PreviewSwitcher({ name, items, qrPlayback = false }: { name: string; items: Preview[]; qrPlayback?: boolean }) {
  const [selection, setSelection] = useState(0);
  const [hasSwitched, setHasSwitched] = useState(false);
  const [scanRun, setScanRun] = useState(0);
  const groupId = useId();

  function select(index: number) {
    setHasSwitched(true);
    setScanRun(0);
    setSelection(index);
  }

  function playScan() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      select(1);
      return;
    }
    setSelection(0);
    setScanRun((run) => run + 1);
  }

  return <div className="preview-switcher">
    {qrPlayback && <button className="button secondary qr-play" type="button" onClick={playScan}>
      <Play size={16} aria-hidden /> Play QR animation
    </button>}
    <fieldset className="preview-options">
      <legend className="sr-only">{name}</legend>
      {items.map(({ label }, index) => <label key={label}>
        <input className="sr-only" type="radio" name={name} checked={selection === index} onChange={() => select(index)} />
        <span>
          {selection === index && (
            <motion.span
              layoutId={"pill-" + groupId}
              className="pill-bg"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          {label}
        </span>
      </label>)}
    </fieldset>
    <p className="sr-only" role="status">{scanRun ? "Scanning sample QR card" : ""}</p>
    {items.map(({ label, content }, index) => <div
      key={index === 0 && scanRun ? label + scanRun : label}
      hidden={selection !== index}
      className={selection === index ? (scanRun ? "qr-playing" : hasSwitched ? "preview-enter" : undefined) : undefined}
      onAnimationEnd={(event) => {
        if (scanRun && event.animationName === "scan-sweep") select(1);
      }}
    >{content}</div>)}
  </div>;
}
