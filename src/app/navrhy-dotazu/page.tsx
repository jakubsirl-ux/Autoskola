import type { Metadata } from "next";
import { F1, F2, F3, F4, F5 } from "@/components/dotazy/Varianty";

// Pracovní stránka pro výběr designu sekce „Časté dotazy“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: časté dotazy",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Očíslovaný seznam", popis: "Nadpis s telefonem vlevo, vpravo očíslované otázky. Otevřená otázka má červenou hranu.", el: <F1 /> },
  { nazev: "Záložky podle témat", popis: "Zkosené záložky jako u popisu kurzů, vedle tmavý box s telefonem.", el: <F2 /> },
  { nazev: "Karty ve dvou sloupcích", popis: "Šedé pozadí, karty se zkoseným rohem. Otevřená karta ztmavne.", el: <F3 /> },
  { nazev: "Otázky a velká odpověď", popis: "Vlevo seznam otázek, vpravo červený panel s odpovědí. Na mobilu rozbalovací seznam.", el: <F4 /> },
  { nazev: "Vyhledávání a témata", popis: "Políčko pro hledání nahoře, otázky rozdělené do témat ve sloupcích.", el: <F5 /> },
];

export default function NavrhyDotazu() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
          <div className="border-y-4 border-volt bg-ink px-5 py-5 text-center text-white">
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
