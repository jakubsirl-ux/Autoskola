import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { KalendarTeorie, type VzhledKalendare } from "@/components/teorie/Kalendar";
import { zpracujTerminy } from "@/components/teorie/lekce";
import { teorie } from "@/data/site";

export const metadata: Metadata = { title: "Návrhy: teorie", robots: { index: false, follow: false } };

/** Termíny z podkladu autoškoly (prosinec 2026), ve tvaru, v jakém je vrátí Google tabulka */
const ukazka = `Datum,Téma,Čas
16.12.2026,1,
20.12.2026,2,
23.12.2026 ??,3,`;
const DNES = "2026-12-14";
const terminy = zpracujTerminy(ukazka, DNES);

function Hero() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:pt-40">
        <p className="skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">Skupina B · Dálkové studium</p>
        <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.02] sm:text-7xl">
          Teoretická <span className="text-volt">výuka.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{teorie.cyklus}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {[`Vždy od ${teorie.cas}`, "6 konzultací", "9 vyučovacích hodin"].map((s) => (
            <span key={s} className="skew-shape bg-white/10 px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const varianty: [string, string, VzhledKalendare][] = [
  ["2A", "Vpravo všechny lekce měsíce s celým popisem (klik na den k lekci posune)", "seznam"],
  ["2B", "Vpravo jedna vybraná lekce ve velkém (klik na den nebo datum pod kalendářem)", "detail"],
  ["2C", "Měsíce jako záložky nahoře, vpravo rozbalovací lekce", "akordeon"],
];

export default function NavrhyTeorie() {
  return (
    <>
      <Hero />
      {varianty.map(([id, popis, vzhled]) => (
        <div key={id} id={`varianta-${id}`}>
          <div className="bg-volt px-5 py-3 font-display font-bold text-ink">
            Varianta {id}: {popis}
          </div>
          <section className="bg-cream">
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
              <SectionHeading kicker="Kalendář" title="Rozvrh teorie" text="Vyberte měsíc a podívejte se, co se na které lekci probírá." />
              <div className="mt-10">
                <KalendarTeorie terminy={terminy} dnes={DNES} vzhled={vzhled} />
              </div>
            </div>
          </section>
        </div>
      ))}
    </>
  );
}
