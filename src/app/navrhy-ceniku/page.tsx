import type { Metadata } from "next";
import { C1, C2, C3 } from "@/components/cenik/Varianty";

// Pracovní stránka pro výběr ostrého designu ceníku. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: ceník",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Zkosené karty", popis: "Stejné rozvržení jako teď, karty bez zaoblení se zkoseným rohem a limetkovou linkou nahoře.", el: <C1 /> },
  { nazev: "Palubní deska", popis: "Kurzy B spojené do jednoho pásu, tachometr vedle tempa, další kurzy jako řádky ceníku.", el: <C2 /> },
  { nazev: "Dvoubarevné karty", popis: "Červená hlava s tachometrem šikmo seříznutá, světlá spodní část s cenou a tmavým tlačítkem.", el: <C3 /> },
];

export default function NavrhyCeniku() {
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
