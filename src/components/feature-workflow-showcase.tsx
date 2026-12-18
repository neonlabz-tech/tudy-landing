"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  GraduationCap,
  Layers3,
  Megaphone,
  QrCode,
  ScanLine,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

interface FeatureShowcaseProps {
  slug: string;
  name: string;
  description: string;
  steps: readonly string[];
  question: string;
  answer: string;
}

const FEATURE_META: Record<
  string,
  { portal: string; headline: string; caption: string }
> = {
  "student-management": {
    portal: "Admin Portal",
    headline: "Register & Enrol Students",
    caption: "Auto-generate student IDs, QR cards, and batch enrolments in seconds.",
  },
  "teacher-management": {
    portal: "Admin Portal",
    headline: "Onboard & Assign Teachers",
    caption: "Link teachers to subjects, batches, and weekly class schedules.",
  },
  "qr-attendance": {
    portal: "Admin Portal",
    headline: "Student QR Identity & Check-In",
    caption: "Scan Bhargav's QR card (STU-2026-004 · Grade 09) for instant check-in.",
  },
  "fee-management": {
    portal: "Admin Portal",
    headline: "Record LKR Tuition & Receipts",
    caption: "Log payments, track balances, and issue PDF receipts in one click.",
  },
  "class-scheduling": {
    portal: "Admin Portal",
    headline: "Schedule Classes Across Portals",
    caption: "Set day, time, and hall so teachers and students see updates live.",
  },
  "module-management": {
    portal: "Admin Portal",
    headline: "Organise Subjects & Batches",
    caption: "Group students by grade, fee tier, and teacher in one place.",
  },
  "student-portal": {
    portal: "Student Portal",
    headline: "My Modules, QR Card & Fees",
    caption: "Students check class times, download notes, and view payment history.",
  },
  "teacher-portal": {
    portal: "Teacher Portal",
    headline: "Assigned Batches & Notes",
    caption: "Teachers view rosters, mark attendance, and share study materials.",
  },
  "financial-management": {
    portal: "Admin Portal",
    headline: "Income, Expenses & Payouts",
    caption: "Track institute cashflow and teacher payouts alongside tuition fees.",
  },
  analytics: {
    portal: "Admin Portal",
    headline: "Live Attendance & Revenue",
    caption: "Spot attendance trends, fee collection rates, and batch growth.",
  },
  "notices-and-notifications": {
    portal: "Admin → All Portals",
    headline: "Instant Class Announcements",
    caption: "Publish timetable or exam notices straight to Teacher & Student portals.",
  },
};

