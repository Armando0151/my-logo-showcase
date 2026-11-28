import { createFileRoute } from "@tanstack/react-router";
import { FloatingWhatsApp, Footer, Header, Loader, ScrollProgress } from "@/components/site/chrome";
import { Hero } from "@/components/site/hero";
import { BeforeAfter, Projects, Services, Stats } from "@/components/site/showcase";
import { About, Contact, Faq, Packs, Process, Sectors, Simulator, Testimonials } from "@/components/site/conversion";
import { site } from "@/data/content";

const title = "Armandev | Développeur web & logiciels sur mesure à San Pedro, Côte d'Ivoire";
const description =
  "Création de site web en Côte d'Ivoire, applications web et logiciels de gestion sur mesure. Armand Koffi, développeur web à San Pedro. Devis gratuit, réponse sous 24 h.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.brand,
          founder: site.owner,
          description,
          telephone: `+${site.whatsappNumber}`,
          email: site.email,
          address: { "@type": "PostalAddress", addressLocality: "San Pedro", addressCountry: "CI" },
          areaServed: ["Côte d'Ivoire", "International"],
          sameAs: [site.github, site.linkedin],
          makesOffer: ["Site professionnel", "Application web", "Application de gestion", "Prestations informatiques"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <BeforeAfter />
        <Projects />
        <Simulator />
        <Packs />
        <Process />
        <About />
        <Sectors />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
