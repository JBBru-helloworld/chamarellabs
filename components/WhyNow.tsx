const facts = [
  {
    title: "1 January 2027",
    body: "The Data Protection Officer Regulations come into force. Your DPO must be appointed from your own staff, and answers for how client data is handled, including by AI tools.",
  },
  {
    title: "FSC guidance on AI",
    body: "The Financial Services Commission expects boards and senior management to keep clear oversight of AI throughout its life, from design to retirement.",
  },
  {
    title: "AI is already in use",
    body: "When onboarding is slow, staff paste client documents into public chatbots. Banning it rarely works. Giving people a safe tool does.",
  },
];

export default function WhyNow() {
  return (
    <section aria-labelledby="why-now" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <h2 id="why-now" className="max-w-[20ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.05]">
        Your team is already using AI. Soon you will need to show it is safe.
      </h2>
      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
        {facts.map((f) => (
          <div key={f.title} className="border-t border-line pt-6">
            <h3 className="text-2xl">{f.title}</h3>
            <p className="mt-3 max-w-[40ch] text-ink-2">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
