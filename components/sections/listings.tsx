"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Maximize2 } from "lucide-react";
import { listings } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { SectionHead } from "@/components/section-head";
import { cn } from "@/lib/utils";

export function Listings({
  limit,
  heading = true,
  filter = false,
}: {
  limit?: number;
  heading?: boolean;
  filter?: boolean;
}) {
  const districts = ["Tous", ...Array.from(new Set(listings.map((l) => l.district)))];
  const [active, setActive] = useState("Tous");

  const base = limit ? listings.slice(0, limit) : listings;
  const items = active === "Tous" ? base : base.filter((l) => l.district === active);

  return (
    <section className="relative overflow-hidden bg-cream py-28 sm:py-36">
      <Pattern variant="dots" tone="navy" className="opacity-60" fade="center" />

      <div className="wrap relative">
        {heading && (
          <SectionHead
            label="Opportunités"
            title={
              <>
                Terrains & biens{" "}
                <span className="serif-i text-clay">disponibles.</span>
              </>
            }
            intro="Des parcelles sélectionnées, aux documents en règle. Contactez-nous pour une visite ou un complément d'information."
          />
        )}

        {filter && (
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {districts.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setActive(d)}
                className={cn(
                  "shrink-0 border px-5 py-2.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                  active === d
                    ? "border-navy bg-navy text-cream"
                    : "border-line bg-paper text-navy hover:border-navy",
                )}
              >
                {d}
              </button>
            ))}
          </div>
        )}

        <div className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8", heading ? "mt-16" : "mt-10")}>
          {items.map((ad) => (
            <Link
              key={ad.title}
              href="/contact"
              className="reveal group flex flex-col border border-line bg-paper transition-all duration-500 hover:-translate-y-1.5 hover:border-clay/50 hover:shadow-[0_30px_60px_-20px_rgba(22,36,61,0.28)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={ad.img}
                  alt={ad.title}
                  fill
                  sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 420px"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 bg-clay px-3 py-1.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy-ink">
                  À vendre
                </span>
                <span className="absolute bottom-4 left-4 flex items-center gap-1.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cream">
                  <MapPin className="size-3.5 text-clay-soft" /> {ad.district}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-serif text-[1.45rem] leading-tight text-navy transition-colors group-hover:text-clay-deep">
                  {ad.title}
                </h3>
                <p className="mt-2.5 mb-6 font-sans text-[0.95rem] leading-relaxed text-ink-soft">{ad.desc}</p>

                <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
                  <span className="flex items-center gap-2 font-sans text-sm font-semibold text-navy">
                    <Maximize2 className="size-4 text-clay" /> {ad.tag}
                  </span>
                  <span className="flex items-center gap-1.5 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-stone transition-colors group-hover:text-navy">
                    Demander une visite
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {limit && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/annonces"
              className="group inline-flex h-14 items-center gap-3 border border-navy px-9 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-navy transition-colors duration-300 hover:bg-navy hover:text-cream"
            >
              Voir toutes les annonces
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
