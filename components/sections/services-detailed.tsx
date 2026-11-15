import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { serviceIcons } from "@/components/sections/services";
import { cn } from "@/lib/utils";

export function ServicesDetailed() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <Pattern variant="cadastre" tone="navy" className="opacity-[0.05]" />

      {/* Quick index */}
      <div className="wrap relative">
        <nav aria-label="Nos services" className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="group flex flex-col gap-3 bg-paper p-5 transition-colors duration-300 hover:bg-navy"
              >
                <span className="flex items-center justify-between">
                  <Icon className="size-5 text-clay" strokeWidth={1.5} />
                  <span className="font-serif text-sm text-stone group-hover:text-clay-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="font-serif text-[1.05rem] leading-tight text-navy group-hover:text-cream">
                  {s.title}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="wrap relative mt-24 space-y-28 sm:mt-32 sm:space-y-36">
        {services.map((s, i) => {
          const Icon = serviceIcons[s.icon];
          const flip = i % 2 === 1;
          return (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20"
            >
              <div className={cn("reveal relative pb-6 sm:pb-8", flip ? "pl-6 sm:pl-8 lg:order-2" : "pr-6 sm:pr-8")}>
                <div className={cn("absolute bottom-0 h-[90%] w-[90%] border border-clay", flip ? "left-0" : "right-0")} />
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width:1024px) 92vw, 600px"
                    className="object-cover transition-transform duration-[1.5s] hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/45 to-transparent" />
                  <span className="absolute bottom-5 left-5 grid size-14 place-items-center bg-navy text-clay-soft">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                </div>
              </div>

              <div className={cn("reveal relative", flip && "lg:order-1")}>
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 right-0 font-serif text-[9rem] leading-none text-transparent sm:-top-20 sm:text-[11rem]"
                  style={{ WebkitTextStroke: "1px rgba(194,154,60,0.45)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="label relative">Expertise {String(i + 1).padStart(2, "0")}</span>
                <h2 className="relative mt-5 font-serif text-[clamp(2rem,4vw,3.3rem)] leading-[1.04] text-navy">
                  {s.title}
                </h2>
                <p className="relative mt-4 font-serif text-xl italic text-clay-deep">{s.desc}</p>
                <p className="relative mt-6 max-w-lg font-sans text-[1.05rem] leading-relaxed text-ink-soft">
                  {s.long}
                </p>
                <Link
                  href="/contact"
                  className="group relative mt-9 inline-flex h-13 items-center gap-3 bg-navy px-7 py-4 font-sans text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-clay hover:text-navy-ink"
                >
                  Discuter de ce service
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
