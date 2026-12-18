const offers = [
  {
    name: "AI Readiness Audit",
    length: "Two weeks",
    body: "We map how your team uses AI today and check it against the Data Protection Act 2017 and FSC guidance.",
    get: ["A register of AI use across the firm", "A guardrail policy your DPO can adopt", "The three workflows most worth automating"],
  },
  {
    name: "Workflow Pilot",
    length: "Four to six weeks",
    body: "We build one workflow end to end, such as KYC intake or document chasing, and run it alongside your team.",
    get: ["A working automation inside your systems", "Masking, evaluation and approval built in", "An evaluation report you can file"],
  },
  {
    name: "Care Plan",
    length: "Monthly",
    body: "We keep the workflow accurate as models, rules and your clients change.",
    get: ["Monitoring and re-run evaluations", "Updates when models change", "A short monthly report for your records"],
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-28 md:px-10 md:py-40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 id="services-title" className="text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
          Three ways to start.
        </h2>
        <p className="max-w-[40ch] text-ink-2">Most firms begin with the audit. Every engagement has a fixed scope and fee, agreed before we start.</p>
      </div>
      <ol className="mt-16 border-b border-line md:mt-20">
        {offers.map((o, i) => (
          <li key={o.name} className="grid gap-6 border-t border-line py-10 md:grid-cols-[4rem_1.1fr_1fr] md:gap-10 md:py-12">
            <span className="font-display text-2xl text-sky-700" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-[2rem] leading-tight">{o.name}</h3>
              <p className="mt-1 text-sm text-ink-2">{o.length}</p>
              <p className="mt-5 max-w-[46ch] text-ink-2">{o.body}</p>
            </div>
            <ul className="flex flex-col gap-3 self-end text-[0.98rem]">
              {o.get.map((g) => (
                <li key={g} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-ink" />
                  {g}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
