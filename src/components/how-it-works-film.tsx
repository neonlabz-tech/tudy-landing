"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  FileText,
  GraduationCap,
  Megaphone,
  MousePointerClick,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  ScanLine,
  TrendingUp,
  UserCheck,
  UserPlus,
  Wallet,
} from "lucide-react";

const scenes = [
  { id: "setup", time: "00:00", title: "1. Institute setup", portal: "Admin · Onboarding", caption: "Register the institute, select Growth package, and create the administrator workspace." },
  { id: "enrol", time: "00:06", title: "2. Add teacher & QR card", portal: "Admin · Students & Teachers", caption: "Add teacher and student, assign to Mathematics · Grade 09, and generate the student QR card." },
  { id: "schedule", time: "00:12", title: "3. Schedule class", portal: "Admin → Teacher & Student", caption: "Schedule Tuesday 4:00 pm. The teacher sees the roster and the student sees the class time." },
  { id: "qr", time: "00:18", title: "4. Scan QR & mark present", portal: "Admin · QR Scanner", caption: "Scan STU-2026-004 at the front desk, verify the student, and mark attendance Present." },
  { id: "notes", time: "00:24", title: "5. Share algebra notes", portal: "Teacher → Student", caption: "Teacher uploads Algebra Notes.pdf; the student opens it right inside My Modules." },
  { id: "fees", time: "00:30", title: "6. Record LKR 3,000 fee", portal: "Admin → Student Payments", caption: "Office records LKR 3,000; student sees the receipt and remaining LKR 2,000 balance." },
  { id: "finance", time: "00:36", title: "7. Teacher pay & notice", portal: "Admin · Finance & Notices", caption: "Record teacher payout in Finance and publish a class notice to Teacher & Student portals." },
  { id: "analytics", time: "00:42", title: "8. Review analytics", portal: "Admin · Analytics", caption: "Review enrolment, attendance, income, and expenses in one clean analytics overview." },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function HowItWorksFilm() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIdx((s) => (s + 1) % scenes.length), 3600);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = scenes[idx];

  return (
    <div className="film-player">
      {/* Player Window Chrome */}
      <div className="film-topbar">
        <div className="film-dots" aria-hidden="true"><i /><i /><i /></div>
        <span className="film-url">app.tudy.lk · {current.portal}</span>
        <span className="film-time">{current.time} / 00:48</span>
      </div>

      {/* Main Animated UI Stage */}
      <div className="film-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="film-scene"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease }}
          >
            {idx === 0 && (
              <div className="fs-card">
                <div className="fs-head"><Building2 size={18} /> <strong>Sample Learning Centre</strong> <span className="fs-pill-blue">Growth Plan</span></div>
                <div className="fs-grid-2">
                  <div className="fs-box"><small>Workspace</small><b>Administrator Ready</b></div>
                  <div className="fs-box"><small>Portal URL</small><b>sample.tudy.lk</b></div>
                </div>
                <div className="fs-banner-ok"><CheckCircle2 size={16} /> Institute workspace created — ready to add teachers, students &amp; batches.</div>
              </div>
            )}

            {idx === 1 && (
              <div className="fs-split">
                <div className="fs-card">
                  <div className="fs-head"><UserPlus size={17} /> <strong>New Enrolment</strong></div>
                  <div className="fs-row"><span>Student</span><b>Sample Student · STU-2026-004</b></div>
                  <div className="fs-row"><span>Teacher</span><b>Kajaluxmy K. · TCH-001</b></div>
                  <div className="fs-row"><span>Batch</span><b>Mathematics · Grade 09</b></div>
                </div>
                <div className="fs-qr-card">
                  <div><strong>Tudy</strong><small>Student Card</small><b>STU-2026-004</b></div>
                  <div className="fs-qr-box"><QrCode size={42} /></div>
                </div>
              </div>
            )}

            {idx === 2 && (
              <div className="fs-card">
                <div className="fs-head"><CalendarDays size={18} /> <strong>Mathematics · Grade 09</strong> <span className="fs-pill-green">Scheduled</span></div>
                <div className="fs-split">
                  <div className="fs-box"><small>Teacher · My Batches</small><b>Roster synced (18 students)</b></div>
                  <div className="fs-box"><small>Student · My Modules</small><b>Tuesday · 4:00 pm · Hall 2</b></div>
                </div>
              </div>
            )}

            {idx === 3 && (
              <div className="fs-card">
                <div className="fs-head"><ScanLine size={18} /> <strong>QR Attendance Scanner</strong> <span className="fs-pill-green">● Present</span></div>
                <div className="fs-action-row">
                  <div className="fs-qr-mini">
                    <QrCode size={28} />
                    <motion.i className="fs-laser" animate={{ top: ["12%", "82%", "12%"] }} transition={{ duration: 1.4, repeat: Infinity }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <b>Sample Student · STU-2026-004</b>
                    <small>Mathematics · Grade 09 · Verified ✓</small>
                  </div>
                  <motion.span className="fs-btn" animate={{ scale: [1, 0.92, 1] }} transition={{ duration: 0.45, delay: 0.6 }}>
                    <UserCheck size={14} /> Mark Present
                    <motion.span className="fs-cursor" initial={{ opacity: 0, x: 10, y: 10 }} animate={{ opacity: [0, 1, 1], x: [10, 0, 0], y: [10, 0, 0] }} transition={{ duration: 0.5, delay: 0.2 }}>
                      <MousePointerClick size={14} />
                    </motion.span>
                  </motion.span>
                </div>
              </div>
            )}

            {idx === 4 && (
              <div className="fs-split">
                <div className="fs-card">
                  <div className="fs-head"><BookOpen size={17} /> <strong>Teacher · Upload Notes</strong></div>
                  <div className="fs-file"><FileText size={16} /> <div><b>Algebra_Notes_Week04.pdf</b><small>Shared with Mathematics · Grade 09</small></div></div>
                </div>
                <div className="fs-card">
                  <div className="fs-head"><GraduationCap size={17} /> <strong>Student · My Modules</strong></div>
                  <div className="fs-banner-ok"><CheckCircle2 size={15} /> Algebra_Notes_Week04.pdf available to open</div>
                </div>
              </div>
            )}

            {idx === 5 && (
              <div className="fs-card">
                <div className="fs-head"><CreditCard size={18} /> <strong>Tuition Payment Record</strong> <span className="fs-pill-blue">Receipt #REC-108</span></div>
                <div className="fs-grid-3">
                  <div className="fs-box"><small>Course fee</small><b>LKR 5,000</b></div>
                  <div className="fs-box"><small>Recorded payment</small><b className="text-green">LKR 3,000</b></div>
                  <div className="fs-box"><small>Outstanding</small><b className="text-orange">LKR 2,000</b></div>
                </div>
              </div>
            )}

            {idx === 6 && (
              <div className="fs-split">
                <div className="fs-card">
                  <div className="fs-head"><Wallet size={17} /> <strong>Finance · Teacher Payout</strong></div>
                  <div className="fs-row"><span>Kajaluxmy K.</span><b className="text-green">LKR 18,000 Paid</b></div>
                </div>
                <div className="fs-card">
                  <div className="fs-head"><Megaphone size={17} /> <strong>Published Notice</strong></div>
                  <div className="fs-row"><span><Bell size={13} /> Term test schedule</span><span className="fs-pill-green">Sent</span></div>
                </div>
              </div>
            )}

            {idx === 7 && (
              <div className="fs-card">
                <div className="fs-head"><BarChart3 size={18} /> <strong>Institute Analytics</strong> <span className="fs-pill-green"><TrendingUp size={12} /> +18%</span></div>
                <div className="fs-bars">
                  <div><motion.span style={{ height: "85%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, ease }} /><small>Enrolments</small></div>
                  <div><motion.span style={{ height: "94%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, delay: 0.08, ease }} /><small>Attendance</small></div>
                  <div><motion.span style={{ height: "78%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, delay: 0.16, ease }} /><small>Income</small></div>
                  <div><motion.span className="is-dark" style={{ height: "28%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.45, delay: 0.24, ease }} /><small>Expenses</small></div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption & Playback Bar */}
      <div className="film-footer">
        <div className="film-caption">
          <strong>{current.title}</strong>
          <p>{current.caption}</p>
        </div>
        <div className="film-controls">
          <button type="button" className="film-ctrl-btn" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}>
            {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button type="button" className="film-ctrl-btn" onClick={() => { setIdx(0); setPlaying(true); }} aria-label="Restart walkthrough">
            <RotateCcw size={15} aria-hidden />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* 8-Step Clickable Timeline */}
      <div className="film-timeline" role="tablist" aria-label="Walkthrough chapters">
        {scenes.map((scene, i) => (
          <button
            key={scene.id}
            type="button"
            role="tab"
            aria-selected={idx === i}
            className={"film-chapter" + (idx === i ? " is-active" : i < idx ? " is-done" : "")}
            onClick={() => { setPlaying(false); setIdx(i); }}
          >
            <span className="film-ch-bar" aria-hidden="true"><i /></span>
            <span className="film-ch-label">{scene.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