function FeatureStageVisual({ slug, step }: { slug: string; step: number }) {
  switch (slug) {
    case "student-management":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <UserPlus size={16} aria-hidden />
              <strong>1. Create Student Profile</strong>
              <span className="fws-chip-blue">STU-2026-004</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Full Name</span><div>Bhargav S.</div></div>
              <div className="wfm-field"><span>Grade</span><div>Grade 09</div></div>
              <div className="wfm-field"><span>Guardian Phone</span><div>+94 77 412 8890</div></div>
              <div className="wfm-field"><span>Generated ID</span><div className="fws-text-green">STU-2026-004</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Layers3 size={16} aria-hidden />
              <strong>2. Assign Module &amp; Batch</strong>
              <span className="fws-chip-green">Enrolled</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Mathematics · Grade 09</strong><small>Batch A · Tuesday 4:00 pm · Hall 2</small></div>
                <span className="fws-chip-green">Assigned</span>
              </div>
              <div className="fws-banner-ok">
                <QrCode size={15} aria-hidden />
                <span>QR Card &amp; Student Portal login generated</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <UserCheck size={16} aria-hidden />
            <strong>3. Student Record · STU-2026-004</strong>
            <span className="fws-chip-green">Active</span>
          </div>
          <div className="wfm-kpi-grid3 fws-kpis">
            <div className="wfm-kpi"><span>Enrolled</span><strong>2 Batches</strong></div>
            <div className="wfm-kpi"><span>Attendance</span><strong className="fws-text-green">95%</strong></div>
            <div className="wfm-kpi"><span>Dec Fee</span><strong className="fws-text-green">Paid</strong></div>
          </div>
        </div>
      );

    case "teacher-management":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <UserPlus size={16} aria-hidden />
              <strong>1. Create Teacher Profile</strong>
              <span className="fws-chip-blue">TCH-001</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Teacher Name</span><div>Kajaluxmy K.</div></div>
              <div className="wfm-field"><span>Primary Subject</span><div>Mathematics · O/L</div></div>
              <div className="wfm-field"><span>Contact</span><div>+94 71 845 2210</div></div>
              <div className="wfm-field"><span>Portal Account</span><div className="fws-text-green">Login Ready</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Users size={16} aria-hidden />
              <strong>2. Batch Assignment</strong>
              <span className="fws-chip-green">2 Batches</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Mathematics · Grade 09</strong><small>Tuesday · 4:00 pm · 18 students</small></div>
                <span className="fws-chip-green">Assigned</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Mathematics · Grade 10</strong><small>Thursday · 3:30 pm · 24 students</small></div>
                <span className="fws-chip-green">Assigned</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <Calendar size={16} aria-hidden />
            <strong>3. Timetable Update · TCH-001</strong>
            <span className="fws-chip-blue">Synced</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Grade 10 · Thursday Slot</strong><small>Updated from 3:30 pm → 5:00 pm · Hall 1</small></div>
              <span className="fws-chip-green">Updated</span>
            </div>
            <div className="fws-banner-ok">
              <CheckCircle2 size={15} aria-hidden />
              <span>Teacher Portal &amp; class roster updated automatically</span>
            </div>
          </div>
        </div>
      );

    case "qr-attendance":
      if (step === 0) {
        return (
          <div className="wfm-qr-card fws-qr">
            <div className="wfm-qr-left">
              <Image src="/images/tudy-logo.png" alt="Tudy" width={1024} height={583} className="wfm-qr-logo" />
              <span className="wfm-qr-sub">tudy.lk · Student Card</span>
              <strong>Bhargav</strong>
              <span>STU-2026-004</span>
              <small>Batch · Grade 09</small>
            </div>
            <div className="wfm-qr-box">
              <QrCode size={66} strokeWidth={1.6} aria-hidden />
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-qr-card fws-qr">
            <div className="wfm-qr-left">
              <Image src="/images/tudy-logo.png" alt="Tudy" width={1024} height={583} className="wfm-qr-logo" />
              <span className="wfm-qr-sub">Scanning at Entrance…</span>
              <strong>Bhargav</strong>
              <span>STU-2026-004</span>
              <small className="fws-text-green">Verified · Marked Present ✓</small>
            </div>
            <div className="wfm-qr-box">
              <QrCode size={66} strokeWidth={1.6} aria-hidden />
              <motion.i
                className="wfm-qr-laser"
                animate={{ top: ["10%", "84%", "10%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <CheckCircle2 size={16} aria-hidden />
            <strong>3. Attendance History · Grade 09</strong>
            <span className="fws-chip-green">18 / 19 Present</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Bhargav S. · STU-2026-004</strong><small>Checked in at 4:02 pm · QR Scan</small></div>
              <span className="fws-chip-green">Present</span>
            </div>
            <div className="fws-list-row">
              <div><strong>Nethmi R. · STU-2026-011</strong><small>Checked in at 4:04 pm · QR Scan</small></div>
              <span className="fws-chip-green">Present</span>
            </div>
          </div>
        </div>
      );

    case "fee-management":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <CreditCard size={16} aria-hidden />
              <strong>1. Select Student &amp; Period</strong>
              <span className="fws-chip-blue">Dec 2026</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Student</span><div>Bhargav S. (STU-2026-004)</div></div>
              <div className="wfm-field"><span>Batch</span><div>Mathematics · Grade 09</div></div>
              <div className="wfm-field"><span>Monthly Fee</span><div>LKR 5,000</div></div>
              <div className="wfm-field"><span>Status</span><div className="fws-text-amber">Pending</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Wallet size={16} aria-hidden />
              <strong>2. Record Payment · #REC-108</strong>
              <span className="fws-chip-green">Recorded</span>
            </div>
            <div className="wfm-kpi-grid3 fws-kpis">
              <div className="wfm-kpi"><span>Monthly Fee</span><strong>LKR 5,000</strong></div>
              <div className="wfm-kpi"><span>Paid Now</span><strong className="fws-text-green">LKR 3,000</strong></div>
              <div className="wfm-kpi"><span>Balance</span><strong className="fws-text-amber">LKR 2,000</strong></div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <FileText size={16} aria-hidden />
            <strong>3. PDF Receipt · #REC-108</strong>
            <span className="fws-chip-green">Issued</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Receipt #REC-108 · Bhargav S.</strong><small>LKR 3,000 received · Mathematics Grade 09</small></div>
              <span className="fws-chip-blue">PDF Ready</span>
            </div>
            <div className="fws-banner-ok">
              <CheckCircle2 size={15} aria-hidden />
              <span>Payment history synced to Student Portal</span>
            </div>
          </div>
        </div>
      );

    case "class-scheduling":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Layers3 size={16} aria-hidden />
              <strong>1. Pick Module &amp; Batch</strong>
              <span className="fws-chip-blue">MAT-001</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Subject</span><div>Mathematics</div></div>
              <div className="wfm-field"><span>Batch</span><div>Grade 09 · Batch A</div></div>
              <div className="wfm-field"><span>Teacher</span><div>Kajaluxmy K.</div></div>
              <div className="wfm-field"><span>Enrolled</span><div>18 students</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Calendar size={16} aria-hidden />
              <strong>2. Set Day, Time &amp; Hall</strong>
              <span className="fws-chip-green">Weekly</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Tuesday · 4:00 pm – 6:00 pm</strong><small>Hall 2 · Main Building</small></div>
                <span className="fws-chip-green">Scheduled</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Saturday · 9:00 am – 11:00 am</strong><small>Hall 1 · Revision</small></div>
                <span className="fws-chip-blue">Optional</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <CheckCircle2 size={16} aria-hidden />
            <strong>3. Published Across Portals</strong>
            <span className="fws-chip-green">Live</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Teacher Portal · My Batches</strong><small>Kajaluxmy K. sees Tuesday 4:00 pm</small></div>
              <span className="fws-chip-green">Synced</span>
            </div>
            <div className="fws-list-row">
              <div><strong>Student Portal · My Modules</strong><small>18 students see Hall 2 timetable</small></div>
              <span className="fws-chip-green">Synced</span>
            </div>
          </div>
        </div>
      );

    case "module-management":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Layers3 size={16} aria-hidden />
              <strong>1. Create Subject Module</strong>
              <span className="fws-chip-blue">MAT-001</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Module Name</span><div>Mathematics · O/L</div></div>
              <div className="wfm-field"><span>Monthly Fee</span><div>LKR 5,000</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Users size={16} aria-hidden />
              <strong>2. Group Into Batches</strong>
              <span className="fws-chip-green">2 Batches</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Batch A · Grade 09</strong><small>Tuesday 4:00 pm · Hall 2</small></div>
                <span className="fws-chip-green">32 enrolled</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Batch B · Grade 09</strong><small>Saturday 9:00 am · Hall 1</small></div>
                <span className="fws-chip-green">28 enrolled</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <BookOpen size={16} aria-hidden />
            <strong>3. Linked Teacher &amp; Materials</strong>
            <span className="fws-chip-blue">Ready</span>
          </div>
          <div className="fws-banner-ok">
            <CheckCircle2 size={15} aria-hidden />
            <span>Kajaluxmy K. assigned · 4 study PDFs attached to MAT-001</span>
          </div>
        </div>
      );

    case "student-portal":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <GraduationCap size={16} aria-hidden />
              <strong>1. Student Portal Sign-In</strong>
              <span className="fws-chip-green">STU-2026-004</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Student</span><div>Bhargav S.</div></div>
              <div className="wfm-field"><span>Enrolled</span><div>Mathematics · Grade 09</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <BookOpen size={16} aria-hidden />
              <strong>2. My Modules &amp; Notes</strong>
              <span className="fws-chip-blue">4 Files</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Algebra_Notes_Week04.pdf</strong><small>Uploaded by Kajaluxmy K.</small></div>
                <span className="fws-chip-blue">Download</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Next Class</strong><small>Tuesday · 4:00 pm · Hall 2</small></div>
                <span className="fws-chip-green">On Schedule</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <CreditCard size={16} aria-hidden />
            <strong>3. QR Card &amp; Payments</strong>
            <span className="fws-chip-green">Verified</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Receipt #REC-108 · Dec 2026</strong><small>LKR 3,000 paid · Balance LKR 2,000</small></div>
              <span className="fws-chip-green">Paid</span>
            </div>
            <div className="fws-banner-ok">
              <QrCode size={15} aria-hidden />
              <span>Student QR Pass ready at front desk</span>
            </div>
          </div>
        </div>
      );

    case "teacher-portal":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <BookOpen size={16} aria-hidden />
              <strong>1. Teacher · My Batches</strong>
              <span className="fws-chip-blue">2 Batches</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Mathematics · Grade 09</strong><small>Tuesday · 4:00 pm · Hall 2</small></div>
                <span className="fws-chip-green">18 students</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Science · Grade 09</strong><small>Thursday · 3:30 pm · Hall 1</small></div>
                <span className="fws-chip-green">24 students</span>
              </div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Users size={16} aria-hidden />
              <strong>2. Batch Roster &amp; Attendance</strong>
              <span className="fws-chip-green">94% Avg</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Bhargav S. · STU-2026-004</strong><small>17 / 18 classes attended</small></div>
                <span className="fws-chip-green">Present</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Nethmi R. · STU-2026-011</strong><small>18 / 18 classes attended</small></div>
                <span className="fws-chip-green">Present</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <FileText size={16} aria-hidden />
            <strong>3. Share Class Materials</strong>
            <span className="fws-chip-green">Shared</span>
          </div>
          <div className="fws-list">
            <div className="fws-list-row">
              <div><strong>Algebra_Notes_Week04.pdf</strong><small>Visible in Student Portal · My Modules</small></div>
              <span className="fws-chip-blue">Uploaded</span>
            </div>
          </div>
        </div>
      );

    case "financial-management":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <TrendingUp size={16} aria-hidden />
              <strong>1. Tuition Fee Income</strong>
              <span className="fws-chip-green">LKR 185,000</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Mathematics · Grade 09</strong><small>32 students collected</small></div>
                <span className="fws-chip-green">LKR 110,000</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Science · Grade 10</strong><small>15 students collected</small></div>
                <span className="fws-chip-green">LKR 75,000</span>
              </div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Wallet size={16} aria-hidden />
              <strong>2. Teacher Payouts &amp; Expenses</strong>
              <span className="fws-chip-blue">LKR 82,000</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Kajaluxmy K. · Teacher Payout</strong><small>Mathematics · December</small></div>
                <span className="fws-chip-blue">LKR 62,000</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Hall &amp; Printing Expenses</strong><small>Monthly operational costs</small></div>
                <span className="fws-chip-blue">LKR 20,000</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <Wallet size={16} aria-hidden />
            <strong>3. Net Institute Balance</strong>
            <span className="fws-chip-green">LKR</span>
          </div>
          <div className="wfm-kpi-grid3 fws-kpis">
            <div className="wfm-kpi"><span>Income</span><strong className="fws-text-green">185,000</strong></div>
            <div className="wfm-kpi"><span>Outflow</span><strong className="fws-text-amber">82,000</strong></div>
            <div className="wfm-kpi"><span>Net</span><strong className="fws-text-green">103,000</strong></div>
          </div>
        </div>
      );

    case "analytics":
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <BarChart3 size={16} aria-hidden />
              <strong>1. Attendance Overview</strong>
              <span className="fws-chip-green">92% Avg</span>
            </div>
            <div className="fws-bars" aria-hidden="true">
              <span style={{ height: "78%" }} />
              <span style={{ height: "86%" }} />
              <span style={{ height: "84%" }} />
              <span style={{ height: "91%" }} />
              <span style={{ height: "95%" }} />
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <CreditCard size={16} aria-hidden />
              <strong>2. Fee Collection Rate</strong>
              <span className="fws-chip-green">94%</span>
            </div>
            <div className="wfm-kpi-grid3 fws-kpis">
              <div className="wfm-kpi"><span>Target</span><strong>196,000</strong></div>
              <div className="wfm-kpi"><span>Collected</span><strong className="fws-text-green">185,000</strong></div>
              <div className="wfm-kpi"><span>Pending</span><strong className="fws-text-amber">11,000</strong></div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <TrendingUp size={16} aria-hidden />
            <strong>3. Enrolment Growth</strong>
            <span className="fws-chip-green">+14%</span>
          </div>
          <div className="wfm-kpi-grid3 fws-kpis">
            <div className="wfm-kpi"><span>Students</span><strong>248</strong></div>
            <div className="wfm-kpi"><span>Batches</span><strong>12</strong></div>
            <div className="wfm-kpi"><span>Teachers</span><strong>6</strong></div>
          </div>
        </div>
      );

    default:
      if (step === 0) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Megaphone size={16} aria-hidden />
              <strong>1. Compose Announcement</strong>
              <span className="fws-chip-blue">Draft</span>
            </div>
            <div className="wfm-form-grid">
              <div className="wfm-field"><span>Title</span><div>Grade 09 Revision Class</div></div>
              <div className="wfm-field"><span>Message</span><div>Saturday 9:00 am · Hall 2 · Bring past papers</div></div>
            </div>
          </div>
        );
      }
      if (step === 1) {
        return (
          <div className="wfm-modal fws-card">
            <div className="wfm-modal-head">
              <Users size={16} aria-hidden />
              <strong>2. Select Target Portals</strong>
              <span className="fws-chip-blue">Grade 09</span>
            </div>
            <div className="fws-list">
              <div className="fws-list-row">
                <div><strong>Teacher Portal</strong><small>Kajaluxmy K. (Mathematics)</small></div>
                <span className="fws-chip-green">Selected</span>
              </div>
              <div className="fws-list-row">
                <div><strong>Student Portal</strong><small>18 enrolled students</small></div>
                <span className="fws-chip-green">Selected</span>
              </div>
            </div>
          </div>
        );
      }
      return (
        <div className="wfm-modal fws-card">
          <div className="wfm-modal-head">
            <Bell size={16} aria-hidden />
            <strong>3. Notice Delivered</strong>
            <span className="fws-chip-green">Sent</span>
          </div>
          <div className="fws-banner-ok">
            <UserCheck size={15} aria-hidden />
            <span>Delivered to 18 students &amp; 1 teacher in real time</span>
          </div>
        </div>
      );
  }
}

