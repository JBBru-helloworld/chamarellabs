"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  FileText,
  CheckCircle,
  WarningCircle,
  ShieldWarning,
  LockSimple,
  ListChecks,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { MASK_DELAY, type DemoEvent, type Scenario } from "./types";

const enter = {
  initial: { opacity: 0, y: 10, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

function Masked({ show, value, masked }: { show: boolean; value: string; masked: string }) {
  return (
    <span className="relative inline-flex items-center overflow-hidden rounded-[6px] font-mono text-[0.8125rem]">
      {show ? (
        <motion.span
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-1.5 bg-sky-100 px-2 py-0.5 text-sky-900"
        >
          <LockSimple weight="light" size={14} aria-hidden="true" />
          {masked}
        </motion.span>
      ) : (
        <span className="px-2 py-0.5">{value}</span>
      )}
    </span>
  );
}

function Event({ e, elapsed }: { e: DemoEvent; elapsed: number }) {
  const masking = elapsed >= e.at + MASK_DELAY;
  switch (e.type) {
    case "file":
      return (
        <div className="flex items-center gap-3">
          <FileText weight="light" size={20} aria-hidden="true" className="shrink-0 text-sky-700" />
          <span className="font-mono text-[0.8125rem]">{e.name}</span>
          <span className="ml-auto text-sm text-ink-2">{e.meta}</span>
        </div>
      );
    case "field":
      return (
        <div className="grid grid-cols-[9rem_1fr] items-center gap-3 border-b border-line pb-2.5 text-sm">
          <span className="text-ink-2">{e.label}</span>
          {e.masked ? (
            <Masked show={masking} value={e.value} masked={e.masked} />
          ) : (
            <span className="px-2 font-mono text-[0.8125rem]">{e.value}</span>
          )}
        </div>
      );
    case "check":
      if (e.status === "block")
        return (
          <div className="flex gap-3 rounded-[10px] bg-ink p-4 text-sm leading-relaxed text-paper">
            <ShieldWarning weight="light" size={22} aria-hidden="true" className="shrink-0 text-sky-300" />
            <p>
              <span className="font-medium">Blocked. </span>
              {e.label}
            </p>
          </div>
        );
      return (
        <div className="flex items-start gap-3 text-sm">
          {e.status === "pass" ? (
            <CheckCircle weight="light" size={20} aria-label="Passed" className="shrink-0 text-sky-700" />
          ) : (
            <WarningCircle weight="light" size={20} aria-label="Flagged" className="shrink-0 text-ink" />
          )}
          <p className={e.status === "flag" ? "font-medium" : ""}>{e.label}</p>
        </div>
      );
    case "message":
      return (
        <div className="text-sm">
          <p className="mb-1.5 text-ink-2">{e.from}</p>
          <p className="max-w-[46ch] rounded-[12px] bg-mist px-4 py-3 leading-relaxed">{e.text}</p>
        </div>
      );
    case "redact":
      return (
        <p className="rounded-[12px] border border-line bg-paper px-4 py-3 text-sm leading-[1.9]">
          {e.segments.map((s, i) =>
            s.mask ? (
              <Masked key={i} show={elapsed >= e.at + MASK_DELAY + i * 220} value={s.text} masked={s.mask} />
            ) : (
              <span key={i}>{s.text}</span>
            ),
          )}
        </p>
      );
    case "draft":
      return (
        <div className="rounded-[12px] border border-line bg-paper p-4 text-sm">
          <div className="flex items-center gap-2 text-ink-2">
            <EnvelopeSimple weight="light" size={18} aria-hidden="true" />
            Draft to {e.to}, waiting for approval
          </div>
          <p className="mt-3 leading-relaxed">{e.body}</p>
          <div className="mt-4 flex items-center gap-5">
            <span className="rounded-full bg-ink px-4 py-2 text-[0.8125rem] font-medium text-paper">Approve and send</span>
            <span className="text-[0.8125rem] text-ink-2">Edit</span>
          </div>
        </div>
      );
    case "log":
      return (
        <div className="flex items-center gap-2.5 font-mono text-xs text-ink-2">
          <ListChecks weight="light" size={16} aria-hidden="true" />
          {e.text}
        </div>
      );
  }
}

export default function ScenarioPlayer({ scenario, elapsed }: { scenario: Scenario; elapsed: number }) {
  const visible = scenario.events.filter((e) => e.at <= elapsed);
  const feed = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = feed.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [visible.length]);

  return (
    <div ref={feed} data-lenis-prevent className="flex h-full flex-col gap-4 overflow-y-auto p-5 md:p-6" aria-live="polite">
      {visible.map((e, i) => (
        <motion.div key={`${scenario.id}-${i}`} {...enter}>
          <Event e={e} elapsed={elapsed} />
        </motion.div>
      ))}
    </div>
  );
}
