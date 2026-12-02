import type { Metadata } from "next";
import Link from "next/link";
import { T0, TA, TB, TC, TD, TE } from "@/components/cenik/VariantyTempo";

// Pracovní stránka pro výběr designu ceníku. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy ceníku – tempo",
  robots: { index: false, follow: false },
};

const varianty = [
  { id: "10", nazev: "Původní", popis: "Tři sloupce s ukazatelem jízd týdně, prostřední zvýrazněný.", el: <T0 /> },
  { id: "10A", nazev: "Tachometry", popis: "Každý kurz má tachometr – ručička ukazuje, kolikrát týdně jezdíte.", el: <TA /> },
  { id: "10B", nazev: "Řadicí páka", popis: "„Zařaďte správnou rychlost“ – Standard je 1., Rychlý 3. a VIP 4. rychlostní stupeň (Čtyřka).", el: <TB /> },
  { id: "10C", nazev: "Přepínač tempa", popis: "Návštěvník si vybere, jak často chce jezdit, a velká karta ukáže odpovídající kurz.", el: <TC /> },
  { id: "10D", nazev: "Světlá verze", popis: "Stejný princip jako původní, ale na světlém pozadí s červenými akcenty.", el: <TD /> },
  { id: "10E", nazev: "Silnice", popis: "Řádky s cestou – čím víc jízd týdně, tím dál autíčko dojede.", el: <TE /> },
];

export default function NavrhyCeniku() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v) => (
        <div key={v.id} id={`varianta-${v.id}`}>
          <div className="border-y-4 border-volt bg-white px-5 py-5 text-center">
            <p className="font-display text-2xl font-bold text-ink">
              Varianta {v.id} – {v.nazev}
            </p>
            <p className="mt-1 text-ink/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
      <p className="bg-white py-6 text-center text-ink/60">
        Předchozích 10 variant najdete na{" "}
        <Link href="/navrhy-ceniku/puvodni" className="font-semibold text-signal underline">
          /navrhy-ceniku/puvodni
        </Link>
      </p>
    </div>
  );
}
