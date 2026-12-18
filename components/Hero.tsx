import Image from "next/image";
import Link from "next/link";
import HeroApproval from "./HeroApproval";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="px-6 pt-36 pb-14 text-center md:pt-40 md:pb-16">
      <Reveal>
        <h1 aria-label="AI automation your compliance team can sign off on." className="mx-auto max-w-[14ch] text-[clamp(2.75rem,7.2vw,6rem)] leading-[1.08] tracking-[-0.025em] md:max-w-[12.5em]">
          AI automation{" "}
          <span
            aria-hidden="true"
            className="group relative mx-[0.06em] hidden h-[0.8em] w-[1.35em] translate-y-[-0.08em] overflow-hidden rounded-[0.16em] align-middle shadow-float transition-[translate,rotate,box-shadow] duration-700 ease-out-expo md:inline-block motion-safe:hover:-translate-y-[0.14em] motion-safe:hover:-rotate-2 motion-safe:hover:shadow-[0_24px_48px_-16px_rgb(10_11_13/0.28)]"
          >
            <Image
              src="/images/hero/hero-peak.webp"
              alt=""
              fill
              sizes="140px"
              priority
              className="object-cover transition-transform duration-[1400ms] ease-out-expo motion-safe:group-hover:translate-x-[-6%] motion-safe:group-hover:scale-[1.22]"
            />
          </span>{" "}
          your compliance team <HeroApproval /> can sign off on.
        </h1>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mx-auto mt-8 max-w-[56ch] text-lg leading-relaxed text-ink-2 md:text-[1.1875rem]">
          We design and build AI workflows for management companies, fiduciaries and professional firms in
          Mauritius. Client data stays masked, every output is evaluated, and every action is logged.
        </p>
      </Reveal>
      <Reveal delay={0.22}>
        <div className="mt-10 flex items-center justify-center gap-8">
          <Link
            href="/#contact"
            className="rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
          >
            Book a review
          </Link>
          <Link href="/#demos" className="font-medium text-sky-700 underline decoration-sky-700/30 hover:decoration-sky-700">
            Watch the demo
          </Link>
        </div>
        <p className="mt-10 text-sm text-ink-2">
          <span aria-hidden="true" className="seam mx-auto mb-4 block h-0.5 w-16 rounded-full" />
          Backed by an AI engineering expert with a background in fintech.
        </p>
      </Reveal>
    </section>
  );
}
