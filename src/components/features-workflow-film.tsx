"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Calendar,
  Camera,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Copy,
  CreditCard,
  Download,
  FileSpreadsheet,
  FolderOpen,
  GraduationCap,
  Megaphone,
  Maximize2,
  X,
  MousePointer2,
  Plus,
  RotateCcw,
  ScanLine,
  Search,
  Square,
  Trash2,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Volume2,
  Wallet,
} from "lucide-react";

type CursorWaypoint = {
  x: string;
  y: string;
  delay: number;
  click?: boolean;
};

const scenes: readonly {
  id: string;
  title: string;
  portal: string;
  role: "admin" | "teacher" | "student";
  action: string;
  cursor: readonly CursorWaypoint[];
}[] = [
  {
    id: "admin-overview",
    title: "1. Institute Overview Dashboard",
    portal: "Admin Portal",
    role: "admin",
    action: "Monitor students, teachers, modules, LKR income & upcoming classes",
    cursor: [
      { x: "30%", y: "52%", delay: 0.5 },
      { x: "62%", y: "24%", delay: 2.2, click: true },
    ],
  },
  {
    id: "add-student",
    title: "2. Register a New Student",
    portal: "Admin Portal",
    role: "admin",
    action: "Register Bhargav — auto-generates ID, QR card & student password",
    cursor: [
      { x: "36%", y: "26%", delay: 0.35, click: true },
      { x: "36%", y: "39%", delay: 1.4, click: true },
      { x: "68%", y: "88%", delay: 3.1, click: true },
    ],
  },
  {
    id: "add-teacher",
    title: "3. Onboard & Assign Teacher",
    portal: "Admin Portal",
    role: "admin",
    action: "Add teacher Mathu, assign modules & batches, and generate login",
    cursor: [
      { x: "38%", y: "24%", delay: 0.35, click: true },
      { x: "45%", y: "66%", delay: 1.8, click: true },
      { x: "68%", y: "89%", delay: 3.2, click: true },
    ],
  },
  {
    id: "create-module",
    title: "4. Create Subject Module & LKR Fee",
    portal: "Admin Portal",
    role: "admin",
    action: "Create Maths (MAT-001) with LKR 5,000 monthly fee & batch links",
    cursor: [
      { x: "34%", y: "27%", delay: 0.35, click: true },
      { x: "34%", y: "58%", delay: 1.7, click: true },
      { x: "68%", y: "88%", delay: 3.1, click: true },
    ],
  },
  {
    id: "schedule-class",
    title: "5. Schedule Online or Physical Class",
    portal: "Admin Portal",
    role: "admin",
    action: "Schedule live session & sync time to teacher and student calendars",
    cursor: [
      { x: "38%", y: "25%", delay: 0.35, click: true },
      { x: "36%", y: "64%", delay: 1.8, click: true },
      { x: "68%", y: "88%", delay: 3.2, click: true },
    ],
  },
  {
    id: "camera-scanner",
    title: "6. Front-Desk Camera QR Scanner",
    portal: "Admin Portal",
    role: "admin",
    action: "Open front-desk QR camera scanner to check arriving students in",
    cursor: [
      { x: "50%", y: "44%", delay: 0.6 },
      { x: "50%", y: "66%", delay: 2.3, click: true },
    ],
  },
  {
    id: "student-qr-card",
    title: "7. Student QR Identity Card",
    portal: "Admin Portal",
    role: "admin",
    action: "Scan Bhargav's QR card (STU-2026-004 · Grade 09) for instant check-in",
    cursor: [
      { x: "32%", y: "62%", delay: 0.5 },
      { x: "66%", y: "52%", delay: 2.1, click: true },
    ],
  },
  {
    id: "attendance-records",
    title: "8. Attendance Records & Export",
    portal: "Admin Portal",
    role: "admin",
    action: "Log attendance status & export reports by batch and module",
    cursor: [
      { x: "34%", y: "64%", delay: 0.6 },
      { x: "78%", y: "34%", delay: 2.3, click: true },
    ],
  },
  {
    id: "teacher-overview",
    title: "9. Teacher Overview & Schedule",
    portal: "Teacher Portal",
    role: "teacher",
    action: "Mathu views assigned batches, student counts & upcoming sessions",
    cursor: [
      { x: "36%", y: "72%", delay: 0.6 },
      { x: "76%", y: "26%", delay: 2.3, click: true },
    ],
  },
  {
    id: "teacher-materials",
    title: "10. Study Materials & Assignments",
    portal: "Teacher Portal",
    role: "teacher",
    action: "Create assignments with deadlines & upload batch study materials",
    cursor: [
      { x: "50%", y: "68%", delay: 0.7, click: true },
      { x: "74%", y: "28%", delay: 2.4, click: true },
    ],
  },
  {
    id: "new-notice",
    title: "11. Publish Notices & Exam Marks",
    portal: "Teacher Portal",
    role: "teacher",
    action: "Publish batch notice with priority, expiry & optional Excel marks sheet",
    cursor: [
      { x: "38%", y: "26%", delay: 0.35, click: true },
      { x: "34%", y: "54%", delay: 1.8, click: true },
      { x: "68%", y: "88%", delay: 3.2, click: true },
    ],
  },
  {
    id: "teacher-payments",
    title: "12. Teacher Salary & Receipts",
    portal: "Teacher Portal",
    role: "teacher",
    action: "Review salary history & download official LKR payment receipts",
    cursor: [
      { x: "28%", y: "42%", delay: 0.6 },
      { x: "80%", y: "72%", delay: 2.3, click: true },
    ],
  },
  {
    id: "student-overview",
    title: "13. Student Dashboard Overview",
    portal: "Student Portal",
    role: "student",
    action: "Bhargav tracks modules, attendance rate, notices & LKR balance",
    cursor: [
      { x: "68%", y: "74%", delay: 0.6 },
      { x: "64%", y: "25%", delay: 2.3, click: true },
    ],
  },
  {
    id: "student-modules",
    title: "14. Student Modules & Timetable",
    portal: "Student Portal",
    role: "student",
    action: "Search enrolled modules, view teacher info & open class timetable",
    cursor: [
      { x: "36%", y: "39%", delay: 0.4, click: true },
      { x: "42%", y: "76%", delay: 2.3, click: true },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** Types out a string character-by-character when a scene starts. */
function TypedText({
  text,
  delayMs = 450,
  speedMs = 42,
}: {
  text: string;
  delayMs?: number;
  speedMs?: number;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let intervalId: number | undefined;
    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCount((prev) => {
          if (prev >= text.length) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speedMs);
    }, delayMs);

    return () => {
      window.clearTimeout(startId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, delayMs, speedMs]);

  return (
    <span className="wfm-typed">
      {text.slice(0, count)}
      {count < text.length && <span className="wfm-caret" aria-hidden="true" />}
    </span>
  );
}

/** Animated cursor that glides to targets and shows a click ripple. */
function VideoCursor({ waypoints }: { waypoints: readonly CursorWaypoint[] }) {
  const [step, setStep] = useState(0);
  const [rippling, setRippling] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    waypoints.forEach((wp, i) => {
      const moveId = window.setTimeout(() => {
        setStep(i);
        if (wp.click) {
          const clickId = window.setTimeout(() => {
            setRippling(true);
            const clearId = window.setTimeout(() => setRippling(false), 480);
            timers.push(clearId);
          }, 360);
          timers.push(clickId);
        }
      }, wp.delay * 1000);
      timers.push(moveId);
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [waypoints]);

  const target = waypoints[Math.min(step, waypoints.length - 1)];

  return (
    <motion.div
      className="wf-cursor"
      aria-hidden="true"
      initial={{ left: "18%", top: "18%", opacity: 0 }}
      animate={{
        left: target.x,
        top: target.y,
        opacity: 1,
        scale: rippling ? 0.86 : 1,
      }}
      transition={{ duration: 0.48, ease }}
    >
      <MousePointer2 size={20} className="wf-cursor-arrow" />
      {rippling && <span className="wf-cursor-ripple" />}
    </motion.div>
  );
}

const media = "(max-width: 767px)";
function subscribe(listener: () => void) {
  const query = window.matchMedia(media);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export function FeaturesWorkflowFilm() {
  const phone = useSyncExternalStore(subscribe, () => window.matchMedia(media).matches, () => null);
  return <>{phone !== true && <DesktopFilm />}{phone !== false && <PhoneFilm />}</>;
}

function DesktopFilm() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIdx((s) => (s + 1) % scenes.length), 4600);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = scenes[idx];

  return (
    <div className="film-player wf-film-player">
      {/* Player Window Chrome */}
      <div className="film-topbar">
        <div className="film-dots" aria-hidden="true"><i /><i /><i /></div>
        <span className="film-url">app.tudy.lk · {current.portal}</span>
        <div className="wf-top-actions">
          <button
            type="button"
            className="wf-icon-btn"
            aria-label="Previous step"
            onClick={() => {
              setIdx((s) => (s - 1 + scenes.length) % scenes.length);
            }}
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="wf-icon-btn"
            aria-label="Next step"
            onClick={() => {
              setIdx((s) => (s + 1) % scenes.length);
            }}
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="wf-icon-btn"
            aria-label="Restart"
            onClick={() => {
              setIdx(0);
              setPlaying(true);
            }}
          >
            <RotateCcw size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Pure-Code Animated UI Stage */}
      <div className="film-stage wf-film-stage wf-two-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={"cap-" + current.id}
            className="wf-side-caption"
            data-role={current.role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease }}
          >
            <span className="wf-stage-role">{current.portal}</span>
            <h3 className="wf-side-title">{current.title}</h3>
            <p className="wf-side-desc">{current.action}</p>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="wf-code-scene"
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease }}
          >
            <VideoCursor waypoints={current.cursor} />
            <Scene idx={idx} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Scene({idx}: {idx:number}) {
  return <>
            {idx === 0 && (
              <div className="wfm-panel">
                <div className="wfm-hero-banner">
                  <div>
                    <span className="wfm-date-pill">Friday, December 11</span>
                    <h4>Good afternoon, System 👋</h4>
                    <p>1 classes today · 8 attendance entries marked · 3 students with pending fees.</p>
                  </div>
                  <div className="wfm-banner-btns">
                    <span className="is-hot"><UserPlus size={11} /> Add Student</span>
                    <span><UserCheck size={11} /> Mark Attendance</span>
                    <span><CreditCard size={11} /> Record Payment</span>
                    <span><ScanLine size={11} /> Open QR Scanner</span>
                  </div>
                </div>
                <div className="wfm-kpi-grid4">
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><GraduationCap size={13} /></span><small>Total students</small><b>3</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico is-sky"><UserCheck size={13} /></span><small>Active students</small><b>3</b><span>100% of enrollment</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Users size={13} /></span><small>Total teachers</small><b>2</b><span>2 currently active</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico is-sky"><BookOpen size={13} /></span><small>Active modules</small><b>4</b><span>4 modules in total</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><b>%</b></span><small>Today&apos;s attendance</small><b>—</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><TrendingUp size={13} /></span><small>Monthly income</small><b>LKR 77,500</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><TrendingDown size={13} /></span><small>Monthly expenses</small><b>LKR 4,000</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Wallet size={13} /></span><small>Outstanding payments</small><b>LKR 237,500</b><span>3 students with balances</span></div>
                </div>
              </div>
            )}

            {idx === 1 && (
              <div className="wfm-modal">
                <div className="wfm-modal-head">
                  <div><strong>Add new student</strong><small>A unique ID, QR code, and registration email are generated automatically</small></div>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="wfm-form-grid">
                  <div className="wfm-field is-full">
                    <span>Full name</span>
                    <div className="is-val is-focus"><TypedText text="Bhargav" delayMs={500} speedMs={75} /></div>
                  </div>
                  <div className="wfm-field">
                    <span>Email</span>
                    <div className="is-val"><TypedText text="bhargav@mail.lk" delayMs={1550} speedMs={48} /></div>
                  </div>
                  <div className="wfm-field"><span>Phone</span><div className="is-val">0771234567</div></div>
                  <div className="wfm-field"><span>Date of birth</span><div>dd/mm/yyyy <Calendar size={11} /></div></div>
                  <div className="wfm-field"><span>Enrollment date</span><div className="is-val">11/12/2026 <Calendar size={11} /></div></div>
                  <div className="wfm-field"><span>Batch</span><div className="is-val">Grade 09</div></div>
                  <div className="wfm-field"><span>Status</span><div className="is-val">Active</div></div>
                  <div className="wfm-field is-full">
                    <span>Student portal password</span>
                    <div className="wfm-pass-row"><b className="wfm-pass">Stu@yxaMUSNnpf</b><span className="wfm-mini-btn">Regenerate</span></div>
                  </div>
                </div>
                <div className="wfm-modal-foot">
                  <span className="wfm-btn-ghost">Cancel</span>
                  <span className="wfm-btn-primary">Create student</span>
                </div>
              </div>
            )}

            {idx === 2 && (
              <div className="wfm-modal">
                <div className="wfm-modal-head">
                  <div><strong>Add new teacher</strong><small>A unique ID and Teacher Portal password are generated automatically</small></div>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="wfm-form-grid">
                  <div className="wfm-field is-full">
                    <span>Full name</span>
                    <div className="is-val is-focus"><TypedText text="Mathu" delayMs={500} speedMs={80} /></div>
                  </div>
                  <div className="wfm-field"><span>Qualification (optional)</span><div className="is-val">MSc in Physics</div></div>
                  <div className="wfm-field"><span>Specialization (optional)</span><div className="is-val">Mechanics &amp; Waves</div></div>
                  <div className="wfm-field"><span>Joining date</span><div className="is-val">11/12/2026 <Calendar size={11} /></div></div>
                  <div className="wfm-field"><span>Status</span><div className="is-val">Active</div></div>
                  <div className="wfm-field is-full">
                    <span>Teacher portal password</span>
                    <div className="wfm-pass-row">
                      <b className="wfm-pass">Tch@yP5bw2Sxau</b>
                      <span className="wfm-mini-btn"><Copy size={10} /> Copy</span>
                      <span className="wfm-mini-btn">Regenerate</span>
                    </div>
                  </div>
                  <div className="wfm-field is-full">
                    <span>Assigned modules (optional)</span>
                    <div className="wfm-chip-row">
                      <span>Science (SCI-001)</span>
                      <span className="is-selected">Physic (PHY-001)</span>
                      <span className="is-selected">Maths (MAT-001)</span>
                      <span>English (ENG-001)</span>
                    </div>
                  </div>
                  <div className="wfm-field is-full">
                    <span>Assigned batches (optional)</span>
                    <div className="wfm-chip-row"><span>2028 Maths</span><span className="is-selected">Grade 09</span><span>Grade 7</span></div>
                  </div>
                </div>
                <div className="wfm-modal-foot">
                  <span className="wfm-btn-ghost">Cancel</span>
                  <span className="wfm-btn-primary">Create teacher</span>
                </div>
              </div>
            )}

            {idx === 3 && (
              <div className="wfm-modal">
                <div className="wfm-modal-head">
                  <div><strong>Create module</strong></div>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="wfm-form-grid">
                  <div className="wfm-field"><span>Module name</span><div className="is-val is-focus"><TypedText text="Maths" delayMs={500} speedMs={80} /></div></div>
                  <div className="wfm-field"><span>Module code</span><div className="is-val">MAT-001</div></div>
                  <div className="wfm-field is-full"><span>Description (optional)</span><div>Brief module overview or syllabus (optional)</div></div>
                  <div className="wfm-field"><span>Fee (LKR)</span><div className="is-val"><TypedText text="5000" delayMs={1850} speedMs={90} /></div></div>
                  <div className="wfm-field"><span>Duration (optional)</span><div className="is-val">6 months</div></div>
                  <div className="wfm-field is-full"><span>Teacher</span><div className="is-val">Mathu</div></div>
                  <div className="wfm-field is-full">
                    <span>Batches</span>
                    <div className="wfm-chip-row"><span>2028 Maths</span><span className="is-selected">Grade 09</span><span>Grade 7</span></div>
                  </div>
                </div>
                <div className="wfm-modal-foot">
                  <span className="wfm-btn-ghost">Cancel</span>
                  <span className="wfm-btn-primary">Create module</span>
                </div>
              </div>
            )}

            {idx === 4 && (
              <div className="wfm-modal">
                <div className="wfm-modal-head">
                  <div><strong>Schedule class</strong><small>Drag events on the calendar to reschedule, or resize to change duration</small></div>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="wfm-form-grid">
                  <div className="wfm-field is-full"><span>Class title</span><div className="is-val is-focus"><TypedText text="Science: Live Session" delayMs={500} speedMs={48} /></div></div>
                  <div className="wfm-field"><span>Module</span><div className="is-val">Science (SCI-001)</div></div>
                  <div className="wfm-field"><span>Teacher</span><div className="is-val">Mathu</div></div>
                  <div className="wfm-field"><span>Start date</span><div className="is-val">11/12/2026 <Calendar size={11} /></div></div>
                  <div className="wfm-field"><span>Time</span><div className="is-val">06:00 pm – 07:30 pm <Clock size={11} /></div></div>
                  <div className="wfm-field is-full">
                    <span>CLASS TYPE</span>
                    <div className="wfm-type-grid">
                      <div className="is-on"><CheckSquare size={12} /><Video size={12} /> Online class</div>
                      <div><Square size={12} /> Physical class</div>
                    </div>
                  </div>
                  <div className="wfm-field is-full"><span>Meeting link (optional)</span><div>https://meet.google.com/abc-xyz</div></div>
                </div>
                <div className="wfm-modal-foot">
                  <span className="wfm-btn-ghost">Cancel</span>
                  <span className="wfm-btn-primary">Schedule class</span>
                </div>
              </div>
            )}

            {idx === 5 && (
              <div className="wfm-scanner-card">
                <div className="scanner-head">
                  <div className="scanner-head-copy">
                    <div className="scanner-head-title"><Camera size={15} /><strong>Camera scanner</strong></div>
                    <span>Align student QR code within the frame or upload a QR image</span>
                  </div>
                  <div className="scanner-sound-btn"><Volume2 size={14} /></div>
                </div>
                <div className="scanner-dropzone">
                  <div className="scanner-icon-box scan-preview"><ScanLine size={24} /></div>
                  <p>Point your camera at a student&apos;s Tudy QR card, or upload a QR screenshot.</p>
                  <div className="scanner-btn-mock"><Camera size={14} /><span>Start camera</span></div>
                  <div className="scanner-toggle-row">
                    <span className="scanner-switch"><i /></span>
                    <span>Auto-start camera on page open</span>
                  </div>
                </div>
              </div>
            )}

            {idx === 6 && (
              <div className="wfm-qr-card">
                <div className="qr-card-left">
                  <div className="wfm-qr-brand">
                    <span className="tp-logo-pill wfm-qr-logo-pill"><Image src="/images/tudy-logo.png" alt="Tudy" width={1024} height={583} /></span>
                    <span className="qr-sub">tudy.lk · Student Card</span>
                  </div>
                  <div className="qr-student-meta">
                    <b className="qr-student-name">Bhargav</b>
                    <code className="qr-student-id">STU-2026-004</code>
                    <span className="qr-batch">Batch · Grade 09</span>
                  </div>
                </div>
                <div className="qr-code-wrap scan-preview" aria-hidden="true">
                  <svg viewBox="0 0 100 100" className="qr-svg">
                    <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
                    <rect x="14" y="14" width="10" height="10" fill="#111827" />
                    <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
                    <rect x="76" y="14" width="10" height="10" fill="#111827" />
                    <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
                    <rect x="14" y="76" width="10" height="10" fill="#111827" />
                    <path d="M40 8h8v8h-8zM54 8h6v12h-6zM40 22h12v6H40zM8 40h12v6H8zM26 40h8v14h-8zM40 36h18v6H40zM64 38h10v8H64zM82 40h12v6H82zM40 50h8v12h-8zM54 48h8v8h-8zM70 52h12v8H70zM40 68h10v8H40zM56 64h10v10H56zM72 68h18v6H72zM42 82h14v10H42zM64 80h10v12H64zM80 82h12v10H80z" fill="#111827" />
                  </svg>
                  <motion.div className="qr-laser" animate={{ top: ["10%", "84%", "10%"] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />
                </div>
              </div>
            )}

            {idx === 7 && (
              <div className="wfm-panel">
                <div className="tr-header">
                  <div>
                    <strong>Attendance records</strong>
                    <span>6 total records · Dec 7, 2026 – Dec 13, 2026</span>
                  </div>
                  <span className="wfm-btn-primary"><Download size={12} /> Export Report</span>
                </div>
                <div className="tr-table-wrap">
                  <table className="tr-table">
                    <thead>
                      <tr><th>DATE</th><th>STUDENT</th><th>BATCH</th><th>MODULE</th><th>SOURCE</th><th>STATUS</th><th aria-label="Actions" /></tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Dec 11, 2026</td>
                        <td><b>Bhargav</b><small>STU-2026-004</small></td>
                        <td>Grade 09</td>
                        <td><span className="tv-pill-blue">Science</span></td>
                        <td><span className="tr-qr-pill">Manual</span></td>
                        <td><span className="tr-present-pill">● Present</span></td>
                        <td><Trash2 size={13} className="tr-trash" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {idx === 8 && (
              <div className="wfm-panel">
                <div className="wfm-hero-banner">
                  <div>
                    <span className="wfm-date-pill">Friday, December 11</span>
                    <h4>Good afternoon, Mathu 👋</h4>
                    <p>2 batches · 2 students · 1 classes in the next 7 days</p>
                  </div>
                  <div className="wfm-banner-btns"><span><Users size={11} /> My batches</span></div>
                </div>
                <div className="wfm-kpi-grid4">
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Users size={13} /></span><small>Assigned batches</small><b>2</b><span>2 active</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico is-sky"><Users size={13} /></span><small>Total students</small><b>2</b><span>Across all your batches</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Calendar size={13} /></span><small>Classes this week</small><b>1</b><span>1 online · 0 physical</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Clock size={13} /></span><small>Next class</small><b>04:00 PM</b><span>Dec 11 · Grade 09</span></div>
                </div>
                <div className="wfm-split2">
                  <div className="wfm-subcard">
                    <strong>Students per batch</strong>
                    <div className="wfm-bar-row"><span>Physic <small>Grade 09</small></span><b>2</b></div>
                    <div className="wfm-bar-row"><span>Maths <small>Grade 09</small></span><b>2</b></div>
                  </div>
                  <div className="wfm-subcard">
                    <strong>Upcoming classes</strong>
                    <div className="wfm-upcoming-item">
                      <div><b>Physic</b><small>Dec 11 · 04:00 PM – 07:30 PM · Grade 09</small></div>
                      <span className="tv-pill-blue">Online</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {idx === 9 && (
              <div className="wfm-panel">
                <div className="wfm-tabs-bar">
                  <div className="wfm-tabs">
                    <span>Overview</span>
                    <span>Students</span>
                    <span className="is-active"><FolderOpen size={12} /> Study materials &amp; Assignments</span>
                  </div>
                  <span className="wfm-btn-primary"><Plus size={12} /> Add material / assignment</span>
                </div>
                <div className="wfm-empty-box">
                  <span className="wfm-empty-ico"><ClipboardList size={18} /></span>
                  <b>Assignments (0)</b>
                  <p>Create an assignment with a deadline and optional question file so students can submit their work.</p>
                  <span className="wfm-btn-primary"><Plus size={12} /> Add assignment</span>
                </div>
              </div>
            )}

            {idx === 10 && (
              <div className="wfm-modal">
                <div className="wfm-modal-head">
                  <div><strong>New notice</strong><small>Visible to students in the batches you choose.</small></div>
                  <span aria-hidden="true">×</span>
                </div>
                <div className="wfm-form-grid">
                  <div className="wfm-field is-full">
                    <span>Title</span>
                    <div className="is-val is-focus"><TypedText text="Term 1 Exam Marks - Mathematics" delayMs={500} speedMs={42} /></div>
                  </div>
                  <div className="wfm-field is-full">
                    <span>Message</span>
                    <div className="is-val"><TypedText text="Results published for Grade 09." delayMs={1950} speedMs={40} /></div>
                  </div>
                  <div className="wfm-field is-full">
                    <span>Batches</span>
                    <div className="wfm-chip-row"><span className="is-selected">Grade 09</span></div>
                  </div>
                  <div className="wfm-field"><span>Priority</span><div className="is-val">Medium</div></div>
                  <div className="wfm-field"><span>Expires on</span><div className="is-val">25/12/2026 <Calendar size={11} /></div></div>
                  <div className="wfm-field is-full">
                    <span>Upload Marks Excel File (optional · .xlsx, .xls)</span>
                    <div className="wfm-upload-zone"><FileSpreadsheet size={14} /> Choose an Excel marks sheet (.xlsx, .xls)</div>
                  </div>
                </div>
                <div className="wfm-modal-foot">
                  <span className="wfm-btn-ghost">Cancel</span>
                  <span className="wfm-btn-primary">Publish notice</span>
                </div>
              </div>
            )}

            {idx === 11 && (
              <div className="wfm-panel">
                <div className="wfm-subhead">
                  <span>Read-only. Salary is managed by the institute&apos;s administration.</span>
                  <span className="wfm-year-pill">2026</span>
                </div>
                <div className="wfm-kpi-grid3">
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Wallet size={13} /></span><small>Paid in 2026</small><b>LKR 40,000</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico is-sky"><CreditCard size={13} /></span><small>Monthly average</small><b>LKR 40,000</b><span>1 payment</span></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Clock size={13} /></span><small>Pending</small><b>LKR 0</b></div>
                </div>
                <div className="tr-table-wrap">
                  <table className="tr-table">
                    <thead><tr><th>MONTH</th><th>NET SALARY</th><th>PAID ON</th><th>REFERENCE / RECEIPT</th><th>STATUS</th><th aria-label="Receipt" /></tr></thead>
                    <tbody>
                      <tr>
                        <td><b>December 2026</b></td>
                        <td><b>LKR 40,000</b></td>
                        <td>Dec 11, 2026</td>
                        <td>TCH-RCP-2026-001</td>
                        <td><span className="tv-pill-blue">Paid</span></td>
                        <td><span className="wfm-mini-btn"><Download size={10} /> Receipt</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {idx === 12 && (
              <div className="wfm-panel">
                <div className="wfm-hero-banner">
                  <div>
                    <span className="wfm-date-pill">Friday, December 11</span>
                    <h4>Good afternoon, Bhargav 👋</h4>
                    <p>1 classes in the next 7 days · No attendance yet · LKR 10,000 outstanding</p>
                  </div>
                  <div className="wfm-banner-btns">
                    <span><BookOpen size={11} /> My Modules</span>
                    <span><CreditCard size={11} /> Payments</span>
                    <span><Calendar size={11} /> Next class</span>
                  </div>
                </div>
                <div className="wfm-kpi-grid5">
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><BookOpen size={12} /></span><small>Registered modules</small><b>2</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico is-sky"><Calendar size={12} /></span><small>Classes this week</small><b>1</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><UserCheck size={12} /></span><small>Attendance rate</small><b>—</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><ClipboardList size={12} /></span><small>Open assignments</small><b>0</b></div>
                  <div className="wfm-kpi"><span className="wfm-kpi-ico"><Wallet size={12} /></span><small>Outstanding balance</small><b>LKR 10,000</b></div>
                </div>
                <div className="wfm-split2">
                  <div className="wfm-subcard is-center">
                    <Megaphone size={16} />
                    <strong>Notices &amp; announcements</strong>
                    <small>0 active for your batch</small>
                  </div>
                  <div className="wfm-subcard">
                    <strong>Upcoming classes</strong>
                    <div className="wfm-upcoming-item">
                      <div><b>Science: Live Session</b><small>Fri · 04:00 PM – 07:30 PM · Mathu</small></div>
                      <span className="tv-pill-blue">ONLINE</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {idx === 13 && (
              <div className="wfm-panel">
                <div className="wfm-tabs-bar">
                  <div><strong>My Modules</strong><small className="wfm-sub-txt">You&apos;re registered for 2 modules.</small></div>
                  <div className="wfm-tabs">
                    <span className="is-active">Modules</span>
                    <span>Timetable</span>
                  </div>
                </div>
                <div className="wfm-search-bar is-active-search"><Search size={12} /> <TypedText text="Physic" delayMs={500} speedMs={85} /></div>
                <div className="wfm-split2">
                  <div className="wfm-mod-card">
                    <div className="wfm-mod-head"><span className="wfm-kpi-ico"><BookOpen size={12} /></span><span className="tv-pill-blue">PHY-001</span></div>
                    <b>Physic</b><small>Advanced Level · Mathu</small>
                    <span className="wfm-mod-meta">Fri · 4:00 PM – 7:30 PM</span>
                    <div className="wfm-mod-foot"><span>Next: Dec 11, 04:00 PM</span><b>View →</b></div>
                  </div>
                  <div className="wfm-mod-card">
                    <div className="wfm-mod-head"><span className="wfm-kpi-ico is-sky"><BookOpen size={12} /></span><span className="tv-pill-blue">MAT-001</span></div>
                    <b>Maths</b><small>Mathematics · Mathu</small>
                    <span className="wfm-mod-meta">No sessions scheduled</span>
                    <div className="wfm-mod-foot"><span>No upcoming class</span><b>View →</b></div>
                  </div>
                </div>
              </div>
            )}
  </>;
}

const snapshots = [
  ["Institute overview", "Students", "3", "Teachers", "2"],
  ["Student registration", "Student", "Bhargav", "Student ID", "STU-2026-004"],
  ["Teacher account", "Teacher", "Mathu", "Batch", "Grade 09"],
  ["Module setup", "Maths", "MAT-001", "Monthly fee", "LKR 5,000"],
  ["Schedule a class", "Friday", "6:00 PM", "Format", "Online"],
  ["Front-desk scanner", "Camera", "Ready", "Check-in", "Scan QR card"],
  ["Student QR card", "Bhargav", "Grade 09", "QR card", "Verified"],
  ["Attendance register", "Bhargav", "Present", "Batch", "Grade 09"],
  ["Teaching schedule", "Teacher", "Mathu", "Next class", "Friday, 4 PM"],
  ["Learning materials", "Batch", "Grade 09", "Notes", "Algebra.pdf"],
  ["Class notices", "Audience", "Grade 09", "Notice", "Exam results"],
  ["Teacher payments", "Salary", "Recorded", "Receipt", "PDF ready"],
  ["Student overview", "Modules", "2", "Balance", "LKR 10,000"],
  ["My timetable", "Teacher", "Mathu", "Next class", "Friday, 4 PM"],
];

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function PhoneFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  const running = !reduced;
  const scene = scenes[idx];
  const [title, label, value, second, result] = snapshots[idx];
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIdx(i => (i+1)%scenes.length), open ? 7500 : 4600);
    return () => window.clearInterval(timer);
  }, [running,open]);

  function move(delta:number) {
    setIdx(i => (i + delta + scenes.length) % scenes.length);
  }
  const controls = <div className="fp-controls">
    <button aria-label="Previous step" onClick={()=>move(-1)}><ChevronLeft /></button>
    <button aria-label="Next step" onClick={()=>move(1)}><ChevronRight /></button>
    <button aria-label="Restart" onClick={()=>setIdx(0)}><RotateCcw /></button>
  </div>;
  const status = <div className="fp-status"><span>{scene.portal}</span>{idx+1} / {scenes.length}</div>;
  return <div className="feature-phone">
    {status}
    <button className="fp-preview" aria-label="Open fullscreen demonstration" onClick={()=>{
      dialog.current?.showModal();
      setOpen(true);
    }}>
      <span key={scene.id} className="fp-sample">
        <strong>{title}</strong>
        <span>{label}<b>{value}</b></span>
        <span>{second}<b>{result}</b></span>
      </span>
      <span className="fp-expand"><Maximize2 size={17}/> View fullscreen demo</span>
    </button>
    {controls}
    <dialog ref={dialog} aria-label="Tudy workflow demonstration" onClose={()=>setOpen(false)}>
      <div className="fp-top">{status}<button aria-label="Close demonstration" onClick={()=>dialog.current?.close()}><X /></button></div>
      {open && <>
        <div className="fp-detail" key={idx}>
          <h3>{title}</h3><p>{scene.action}</p>
          <Scene idx={idx} />
        </div>
        {controls}
      </>}
    </dialog>
  </div>;
}
