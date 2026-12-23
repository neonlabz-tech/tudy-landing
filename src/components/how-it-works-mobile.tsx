"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, GraduationCap, Layers3, Maximize2, Pause, Play, UserRound, Volume2, VolumeX, X } from "lucide-react";
import { portals } from "@/config/site";
import { HowItWorksFilm } from "./how-it-works-film";

const WORKFLOW_STEPS = [
  {
    title: "Institute registration",
    summary: "Enter your institute name, location, and contact details to get started.",
    detail: "Your institute profile sets the currency (LKR), academic structure, and primary administrator contact.",
  },
  {
    title: "Choose package",
    summary: "Pick Starter, Growth, Professional, or Enterprise based on your student count.",
    detail: "Start with what fits today. You can upgrade capacity or add portals as your batches grow.",
  },
  {
    title: "Create workspace",
    summary: "Provision your dedicated Tudy workspace in minutes.",
    detail: "Your administrator portal is ready immediately with modules, batches, and fee categories.",
  },
  {
    title: "Admin → Teacher → Student",
    summary: "Invite teachers and enrol students into their assigned batches.",
    detail: "Administrators manage the full institute, teachers get their assigned classes, and students receive QR cards.",
  },
  {
    title: "Attendance & payments",
    summary: "Scan student QR cards at the door and record tuition fees in LKR.",
    detail: "Every scan updates class attendance automatically, while fee payments generate receipts and update balances.",
  },
  {
    title: "Analytics & reports",
    summary: "Track attendance trends, fee collections, and teacher payouts in one place.",
    detail: "Review batch-by-batch performance, outstanding balances, and monthly income and expenses.",
  },
] as const;

export function WorkflowLaptopVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const seek = (event: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    video.currentTime = ratio * video.duration;
    setProgress(ratio * 100);
  };

  return (
    <div className="workflow-video-wrap">
      <video
        ref={videoRef}
        className="workflow-laptop-video"
        src="/videos/T%2001_1.mp4"
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        preload="metadata"
        aria-label="Tudy platform walkthrough video"
        onClick={togglePlay}
        onContextMenu={(e) => e.preventDefault()}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (video && video.duration) {
            setProgress((video.currentTime / video.duration) * 100);
          }
        }}
      />
      <div className="workflow-video-controls">
        <button
          type="button"
          className="workflow-vc-btn"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        </button>
        <div
          className="workflow-vc-track"
          role="progressbar"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          onClick={seek}
        >
          <div className="workflow-vc-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="workflow-vc-btn"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? <VolumeX size={15} aria-hidden /> : <Volume2 size={15} aria-hidden />}
        </button>
      </div>
    </div>
  );
}

export function WorkflowFullscreenTrigger() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="hw-fullscreen-btn"
        onClick={() => setOpen(true)}
        aria-label="Open walkthrough in fullscreen"
      >
        <Maximize2 size={15} aria-hidden />
        <span>Play walkthrough</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="hw-fullscreen-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Tudy interactive walkthrough"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="hw-fullscreen-bar">
              <strong>See Tudy in action</strong>
              <button
                type="button"
                className="hw-fullscreen-close"
                onClick={() => setOpen(false)}
                aria-label="Close fullscreen walkthrough"
              >
                <X size={20} aria-hidden />
              </button>
            </div>
            <div className="hw-fullscreen-body">
              <HowItWorksFilm />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function MobilePortalTabs() {
  const [active, setActive] = useState(0);
  const icons = [Layers3, UserRound, GraduationCap];
  const current = portals[active];
  const ActiveIcon = icons[active];

  return (
    <div className="hw-mobile-portals">
      <div className="hw-role-tabs" role="tablist" aria-label="Portal roles">
        {portals.map((portal, index) => {
          const shortLabel = portal.title.replace(" Portal", "");
          return (
            <button
              key={portal.title}
              type="button"
              role="tab"
              aria-selected={active === index}
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              {shortLabel}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={current.title}
          className="feature-card role-card hw-role-panel"
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div className="hw-role-head">
            <span className="tile-icon"><ActiveIcon size={20} aria-hidden /></span>
            <h3>{current.title}</h3>
          </div>
          <ul>
            {current.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}

export function VerticalWorkflowTimeline() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="section hw-workflow-section" aria-labelledby="hw-workflow-title">
      <div className="shell">
        <div className="inner-section-heading hw-workflow-head">
          <h2 id="hw-workflow-title">How your institute gets started</h2>
          <p>Tap any step to explore the workflow.</p>
        </div>

        <ol className="hw-timeline">
          {WORKFLOW_STEPS.map((step, index) => {
            const isOpen = expanded === index;
            return (
              <li key={step.title} className={`hw-step${isOpen ? " is-open" : ""}`}>
                <div className="hw-step-rail" aria-hidden="true">
                  <span className="hw-step-dot">{index + 1}</span>
                  {index < WORKFLOW_STEPS.length - 1 && (
                    <span className="hw-step-line">
                      <span className="hw-step-pulse" />
                    </span>
                  )}
                </div>
                <div className="hw-step-card">
                  <button
                    type="button"
                    className="hw-step-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : index)}
                  >
                    <span>{step.title}</span>
                    <ChevronDown size={17} className="hw-step-chevron" aria-hidden />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="hw-step-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        <p className="hw-step-summary">{step.summary}</p>
                        <p className="hw-step-detail">{step.detail}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
