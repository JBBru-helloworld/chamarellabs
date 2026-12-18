import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
        <Image src="/images/hero/hero-sky.webp" alt="" fill sizes="100vw" className="object-cover object-[center_30%] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-paper/70 to-transparent" aria-hidden="true" />
        <div className="relative pb-24">
          <h1 className="mx-auto max-w-[14ch] text-[clamp(2.75rem,6vw,5rem)] leading-[1.02]">This page drifted off.</h1>
          <p className="mx-auto mt-6 max-w-[40ch] text-lg text-ink-2">The link may be old, or the address mistyped. Everything else is where you left it.</p>
          <Link
            href="/"
            className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
          >
            Back to the home page
          </Link>
        </div>
      </main>
    </>
  );
}
