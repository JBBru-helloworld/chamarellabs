import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { jsonLd, site } from "@/lib/site";
import "./globals.css";

const gambetta = localFont({
  src: [
    { path: "./fonts/Gambetta-Regular.woff2", weight: "400" },
    { path: "./fonts/Gambetta-Medium.woff2", weight: "500" },
  ],
  variable: "--font-gambetta",
  display: "swap",
});
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Chamarel Labs | Safe, audited AI automation in Mauritius", template: "%s | Chamarel Labs" },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, locale: "en_GB", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const organisation = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/chamarel-lockup.svg`,
      image: `${site.url}/opengraph-image.png`,
      description: site.description,
      email: site.email,
      sameAs: [site.linkedin],
      address: { "@type": "PostalAddress", addressCountry: "MU" },
      areaServed: { "@type": "Country", name: "Mauritius" },
      knowsAbout: ["AI automation", "AI governance", "Data Protection Act 2017", "KYC automation", "PII masking", "LLM evaluation"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: ["AI Readiness Audit", "Workflow Pilot", "Care Plan"].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: site.name, inLanguage: "en-GB", publisher: { "@id": `${site.url}/#org` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${gambetta.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organisation)} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
