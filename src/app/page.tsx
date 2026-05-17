import { About } from "@/components/About";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { Disclosures } from "@/components/Disclosures";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <>
      <BackgroundGrid />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Disclosures />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
