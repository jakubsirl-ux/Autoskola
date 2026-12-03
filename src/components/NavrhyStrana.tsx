import type { ReactNode } from "react";

/** Pracovní stránka s návrhy: každá varianta má nad sebou tmavý štítek s názvem a popisem */
export function NavrhyStrana({ varianty }: { varianty: { nazev: string; popis: string; el: ReactNode }[] }) {
  return (
    <div className="bg-ink">
      {varianty.map((v, i) => (
        <div key={v.nazev} id={`varianta-${i + 1}`}>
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
