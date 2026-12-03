import type { Metadata } from "next";
import { NavrhyStrana } from "@/components/NavrhyStrana";
import { K1, K2, K3, K4, K5 } from "@/components/kontakt/Varianty";

// Pracovní stránka pro výběr designu sekce „Kde nás najdete“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: kontakt",
  robots: { index: false, follow: false },
};

export default function NavrhyKontaktu() {
  return (
    <NavrhyStrana
      varianty={[
        { nazev: "Současný, zostřený", popis: "Stávající rozvržení, fotka se zkoseným rohem, údaje s barevnou hranou, mapa pod limetkovým pruhem.", el: <K1 /> },
        { nazev: "Mapa v pozadí", popis: "Mapa přes celou šířku, na ní tmavá karta s adresou a telefony a bílý formulář.", el: <K2 /> },
        { nazev: "Barevné dlaždice", popis: "Světlá sekce, nahoře dlaždice adresa, telefon a Instagram, pod nimi fotka s formulářem a mapa.", el: <K3 /> },
        { nazev: "Velká fotka vlevo", popis: "Fotka pobočky přes půl šířky se šikmým okrajem a adresou, vpravo tmavý formulář.", el: <K4 /> },
        { nazev: "Vizitka", popis: "Obří telefon, čísla instruktorů jako štítky, tmavý formulář, mapa v limetkovém rámu a fotka.", el: <K5 /> },
      ]}
    />
  );
}
