import Image from "next/image";
import { partners } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { cn } from "@/lib/utils";

/**
 * Partners, displayed prominently.
 * `overlap` lifts the card over the bottom of the preceding dark hero.
 */
export function Partners({ overlap = false }: { overlap?: boolean }) {
  return (
    <section className={cn("relative bg-cream", overlap ? "pb-20 sm:pb-24" : "overflow-hidden py-24 sm:py-28")}>
      {!overlap && <Pattern variant="cadastre" tone="navy" className="opacity-[0.05]" />}

      <div className="wrap relative">
        <div
          className={cn(
            "relative z-10 border border-line bg-white shadow-[0_40px_90px_-40px_rgba(9,17,32,0.45)]",
            overlap && "-mt-24 sm:-mt-28",
          )}
        >
          {/* gold top rule */}
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-clay-deep via-clay-soft to-clay" />

          <div className="lg:grid lg:grid-cols-[15rem_1fr] xl:grid-cols-[17rem_1fr]">
          <div className="flex flex-col items-center gap-3 px-6 pt-10 text-center sm:pt-12 lg:items-start lg:justify-center lg:border-r lg:border-line lg:px-8 lg:py-8 lg:text-left">
            <span className="label">Ils nous font confiance</span>
            <h2 className="font-serif text-[clamp(1.7rem,3.2vw,2.5rem)] leading-tight text-navy lg:text-[1.75rem]">
              Nos partenaires <span className="serif-i text-clay">& institutions</span>
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-px border-t border-line bg-line sm:mt-10 lg:mt-0 lg:grid-cols-3 xl:grid-cols-6 lg:border-t-0">
            {partners.map((p, i) => (
              <li
                key={p.name}
                className={cn(
                  "group flex flex-col items-center justify-center gap-4 bg-white px-5 py-9 sm:py-11 lg:px-4 lg:py-8",
                  // odd count: last logo spans the full row on the 2-column layout
                  i === partners.length - 1 && partners.length % 2 === 1 && "col-span-2 lg:col-span-1",
                )}
              >
                <div className="relative grid h-20 w-full place-items-center sm:h-24">
                  <Image
                    src={p.src}
                    alt={p.name}
                    width={240}
                    height={110}
                    className="max-h-full w-auto max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="text-center font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-stone">
                  {p.name}
                </span>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
