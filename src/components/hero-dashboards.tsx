"use client";

import Image from "next/image";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  LayoutGrid,
  Megaphone,
  QrCode,
  Search,
  Settings,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

/** Exact code recreation of the Tudy Admin Portal screenshot. */
export function AdminPortalDashboard() {
  return (
    <div className="tp-window tp-admin" aria-hidden="true">
      <aside className="tp-sidebar">
        <div className="tp-brand-row">
          <span className="tp-logo-pill"><Image src="/images/tudy-logo.png" alt="" width={1024} height={583} /></span>
          <span className="tp-portal-badge">Admin Portal</span>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">MAIN</span>
          <div className="tp-nav-item is-active"><LayoutGrid size={10} /> Overview</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">ACADEMICS</span>
          <div className="tp-nav-item"><GraduationCap size={10} /> Students</div>
          <div className="tp-nav-item"><Users size={10} /> Teachers</div>
          <div className="tp-nav-item"><BookOpen size={10} /> Modules</div>
          <div className="tp-nav-item"><ClipboardCheck size={10} /> Attendance</div>
          <div className="tp-nav-item"><CalendarDays size={10} /> Classes</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">OPERATIONS</span>
          <div className="tp-nav-item"><Wallet size={10} /> Income &amp; Expenses</div>
          <div className="tp-nav-item"><CreditCard size={10} /> Tuition Fees</div>
          <div className="tp-nav-item"><Megaphone size={10} /> Notices</div>
          <div className="tp-nav-item"><Bell size={10} /> Notifications</div>
          <div className="tp-nav-item"><QrCode size={10} /> QR Scanner</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">INSIGHTS</span>
          <div className="tp-nav-item"><ChartNoAxesColumnIncreasing size={10} /> Analytics</div>
        </div>
        <div className="tp-nav-footer">
          <div className="tp-nav-item"><Settings size={10} /> Settings</div>
          <div className="tp-user-chip">
            <span className="tp-avatar-sm">SA</span>
            <div><b>System …</b><small>Admin</small></div>
          </div>
        </div>
      </aside>

      <div className="tp-main">
        <div className="tp-topbar">
          <div><b>Overview</b><small>Home &gt; Dashboard</small></div>
          <div className="tp-top-actions">
            <span className="tp-search"><Search size={9} /> Search students, teachers, modules..</span>
            <span className="tp-icon-btn"><Bell size={10} /></span>
            <span className="tp-user-pill"><i>SA</i> System A.</span>
          </div>
        </div>

        <div className="tp-hero-banner">
          <div className="tp-banner-copy">
            <span className="tp-date-pill">Tuesday, December 8</span>
            <strong>Good morning, System 👋</strong>
            <small>1 classes today · 0 attendance entries marked · 1 students with pending fees.</small>
          </div>
          <div className="tp-banner-btns">
            <span><UserPlus size={9} /> Add Student</span>
            <span><ClipboardCheck size={9} /> Mark Attendance</span>
            <span><CreditCard size={9} /> Record Payment</span>
            <span><QrCode size={9} /> Open QR Scanner</span>
          </div>
        </div>

        <div className="tp-kpi-grid">
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><GraduationCap size={10} /></span><span className="tp-trend">↗ 100%</span></div>
            <small>Total students</small><b>2</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><UserCheck size={10} /></span></div>
            <small>Active students</small><b>2</b><span className="tp-kpi-sub">100% of enrolment</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Users size={10} /></span></div>
            <small>Total teachers</small><b>1</b><span className="tp-kpi-sub">1 currently active</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><BookOpen size={10} /></span></div>
            <small>Active modules</small><b>2</b><span className="tp-kpi-sub">2 modules in total</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark">%</span></div>
            <small>Today&apos;s attendance</small><b>—</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><TrendingUp size={10} /></span></div>
            <small>Monthly income</small><b>LKR 0</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><TrendingDown size={10} /></span></div>
            <small>Monthly expenses</small><b>LKR 0</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><CreditCard size={10} /></span></div>
            <small>Outstanding payments</small><b>LKR 5,000</b><span className="tp-kpi-sub">1 students with balances</span>
          </div>
        </div>

        <div className="tp-bottom-row">
          <div className="tp-panel">
            <div className="tp-panel-head"><b>Income vs expenses</b><small>● Income · ● Expenses</small></div>
            <div className="tp-chart-lines"><i /><i /><i /></div>
          </div>
          <div className="tp-panel">
            <div className="tp-panel-head"><b>Upcoming classes</b><small>Calendar →</small></div>
            <div className="tp-session-row">
              <span className="tp-date-box"><small>DEC</small><b>08</b></span>
              <div><b>English class</b><small>06:00 PM · Kajaluxmy Kanesarama</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Exact code recreation of the Tudy Teacher Portal screenshot. */
export function TeacherPortalDashboard() {
  return (
    <div className="tp-window tp-teacher" aria-hidden="true">
      <aside className="tp-sidebar">
        <div className="tp-brand-row">
          <span className="tp-logo-pill"><Image src="/images/tudy-logo.png" alt="" width={1024} height={583} /></span>
          <span className="tp-portal-badge">Teacher Portal</span>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">MAIN</span>
          <div className="tp-nav-item is-active"><LayoutGrid size={10} /> Overview</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">TEACHING</span>
          <div className="tp-nav-item"><Users size={10} /> My Batches</div>
          <div className="tp-nav-item"><BookOpen size={10} /> Modules</div>
          <div className="tp-nav-item"><ClipboardCheck size={10} /> Attendance</div>
          <div className="tp-nav-item"><CalendarDays size={10} /> Schedule</div>
          <div className="tp-nav-item"><Megaphone size={10} /> Notices</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">ACCOUNT</span>
          <div className="tp-nav-item"><CreditCard size={10} /> Payments</div>
          <div className="tp-nav-item"><Bell size={10} /> Notifications</div>
        </div>
        <div className="tp-nav-footer">
          <div className="tp-nav-item"><Settings size={10} /> Settings</div>
          <div className="tp-user-chip">
            <span className="tp-avatar-sm">KK</span>
            <div><b>Kajaluxmy</b><small>TCH-001</small></div>
          </div>
        </div>
      </aside>

      <div className="tp-main">
        <div className="tp-topbar">
          <div><b>Overview</b><small>Home &gt; Teacher</small></div>
          <div className="tp-top-actions">
            <span className="tp-search"><Search size={9} /> Search batches, students..</span>
            <span className="tp-icon-btn"><Bell size={10} /></span>
            <span className="tp-user-pill"><i>KK</i> Kajaluxmy K.</span>
          </div>
        </div>

        <div className="tp-hero-banner">
          <div className="tp-banner-copy">
            <span className="tp-date-pill">Tuesday, December 8</span>
            <strong>Good morning, Kajaluxmy 👋</strong>
            <small>2 batches · 1 students · 0 classes in the next 7 days</small>
          </div>
          <div className="tp-banner-btns">
            <span><Users size={9} /> My Batches</span>
            <span><ClipboardCheck size={9} /> Mark Attendance</span>
            <span><CalendarDays size={9} /> Schedule</span>
          </div>
        </div>

        <div className="tp-kpi-grid">
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Users size={10} /></span><span className="tp-trend">Active</span></div>
            <small>Assigned batches</small><b>2</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><UserCheck size={10} /></span></div>
            <small>Total students</small><b>1</b><span className="tp-kpi-sub">Enrolled in batches</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><CalendarDays size={10} /></span></div>
            <small>Classes this week</small><b>0</b><span className="tp-kpi-sub">Scheduled sessions</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><BookOpen size={10} /></span></div>
            <small>Assigned modules</small><b>2</b><span className="tp-kpi-sub">Maths &amp; English</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark">%</span></div>
            <small>Avg. attendance</small><b>100%</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><ClipboardCheck size={10} /></span></div>
            <small>Marked today</small><b>0</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Megaphone size={10} /></span></div>
            <small>Active notices</small><b>1</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Wallet size={10} /></span></div>
            <small>Monthly payout</small><b>LKR 0</b><span className="tp-kpi-sub">Current cycle</span>
          </div>
        </div>

        <div className="tp-bottom-row">
          <div className="tp-panel">
            <div className="tp-panel-head"><b>Students per batch</b><small>All batches →</small></div>
            <div className="tp-batch-bar"><span>Maths · Grade 09</span><b>0</b></div>
            <div className="tp-bar-track"><i style={{ width: "8%" }} /></div>
            <div className="tp-batch-bar"><span>English · Grade 09</span><b>1</b></div>
            <div className="tp-bar-track"><i style={{ width: "100%" }} /></div>
          </div>
          <div className="tp-panel">
            <div className="tp-panel-head"><b>Recent notices</b><small>View all →</small></div>
            <div className="tp-session-row">
              <span className="tp-date-box"><small>DEC</small><b>08</b></span>
              <div><b>Term schedule published</b><small>Grade 09 · English &amp; Maths</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Exact code recreation of the Tudy Student Portal in the same design system. */
export function StudentPortalDashboard() {
  return (
    <div className="tp-window tp-student" aria-hidden="true">
      <aside className="tp-sidebar">
        <div className="tp-brand-row">
          <span className="tp-logo-pill"><Image src="/images/tudy-logo.png" alt="" width={1024} height={583} /></span>
          <span className="tp-portal-badge">Student Portal</span>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">MAIN</span>
          <div className="tp-nav-item is-active"><LayoutGrid size={10} /> Overview</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">LEARNING</span>
          <div className="tp-nav-item"><BookOpen size={10} /> Modules</div>
          <div className="tp-nav-item"><CalendarDays size={10} /> Timetable</div>
          <div className="tp-nav-item"><ClipboardCheck size={10} /> Attendance</div>
          <div className="tp-nav-item"><QrCode size={10} /> My QR Card</div>
        </div>
        <div className="tp-nav-group">
          <span className="tp-nav-label">FEES</span>
          <div className="tp-nav-item"><CreditCard size={10} /> Payments</div>
          <div className="tp-nav-item"><Megaphone size={10} /> Notices</div>
          <div className="tp-nav-item"><Bell size={10} /> Notifications</div>
        </div>
        <div className="tp-nav-footer">
          <div className="tp-nav-item"><Settings size={10} /> Settings</div>
          <div className="tp-user-chip">
            <span className="tp-avatar-sm">JH</span>
            <div><b>Bhargav</b><small>STU-2026-004</small></div>
          </div>
        </div>
      </aside>

      <div className="tp-main">
        <div className="tp-topbar">
          <div><b>Overview</b><small>Home &gt; Student</small></div>
          <div className="tp-top-actions">
            <span className="tp-search"><Search size={9} /> Search modules, classes..</span>
            <span className="tp-icon-btn"><Bell size={10} /></span>
            <span className="tp-user-pill"><i>BH</i> Bhargav</span>
          </div>
        </div>

        <div className="tp-hero-banner">
          <div className="tp-banner-copy">
            <span className="tp-date-pill">Grade 09 · Active</span>
            <strong>Good morning, Bhargav 👋</strong>
            <small>2 enrolled modules · Next class today at 6:00 PM</small>
          </div>
          <div className="tp-banner-btns">
            <span><QrCode size={9} /> My QR Card</span>
            <span><BookOpen size={9} /> Modules</span>
            <span><CreditCard size={9} /> Pay Fees</span>
          </div>
        </div>

        <div className="tp-kpi-grid">
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><BookOpen size={10} /></span></div>
            <small>Enrolled modules</small><b>2</b><span className="tp-kpi-sub">Active this month</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><ClipboardCheck size={10} /></span><span className="tp-trend">100%</span></div>
            <small>Attendance rate</small><b>100%</b><span className="tp-kpi-sub">Last 30 days</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><CalendarDays size={10} /></span></div>
            <small>Next class</small><b>2:00 PM</b><span className="tp-kpi-sub">Maths · MAT-001</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-sky"><CreditCard size={10} /></span></div>
            <small>Outstanding</small><b>LKR 5,000</b><span className="tp-kpi-sub">1 pending invoice</span>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><QrCode size={10} /></span></div>
            <small>QR pass status</small><b>Active</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><GraduationCap size={10} /></span></div>
            <small>Batch</small><b>Grade 09</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Megaphone size={10} /></span></div>
            <small>Unread notices</small><b>1</b>
          </div>
          <div className="tp-kpi">
            <div className="tp-kpi-top"><span className="tp-kpi-ico is-dark"><Wallet size={10} /></span></div>
            <small>Paid this term</small><b>LKR 5,000</b><span className="tp-kpi-sub">Up to date</span>
          </div>
        </div>

        <div className="tp-bottom-row">
          <div className="tp-panel">
            <div className="tp-panel-head"><b>Today&apos;s module</b><small>Active</small></div>
            <div className="tp-session-row">
              <span className="tp-date-box"><small>DEC</small><b>08</b></span>
              <div><b>Maths · MAT-001</b><small>QR Attendance Ready · 14:00 – 19:30</small></div>
            </div>
          </div>
          <div className="tp-panel">
            <div className="tp-panel-head"><b>My QR pass</b><small>Ready to scan</small></div>
            <div className="tp-session-row">
              <span className="tp-date-box"><QrCode size={12} /></span>
              <div><b>STU-2026-004</b><small>Show at class entrance</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Menu, Moon } from "lucide-react";

/** Exact code recreation of the Tudy Mobile Overview screenshot. */
export function MobilePhoneDashboard() {
  return (
    <div className="tp-mobile-app" aria-hidden="true">
      <div className="tpm-topbar">
        <div className="tpm-left">
          <span className="tpm-menu"><Menu size={11} /></span>
          <b>Overview</b>
        </div>
        <div className="tpm-actions">
          <span><Search size={10} /></span>
          <span className="tpm-bell"><Bell size={10} /><i>1</i></span>
          <span><Moon size={10} /></span>
          <span className="tpm-sa">SA</span>
        </div>
      </div>

      <div className="tpm-scroll-viewport">
        <div className="tpm-scroll-track">
          <div className="tpm-banner">
            <span className="tpm-date">Wednesday, December 9</span>
            <strong>Good afternoon, System 👋</strong>
            <small>0 classes today · 3 attendance entries marked · 2 students with pending fees.</small>
            <div className="tpm-btn-grid">
              <span><UserPlus size={8} /> Add Student</span>
              <span><ClipboardCheck size={8} /> Mark Attendance</span>
              <span><CreditCard size={8} /> Record Payment</span>
              <span><QrCode size={8} /> QR Scanner</span>
            </div>
          </div>

          <div className="tpm-kpi">
            <span className="tp-kpi-ico is-dark"><GraduationCap size={11} /></span>
            <small>Total students</small>
            <b>2</b>
          </div>
          <div className="tpm-kpi">
            <span className="tp-kpi-ico is-sky"><UserCheck size={11} /></span>
            <small>Active students</small>
            <b>2</b>
            <span className="tp-kpi-sub">100% of enrolment</span>
          </div>
          <div className="tpm-kpi">
            <span className="tp-kpi-ico is-dark"><Users size={11} /></span>
            <small>Total teachers</small>
            <b>2</b>
            <span className="tp-kpi-sub">2 currently active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
