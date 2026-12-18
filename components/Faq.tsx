"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { faq } from "@/content/faq";
import { track } from "@/lib/track";

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative mt-[0.55em] block size-4 shrink-0">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
      <span
        className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-[transform,opacity] duration-500 ease-out-expo ${
          open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
        }`}
      />
    </span>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <h2 id="faq-title" className="max-w-[12ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
            What firms ask us first.
          </h2>
          <p className="mt-6 max-w-[36ch] text-ink-2">
            The full detail, including every provider we use, is on our{" "}
            <Link href="/security" className="text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700">
              security page
            </Link>
            .
          </p>
        </div>

        <ul className="border-b border-line">
          {faq.map((item, i) => {
            const isOpen = open === i;
            const dim = open !== null && !isOpen;
            return (
              <li key={item.q} className="relative border-t border-line">
                <span
                  aria-hidden="true"
                  className={`absolute -top-px left-0 h-px w-full origin-left bg-sky-700 transition-transform duration-700 ease-out-expo ${
                    isOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <h3 className="font-sans">
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => {
                      if (!isOpen) track("faq_opened", { question: item.q });
                      setOpen(isOpen ? null : i);
                    }}
                    className={`group flex w-full items-start justify-between gap-8 py-7 text-left transition-colors duration-500 ease-out-expo md:py-8 ${
                      dim ? "text-ink/45 hover:text-ink" : "text-ink"
                    }`}
                  >
                    <span className="font-display text-[1.5rem] leading-snug tracking-[-0.01em] md:text-[1.75rem]">{item.q}</span>
                    <PlusMinus open={isOpen} />
                  </button>
                </h3>
                <div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p
                      className={`max-w-[58ch] pb-8 text-[1.0625rem] leading-relaxed text-ink-2 transition-transform duration-700 ease-out-expo ${
                        isOpen ? "translate-y-0" : "-translate-y-2"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
