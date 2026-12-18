"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowCounterClockwise, Pause, Play } from "@phosphor-icons/react";
import ScenarioPlayer from "./ScenarioPlayer";
import { MASK_DELAY, type Scenario } from "./types";
import kyc from "@/content/demos/kyc.json";
import guardrail from "@/content/demos/guardrail.json";
import triage from "@/content/demos/triage.json";
import { track } from "@/lib/track";

const scenarios = [kyc, guardrail, triage] as Scenario[];
const lengthOf = (s: Scenario) => s.events[s.events.length - 1].at + MASK_DELAY + 1500;

export default function Demos() {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const scenario = scenarios[index];
  const length = lengthOf(scenario);
  const done = elapsed >= length;

  useEffect(() => {
    if (!inView) return;
    if (reduce) setElapsed(lengthOf(scenarios[0]));
    else setPlaying(true);
  }, [inView, reduce]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let id = requestAnimationFrame(function tick(now) {
      setElapsed((e) => {
        const next = e + (now - last);
        if (next >= length) setPlaying(false);
        return Math.min(next, length);
      });
      last = now;
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [playing, length]);

  useEffect(() => {
    if (done && !reduce) track("demo_completed", { demo: scenario.id });
  }, [done, reduce, scenario.id]);

  const choose = (i: number) => {
    setIndex(i);
    track("demo_selected", { demo: scenarios[i].id });
    setElapsed(reduce ? lengthOf(scenarios[i]) : 0);
    setPlaying(!reduce);
  };
  const seek = (step: number) => {
    const first = scenario.events.find((e) => e.step === step);
    if (!first) return;
    setElapsed(first.at);
    setPlaying(!reduce);
  };
  const toggle = () => {
    if (done) {
      setElapsed(0);
      setPlaying(true);
    } else setPlaying((p) => !p);
  };

  const current = Math.max(0, ...scenario.events.filter((e) => e.at <= elapsed).map((e) => e.step));

  return (
    <section id="demos" ref={section} aria-labelledby="demos-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="demos-title" className="max-w-[16ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
          See it work on your kind of paperwork.
        </h2>
        <p className="max-w-[40ch] text-ink-2">Three scripted demonstrations with fictional data. Choose one and watch it run, step by step.</p>
      </div>

      <div role="tablist" aria-label="Demonstrations" className="mt-14 flex gap-8 border-b border-line md:mt-20">
        {scenarios.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={i === index}
            onClick={() => choose(i)}
            className={`relative -mb-px pb-4 text-[0.98rem] transition-colors duration-200 ${i === index ? "text-ink" : "text-ink-2 hover:text-ink"}`}
          >
            {s.tab}
            {i === index && <motion.span layoutId="tab-line" className="absolute inset-x-0 bottom-0 h-px bg-ink" />}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h3 className="text-[1.75rem] leading-tight">{scenario.title}</h3>
          <ol className="mt-8">
            {scenario.steps.map((s, i) => (
              <li key={s.name} className="border-t border-line last:border-b">
                <button onClick={() => seek(i)} className="flex w-full items-baseline gap-4 py-5 text-left">
                  <span className={`font-mono text-sm tabular-nums transition-colors duration-300 ${i === current ? "text-sky-700" : "text-ink-2"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className={`block text-lg transition-colors duration-300 ${i === current ? "text-ink" : "text-ink-2"}`}>{s.name}</span>
                    <AnimatePresence initial={false}>
                      {i === current && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="block overflow-hidden"
                        >
                          <span className="block pt-2 text-[0.95rem] text-ink-2">{s.body}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative overflow-hidden rounded-[14px] p-4 md:p-10">
          <Image src="/images/hero/hero-sky.webp" alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[30%_20%]" />
          <div className="relative flex h-[34rem] flex-col overflow-hidden rounded-[14px] bg-paper/90 shadow-float backdrop-blur-xl">
            <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
              <Image src="/brand/chamarel-mark.svg" alt="" width={20} height={20} />
              <span className="text-sm font-medium">Chamarel agent</span>
              <span className="text-sm text-ink-2">{done ? "Complete" : playing ? "Working" : "Paused"}</span>
              <button
                onClick={toggle}
                aria-label={done ? "Replay demonstration" : playing ? "Pause demonstration" : "Play demonstration"}
                className="ml-auto rounded-full p-1.5 text-ink-2 transition-colors hover:bg-mist hover:text-ink"
              >
                {done ? <ArrowCounterClockwise weight="light" size={18} /> : playing ? <Pause weight="light" size={18} /> : <Play weight="light" size={18} />}
              </button>
            </div>
            <div className="h-px bg-line">
              <div className="h-px bg-sky-700" style={{ width: `${(elapsed / length) * 100}%` }} />
            </div>
            <div className="min-h-0 flex-1">
              <ScenarioPlayer key={scenario.id} scenario={scenario} elapsed={elapsed} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
