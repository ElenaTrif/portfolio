import "./globals.css";
import { Providers } from "./providers";
import Image from "next/image";

const siteUrl = "https://novikovaweb.vercel.app";

export const metadata = {
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  metadataBase: new URL(siteUrl),
  title: "Elena Novikova — sites bilingues FR / RU à Nice | NovikovaWeb",
  description:
    "Développeuse front-end et professeure de français à Nice. Je construis des sites bilingues français-russe et des plateformes de cours — dont Voilon, 170+ leçons de français en ligne, de A0 à C2.",
  keywords: [
    "Elena Novikova",
    "NovikovaWeb",
    "développeuse web Nice",
    "site bilingue français russe",
    "React",
    "Next.js",
    "plateforme de cours",
    "Voilon",
  ],
  authors: [{ name: "Elena Novikova", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["ru_RU"],
    title: "Elena Novikova — je fais des sites pour les gens qui vivent entre deux langues",
    description:
      "Sites bilingues FR / RU et plateformes de cours, depuis Nice. Fondatrice de Voilon : 170+ leçons de français en ligne, A0–C2.",
    url: siteUrl,
    siteName: "NovikovaWeb",
    images: [
      {
        url: "/assets/elena-og.jpg",
        width: 1200,
        height: 630,
        alt: "NovikovaWeb — Elena Novikova, développeuse web à Nice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elena Novikova — sites bilingues FR / RU à Nice",
    description: "Développeuse front-end, professeure de français, fondatrice de Voilon.",
    images: ["/assets/elena-og.jpg"],
  },
  verification: {
    google: "fwpgdHLJA6PDcR0s7lWzJRlT6wNwANGNIrQHtwaTDr8",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Elena Novikova",
  alternateName: "NovikovaWeb",
  url: siteUrl,
  email: "novicovalena@yahoo.fr",
  telephone: "+33658366870",
  jobTitle: "Développeuse web front-end et professeure de français",
  description:
    "Développeuse front-end à Nice, spécialisée dans les sites bilingues français-russe et les plateformes de cours. Fondatrice de Voilon.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nice",
    addressRegion: "Provence-Alpes-Côte d'Azur",
    postalCode: "06000",
    addressCountry: "FR",
  },
  knowsLanguage: ["fr", "ru"],
  sameAs: ["https://github.com/ElenaTrif", "https://t.me/eletrifa", "https://voilon.vercel.app"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-gradient-to-b from-purple-900 to-indigo-900 min-h-screen relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="fixed top-0 w-full h-full overflow-hidden pointer-events-none z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-full h-full bg-black/50" />
          <Image
            className="absolute top-0 left-0 w-full h-full object-cover"
            src="/assets/nuit.png"
            alt=""
            width={1920}
            height={1080}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
