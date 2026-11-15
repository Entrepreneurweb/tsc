import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { site, nav, services } from "@/lib/site";
import { Pattern } from "@/components/pattern";

const COPYRIGHT_YEAR = 2026;
const socials = ["Facebook", "Instagram", "LinkedIn", "WhatsApp"];

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-navy-ink text-cream/65">
      <Pattern variant="topo" tone="gold" className="-z-10 opacity-[0.05]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-clay/60 to-transparent" />

      <div className="wrap pt-20 sm:pt-24">
        <div className="grid gap-14 pb-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-4">
              <Image src="/img/logo-mark-light.png" alt="TSC" width={80} height={72} className="h-16 w-auto" />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl text-cream">Terre Sure Conseils</span>
                <span className="mt-2 font-sans text-[0.6rem] uppercase tracking-[0.26em] text-clay-soft">
                  Cabinet foncier agréé
                </span>
              </span>
            </Link>
            <p className="mt-7 max-w-sm font-sans text-sm leading-relaxed">
              {site.baseline}. {site.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {socials.map((s) => (
                <Link
                  key={s}
                  href="#"
                  className="border border-cream/15 px-3.5 py-2 font-sans text-[0.66rem] uppercase tracking-[0.16em] text-cream/60 transition-colors hover:border-clay hover:text-clay-soft"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          <FooterCol title="Navigation">
            {nav.map((n) => (
              <li key={n.href}>
                <FooterLink href={n.href}>{n.label}</FooterLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Expertises">
            {services.map((s) => (
              <li key={s.slug}>
                <FooterLink href={`/services#${s.slug}`}>{s.title}</FooterLink>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            {site.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-cream">
                  <Phone className="size-4 shrink-0 text-clay" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition-colors hover:text-cream">
                <Mail className="size-4 shrink-0 text-clay" /> {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-clay" /> {site.location}
            </li>
          </FooterCol>
        </div>
      </div>

      {/* Monumental wordmark */}
      <div className="wrap select-none" aria-hidden>
        <div
          className="translate-y-[18%] text-center font-serif text-[clamp(4rem,17vw,15rem)] leading-none tracking-[-0.03em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(194,154,60,0.35)" }}
        >
          Terre Sure
        </div>
      </div>

      <div className="relative border-t border-cream/10 bg-navy-ink">
        <div className="wrap flex flex-col gap-3 py-6 font-sans text-[0.68rem] uppercase tracking-[0.16em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {COPYRIGHT_YEAR} TSC Tchad — Terre Sure Conseils</span>
          <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-clay-soft">
            Prendre rendez-vous <ArrowUpRight className="size-3.5" />
          </Link>
          <span>Conçu par CoditSoft</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream">{title}</h3>
      <span className="mt-4 block h-px w-8 bg-clay" />
      <ul className="mt-6 space-y-3 font-sans text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-0 transition-all duration-300 hover:gap-2 hover:text-cream">
      <span className="h-px w-0 bg-clay transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  );
}
