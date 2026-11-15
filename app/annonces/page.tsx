import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Listings } from "@/components/sections/listings";
import { Expertise } from "@/components/sections/expertise";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Annonces",
  description:
    "Terrains et biens immobiliers disponibles à N'Djamena, aux documents en règle — Terre Sure Conseils.",
};

export default function AnnoncesPage() {
  return (
    <>
      <PageHero
        crumb="Annonces"
        label="Opportunités"
        title="Terrains & biens"
        accent="disponibles."
        intro="Des parcelles sélectionnées, aux documents en règle. Contactez-nous pour toute visite ou information."
        image="/img/net/fields.jpg"
        index="03"
      />
      <Listings heading={false} />
      <Expertise />
      <CTA />
    </>
  );
}
