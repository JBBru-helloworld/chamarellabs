import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ExpandingSky from "@/components/ExpandingSky";
import WhyNow from "@/components/WhyNow";
import Demos from "@/components/demo/Demos";
import Safety from "@/components/Safety";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ExpandingSky />
        <WhyNow />
        <Demos />
        <Safety />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
