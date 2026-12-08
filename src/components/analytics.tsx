"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { track } from "@/lib/analytics";

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...values: unknown[]) => void };

export function Analytics({id}: {id:string}) {
  const [consent,setConsent] = useState<string | null>(null);
  const [ready,setReady] = useState(false);
  const pathname = usePathname();
  const lastPage = useRef("");
  useEffect(() => {
    const value = localStorage.getItem("tudy-analytics");
    queueMicrotask(() => setConsent(value || "unset"));
    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLElement>("[data-event]");
      if (link?.dataset.event) track(link.dataset.event,link.dataset.plan ? {plan:link.dataset.plan} : undefined);
    }
    document.addEventListener("click",click);
    return () => document.removeEventListener("click",click);
  },[]);
  useEffect(() => {
    if (!ready || consent !== "yes" || pathname === lastPage.current) return;
    lastPage.current = pathname;
    track("page_view",{page_location:location.origin + pathname});
    if (pathname === "/pricing") track("pricing_view");
    if (pathname.startsWith("/features/")) track("feature_page_view");
  },[ready,consent,pathname]);

  function choose(value:string) {
    localStorage.setItem("tudy-analytics",value);
    if (value !== "yes" && ready) location.reload();
    setConsent(value);
  }
  return <>
    {consent === "yes" && <Script src={"https://www.googletagmanager.com/gtag/js?id=" + id} strategy="afterInteractive" onReady={() => {
      const analytics = window as AnalyticsWindow;
      if (!analytics.gtag) {
        analytics.dataLayer = analytics.dataLayer || [];
        analytics.gtag = (...values: unknown[]) => { analytics.dataLayer?.push(values); };
        analytics.gtag("js",new Date());
        analytics.gtag("config",id,{send_page_view:false});
      }
      setReady(true);
    }}/>}
    {consent && <div className="shell consent">{consent === "unset" ? <><p>Allow optional analytics cookies?</p><button type="button" onClick={() => choose("yes")}>Allow analytics</button><button type="button" onClick={() => choose("no")}>Decline</button></> : <button type="button" onClick={() => choose(consent === "yes" ? "no" : "yes")}>{consent === "yes" ? "Disable analytics" : "Enable analytics"}</button>}</div>}
  </>;
}
