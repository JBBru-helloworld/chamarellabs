import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ExpandingSky from "@/components/ExpandingSky";
import WhyNow from "@/components/WhyNow";
import Demos from "@/components/demo/Demos";
import Safety from "@/components/Safety";
import Services from "@/components/Services";
import Company from "@/components/Company";
import Faq from "@/components/Faq";
import FieldNotes from "@/components/FieldNotes";
import Contact from "@/components/Contact";
import { faq } from "@/content/faq";
import { jsonLd } from "@/lib/site";
import Footer from "@/components/Footer";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <Nav />
      <main>
        <Hero />
        <ExpandingSky />
        <WhyNow />
        <Demos />
        <Safety />
        <Services />
        <Company />
        <FieldNotes />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
