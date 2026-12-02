import type { Metadata } from "next";
import { K1, K2, K3, K4, K5 } from "@/components/popis/Varianty";

// Pracovní stránka pro výběr designu sekce „Co vás v kurzu čeká“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy – popis kurzů",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Záložky a shrnutí", popis: "Červené záložky nahoře, vlevo popis kurzu, vpravo „V kostce“ s věkem, jízdami, cenou a tlačítkem.", el: <K1 /> },
  { nazev: "Rozbalovací seznam", popis: "Nadpis vlevo, vpravo kurzy pod sebou s cenou – kliknutím se rozbalí detail.", el: <K2 /> },
  { nazev: "Karty na kliknutí", popis: "Šedé pozadí, mřížka karet. Kliknutím se karta zbarví do červena a ukáže podrobnosti.", el: <K3 /> },
  { nazev: "Článek s obsahem", popis: "Všechny kurzy pod sebou jako článek, vlevo obsah, který při posouvání zůstává na místě.", el: <K4 /> },
  { nazev: "Srovnávací tabulka", popis: "Šedé pozadí, tabulka porovná kurzy B, další kurzy jsou v kartách pod ní.", el: <K5 /> },
];

export default function NavrhyPopisu() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
          <div className="border-y-4 border-volt bg-ink px-5 py-5 text-center text-white">
            <p className="font-display text-2xl font-bold">
              Varianta {i + 1} – {v.nazev}
            </p>
            <p className="mt-1 text-white/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
