// GA4 event helper (client side). A no-op when GA is not loaded, so it is always safe to call.
type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  if (typeof w.gtag === "function") w.gtag("event", name, params);
  else if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event: name, ...params });
}
