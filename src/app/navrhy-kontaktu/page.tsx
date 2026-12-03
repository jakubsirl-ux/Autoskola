import type { Metadata } from "next";
import { Kontakt } from "@/components/kontakt/Kontakt";
import { KA, KB, KC } from "@/components/kontakt/Varianty";

// Pracovní stránka pro výběr designu sekce „Kde nás najdete“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: kontakt",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Červený přechod jako úvod", popis: "Stejná tmavě červená atmosféra jako nahoře v úvodu, vlevo fotka a údaje, vpravo bílý formulář.", el: <KA /> },
  { nazev: "Plná červená", popis: "Celá sekce v červené z polepu pobočky, šikmé pruhy, bílý formulář, mapa v tmavém rámu.", el: <KB /> },
  { nazev: "Mapa v hlavní roli", popis: "Světlá sekce, velká mapa s červenou kartou adresy, vedle tmavý panel s formulářem.", el: <KC /> },
  { nazev: "Současná pro srovnání", popis: "Aktuální verze na webu.", el: <Kontakt /> },
];

export default function NavrhyKontaktu() {
  return (
    <div className="bg-ink">
      {varianty.map((v, i) => (
        <div key={v.nazev}>
          <div className={`border-y-4 border-volt bg-ink px-5 py-5 text-center text-white ${i === 0 ? "pt-24" : ""}`}>
            <p className="font-display text-2xl font-bold">
              Varianta {i + 1}: {v.nazev}
            </p>
            <p className="mt-1 text-white/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
