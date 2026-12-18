import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy notice | Chamarel Labs",
  description: "How Chamarel Labs handles the personal data you share through this website.",
};

const sections = [
  {
    title: "Who we are",
    body: [
      "Chamarel Labs is a business registered in Mauritius. We are the controller of the personal data you give us through this website, under the Data Protection Act 2017.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "When you request a review, we collect your name, work email address, company and anything you choose to write in the message box.",
      "We do not use advertising cookies or tracking pixels. The form is protected by Cloudflare Turnstile, which checks that a person is submitting it.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "We use your details only to reply to your request and arrange a call. We rely on your consent, which you give by ticking the box on the form. We never sell your data or use it for unrelated marketing.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "Your message is delivered to us by our email provider, Resend, and the form check is run by Cloudflare. Both act on our instructions and may process data outside Mauritius under appropriate safeguards.",
    ],
  },
  {
    title: "How long we keep it",
    body: ["We keep enquiries for up to twelve months after our last contact with you, then delete them, unless you become a client."],
  },
  {
    title: "Your rights",
    body: [
      "You can ask to see, correct or delete your data, withdraw your consent, or object to how we use it, by emailing hello@chamarellabs.com. If you are unhappy with our answer, you can complain to the Data Protection Office of Mauritius.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-6 pt-40 pb-28 md:pt-48">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.05]">Privacy notice</h1>
        <p className="mt-6 text-ink-2">Last updated 18 December 2026.</p>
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
