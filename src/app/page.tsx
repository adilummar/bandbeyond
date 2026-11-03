import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CaseStudies from "@/components/sections/CaseStudies";
import TechAndTestimonials from "@/components/sections/TechAndTestimonials";
import FAQ from "@/components/sections/FAQ";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Products />
      <Process />
      <WhyChooseUs />
      <CaseStudies />
      <TechAndTestimonials />
      <FAQ />
      <Contact />
      <WhatsAppButton />
    </main>
  );
}
