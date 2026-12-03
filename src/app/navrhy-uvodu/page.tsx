import type { Metadata } from "next";
import { H1, H1A, H1B, H1C } from "@/components/uvod/Varianty";

// Pracovní stránka pro výběr designu úvodní sekce. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: úvod",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "1A: Fotka přes celou plochu", popis: "Pobočka v celém pozadí, ztmavená a přebarvená do červena, vlevo skoro neviditelná.", el: <H1A /> },
  { nazev: "1B: Fotka vpravo za logem", popis: "Pobočka jen v pravé části, do stran a dolů se ztrácí do tmy.", el: <H1B /> },
  { nazev: "1C: Fotka v šikmém výřezu", popis: "Pobočka ve zkoseném pruhu za logem, jako by se člověk díval oknem.", el: <H1C /> },
  { nazev: "Původní 1 pro srovnání", popis: "Varianta 1 bez fotky.", el: <H1 /> },
];

export default function NavrhyUvodu() {
  return (
    <div className="bg-ink">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
          <div className={`border-y-4 border-volt bg-ink px-5 py-5 text-center text-white ${i === 0 ? "pt-24" : ""}`}>
            <p className="font-display text-2xl font-bold">Varianta {v.nazev}</p>
            <p className="mt-1 text-white/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
