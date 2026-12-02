import { createFileRoute } from "@tanstack/react-router";
import { AllProjects } from "@/components/site/AllProjects";
import { Contact } from "@/components/site/Contact";
import { FloatingWhatsApp, Footer } from "@/components/site/Footer";
import { Graphics } from "@/components/site/Graphics";
import { Hero } from "@/components/site/Hero";
import { Marketing } from "@/components/site/Marketing";
import { About, Process, Services, Skills, Testimonials } from "@/components/site/InfoSections";
import { Navbar } from "@/components/site/Navbar";
import { SelectedWork } from "@/components/site/SelectedWork";
import { SITE_URL } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <SelectedWork />
        <AllProjects />
        <Services />
        <Marketing />
        <Skills />
        <Process />
        <Testimonials />
        <About />
        <Graphics />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
