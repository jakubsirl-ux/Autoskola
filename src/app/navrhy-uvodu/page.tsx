import type { Metadata } from "next";
import { H1, H10, H2, H3, H4, H5, H6, H7, H8, H9 } from "@/components/uvod/Varianty";

// Pracovní stránka pro výběr designu úvodní sekce. Po výběru smazat.
export const metadata: Metadata = {
  title: "Návrhy: úvod",
  robots: { index: false, follow: false },
};

const varianty = [
  { nazev: "Současný, zostřený", popis: "Stávající rozvržení, karta s telefonem bez zaoblení, výhody jako zkosené dlaždice.", el: <H1 /> },
  { nazev: "Fotka pobočky šikmo", popis: "Vpravo fotka pobočky seříznutá šikmo s limetkovým pruhem.", el: <H2 /> },
  { nazev: "Velký nápis na střed", popis: "Vše na střed, obří logo jako vodoznak, výhody jako štítky.", el: <H3 /> },
  { nazev: "Tachometr", popis: "Vpravo velký tachometr s ručičkou na čtyřce, navazuje na ceník.", el: <H4 /> },
  { nazev: "Silnice", popis: "Silnice v perspektivě míří k horizontu, nápis nad ní.", el: <H5 /> },
  { nazev: "Rychlé údaje", popis: "Vpravo dlaždice: cena od, jízdy týdně, instruktoři, splátky a telefon.", el: <H6 /> },
  { nazev: "Obří čtyřka a kroky", popis: "Obrysová čtyřka v pozadí, vpravo pět kroků k řidičáku.", el: <H7 /> },
  { nazev: "Diagonální řez", popis: "Tmavá a červená polovina oddělené limetkovým pruhem, logo na červené.", el: <H8 /> },
  { nazev: "Fotka přes celou šířku", popis: "Fotka pobočky v pozadí, dole rychlý výběr kurzu B s cenou.", el: <H9 /> },
  { nazev: "Běžící pás", popis: "Logo vpravo, dole šikmý limetkový pás s kurzy a výhodami, který se pomalu posouvá.", el: <H10 /> },
];

export default function NavrhyUvodu() {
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
