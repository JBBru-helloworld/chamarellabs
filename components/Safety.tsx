"use client";

import Link from "next/link";
import { motion } from "motion/react";

const layers = [
  {
    name: "Masking",
    body: "Names, passport numbers and NIC numbers are swapped for placeholders before any text reaches a model, and restored only inside your systems.",
    tone: "bg-sky-100",
  },
  {
    name: "Evaluation",
    body: "Each workflow ships with a test set built from your own past cases. Outputs are scored by rules and by a second model, before launch and every time a model changes.",
    tone: "bg-sky-200",
  },
  {
    name: "Human approval",
    body: "Anything that leaves the building, such as an email, a filing or a change to a client record, waits for a named person to approve it.",
    tone: "bg-sky-300",
  },
  {
    name: "Audit log",
    body: "Every step is recorded: what came in, what the model saw, what it produced and who approved it. Ready for your DPO and your next inspection.",
    tone: "bg-sky-700 text-paper",
  },
];

export default function Safety() {
  return (
    <section id="safety" aria-labelledby="safety-title" className="scroll-mt-24 bg-mist py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:px-10">
        <div className="md:sticky md:top-32 md:self-start">
          <h2 id="safety-title" className="max-w-[14ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
            Four layers between AI and your client data.
          </h2>
          <p className="mt-6 max-w-[44ch] text-ink-2">
            Like the coloured earths of Chamarel, each layer settles on the one beneath it. Together they make a
            workflow your compliance team can inspect, question and approve.
          </p>
          <Link href="/security" className="mt-8 inline-block font-medium text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700">
            Read how we handle your data
          </Link>
        </div>
        <ol className="flex flex-col">
          {layers.map((l, i) => (
            <motion.li
              key={l.name}
              data-rm-static
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`${l.tone} px-7 py-8 first:rounded-t-[14px] last:rounded-b-[14px] md:px-10 md:py-10`}
            >
              <h3 className="text-[1.75rem] leading-tight">{l.name}</h3>
              <p className={`mt-2 max-w-[52ch] ${i === 3 ? "text-sky-100" : "text-ink-2"}`}>{l.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
