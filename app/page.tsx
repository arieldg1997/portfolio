import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { Navbar } from "@/components/sections/navbar";
import { Skills } from "@/components/sections/skills";
import { Writing } from "@/components/sections/writing";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Writing />
      </main>
      <Footer />
    </>
  );
}
