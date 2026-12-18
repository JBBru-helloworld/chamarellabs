"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import WaterImage from "./WaterImage";
import { FileText, ShieldCheck, EnvelopeSimple, ListChecks } from "@phosphor-icons/react";

const cards = [
  { icon: FileText, dark: true, text: "New KYC pack received for Bel Ombre Holdings Ltd. Fourteen documents, in English and French." },
  { icon: ShieldCheck, text: "Thirty-two fields extracted. Passport and NIC numbers masked before anything reaches a model." },
  { icon: EnvelopeSimple, text: "One utility bill is older than three months. A follow-up email is drafted and waiting for your approval." },
  { icon: ListChecks, text: "Checked against 120 past cases and logged at 09:41 for your audit trail." },
];

function Card({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const start = 0.2 + i * 0.1;
  const opacity = useTransform(progress, [start, start + 0.08], [0, 1]);
  const y = useTransform(progress, [start, start + 0.1], [28, 0]);
  const c = cards[i];
  const Icon = c.icon;
  return (
    <motion.div
      data-rm-static
      style={{ opacity, y }}
      className={`flex w-full max-w-[34rem] items-start gap-3.5 rounded-[14px] px-5 py-4 text-[0.98rem] leading-relaxed shadow-float ${
        c.dark ? "bg-ink text-paper" : "bg-paper/85 text-ink backdrop-blur-xl"
      } ${i % 2 ? "md:ml-24" : ""}`}
    >
      <Icon weight="light" size={22} aria-hidden="true" className={`mt-0.5 shrink-0 ${c.dark ? "text-sky-300" : "text-sky-700"}`} />
      <p>{c.text}</p>
    </motion.div>
  );
}

export default function ExpandingSky() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.3], [5, 0]);
  const side = useTransform(scrollYProgress, [0, 0.3], [6, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.3], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const clipPath = useMotionTemplate`inset(${inset}% ${side}% ${inset}% ${side}% round ${radius}px)`;

  return (
    <section ref={ref} aria-label="A KYC pack, handled" data-rm-sky className="relative h-[260vh]">
      <div className="sticky top-0 h-screen min-h-[640px] overflow-hidden">
        <motion.div data-rm-static style={{ clipPath }} className="absolute inset-0 overflow-hidden">
          <motion.div data-rm-static style={{ scale }} className="absolute inset-0">
            <WaterImage
              src="/images/hero/hero-sky.png"
              alt=""
              fill
              priority
              sizes="100vw"
              focusY={0.65}
              className="object-cover object-[center_65%]"
            />
          </motion.div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 md:items-start md:pl-[22%]">
            {cards.map((_, i) => (
              <Card key={i} i={i} progress={scrollYProgress} />
            ))}
          </div>
          <p className="absolute bottom-6 left-6 text-xs text-paper/90 md:left-10">Illustrative example with fictional data.</p>
        </motion.div>
      </div>
    </section>
  );
}
