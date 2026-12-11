"use client";
import Link from "next/link";
import { InnerMascot } from "@/components/inner-mascot";
export default function ErrorPage({reset}: {reset:()=>void}){
  return <section className="shell section inner-recovery"><div><h1>This page could not load</h1><p>Try loading it again or return to the homepage.</p><div className="button-row"><button type="button" onClick={reset} className="button primary">Try again</button><Link className="button secondary" href="/">Go home</Link></div></div><InnerMascot /></section>;
}
