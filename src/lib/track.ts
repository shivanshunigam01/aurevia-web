type EventName = "search_availability" | "enquiry_submitted" | "view_property" | "click_instagram" | "click_google_reviews";

/** Conversion tracking hook. No-op unless GA4 has been loaded on production. */
export function track(event: EventName, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", event, params);
}
