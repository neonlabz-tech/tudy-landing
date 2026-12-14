"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SlideSelector, useCardRail } from "./home-slides";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  CreditCard,
  FileText,
  MousePointerClick,
  Plus,
  QrCode,
  ScanLine,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Wallet,
  WalletCards,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function BentoHighlights() {
  const { ref, onScroll, index, select } = useCardRail();
  const [qrStep, setQrStep] = useState(0);
  const [feeStep, setFeeStep] = useState(0);
  const [finStep, setFinStep] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(max-width: 767px) and (prefers-reduced-motion: reduce)");
    let id: number | undefined;
    function syncMotion() {
      window.clearInterval(id);
      if (reduce.matches) return;
      id = window.setInterval(() => {
        setQrStep((s) => (s + 1) % 4);
        setFeeStep((s) => (s + 1) % 4);
        setFinStep((s) => (s + 1) % 4);
      }, 2200);
    }
    syncMotion();
    reduce.addEventListener("change", syncMotion);
    return () => {
      window.clearInterval(id);
      reduce.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <section className="section bento-section">
      <div className="shell">
        <div className="section-head split">
          <div>
            <p className="eyebrow">CORE WORKFLOWS</p>
            <h2>Manage attendance, fees and finances</h2>
          </div>
          <Link className="button secondary" href="/features">All features</Link>
        </div>

        <div className="bento-highlights" ref={ref} onScroll={onScroll}>
          {/* Card 1: QR Attendance */}
          <motion.article
            className="bento-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05, margin: "60px 0px" }}
            transition={{ duration: 0.45, delay: 0, ease }}
          >
            <div className="bento-top">
              <div className="tile-icon"><QrCode size={22} aria-hidden /></div>
            </div>
            <h3><Link href="/features/qr-attendance">Check in students with QR cards</Link></h3>
            <p>Generate a student QR card, scan it at class and review attendance for the relevant batch.</p>
            <div className="bento-widget" aria-hidden="true">
              <div className="bw-head is-navy">
                <span>
                  {qrStep === 0 && "1. Scan QR card"}
                  {qrStep === 1 && "2. Verify & mark"}
                  {qrStep === 2 && "3. Present confirmed"}
                  {qrStep === 3 && "4. Attendance records"}
                </span>
                <span className="bw-live">
                  <i />
                  {qrStep === 0 && "Scanning"}
                  {qrStep === 1 && "100% Paid"}
                  {qrStep === 2 && "Present"}
                  {qrStep === 3 && "Saved"}
                </span>
              </div>
              <div className="bw-body bw-video-stage">
                <div className="bw-stage-slot">
                  <AnimatePresence mode="wait">
                    {qrStep === 0 && (
                      <motion.div
                        key="qr-scan"
                        className="bw-row bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div className="bw-mini-qr">
                          <QrCode size={24} />
                          <motion.span
                            className="bw-mini-laser"
                            animate={{ top: ["12%", "82%", "12%"] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </div>
                        <div style={{ flex: 1 }}>
                          <b>Bhargav · STU-2026-004</b>
                          <small>Reading student QR card…</small>
                        </div>
                      </motion.div>
                    )}

                    {qrStep === 1 && (
                      <motion.div
                        key="qr-click"
                        className="bw-row bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div>
                          <b>Bhargav · Verified ✓</b>
                          <small className="bw-verified-meta">
                            Grade 09 · <span className="bw-paid-badge">Dec Paid 100%</span>
                          </small>
                        </div>
                        <motion.span
                          className="bw-mark-btn"
                          animate={{ scale: [1, 0.92, 1] }}
                          transition={{ duration: 0.45, delay: 0.55 }}
                        >
                          <UserCheck size={11} /> Mark Present
                          <motion.span
                            className="bw-cursor"
                            initial={{ opacity: 0, x: 10, y: 10 }}
                            animate={{ opacity: [0, 1, 1], x: [10, 0, 0], y: [10, 0, 0] }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                          >
                            <MousePointerClick size={13} />
                          </motion.span>
                        </motion.span>
                      </motion.div>
                    )}

                    {qrStep === 2 && (
                      <motion.div
                        key="qr-popup"
                        className="bw-popup-toast bw-full"
                        initial={{ opacity: 0, scale: 0.9, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="bw-popup-ico"><CheckCircle2 size={17} /></span>
                        <div>
                          <b>Marked Present!</b>
                          <small>Bhargav · STU-2026-004 · English</small>
                        </div>
                      </motion.div>
                    )}

                    {qrStep === 3 && (
                      <motion.div
                        key="qr-table"
                        className="bw-mini-table bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div className="bw-mt-head"><span>STUDENT</span><span>SOURCE</span><span>STATUS</span></div>
                        <div className="bw-mt-row">
                          <span><b>Bhargav</b><small>STU-2026-004</small></span>
                          <span className="bw-qr"><ScanLine size={10} /> Qr</span>
                          <span className="bw-present">● Present</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="bw-foot">
                  <span>{qrStep === 3 ? "Attendance records updated ✓" : "Grade 09 · 14:00 – 19:30"}</span>
                  <span className="bw-dots-mini">
                    {[0, 1, 2, 3].map((d) => (
                      <i key={d} className={qrStep === d ? "is-on" : undefined} onClick={(e) => { e.preventDefault(); setQrStep(d); }} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 2: Tuition Fees */}
          <motion.article
            className="bento-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05, margin: "60px 0px" }}
            transition={{ duration: 0.45, delay: 0.08, ease }}
          >
            <div className="bento-top">
              <div className="tile-icon"><WalletCards size={22} aria-hidden /></div>
            </div>
            <h3><Link href="/features/fee-management">See what&apos;s paid and what&apos;s outstanding</Link></h3>
            <p>Record tuition payments, check balances by student and find past payments and PDF receipts in one place.</p>
            <div className="bento-widget" aria-hidden="true">
              <div className="bw-head is-navy">
                <span>
                  {feeStep === 0 && "1. Pending balance"}
                  {feeStep === 1 && "2. Recording payment"}
                  {feeStep === 2 && "3. Payment saved"}
                  {feeStep === 3 && "4. Receipt ready"}
                </span>
                <span className="bw-receipt"><FileText size={11} /> {feeStep === 3 ? "PDF Ready" : "Dec 2026"}</span>
              </div>
              <div className="bw-body bw-video-stage">
                <div className="bw-stage-slot">
                  <AnimatePresence mode="wait">
                    {feeStep === 0 && (
                      <motion.div
                        key="fee-pending"
                        className="bw-row bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div>
                          <b>Pending: <span className="text-orange">LKR 5,000</span></b>
                          <small>Bhargav · December 2026</small>
                        </div>
                        <motion.span
                          className="bw-mark-btn"
                          animate={{ scale: [1, 0.92, 1] }}
                          transition={{ duration: 0.45, delay: 0.55 }}
                        >
                          <CreditCard size={11} /> Pay
                          <motion.span
                            className="bw-cursor"
                            initial={{ opacity: 0, x: 10, y: 10 }}
                            animate={{ opacity: [0, 1, 1], x: [10, 0, 0], y: [10, 0, 0] }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                          >
                            <MousePointerClick size={13} />
                          </motion.span>
                        </motion.span>
                      </motion.div>
                    )}

                    {feeStep === 1 && (
                      <motion.div
                        key="fee-progress"
                        className="bw-full"
                        style={{ display: "flex", flexDirection: "column", gap: 7 }}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div className="bw-row" style={{ padding: "6px 10px" }}>
                          <b>Applying LKR 5,000</b>
                          <small className="text-green" style={{ fontWeight: 700 }}>91% → 100%</small>
                        </div>
                        <div className="bw-progress">
                          <motion.i
                            initial={{ width: "91%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 0.8, ease }}
                          />
                        </div>
                      </motion.div>
                    )}

                    {feeStep === 2 && (
                      <motion.div
                        key="fee-popup"
                        className="bw-popup-toast bw-full"
                        initial={{ opacity: 0, scale: 0.9, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="bw-popup-ico"><CheckCircle2 size={17} /></span>
                        <div>
                          <b>Payment Recorded!</b>
                          <small>LKR 5,000 · Receipt #REC-104</small>
                        </div>
                      </motion.div>
                    )}

                    {feeStep === 3 && (
                      <motion.div
                        key="fee-settled"
                        className="bw-fee-grid bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div><small>Paid</small><b className="text-green">LKR 60,000</b></div>
                        <div><small>Pending</small><b className="text-green">LKR 0 · 100%</b></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="bw-foot">
                  <span>{feeStep === 3 ? "PDF receipt generated ✓" : "100% monthly fee tracking"}</span>
                  <span className="bw-dots-mini">
                    {[0, 1, 2, 3].map((d) => (
                      <i key={d} className={feeStep === d ? "is-on" : undefined} onClick={(e) => { e.preventDefault(); setFeeStep(d); }} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 3: Institute Finances */}
          <motion.article
            className="bento-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05, margin: "60px 0px" }}
            transition={{ duration: 0.45, delay: 0.16, ease }}
          >
            <div className="bento-top">
              <div className="tile-icon"><Wallet size={22} aria-hidden /></div>
            </div>
            <h3><Link href="/features/financial-management">Review institute finances alongside tuition fees</Link></h3>
            <p>Review recorded income, expenses and teacher payments from the administrator&apos;s finance area.</p>
            <div className="bento-widget" aria-hidden="true">
              <div className="bw-head is-navy">
                <span>
                  {finStep === 0 && "1. Cash flow overview"}
                  {finStep === 1 && "2. Add income entry"}
                  {finStep === 2 && "3. Ledger updated"}
                  {finStep === 3 && "4. Net & salaries"}
                </span>
                <span className="bw-net-pill">{finStep >= 2 ? "Net: LKR 28,500" : "Net: LKR 23,500"}</span>
              </div>
              <div className="bw-body bw-video-stage">
                <div className="bw-stage-slot">
                  <AnimatePresence mode="wait">
                    {finStep === 0 && (
                      <motion.div
                        key="fin-overview"
                        className="bw-fin-grid bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div><span><TrendingUp size={11} /> Income</span><b>LKR 27,500</b></div>
                        <div><span><TrendingDown size={11} /> Expenses</span><b>LKR 4,000</b></div>
                      </motion.div>
                    )}

                    {finStep === 1 && (
                      <motion.div
                        key="fin-add"
                        className="bw-row bw-full"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div>
                          <b>Tuition Fee · +LKR 5,000</b>
                          <small>Dec 8, 2026 · English Batch</small>
                        </div>
                        <motion.span
                          className="bw-mark-btn"
                          animate={{ scale: [1, 0.92, 1] }}
                          transition={{ duration: 0.45, delay: 0.55 }}
                        >
                          <Plus size={11} /> Income
                          <motion.span
                            className="bw-cursor"
                            initial={{ opacity: 0, x: 10, y: 10 }}
                            animate={{ opacity: [0, 1, 1], x: [10, 0, 0], y: [10, 0, 0] }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                          >
                            <MousePointerClick size={13} />
                          </motion.span>
                        </motion.span>
                      </motion.div>
                    )}

                    {finStep === 2 && (
                      <motion.div
                        key="fin-popup"
                        className="bw-popup-toast bw-full"
                        initial={{ opacity: 0, scale: 0.9, y: 6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.18 }}
                      >
                        <span className="bw-popup-ico"><CheckCircle2 size={17} /></span>
                        <div>
                          <b>Entry Added!</b>
                          <small>Income: LKR 32,500 · Net: LKR 28,500</small>
                        </div>
                      </motion.div>
                    )}

                    {finStep === 3 && (
                      <motion.div
                        key="fin-bars"
                        className="bw-bars bw-full"
                        style={{ height: 56 }}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                      >
                        <motion.span className="bw-bar-in" style={{ height: "92%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.4, ease }} />
                        <motion.span className="bw-bar-ex" style={{ height: "26%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.4, delay: 0.08, ease }} />
                        <motion.span className="bw-bar-net" style={{ height: "80%", transformOrigin: "bottom" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.4, delay: 0.16, ease }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="bw-foot">
                  <span>{finStep === 3 ? "Income · Expenses · Net" : "Teacher salaries ready"}</span>
                  <span className="bw-dots-mini">
                    {[0, 1, 2, 3].map((d) => (
                      <i key={d} className={finStep === d ? "is-on" : undefined} onClick={(e) => { e.preventDefault(); setFinStep(d); }} />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
        <SlideSelector dots label="Core workflows" names={["QR attendance", "Tuition fees", "Institute finances"]}
          active={index} onSelect={select} />
      </div>
    </section>
  );
}
