import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Marquee } from "@/components/sections/marquee";
import { HomeIntro } from "@/components/sections/home-intro";
import { Services } from "@/components/sections/services";
import { Approach } from "@/components/sections/approach";
import { StatsBand } from "@/components/sections/stats-band";
import { Listings } from "@/components/sections/listings";
import { Diaspora } from "@/components/sections/diaspora";
import { Expertise } from "@/components/sections/expertise";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      {/* Partners first, overlapping the hero — highly visible from the start */}
      <Partners overlap />
      <Marquee />
      <HomeIntro />
      <Services />
      <Approach />
      <StatsBand />
      <Listings limit={3} />
      <Diaspora />
      <Expertise />
      <CTA />
    </>
  );
}
