import type { Metadata } from "next";
import { NavrhyStrana } from "@/components/NavrhyStrana";
import { T1, T2, T3, T4, T5 } from "@/components/tym/Varianty";

// Pracovní stránka pro výběr designu sekce „Náš tým“. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: tým",
  robots: { index: false, follow: false },
};

export default function NavrhyTymu() {
  return (
    <NavrhyStrana
      varianty={[
        { nazev: "Současný, zostřený", popis: "Stávající mřížka, karty se zkoseným rohem, pod jménem limetkový pruh.", el: <T1 /> },
        { nazev: "Tmavé karty", popis: "Tmavá sekce, obrysová písmena v limetkové, karta po najetí zčervená.", el: <T2 /> },
        { nazev: "Šikmé karty", popis: "Nadpis s tlačítkem vlevo, vpravo šikmé karty posunuté nahoru a dolů.", el: <T3 /> },
        { nazev: "Jména velkým písmem", popis: "Typografická verze, jména pod sebou, řádek po najetí zčervená.", el: <T4 /> },
        { nazev: "Místo pro fotky", popis: "Karty připravené na fotky instruktorů, zatím šrafování s iniciálou, dole výzva k výběru.", el: <T5 /> },
      ]}
    />
  );
}
