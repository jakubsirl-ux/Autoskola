import type { Metadata } from "next";
import { VariantaRady, VariantaSkupiny, VariantaTabulka } from "@/components/cenik/Varianty";
import { VariantaVyber } from "@/components/cenik/VariantaVyber";

// Pracovní stránka pro výběr designu ceníku. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy ceníku",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Varianta 1 – Srovnávací tabulka", popis: "Všechny kurzy pod sebou, snadné porovnání ceny, délky a věku.", el: <VariantaTabulka /> },
  { nazev: "Varianta 2 – Světlé karty ve skupinách", popis: "Rozdělení na „Řidičák B“ a „Už řidičák máte“, světlý a vzdušný styl.", el: <VariantaSkupiny /> },
  { nazev: "Varianta 3 – Interaktivní výběr", popis: "Vlevo seznam kurzů, vpravo detail vybraného kurzu s cenou a obsahem.", el: <VariantaVyber /> },
  { nazev: "Varianta 4 – Výrazné řádky", popis: "Odvážný styl podle polepu pobočky, celý řádek je klikací.", el: <VariantaRady /> },
];

export default function NavrhyCeniku() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v) => (
        <div key={v.nazev}>
          <div className="border-y-4 border-volt bg-white px-5 py-5 text-center">
            <p className="font-display text-2xl font-bold text-ink">{v.nazev}</p>
            <p className="mt-1 text-ink/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
