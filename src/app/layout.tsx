import type { Metadata } from "next";
import Script from "next/script";
import { Header, Footer, JsonLd } from "@/components/shared";
import { site, absolute } from "@/config/site";
import "./globals.css";
import { AnalyticsProvider } from "@/components/analytics-provider";
import localFont from "next/font/local";
const inter = localFont({
  src: "../styles/fonts/inter.woff2",
  variable: "--font-body",
  display: "swap",
});
const jakarta = localFont({
  src: "../styles/fonts/jakarta.woff2",
  variable: "--font-heading",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Compare Auto & Home Insurance Quotes | QuoteRatePilot",
    template: "%s | QuoteRatePilot",
  },
  description:
    "Explore auto and home insurance quotes, compare coverage options, use free insurance calculators and connect with quote providers across the United States.",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "QuoteRatePilot — clarity before coverage",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  verification: {
    google: "TGqK8HZBHzminhb70Hg7nQiZJkJS_flm7lBtSXnvIXY",
    other: { "msvalidate.01": "9CE97FEBFD36EA40A7786A3EE264E50B" },
  },
  icons: { icon: "/icon.svg" },
  manifest: "/manifest.webmanifest",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <body className={`${inter.variable} ${jakarta.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Script
          id="qrp-gtm-init"
          strategy="afterInteractive"
        >{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}</Script>
        <Script
          id="qrp-gtm"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TZNQJW9P"
          strategy="afterInteractive"
        />
        <AnalyticsProvider />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": absolute("/#organization"),
                name: site.name,
                url: absolute("/"),
                logo: absolute("/icon.svg"),
                description:
                  "Independent insurance information and referral website.",
              },
              {
                "@type": "WebSite",
                "@id": absolute("/#website"),
                name: site.name,
                url: absolute("/"),
                publisher: { "@id": absolute("/#organization") },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
