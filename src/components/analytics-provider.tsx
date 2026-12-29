"use client";
import { useSyncExternalStore } from "react";
import Script from "next/script";
function subscribe(callback: () => void) {
  window.addEventListener("qrp:consent", callback);
  return () => window.removeEventListener("qrp:consent", callback);
}
export function AnalyticsProvider() {
  const accepted = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem("qrp-analytics") === "accepted";
      } catch {
        return false;
      }
    },
    () => false,
  );
  const id = process.env.NEXT_PUBLIC_GA_ID || "";
  if (!accepted || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script
        id="qrp-ga"
        strategy="afterInteractive"
      >{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${id}',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});gtag('event','page_view',{page_location:location.origin+location.pathname,page_path:location.pathname});`}</Script>
    </>
  );
}
