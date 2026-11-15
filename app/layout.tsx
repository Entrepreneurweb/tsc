import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://terresureconseils.td"),
  title: {
    default: "TSC — Terre Sure Conseils · Maison du foncier à N'Djamena",
    template: "%s · TSC",
  },
  description:
    "Terre Sure Conseils (TSC) sécurise, valorise et gère durablement le patrimoine foncier et immobilier au Tchad. Cabinet agréé basé à N'Djamena.",
  keywords: [
    "foncier Tchad",
    "cabinet foncier N'Djamena",
    "sécurisation foncière",
    "titre foncier Tchad",
    "Terre Sure Conseils",
  ],
  openGraph: {
    title: "TSC — Terre Sure Conseils",
    description:
      "La maison du foncier au Tchad : sécuriser, valoriser, transmettre.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink font-sans selection:bg-clay selection:text-cream">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
