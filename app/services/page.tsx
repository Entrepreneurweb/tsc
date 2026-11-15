import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServicesDetailed } from "@/components/sections/services-detailed";
import { Approach } from "@/components/sections/approach";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sécurité foncière, valorisation du patrimoine, conseil, suivi cadastral, formation et aménagement urbain : les expertises de Terre Sure Conseils au Tchad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        label="Nos expertises"
        title="Six métiers au service"
        accent="de votre foncier."
        intro="Une gamme complète de prestations pour sécuriser, valoriser et transmettre votre patrimoine foncier et immobilier."
        image="/img/net/construction.jpg"
        index="02"
      />
      <ServicesDetailed />
      <Approach />
      <CTA />
    </>
  );
}
