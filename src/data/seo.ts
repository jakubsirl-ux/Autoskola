import type { Metadata } from "next";
import pobocka from "../../public/pobocka.jpg";

/** Společný základ náhledu odkazu (Facebook, WhatsApp, Messenger…). Stránky ho doplňují o vlastní titulek a popis. */
export const ogZaklad = {
  type: "website",
  locale: "cs_CZ",
  siteName: "Autoškola Čtyřka",
  images: [{ url: pobocka.src, width: pobocka.width, height: pobocka.height, alt: "Pobočka Autoškoly Čtyřka v Dolních Břežanech" }],
} satisfies Metadata["openGraph"];

/** Metadata podstránky: titulek, popis, kanonická adresa a náhled odkazu */
export function metadataStranky(title: string, description: string, cesta: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: cesta },
    openGraph: { ...ogZaklad, title: `${title} | Autoškola Čtyřka`, description, url: cesta },
  };
}

/**
 * Strukturovaná data pro Google (schema.org DrivingSchool): název, adresa, telefon, otevírací doba.
 * Google z nich skládá informace o firmě ve výsledcích hledání.
 */
export function strukturovanaData(web: string, k: {
  telefon: string;
  adresa: string;
  mesto: string;
  instagram: string;
}) {
  const [, psc = "", obec = k.mesto] = k.mesto.match(/^(\d{3}\s?\d{2})\s+(.+)$/) ?? [];
  return {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: "Autoškola Čtyřka",
    url: web,
    image: `${web}${pobocka.src}`,
    telephone: k.telefon.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: k.adresa,
      addressLocality: obec,
      postalCode: psc,
      addressCountry: "CZ",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Sunday"], opens: "18:00", closes: "20:00" },
    ],
    sameAs: [k.instagram],
  };
}
