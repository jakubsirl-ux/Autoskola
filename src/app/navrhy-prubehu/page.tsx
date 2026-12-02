import type { Metadata } from "next";
import { P2, P3 } from "@/components/prubeh/Varianty";
import { P2Bila, P3Bila } from "@/components/prubeh/VariantySvetle";

// Pracovní stránka pro výběr designu sekce „Jak kurzy probíhají“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy – průběh kurzu",
  robots: { index: false, follow: false },
};

const varianty = [
  { id: "2A", nazev: "Vodorovná silnice – bílá, červená silnice", popis: "Bílé pozadí, červená silnice, ikony v bílých kolečkách s červeným okrajem.", el: <P2Bila silnice="cervena" /> },
  { id: "2B", nazev: "Vodorovná silnice – bílá, asfalt", popis: "Bílé pozadí, tmavá asfaltová silnice, červené ikony.", el: <P2Bila silnice="asfalt" /> },
  { id: "3A", nazev: "Svislá cesta – bílá, červená silnice", popis: "Bílé pozadí, červená silnice středem, kroky v béžových kartách.", el: <P3Bila silnice="cervena" /> },
  { id: "3B", nazev: "Svislá cesta – bílá, asfalt", popis: "Bílé pozadí, tmavá asfaltová silnice, limetkové ikony.", el: <P3Bila silnice="asfalt" /> },
  { id: "2", nazev: "Vodorovná silnice – původní tmavá", popis: "Pro srovnání.", el: <P2 /> },
  { id: "3", nazev: "Svislá cesta – původní tmavá", popis: "Pro srovnání.", el: <P3 /> },
];

export default function NavrhyPrubehu() {
  return (
    <div className="bg-ink pt-18">
      {varianty.map((v) => (
        <div key={v.id} id={`varianta-${v.id}`}>
          <div className="border-y-4 border-volt bg-ink px-5 py-5 text-center text-white">
            <p className="font-display text-2xl font-bold">
              Varianta {v.id} – {v.nazev}
            </p>
            <p className="mt-1 text-white/60">{v.popis}</p>
          </div>
          {v.el}
        </div>
      ))}
    </div>
  );
}
