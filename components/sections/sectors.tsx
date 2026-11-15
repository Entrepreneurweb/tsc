import { User, Briefcase, Building, Landmark, HeartHandshake } from "lucide-react";
import { sectors } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { SectionHead } from "@/components/section-head";

const icons = [User, Briefcase, Building, Landmark, HeartHandshake];

export function Sectors() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-cream sm:py-36">
      <Pattern variant="topo" tone="gold" className="opacity-[0.08]" />

      <div className="wrap relative">
        <SectionHead
          dark
          label="Secteurs d'intervention"
          title={
            <>
              Au service de{" "}
              <span className="serif-i text-gilded">tous les acteurs du foncier.</span>
            </>
          }
          intro="Particuliers, entreprises, collectivités, autorités publiques et organisations : un même niveau d'exigence pour chacun."
        />

        <ul className="mt-16 grid gap-px border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-5">
          {sectors.map((s, i) => {
            const Icon = icons[i];
            return (
              <li
                key={s}
                className={`reveal group relative flex min-h-[200px] flex-col justify-between bg-navy p-7 transition-colors duration-500 hover:bg-navy-soft ${i === sectors.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-clay-soft" strokeWidth={1.3} />
                  <span className="font-serif text-sm text-cream/35">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <span className="mt-10 font-serif text-2xl leading-tight">{s}</span>
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-clay transition-transform duration-500 group-hover:scale-x-100" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
