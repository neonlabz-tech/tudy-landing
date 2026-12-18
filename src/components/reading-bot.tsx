"use client";

import { useEffect, useRef } from "react";
import "./reading-bot.css";

export function ReadingBot() {
  const bot = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = bot.current;
    if (!element) return;
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let idle = 0;

    function read() {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      element?.removeAttribute("data-pose");
      element?.style.removeProperty("--gaze");
    }

    function follow(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element!.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const dx = (event.clientX - rect.left) / rect.width - 0.58;
        const dy = (event.clientY - rect.top - rect.height * 0.37) / rect.width;
        const distance = Math.hypot(dx, dy);
        const shy = distance < (element!.dataset.pose === "shy" ? 0.68 : 0.52);
        element!.dataset.pose = shy ? "shy" : distance < 1.55 ? "curious" : "watch";
        const scale = Math.max(distance, 0.65);
        element!.style.setProperty("--gaze", `translate(${dx * 13 / scale}px, ${dy * 9 / scale}px)`);
        window.clearTimeout(idle);
        if (distance > 1.55) idle = window.setTimeout(read, 1400);
      });
    }

    function sync() {
      read();
      if (media.matches) window.addEventListener("pointermove", follow);
      else window.removeEventListener("pointermove", follow);
    }
    sync();
    media.addEventListener("change", sync);
    document.documentElement.addEventListener("pointerleave", read);
    window.addEventListener("blur", read);
    window.addEventListener("scroll", read);
    return () => {
      read();
      media.removeEventListener("change", sync);
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", read);
      window.removeEventListener("blur", read);
      window.removeEventListener("scroll", read);
    };
  }, []);

  return (
    <svg ref={bot} className="laptop-reading-sticker reading-bot" aria-hidden="true" viewBox="0 0 360 652">
      <defs>
        <image id="reader-art" href="/images/tudy-reading-3d.webp" width="360" height="652" />
        {/* Trace the original artwork in its 360 × 652 coordinate system. */}
        <clipPath id="reader-head">
          <path d="M0 0H360V270L266 314L223 316Q175 305 164 316Q48 310 0 252Z" />
        </clipPath>
        <clipPath id="reader-book">
          <path d="M34 402Q49 361 98 377L118 368L135 362L148 326L158 324Q174 293 262 337L304 305L360 278V436L303 430L235 459L120 441Q32 450 34 402Z" />
        </clipPath>
        <clipPath id="reader-legs">
          <path d="M0 432H106L172 442L230 456L272 439H360V652H0Z" />
        </clipPath>
        <clipPath id="reader-shoulder">
          <path d="M30 313H120L121 362L99 377Q56 357 30 400Z" />
        </clipPath>
        <linearGradient id="reader-shell" x2="0.5" y2="1">
          <stop stopColor="#9795aa" /><stop offset=".45" stopColor="#e5e3ed" /><stop offset="1" stopColor="#9896a9" />
        </linearGradient>
        <radialGradient id="reader-mask">
          <stop offset=".57" stopColor="#191e33" /><stop offset="1" stopColor="#191e33" stopOpacity="0" />
        </radialGradient>
      </defs>
      <use href="#reader-art" className="reader-static" />
      <g className="reader-live">
        <path fill="url(#reader-shell)" d="M58 445Q27 306 150 302Q266 296 277 411Q277 469 164 473L80 463Z" />
        <use href="#reader-art" clipPath="url(#reader-legs)" />
        <use href="#reader-art" clipPath="url(#reader-shoulder)" />
        <g className="reader-face">
          <use href="#reader-art" clipPath="url(#reader-head)" />
          <ellipse cx="166" cy="238" rx="36" ry="32" fill="url(#reader-mask)" />
          <ellipse cx="265" cy="245" rx="32" ry="31" fill="url(#reader-mask)" />
          <g className="reader-gaze">
            <g className="reader-eyes" fill="#d0ff77">
              <circle cx="166" cy="238" r="13" />
              <ellipse cx="265" cy="245" rx="11" ry="13" />
            </g>
          </g>
        </g>
        <use href="#reader-art" className="reader-book" clipPath="url(#reader-book)" />
      </g>
    </svg>
  );
}
