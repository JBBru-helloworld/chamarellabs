"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#demos", label: "Demos" },
  { href: "/#safety", label: "Safety" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out-expo ${
        scrolled ? "bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label="Chamarel Labs, home" className="shrink-0">
          <Image src="/brand/chamarel-lockup.svg" alt="Chamarel Labs" width={186} height={36} priority className="h-7 w-auto md:h-9" />
        </Link>
        <ul className="hidden items-center gap-10 text-[0.9375rem] text-ink-2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors duration-200 hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-medium md:px-5 md:py-2.5 md:text-[0.9375rem] text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
        >
          Book a review
        </Link>
      </nav>
    </header>
  );
}
