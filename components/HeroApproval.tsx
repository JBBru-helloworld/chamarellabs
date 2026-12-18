"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Clock } from "@phosphor-icons/react";

const ease = [0.16, 1, 0.3, 1] as const;

// The headline's promise acted out: a drafted email waits, then a person approves it.
// Sized in em so it scales with the headline. Decorative, so hidden from screen readers.
export default function HeroApproval() {
  const reduce = useReducedMotion();
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setApproved(true), 2200);
    return () => clearTimeout(t);
  }, [reduce]);

  const done = approved || reduce;

  return (
    <span
      aria-hidden="true"
      className="mx-[0.12em] hidden h-[0.8em] translate-y-[-0.08em] flex-col items-start justify-center gap-[0.05em] text-left rounded-[0.16em] border border-line bg-paper px-[0.22em] align-middle font-sans tracking-normal shadow-float md:inline-flex"
    >
      <span className="text-[0.16em] leading-none font-medium text-ink">Follow-up email</span>
      <span className="relative block h-[0.2em] overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {done ? (
            <motion.span
              key="ok"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease }}
              className="flex items-center gap-[0.3em] text-[0.16em] leading-[1.25] whitespace-nowrap text-sky-700"
            >
              <Check weight="light" className="size-[1.1em]" />
              Approved by your team
            </motion.span>
          ) : (
            <motion.span
              key="wait"
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex items-center gap-[0.3em] text-[0.16em] leading-[1.25] whitespace-nowrap text-ink-2"
            >
              <Clock weight="light" className="size-[1.1em]" />
              Awaiting review
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
