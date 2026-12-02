import type { Metadata } from "next";
import { V1, V10, V2, V4, V6, V7 } from "@/components/cenik/Varianty";
import { V3, V5, V8, V9 } from "@/components/cenik/VariantyKlient";

// Pracovní stránka pro výběr designu ceníku. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy ceníku – původních 10",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Skleněné karty", popis: "Průhledné karty na červeném přechodu, doplňky v jednom rozbalovacím bloku pod nimi.", el: <V1 /> },
  { nazev: "Červená sekce s tabulkou", popis: "Plně červené pozadí, bílá tabulka kurzů, doplňky se rozbalí na konci tabulky.", el: <V2 /> },
  { nazev: "Interaktivní výběr", popis: "Vlevo seznam, vpravo detail kurzu. Doplňky po skupinách v akordeonu.", el: <V3 /> },
  { nazev: "Jízdenky v řádcích", popis: "Výrazné klikací řádky s limetkovou cenovkou, doplňky jako rozbalovací skupiny.", el: <V4 /> },
  { nazev: "Zvýrazněný základní kurz", popis: "Velká červená karta standardního kurzu, ostatní menší. Doplňky přes tlačítko.", el: <V5 /> },
  { nazev: "Světlá s červenými akcenty", popis: "Bílé karty s červeným pruhem a cenou, doplňky v akordeonu vedle nadpisu.", el: <V6 /> },
  { nazev: "Ceníková tabule", popis: "Styl tabule z učebny – tečkované řádky jako v menu, doplňky se rozbalí na tabuli.", el: <V7 /> },
  { nazev: "Přepínač Kurzy / Doplňky", popis: "Tmavě červená sekce, přepínačem se mění kurzy a doplňkové služby.", el: <V8 /> },
  { nazev: "Bento mřížka", popis: "Dlaždice v odstínech červené, doplňky se vysunou v panelu z boku.", el: <V9 /> },
  { nazev: "Porovnání podle tempa", popis: "Kurzy B porovnané podle počtu jízd týdně, vedle další kurzy a rozbalovací doplňky.", el: <V10 /> },
];

export default function NavrhyCeniku() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
          <div className="border-y-4 border-volt bg-white px-5 py-5 text-center">
            <p className="font-display text-2xl font-bold text-ink">
              Varianta {i + 1} – {v.nazev}
            </p>
            <p className="mt-1 text-ink/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
