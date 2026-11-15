import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Terre Sure Conseils à N'Djamena (Gassi) : téléphone, email et formulaire. Accompagnement au Tchad et pour la diaspora.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        label="Nous joindre"
        title="Prenons"
        accent="rendez-vous."
        intro="Une question, un projet, une démarche à sécuriser ? Notre équipe vous répond, au Tchad comme à l'étranger."
        image="/img/net/handshake.jpg"
        index="04"
      />
      <ContactSection />
    </>
  );
}
