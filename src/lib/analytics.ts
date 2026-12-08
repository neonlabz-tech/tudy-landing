type AnalyticsValue = Record<string,string>;
type AnalyticsWindow = Window & { gtag?: (command: string, event: string, values?: AnalyticsValue) => void };
export function track(event: string, values?: AnalyticsValue) {
  if (typeof window === "undefined") return;
  (window as AnalyticsWindow).gtag?.("event",event,values);
}