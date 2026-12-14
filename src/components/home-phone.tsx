"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useInView, useReducedMotion } from "motion/react";
import {
  ArrowRight, Bell, BookOpen, CalendarDays, Check, CheckCircle2, GraduationCap,
  Menu, QrCode, ScanLine, ShieldCheck, Users, WalletCards,
} from "lucide-react";
import { portalLinks, workflowScenarios } from "@/config/portal-workflows";
import { SlideSelector } from "./home-slides";

const roles = ["Admin", "Teacher", "Student"];

function useWalkthrough(ref: RefObject<HTMLDivElement | null>, count: number, delay: number) {
  const visible = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!visible || reduced) return;
    const id = window.setInterval(() => setActive(i => (i + 1) % count), delay);
    return () => window.clearInterval(id);
  }, [visible, reduced, delay, count, active]);

  function select(i: number) {
    setActive(i);
  }
  const swipe = {
    onPointerDown(e: PointerEvent<HTMLDivElement>) {
      if (!e.isPrimary) return;
      start.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerCancel() { start.current = null; },
    onPointerUp(e: PointerEvent<HTMLDivElement>) {
      if (!start.current || !e.isPrimary) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
        select((active + (dx < 0 ? 1 : -1) + count) % count);
      }
    },
  };
  return { active, select, swipe, visible, reduced };
}

const previews = [
  { name: "Nimal", title: "Institute overview", stats: [["Students", "248"], ["Teachers", "12"]], detail: "Attendance", value: "94%", note: "12 students checked in" },
  { name: "Mathu", title: "My batches", stats: [["Batches", "4"], ["Students", "86"]], detail: "Class materials", value: "6 files", note: "Algebra notes shared" },
  { name: "Bhargav", title: "My modules", stats: [["Modules", "3"], ["Attendance", "96%"]], detail: "Tuition fees", value: "Paid", note: "Payment receipt ready" },
];

export function PhonePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useWalkthrough(ref, previews.length, 6000);
  const preview = previews[demo.active];
  return (
    <div ref={ref} className="hp-hero">
      <div className="hp-controls">
        <SlideSelector label="Dashboard preview" names={roles} active={demo.active} onSelect={demo.select} />
      </div>
      <div className="hp-stage" {...demo.swipe}>
        <div className="phone-image-frame">
          <div className="phone-screen">
            <div key={preview.name} className="hp-app" aria-live="off">
              <div className="hp-bar"><Menu size={13} /><b>{roles[demo.active]} Portal</b><Bell size={12} /><span>{preview.name[0]}</span></div>
              <div className="hp-banner">
                <small>{preview.title}</small>
                <strong>Hello, {preview.name}!</strong>
                <span>Tuesday, 8 December</span>
              </div>
              <div className="hp-stats">
                {preview.stats.map(([name, value]) => <div key={name}><small>{name}</small><b>{value}</b></div>)}
              </div>
              <div className="hp-class">
                <small><CalendarDays size={12} /> Next class</small>
                <b>Grade 10 Maths</b>
                <span>4:00 PM · Hall A</span>
              </div>
              <div className="hp-summary"><b>{preview.detail}</b><strong>{preview.value}</strong>
                <small><CheckCircle2 size={11} />{preview.note}</small>
              </div>
            </div>
          </div>
        </div>
        <Image src="/images/tudy-mobile-pointing.webp" alt="" width={432} height={432} sizes="(max-width: 430px) 32vw, 140px" draggable={false} />
      </div>
    </div>
  );
}

const daySteps = [
  { title: "Open the scanner", icon: ScanLine, caption: "Start the front-desk camera before class.", status: "Camera ready" },
  { title: "Scan the QR card", icon: QrCode, caption: "Match the student’s card to their batch.", status: "Student identified" },
  { title: "Verify fees", icon: WalletCards, caption: "Check the balance before marking attendance.", status: "Student verified" },
  { title: "Save attendance", icon: CheckCircle2, caption: "The check-in appears in the attendance register.", status: "Marked present" },
];

