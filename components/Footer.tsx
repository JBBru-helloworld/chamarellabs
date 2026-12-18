import Image from "next/image";
import Link from "next/link";

const columns = [
  { title: "Explore", links: [["Demos", "/#demos"], ["Safety", "/#safety"], ["Services", "/#services"], ["Field notes", "/blog"], ["FAQ", "/#faq"]] },
  { title: "Company", links: [["About", "/#company"], ["Security", "/security"], ["LinkedIn", "https://www.linkedin.com/company/chamarel-labs"], ["Book a call", "https://cal.com/chamarellabs"], ["hello@chamarellabs.com", "mailto:hello@chamarellabs.com"]] },
  { title: "Legal", links: [["Privacy notice", "/privacy"], ["Terms of use", "/terms"]] },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-paper pt-24 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-10">
        <div>
          <Image src="/brand/chamarel-lockup.svg" alt="Chamarel Labs" width={186} height={36} className="h-9 w-auto" />
          <p className="mt-6 max-w-[34ch] text-ink-2">Safe, audited AI automation for regulated firms. Built in Mauritius.</p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h2 className="font-sans text-sm font-medium tracking-normal text-ink-2">{c.title}</h2>
            <ul className="mt-5 flex flex-col gap-3.5">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-ink transition-colors duration-200 hover:text-sky-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p
        aria-hidden="true"
        className="mt-20 select-none whitespace-nowrap text-center font-display text-[22vw] leading-[0.8] tracking-[-0.04em] text-ink [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)] md:mt-28"
      >
        Chamarel
      </p>

      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-line px-6 py-8 text-sm text-ink-2 md:flex-row md:px-10">
        <p>© 2026 Chamarel Labs. Registered in Mauritius.</p>
        <Link href="/privacy" className="hover:text-ink">
          Privacy notice
        </Link>
      </div>
    </footer>
  );
}
