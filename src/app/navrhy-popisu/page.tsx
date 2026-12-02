import type { Metadata } from "next";
import { K1A, K1B, K1C } from "@/components/popis/VariantyK1";

// Pracovní stránka pro výběr designu sekce „Co vás v kurzu čeká“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy – popis kurzů",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "1A – Tmavé shrnutí", popis: "Zkosené záložky, bílý panel s červenou hranou a zkoseným rohem, vpravo tmavý blok s limetkovou cenou.", el: <K1A /> },
  { nazev: "1B – Lišta s čísly", popis: "Tmavá lišta s očíslovanými kurzy a limetkovým výběrem, vpravo červený blok s cenou.", el: <K1B /> },
  { nazev: "1C – Podtržené záložky", popis: "Záložky jako nadpisy se zkoseným podtržením, vpravo karta se zkosenými rohy a tmavým rámem.", el: <K1C /> },
];

export default function NavrhyPopisu() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
          <div className="border-y-4 border-volt bg-ink px-5 py-5 text-center text-white">
            <p className="font-display text-2xl font-bold">Varianta {v.nazev}</p>
            <p className="mt-1 text-white/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
