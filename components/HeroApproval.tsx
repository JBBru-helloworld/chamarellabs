"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
      className="mx-[0.12em] inline-flex h-[0.8em] translate-y-[-0.08em] flex-col items-start justify-center gap-[0.05em] text-left rounded-[0.16em] border border-line bg-paper px-[0.22em] align-middle font-sans tracking-normal shadow-float"
    >
      <span className="text-[0.2em] md:text-[0.16em] leading-none font-medium text-ink">Follow-up email</span>
      {/* Both states share one grid cell, so the card is sized for the longer line from the first frame. */}
      <span className="grid overflow-hidden">
        <motion.span
          initial={false}
          animate={done ? { y: "-100%", opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 flex items-center gap-[0.3em] text-[0.2em] md:text-[0.16em] leading-[1.25] whitespace-nowrap text-ink-2"
        >
          <Clock weight="light" className="size-[1.1em]" />
          Awaiting review
        </motion.span>
        <motion.span
          initial={false}
          animate={done ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 flex items-center gap-[0.3em] text-[0.2em] md:text-[0.16em] leading-[1.25] whitespace-nowrap text-sky-700"
        >
          <Check weight="light" className="size-[1.1em]" />
          Approved by your team
        </motion.span>
      </span>
    </span>
  );
}
