import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy notice",
  alternates: { canonical: "/privacy" },
  description: "How Chamarel Labs handles the personal data you share through this website.",
};

const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: [
      "Chamarel Labs is a business registered in Mauritius. We are the controller of the personal data you give us through this website, under the Data Protection Act 2017.",
      "You can contact us, and our Data Protection Officer, about your personal data at hello@chamarellabs.com.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "When you request a review, we collect your name, work email address, company and anything you choose to write in the message box. Sending the form is voluntary, but we need your name and email address to reply.",
      "We measure how the website is used with PostHog, in cookieless mode. It records pages viewed, which demonstrations are played and whether the form is started, without cookies, without storing anything on your device and without building a profile of you. If your browser sends a Do Not Track signal, nothing is recorded.",
      "We do not use advertising cookies or tracking pixels. The form is protected by Cloudflare Turnstile, which checks that a person is submitting it.",
    ],
  },
  {
    title: "Why we use it",
    body: [
      "We use your details only to reply to your request and arrange a call. We rely on your consent, which you give by ticking the box on the form. We never sell your data or use it for unrelated marketing. We make no automated decisions about you.",
      "We use website measurements, in aggregate, to improve the site. This is in our legitimate interest and does not identify you.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "The website is hosted by Cloudflare. Your message is delivered to us by our email provider, Resend, the form check is also run by Cloudflare, website measurements are processed by PostHog in the European Union, and if you book a call, Cal.com handles the booking and the details you enter there. Cloudflare runs a global network, and Resend and Cal.com process data in the United States. Each acts on our instructions, and where data leaves Mauritius, we transfer it only as section 36 of the Data Protection Act 2017 allows, relying on appropriate safeguards.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep enquiries for up to twelve months after our last contact with you, then delete them, unless you become a client. Website measurements are kept for up to twelve months.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask to see, correct or delete your data, or have its use restricted. You can also object to how we use it and withdraw your consent; withdrawing does not affect what we did before. Email hello@chamarellabs.com and we will reply within one month. If you are unhappy with our answer, you can complain to the Data Protection Office of Mauritius.",
    ],
  },
];

export default function Privacy() {
  return <LegalPage title="Privacy notice" path="/privacy" updated="28 December 2026" sections={sections} />;
}
