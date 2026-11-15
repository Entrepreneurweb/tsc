"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";
import { Pattern } from "@/components/pattern";

const subjects = [
  "Sécurisation foncière",
  "Achat / vente de terrain",
  "Suivi cadastral",
  "Conseil juridique",
  "Demande depuis la diaspora",
  "Autre",
];

const inputCls =
  "w-full border border-line bg-cream/60 px-4 py-3.5 font-sans text-navy outline-none transition-all placeholder:text-stone/60 focus:border-clay focus:bg-white focus:ring-4 focus:ring-clay/10";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Nom : ${f.get("name")}`,
      `Téléphone : ${f.get("phone")}`,
      `Objet : ${f.get("subject")}`,
      "",
      `${f.get("message")}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Demande — " + f.get("subject"),
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const details: {
    icon: typeof Phone;
    label: string;
    values: { v: string; href?: string }[];
  }[] = [
    { icon: Phone, label: "Téléphone", values: site.phones.map((p) => ({ v: p, href: `tel:${p.replace(/\s/g, "")}` })) },
    { icon: Mail, label: "Email", values: [{ v: site.email, href: `mailto:${site.email}` }] },
    { icon: MapPin, label: "Adresse", values: [{ v: site.location }] },
    { icon: Clock, label: "Horaires", values: [{ v: "Lundi — Vendredi · 08h00 – 17h00" }] },
  ];

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <Pattern variant="cadastre" tone="navy" className="opacity-[0.05]" />

      <div className="wrap relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        {/* Coordinates */}
        <aside className="reveal relative overflow-hidden bg-navy p-8 text-cream sm:p-12">
          <Pattern variant="topo" tone="gold" className="opacity-[0.1]" />
          <div className="relative">
            <span className="label">Coordonnées</span>
            <h2 className="mt-6 font-serif text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05]">
              Parlons de votre{" "}
              <span className="serif-i text-gilded">projet foncier.</span>
            </h2>
            <p className="mt-5 max-w-sm font-sans leading-relaxed text-cream/70">
              Notre équipe vous répond et vous accompagne, que vous soyez au
              Tchad ou à l&apos;étranger.
            </p>

            <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
              {details.map((d) => (
                <li key={d.label} className="flex gap-5 py-5">
                  <span className="grid size-11 shrink-0 place-items-center border border-clay/40 text-clay-soft">
                    <d.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-sans text-[0.66rem] uppercase tracking-[0.2em] text-cream/50">{d.label}</div>
                    {d.values.map(({ v, href }) => (
                      <div key={v} className="mt-1 break-words font-serif text-lg leading-snug">
                        {href ? (
                          <a href={href} className="transition-colors hover:text-clay-soft">{v}</a>
                        ) : (
                          v
                        )}
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Form */}
        <div className="reveal relative border border-line bg-white p-8 shadow-[0_40px_90px_-50px_rgba(9,17,32,0.4)] sm:p-12">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-clay-deep via-clay-soft to-clay" />
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <CheckCircle2 className="size-14 text-clay" strokeWidth={1.3} />
              <h3 className="mt-6 font-serif text-3xl text-navy">Votre message est prêt</h3>
              <p className="mt-4 max-w-md font-sans leading-relaxed text-ink-soft">
                Votre messagerie s&apos;est ouverte avec votre demande pré-remplie.
                Si ce n&apos;est pas le cas, écrivez-nous directement à{" "}
                <a href={`mailto:${site.email}`} className="text-clay-deep underline underline-offset-4">{site.email}</a>.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 font-sans text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-navy underline underline-offset-4"
              >
                Nouvelle demande
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <span className="label">Formulaire</span>
              <h3 className="mt-5 font-serif text-[1.9rem] leading-tight text-navy">Demande de rendez-vous</h3>
              <p className="mt-2 font-sans text-sm text-stone">Tous les champs sont requis.</p>

              <div className="mt-9 grid gap-5 sm:grid-cols-2">
                <Field label="Nom complet">
                  <input name="name" required placeholder="Votre nom" autoComplete="name" className={inputCls} />
                </Field>
                <Field label="Téléphone">
                  <input name="phone" type="tel" required placeholder="+235 …" autoComplete="tel" className={inputCls} />
                </Field>
                <Field label="Objet de la demande" className="sm:col-span-2">
                  <select name="subject" required defaultValue="" className={inputCls}>
                    <option value="" disabled>Sélectionnez…</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Message" className="sm:col-span-2">
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Décrivez votre projet ou votre question…"
                    className={inputCls}
                  />
                </Field>
              </div>

              <button
                type="submit"
                className="group mt-8 inline-flex h-14 w-full items-center justify-center gap-3 bg-navy px-8 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-clay hover:text-navy-ink sm:w-auto"
              >
                Envoyer la demande
                <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="wrap relative mt-8 lg:mt-10">
        <div className="reveal relative border border-line bg-white p-2">
          <iframe
            title="Localisation de Terre Sure Conseils — N'Djamena, Gassi"
            src="https://www.openstreetmap.org/export/embed.html?bbox=15.0%2C12.05%2C15.2%2C12.18&layer=mapnik&marker=12.11,15.09"
            className="h-[360px] w-full grayscale-[35%] sm:h-[440px]"
            loading="lazy"
          />
          <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-3 bg-navy px-5 py-3 text-cream shadow-xl">
            <MapPin className="size-4 text-clay-soft" />
            <span className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em]">N&apos;Djamena · Gassi</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-2 block font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-stone">
        {label}
      </span>
      {children}
    </label>
  );
}
