import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { breadcrumb, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security and data handling",
  description:
    "How Chamarel Labs handles client data: masking before any model, Anthropic and OpenAI business APIs, human approval and a full audit log.",
  alternates: { canonical: "/security" },
};

const path = [
  { name: "Your systems", body: "Documents and emails arrive where they always do." },
  { name: "Masking", body: "Identifiers are swapped for placeholders, inside your environment." },
  { name: "Model", body: "Claude or GPT reads the masked text through a business API." },
  { name: "Evaluation", body: "Rules and a second check score the output before anyone sees it." },
  { name: "Approval", body: "A named person on your team approves, edits or rejects it." },
  { name: "Audit log", body: "Each step is recorded, in its masked form." },
];

const commitments = [
  ["We mask before we send", "Names, passport numbers, NIC numbers, addresses and account numbers are replaced with placeholders before any text reaches a model. The real values are restored only inside your systems."],
  ["We use business APIs only", "Client work runs through the Anthropic and OpenAI business APIs, never consumer chat apps. Neither provider trains its models on API data by default."],
  ["We keep retention short", "Where the provider approves it, we request zero data retention. Anything we keep ourselves is held for a period agreed in writing, then deleted."],
  ["We record every transfer", "Processing happens outside Mauritius, mainly in the United States. We document each transfer and its safeguards under the Data Protection Act 2017, ready for your DPO."],
  ["People approve, AI drafts", "No email, filing or record change leaves the workflow without approval from someone you name."],
  ["You can see everything", "You get read access to the audit log and the evaluation results, and you can ask us to export or delete them at any time."],
];

const processors = [
  ["Anthropic", "Claude models, through the business API", "United States"],
  ["OpenAI", "GPT models, through the business API", "United States"],
];

export default function Security() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb("Security and data handling", "/security"))} />
      <Nav />
      <main>
        <section className="mx-auto max-w-7xl px-6 pt-40 pb-20 md:px-10 md:pt-48 md:pb-28">
          <h1 className="max-w-[14ch] text-[clamp(2.75rem,6vw,5rem)] leading-[1.02]">How we handle your data.</h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-ink-2">
            Short version: your clients&apos; identities never reach a model, nothing is used for training, and a person on
            your team approves every action. The detail follows, written so your DPO can check it.
          </p>
          <p className="mt-6 text-sm text-ink-2">Last updated 18 December 2026.</p>
        </section>

        <section aria-labelledby="path-title" className="bg-mist">
          <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
            <h2 id="path-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
              The path a document takes.
            </h2>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-[14px] bg-line md:grid-cols-3 lg:grid-cols-6">
              {path.map((s, i) => (
                <li key={s.name} className="bg-paper p-6 md:p-7">
                  <span className="font-mono text-xs text-sky-700">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl">{s.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="commit-title" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <h2 id="commit-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
            What we commit to.
          </h2>
          <ul className="mt-14 border-b border-line">
            {commitments.map(([title, body]) => (
              <li key={title} className="grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
                <h3 className="text-2xl leading-snug">{title}</h3>
                <p className="max-w-[60ch] text-ink-2">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="log-title" className="mx-auto max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
            <div>
              <h2 id="log-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
                One entry in the audit log.
              </h2>
              <p className="mt-5 max-w-[40ch] text-ink-2">
                What your DPO or an inspector would see for a single step. Illustrative example with fictional data.
              </p>
            </div>
            <pre className="overflow-x-auto rounded-[14px] bg-ink p-7 font-mono text-[0.8125rem] leading-[1.9] text-sky-100 md:p-9">
{`time        2026-12-14 09:41:07 MUT
workflow    KYC intake, Bel Ombre Holdings Ltd
step        Extract fields from passport_r_ramdin.pdf
masked      full_name -> [PERSON_1]
            passport  -> [PASSPORT_1]
model       claude, business API, zero retention
evaluation  32 of 32 fields passed
approval    Approved by A. Mootoosamy, Compliance
retention   Masked record kept 7 years, per client policy`}
            </pre>
          </div>
        </section>

        <section aria-labelledby="proc-title" className="bg-mist">
          <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
            <h2 id="proc-title" className="text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
              Who processes client data.
            </h2>
            <p className="mt-5 max-w-[56ch] text-ink-2">
              Two companies, chosen per workflow, and they only ever receive masked text. Neither trains on business API data
              by default, and we request zero data retention where the provider approves it.
            </p>
            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[36rem] text-left">
                <thead className="text-sm text-ink-2">
                  <tr>
                    <th scope="col" className="pb-4 font-normal">Provider</th>
                    <th scope="col" className="pb-4 font-normal">What we use</th>
                    <th scope="col" className="pb-4 font-normal">Where</th>
                  </tr>
                </thead>
                <tbody>
                  {processors.map(([name, role, where]) => (
                    <tr key={name} className="border-t border-line">
                      <th scope="row" className="py-5 pr-6 font-display text-xl font-normal">{name}</th>
                      <td className="py-5 pr-6 text-ink-2">{role}</td>
                      <td className="py-5 text-ink-2">{where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-10 max-w-[60ch] text-sm text-ink-2">
              This website uses separate providers for hosting, email and visitor analytics. They never see client data. They are
              listed in our{" "}
              <Link href="/privacy" className="text-sky-700 underline decoration-sky-700/30 underline-offset-4 hover:decoration-sky-700">
                privacy notice
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 text-center md:px-10 md:py-32">
          <h2 className="mx-auto max-w-[18ch] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08]">
            Have your DPO bring their questions.
          </h2>
          <Link
            href="/#contact"
            className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
          >
            Book a review
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
