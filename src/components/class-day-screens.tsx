"use client";

import { motion } from "motion/react";
import { AlertTriangle, Calendar, Camera, CheckCircle2, ChevronDown, CreditCard, Download, ScanLine, Trash2, UserCheck, Volume2, Wallet } from "lucide-react";

/** Screen 1: Camera scanner idle state recreated in pure code. */
export function ScannerIdleScreen() {
  return (
    <motion.div
      className="tudy-screen tudy-scanner-card"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="scanner-head">
        <div className="scanner-head-copy">
          <div className="scanner-head-title">
            <Camera size={16} aria-hidden />
            <strong>Camera scanner</strong>
          </div>
          <span>Align student QR code within the frame or upload a QR image</span>
        </div>
        <div className="scanner-sound-btn" aria-hidden="true">
          <Volume2 size={15} />
        </div>
      </div>

      <div className="scanner-dropzone">
        <div className="scanner-icon-box scan-preview">
          <ScanLine size={24} aria-hidden />
        </div>
        <p>Point your camera at a student&apos;s Tudy QR card, or upload a QR screenshot.</p>
        <div className="scanner-btn-mock" aria-hidden="true">
          <Camera size={15} />
          <span>Start camera</span>
        </div>
        <div className="scanner-toggle-row" aria-hidden="true">
          <span className="scanner-switch"><i /></span>
          <span>Auto-start camera on page open</span>
        </div>
      </div>
    </motion.div>
  );
}

