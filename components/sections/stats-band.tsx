import { stats } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { CountUp } from "@/components/count-up";

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <Pattern variant="dots" tone="cream" className="opacity-30" />
      <div className="wrap relative grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`reveal border-cream/10 py-14 sm:py-16 ${i % 2 === 0 ? "border-r pr-6" : "pl-6"} ${i < 2 ? "border-b lg:border-b-0" : ""} lg:px-10 lg:first:pl-0 ${i < 3 ? "lg:border-r" : "lg:border-r-0"}`}
          >
            <div className="font-serif text-[clamp(2.8rem,6vw,5rem)] leading-none text-gilded">
              <CountUp value={s.value} />
            </div>
            <div className="mt-4 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-cream/60">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
