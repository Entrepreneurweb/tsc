const items = [
  "Sécurité foncière",
  "Titres & cadastre",
  "Valorisation du patrimoine",
  "Conseil juridique",
  "Diaspora",
  "Aménagement urbain",
  "Immatriculation",
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden} className="flex shrink-0 animate-marquee items-center">
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-serif text-[1.35rem] italic text-navy-ink sm:text-2xl">
            {t}
          </span>
          <svg viewBox="0 0 24 24" className="size-4 text-navy-ink/60" aria-hidden>
            <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative overflow-hidden bg-clay py-5 sm:py-6">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.18),transparent)]" />
      <div className="flex">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
