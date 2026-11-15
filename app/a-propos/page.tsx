import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { Approach } from "@/components/sections/approach";
import { Sectors } from "@/components/sections/sectors";
import { Partners } from "@/components/sections/partners";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Terre Sure Conseils, cabinet foncier agréé basé à N'Djamena (Gassi), au service de la transparence et de la protection des droits de propriété au Tchad.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        crumb="À propos"
        label="Le cabinet"
        title="La maison du foncier,"
        accent="au cœur du Tchad."
        intro="Un cabinet agréé par l'État tchadien, engagé pour la transparence et la protection des droits de propriété."
        image="/img/net/acacia-dusk.jpg"
        index="01"
      />
      <About />
      <Expertise />
      <Approach />
      <Sectors />
      <Partners />
      <CTA />
    </>
  );
}
