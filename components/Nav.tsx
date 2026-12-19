"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const links = [
  { href: "/#demos", label: "Demos" },
  { href: "/#safety", label: "Safety" },
  { href: "/#services", label: "Services" },
  { href: "/#company", label: "Company" },
  { href: "/blog", label: "Field notes" },
];

const mobileLinks = [...links, { href: "/#faq", label: "FAQ" }, { href: "/security", label: "Security" }, { href: "/#contact", label: "Contact" }];
const ease = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out-expo ${
          solid ? "bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="relative z-10 mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
          <Link href="/" aria-label="Chamarel Labs, home" className="shrink-0" onClick={() => setOpen(false)}>
            <Image src="/brand/chamarel-lockup.svg" alt="Chamarel Labs" width={186} height={36} priority className="h-5 w-auto sm:h-7 md:h-9" />
          </Link>
          <ul className="hidden items-center gap-8 xl:gap-10 text-[0.9375rem] text-ink-2 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors duration-200 hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98] md:px-5 md:py-2.5 md:text-[0.9375rem]"
            >
              Book a review
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="relative -mr-2 grid size-10 place-items-center lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-px w-full bg-ink transition-all duration-500 ease-out-expo ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-ink transition-all duration-500 ease-out-expo ${
                    open ? "top-1/2 -rotate-45" : "top-full"
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Outside the header: its backdrop-filter would make it the containing block for this fixed menu. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper px-6 pt-28 pb-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {mobileLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  data-rm-static
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.04, ease }}
                  className="border-b border-line"
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-[2rem] leading-tight">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 text-sm">
              <a href="mailto:hello@chamarellabs.com" className="text-ink-2 hover:text-ink">
                hello@chamarellabs.com
              </a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
