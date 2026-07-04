import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
// import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { WhyUs } from "@/components/site/WhyUs";
import { Services } from "@/components/site/Services";
import {Industries} from "@/components/site/Industries";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ScrollTop } from "@/components/site/ScrollTop";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        {/* <Stats /> */}
        <About />
        <WhyUs />
        <Services />
        <Industries />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