export function PhoneClassDay() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useWalkthrough(ref, daySteps.length, 5000);
  return (
    <div className="shell hp-day" ref={ref}>
      <div className="hp-day-heading">
        <div><p className="eyebrow"><span />CLASS DAY WORKFLOW</p><h2>Follow one student through a class day</h2></div>
        <Image src="/images/tudy-qr-mascot.webp" alt="" width={600} height={647} sizes="96px" />
      </div>
      <div className="hp-stack" {...demo.swipe} aria-live="off">
        {daySteps.map(({ title, icon: Icon, caption, status }, i) => (
          <article className="hp-day-card" key={title} aria-hidden={demo.active !== i}>
            <div className="hp-day-title"><Icon size={20} /><h3>{title}</h3><small>0{i + 1} / 04</small></div>
            <p>{caption}</p>
            <div className="hp-record">
              {i < 2 ? (
                <div className="hp-scanner">
                  <div><QrCode size={68} strokeWidth={1.6} /></div>
                  <b>{i === 0 ? "Grade 10 Maths" : "Bhargav"}</b>
                  <small>{i === 0 ? "Today · 4:00 PM" : "STU-2026-004"}</small>
                </div>
              ) : (
                <>
                  <div className="hp-student"><span>B</span><div><b>Bhargav</b><small>Grade 10 Maths · STU-2026-004</small></div></div>
                  <div className="hp-line">{i === 2 ? "Monthly fee" : "Check-in time"}<b>{i === 2 ? "LKR 5,000" : "3:56 PM"}</b></div>
                  <div className="hp-line">{i === 2 ? "Outstanding" : "Source"}<b>{i === 2 ? "LKR 0" : "QR card"}</b></div>
                </>
              )}
            </div>
            <strong className="hp-status"><CheckCircle2 size={16} />{status}</strong>
          </article>
        ))}
      </div>
      <div className="hp-controls">
        <SlideSelector dots label="Class day workflow" names={daySteps.map(s => s.title)} active={demo.active} onSelect={demo.select} />
      </div>
      <Link className="hp-link" href="/features/qr-attendance">Explore QR attendance <ArrowRight size={16} /></Link>
    </div>
  );
}

const actions = [
  { icon: Users, title: "Registers a student", result: "QR card created" },
  { icon: CalendarDays, title: "Schedules a class", result: "Added to the timetable" },
  { icon: WalletCards, title: "Records a tuition payment", result: "Receipt available" },
  { icon: WalletCards, title: "Records a teacher’s salary", result: "Payment history updated" },
];

export function PhoneConnections() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useWalkthrough(ref, workflowScenarios.length, 5500);
  const [role, setRole] = useState(0);
  const scenario = workflowScenarios[demo.active];
  const receiver = scenario.resultCardId === "student-learning" ? 2 : 1;
  const Recipient = receiver === 2 ? GraduationCap : BookOpen;
  const action = actions[demo.active];
  const selectedRole = role === receiver ? role : 0;
  function selectRole(i: number) {
    setRole(i);
    demo.select(i === 1 ? 1 : 0);
  }
  return (
    <section className="hp-connections" aria-label="How Tudy connects your institute">
      <div className="shell" ref={ref}>
        <h2>How Tudy connects your institute</h2>
        <SlideSelector label="Tudy portal" names={roles} active={selectedRole} onSelect={selectRole} />
        <div className="hp-flow" key={scenario.id} data-moving={demo.visible && !demo.reduced}
          {...demo.swipe} aria-live="off">
          <div className="hp-node" data-selected={selectedRole === 0}>
            <span><action.icon size={22} /></span>
            <div><small>Administrator</small><h3>{action.title}</h3></div>
          </div>
          <div className="hp-path" aria-hidden="true" />
          <div className="hp-hub"><ShieldCheck size={25} /><div><b>Tudy Workspace</b><small>Connected</small></div></div>
          <div className="hp-path hp-out" aria-hidden="true" />
          <div className="hp-node hp-result" data-selected={selectedRole === receiver}>
            <span><Recipient size={22} /></span>
            <div><small>{roles[receiver]}</small><h3>{scenario.resultBadge}</h3><p><Check size={14} />{action.result}</p></div>
          </div>
        </div>
        <div className="hp-controls">
          <SlideSelector dots label="Workflow examples" names={actions.map(a => a.title)} active={demo.active}
            onSelect={i => { setRole(0); demo.select(i); }} />
        </div>
        <Link className="hp-link" href={portalLinks[selectedRole].href}>{portalLinks[selectedRole].label}<ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
