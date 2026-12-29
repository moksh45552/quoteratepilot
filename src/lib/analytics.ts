"use client";
type Event =
  | "insurance_type_selected"
  | "quote_cta_click"
  | "affiliate_click"
  | "calculator_started"
  | "calculator_completed"
  | "article_cta_click"
  | "comparison_completed"
  | "outbound_partner_click";
export function track(
  event: Event,
  params: {
    offer_name?: string;
    page_category?: string;
    cta_placement?: string;
    content_type?: string;
  } = {},
) {
  if (localStorage.getItem("qrp-analytics") !== "accepted") return;
  const safe = {
    ...params,
    page_path: location.pathname,
    page_location: location.origin + location.pathname,
  };
  const target = window as Window & {
    gtag?: (
      command: string,
      event: string,
      params: Record<string, string>,
    ) => void;
  };
  target.gtag?.("event", event, safe);
  window.dispatchEvent(
    new CustomEvent("qrp:analytics", { detail: { event, ...safe } }),
  );
}
