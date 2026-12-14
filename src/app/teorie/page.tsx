import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { KalendarTeorie } from "@/components/teorie/Kalendar";
import { nactiTerminy } from "@/components/teorie/lekce";
import { teorie } from "@/data/site";

export const metadata: Metadata = {
  title: "Rozvrh teorie",
  description: "Termíny a témata teoretické výuky skupiny B v Autoškole Čtyřka. Výuka probíhá vždy od 18:00 do 20:00.",
};

/** Rozvrh se načítá při každém zobrazení, proto je v Suspense: zbytek stránky se ukáže hned */
async function Rozvrh() {
  const { terminy, dnes } = await nactiTerminy();
  return <KalendarTeorie terminy={terminy} dnes={dnes} />;
}

function Nacitani() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]" aria-busy="true">
      <div className="roh h-[28rem] animate-pulse bg-ink/90" />
      <div className="h-64 animate-pulse border-l-[6px] border-signal bg-white" />
      <span className="sr-only">Načítám rozvrh…</span>
    </div>
  );
}

export default function Teorie() {
  return (
    <>
      {/* tmavý pruh pod průhlednou hlavičkou, rovnou nadpis rozvrhu */}
      <section className="bg-glow text-white">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32">
          <SectionHeading dark kicker="Teoretická výuka · Skupina B" title="Rozvrh teorie" text={`Výuka probíhá vždy od ${teorie.cas}. Vyberte měsíc a podívejte se, co se na které lekci probírá.`} />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
          <Suspense fallback={<Nacitani />}>
            <Rozvrh />
          </Suspense>
        </div>
      </section>
    </>
  );
}