export function FeatureWorkflowShowcase({
  slug,
  name,
  description,
  steps,
  question,
  answer,
}: FeatureShowcaseProps) {
  const [activeStep, setActiveStep] = useState(0);
  const meta = FEATURE_META[slug] ?? {
    portal: "Admin Portal",
    headline: name,
    caption: description,
  };

  return (
    <div className="fws-wrap">
      <div className="wf-film-stage wf-two-col fws-stage">
        <div className="wf-stage-copy">
          <div className="fws-badges">
            <span className="wf-portal-pill">{meta.portal}</span>
          </div>
          <h2>{meta.headline}</h2>
          <p>{meta.caption}</p>

          <ol className="fws-steps" aria-label={`How ${name} works`}>
            {steps.map((step, index) => (
              <li key={step}>
                <button
                  type="button"
                  className={`fws-step-btn${activeStep === index ? " is-active" : ""}`}
                  onClick={() => setActiveStep(index)}
                  aria-current={activeStep === index ? "step" : undefined}
                >
                  <span className="fws-step-num">{index + 1}</span>
                  <span>{step}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="wf-stage-visual fws-visual">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${slug}-${activeStep}`}
              className="fws-visual-slot"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <FeatureStageVisual slug={slug} step={activeStep} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="fws-bottom">
        <div className="fws-faq">
          <small>
            <ScanLine size={13} aria-hidden /> Common question
          </small>
          <h3>{question}</h3>
          <p>{answer}</p>
        </div>

        <div className="fws-actions">
          <Link className="button primary" href="/book-demo" data-event="book_demo_click">
            Book a demo <ArrowRight size={16} aria-hidden />
          </Link>
          <Link className="button secondary" href="/pricing">
            Compare packages
          </Link>
          {slug.endsWith("-portal") && (
            <Link className="button secondary" href="/login">
              Portal login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
