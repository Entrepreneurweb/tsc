"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Pattern } from "@/components/pattern";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Utility bar (desktop) */}
        <div
          className={cn(
            "hidden overflow-hidden border-b border-cream/10 bg-navy-ink/60 backdrop-blur-sm transition-[max-height,opacity] duration-500 lg:block",
            scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          )}
        >
          <div className="wrap flex h-10 items-center justify-between font-sans text-[0.7rem] tracking-[0.08em] text-cream/65">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-clay" />
              Cabinet agréé par l&apos;État tchadien
            </span>
            <div className="flex items-center gap-7">
              <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-clay-soft">
                <Phone className="size-3" /> {site.phones[0]}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-clay-soft">
                <Mail className="size-3" /> {site.email}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="size-3" /> N&apos;Djamena · Gassi
              </span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "relative transition-all duration-500",
            scrolled
              ? "bg-navy-deep/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-xl"
              : "bg-transparent",
          )}
        >
          <div className={cn("wrap flex items-center justify-between transition-[height] duration-500", scrolled ? "h-[72px]" : "h-[88px]")}>
            <Link href="/" className="group flex items-center gap-3.5" aria-label="Terre Sure Conseils — accueil">
              <Image
                src="/img/logo-mark-light.png"
                alt="TSC"
                width={64}
                height={58}
                priority
                className={cn("w-auto transition-all duration-500", scrolled ? "h-10" : "h-12")}
              />
              <span className="hidden h-9 w-px bg-cream/20 sm:block" />
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-serif text-[1.15rem] tracking-tight text-cream">
                  Terre Sure Conseils
                </span>
                <span className="mt-1.5 font-sans text-[0.58rem] uppercase tracking-[0.26em] text-clay-soft">
                  Expertise foncière · Tchad
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 font-sans text-[0.76rem] font-medium uppercase tracking-[0.16em] transition-colors",
                    isActive(item.href) ? "text-clay-soft" : "text-cream/75 hover:text-cream",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-clay transition-transform duration-300",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="group hidden items-center gap-2 bg-clay px-6 py-3 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-navy-ink transition-all duration-300 hover:bg-clay-soft sm:inline-flex"
              >
                Rendez-vous
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <button
                type="button"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative z-[60] grid size-11 place-items-center border border-cream/20 lg:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span className={cn("absolute left-0 top-0 h-px w-5 bg-cream transition-all duration-300", open && "top-1.5 rotate-45")} />
                  <span className={cn("absolute left-0 top-1.5 h-px w-3.5 bg-clay transition-all duration-300", open && "opacity-0")} />
                  <span className={cn("absolute left-0 top-3 h-px w-5 bg-cream transition-all duration-300", open && "top-1.5 -rotate-45")} />
                </span>
              </button>
            </div>
          </div>

          {/* Reading progress */}
          <div className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
            <div className="scroll-progress h-full bg-gradient-to-r from-clay-deep via-clay-soft to-clay" />
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy-ink transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <Pattern variant="topo" tone="gold" className="opacity-[0.12]" />
        <nav className="wrap relative flex flex-1 flex-col pt-28 pb-10">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={cn(
                "flex items-baseline gap-5 border-b border-cream/10 py-5 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
            >
              <span className="font-sans text-[0.7rem] tracking-[0.2em] text-clay">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={cn("font-serif text-[2.1rem] leading-none", isActive(item.href) ? "text-clay-soft" : "text-cream")}>
                {item.label}
              </span>
            </Link>
          ))}

          <div className="mt-auto space-y-3 pt-10 font-sans text-sm text-cream/70">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mb-6 flex h-14 items-center justify-center gap-2 bg-clay text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-navy-ink"
            >
              Prendre rendez-vous <ArrowUpRight className="size-4" />
            </Link>
            {site.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3">
                <Phone className="size-4 text-clay" /> {p}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-center gap-3">
              <Mail className="size-4 text-clay" /> {site.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
