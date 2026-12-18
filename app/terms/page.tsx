import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use",
  alternates: { canonical: "/terms" },
  description: "The terms that apply when you use the Chamarel Labs website.",
};

const sections: LegalSection[] = [
  {
    title: "About these terms",
    body: [
      "These terms apply when you use chamarellabs.com, run by Chamarel Labs, a business registered in Mauritius. By using the site, you accept them. Any work we do for you is covered by a separate written agreement, not by these terms.",
    ],
  },
  {
    title: "Information on this site",
    body: [
      "We write everything here with care, but it is general information, not legal, regulatory or compliance advice. Rules change, and your obligations depend on your firm. Take advice on your own position before acting on anything you read here.",
    ],
  },
  {
    title: "Demonstrations",
    body: [
      "The demonstrations on this site are scripted and use fictional data. They show how a workflow can behave. They do not process anything you enter and they are not a promise of a particular result in your firm.",
    ],
  },
  {
    title: "Our content and brand",
    body: [
      "The text, design, demonstrations, logo and the Chamarel Labs name belong to us or are used with permission. You may share links to the site and quote short passages with credit. Please do not copy the site or use our brand in a way that suggests we endorse you.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "Do not use the site, or its contact form, to send spam, to probe or disrupt our systems, or to submit someone else's personal data without their permission.",
    ],
  },
  {
    title: "Links to other sites",
    body: ["Where we link to other websites, we do so for convenience. We are not responsible for their content or their privacy practices."],
  },
  {
    title: "Liability",
    body: [
      "We provide the site as it is and do not guarantee it will always be available or free of errors. As far as the law allows, we are not liable for any loss arising from your use of the site or reliance on its content. Nothing in these terms limits liability that cannot be limited under the laws of Mauritius.",
    ],
  },
  {
    title: "Changes and governing law",
    body: [
      "We may update these terms and will change the date at the top when we do. These terms are governed by the laws of the Republic of Mauritius, and the courts of Mauritius have jurisdiction over any dispute.",
      "Questions about these terms can be sent to hello@chamarellabs.com.",
    ],
  },
];

export default function Terms() {
  return <LegalPage title="Terms of use" path="/terms" updated="18 December 2026" sections={sections} />;
}
