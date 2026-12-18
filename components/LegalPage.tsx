import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { breadcrumb, jsonLd } from "@/lib/site";

export type LegalSection = { title: string; body: string[] };

export default function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb(title, path))} />
      <Nav />
      <main className="mx-auto max-w-3xl px-6 pt-40 pb-28 md:pt-48">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.05]">{title}</h1>
        <p className="mt-6 text-ink-2">Last updated {updated}.</p>
        <div className="mt-16 flex flex-col gap-12">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-2xl">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 max-w-[65ch] text-ink-2">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