/** Screen 2: Tudy Student QR Card recreated in pure code with live laser sweep. */
export function StudentQrCardScreen() {
  return (
    <motion.div
      className="tudy-screen tudy-qr-card"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="qr-card-left">
        <div>
          <strong className="qr-brand">Tudy</strong>
          <span className="qr-sub">Tuition Institute · Student Card</span>
        </div>
        <div className="qr-student-meta">
          <b className="qr-student-name">Bhargav</b>
          <code className="qr-student-id">STU-2026-004</code>
          <span className="qr-batch">Batch · Grade 09</span>
        </div>
        <p className="qr-hint">Scan this code at the front desk to mark attendance.</p>
      </div>
      <div className="qr-code-wrap scan-preview" aria-hidden="true">
        <svg viewBox="0 0 100 100" className="qr-svg">
          <rect x="6" y="6" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
          <rect x="14" y="14" width="10" height="10" fill="#111827" />
          <rect x="68" y="6" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
          <rect x="76" y="14" width="10" height="10" fill="#111827" />
          <rect x="6" y="68" width="26" height="26" rx="3" fill="none" stroke="#111827" strokeWidth="6" />
          <rect x="14" y="76" width="10" height="10" fill="#111827" />
          <path
            d="M40 8h8v8h-8zM54 8h6v12h-6zM40 22h12v6H40zM8 40h12v6H8zM26 40h8v14h-8zM40 36h18v6H40zM64 38h10v8H64zM82 40h12v6H82zM40 50h8v12h-8zM54 48h8v8h-8zM70 52h12v8H70zM40 68h10v8H40zM56 64h10v10H56zM72 68h18v6H72zM42 82h14v10H42zM64 80h10v12H64zM80 82h12v10H80z"
            fill="#111827"
          />
        </svg>
        <motion.div
          className="qr-laser"
          animate={{ top: ["10%", "84%", "10%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

/** Screen 3: Student Verified & Tuition Payment Details recreated in pure code. */
export function StudentVerifiedScreen() {
  return (
    <motion.div
      className="tudy-screen tudy-verified-card"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="tv-topbar">
        <span><CheckCircle2 size={14} aria-hidden /> Student Verified &amp; Eligible</span>
        <span aria-hidden="true">×</span>
      </div>
      <div className="tv-body">
        <div className="tv-profile">
          <div className="tv-avatar">B</div>
          <div>
            <div className="tv-name">Bhargav</div>
            <div className="tv-id">STU-2026-004</div>
            <div className="tv-badges">
              <span className="tv-pill-blue">Grade 09</span>
              <span className="tv-pill-slate">● Active</span>
            </div>
          </div>
        </div>
        <div className="tv-banner">Student verified successfully</div>
        <div className="tv-class-time">
          <div className="tv-class-time-head">
            <Calendar size={12} aria-hidden />
            <span>Current class time</span>
          </div>
          <span className="tv-time-chip"><b>Science</b> · 14:00 – 19:30</span>
        </div>
        <div className="tv-modules is-stacked">
          <span className="tv-label">Registered modules</span>
          <div className="tv-mod-row">
            <span className="tv-mod-active">Maths</span>
            <span className="tv-mod">Physic</span>
            <span className="tv-mod">English</span>
            <span className="tv-mod">Science</span>
          </div>
        </div>
        <div className="tv-fees-head">
          <div>
            <strong>Tuition payment details</strong>
            <span>Pending tuition balance across previous and current month</span>
          </div>
          <span className="tv-unpaid">Partial</span>
        </div>
        <div className="tv-month-card">
          <div className="tv-month-top">
            <div className="tv-month-title">
              <span className="tv-month-ico" aria-hidden><Calendar size={13} /></span>
              <div><b>December 2026</b><small>Current Month</small></div>
            </div>
            <span className="tv-pending-pill"><AlertTriangle size={11} aria-hidden /> Partial</span>
          </div>
          <div className="tv-amounts">
            <div><small>Total monthly fees</small><b>LKR 155,000</b></div>
            <div><small>Paid</small><b className="text-green">LKR 77,500</b></div>
            <div><small>Pending</small><b className="text-orange">LKR 77,500</b></div>
          </div>
          <div className="tv-progress-wrap">
            <div className="tv-progress-labels">
              <span>Payment progress</span>
              <b>50% paid</b>
            </div>
            <div className="tv-progress-track"><span style={{ width: "50%" }} /></div>
          </div>
        </div>
        <div className="tv-total-bar">
          <div>
            <span className="tv-total-ico" aria-hidden><Wallet size={13} /></span>
            <div><b>TOTAL OUTSTANDING BALANCE</b><small>Dec 2026 pending balance</small></div>
          </div>
          <strong>LKR 77,500</strong>
        </div>
        <div className="tv-actions" aria-hidden="true">
          <span className="tv-select"><span>Maths (MAT-001)</span><ChevronDown size={13} /></span>
          <span className="tv-btn-primary"><UserCheck size={13} /> Mark Present</span>
          <span className="tv-btn-ghost"><CreditCard size={13} /> Pay</span>
        </div>
        <div className="tv-footer-row" aria-hidden="true">
          <div className="tv-change-pills">
            <span>Change:</span>
            <span className="tv-mini-pill">Late</span>
            <span className="tv-mini-pill">Excused</span>
            <span className="tv-mini-pill">Absent</span>
          </div>
          <span className="tv-scan-next">Scan Next →</span>
        </div>
      </div>
    </motion.div>
  );
}

/** Screen 4: Attendance records table recreated in pure code. */
export function AttendanceRecordsScreen() {
  return (
    <motion.div
      className="tudy-screen tudy-records-card"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="tr-header">
        <div>
          <strong>Attendance records</strong>
          <span>1 total records</span>
        </div>
        <span className="tr-export" aria-hidden="true"><Download size={13} /> Export Report</span>
      </div>
      <div className="tr-table-wrap">
        <table className="tr-table">
          <thead>
            <tr>
              <th>DATE</th>
              <th>STUDENT</th>
              <th>BATCH</th>
              <th>MODULE</th>
              <th>SOURCE</th>
              <th>STATUS</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            <motion.tr
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
            >
              <td>Dec 8, 2026</td>
              <td><b>Bhargav</b><small>STU-2026-004</small></td>
              <td>Grade 09</td>
              <td><span className="tv-pill-blue">Maths</span></td>
              <td><span className="tr-qr-pill"><ScanLine size={11} aria-hidden /> Qr</span></td>
              <td><span className="tr-present-pill">● Present</span></td>
              <td><Trash2 size={13} aria-hidden className="tr-trash" /></td>
            </motion.tr>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
