import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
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
  metadataBase: new URL("https://chamarellabs.com"),
  title: "Chamarel Labs | Safe, audited AI automation in Mauritius",
  description:
    "Chamarel Labs builds AI workflows for management companies, fiduciaries and professional firms in Mauritius, with client data masked, every output evaluated and every action logged.",
  openGraph: { siteName: "Chamarel Labs", locale: "en_GB", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${gambetta.variable} ${geist.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
