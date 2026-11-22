import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServicesDetailed } from "@/components/sections/services-detailed";
import { Approach } from "@/components/sections/approach";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sécurité foncière, valorisation, conseil et médiation, suivi cadastral, formation, aménagement et logements sociaux, achat-vente-location, financement et montage de projets de développement : les expertises de Terre Sure Conseils au Tchad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        label="Nos expertises"
        title="Neuf métiers au service"
        accent="de votre foncier."
        intro="Du conseil à la transaction, de l'aménagement au financement : une gamme complète de prestations pour sécuriser, valoriser et développer votre patrimoine et vos projets."
        image="/img/net/construction.jpg"
        index="02"
      />
      <ServicesDetailed />
      <Approach />
      <CTA />
    </>
  );
}
