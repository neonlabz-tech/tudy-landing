import Link from "next/link";
import { InnerMascot } from "@/components/inner-mascot";
export default function NotFound(){
  return <section className="shell section inner-recovery"><div><h1>Page not found</h1><p>Check the address, or find the information you need through the features page.</p><div className="button-row"><Link className="button primary" href="/">Go home</Link><Link className="button secondary" href="/features">Explore features</Link></div></div><InnerMascot /></section>;
}
