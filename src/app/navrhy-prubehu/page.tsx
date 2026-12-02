import type { Metadata } from "next";
import { P1, P2, P3, P4 } from "@/components/prubeh/Varianty";
import { P5 } from "@/components/prubeh/VariantaKlient";

// Pracovní stránka pro výběr designu sekce „Jak kurzy probíhají“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy – průběh kurzu",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Klikatá silnice", popis: "Nejblíž originálu – kroky vlevo, vpravo červená silnice s ikonami.", el: <P1 /> },
  { nazev: "Vodorovná silnice", popis: "Kroky vedle sebe na jedné silnici, ikony jako zastávky. Na mobilu pod sebou.", el: <P2 /> },
  { nazev: "Svislá cesta", popis: "Silnice vede středem dolů, kroky se střídají vlevo a vpravo.", el: <P3 /> },
  { nazev: "Karty s postupem", popis: "Pět karet s ikonou a ukazatelem, kolik cesty už máte za sebou.", el: <P4 /> },
  { nazev: "Interaktivní průvodce", popis: "Návštěvník si kroky proklikává, poslední krok vede rovnou na přihlášku.", el: <P5 /> },
];

export default function NavrhyPrubehu() {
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
