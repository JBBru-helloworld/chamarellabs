import Image from "next/image";
import { LinkedinLogo } from "@phosphor-icons/react/ssr";

const principles = [
  {
    title: "Evidence before promises",
    body: "Every workflow is tested on your own past cases before it goes live, and you keep the results.",
  },
  {
    title: "Your people stay in charge",
    body: "The AI prepares the work. A named person on your team approves anything that matters.",
  },
  {
    title: "Fixed terms, plainly written",
    body: "A clear scope and fee before we start, and no lock-in. The workflow is yours to keep.",
  },
];

export default function Company() {
  return (
    <section id="company" aria-labelledby="company-title" className="scroll-mt-24 bg-mist">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:px-10 md:py-40">
        <div>
          <Image src="/brand/chamarel-mark.svg" alt="" width={56} height={56} className="h-12 w-auto opacity-90" />
          <h2 id="company-title" className="mt-10 max-w-[15ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
            Built in Mauritius, for firms that answer to a regulator.
          </h2>
        </div>
        <div className="md:pt-24">
          <p className="max-w-[52ch] text-lg leading-relaxed text-ink-2">
            Professional firms here want the hours AI can give back, but they cannot let client data drift out of their
            control. Chamarel Labs builds the automation and the guardrails together, so you never have to choose between
            them.
          </p>
          <ul className="mt-14 border-b border-line">
            {principles.map((p) => (
              <li key={p.title} className="grid gap-2 border-t border-line py-7 md:grid-cols-[14rem_1fr] md:gap-8">
                <h3 className="text-xl leading-snug">{p.title}</h3>
                <p className="max-w-[44ch] text-ink-2">{p.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-2">Backed by an AI engineering expert with a background in fintech.</p>
            <a
              href="https://www.linkedin.com/company/chamarel-labs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium text-sky-700 transition-colors duration-200 hover:text-sky-900"
            >
              <LinkedinLogo weight="light" size={22} aria-hidden="true" />
              Follow on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
