import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { KalendarTeorie } from "@/components/teorie/Kalendar";
import { nactiTerminy } from "@/components/teorie/lekce";
import { teorie } from "@/data/site";

export const metadata: Metadata = {
  title: "Rozvrh teorie",
  description: "Termíny a témata teoretické výuky skupiny B v Autoškole Čtyřka. Výuka probíhá vždy od 18:00 do 20:00.",
};

export default async function Teorie() {
  const { terminy, dnes } = await nactiTerminy();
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
          <KalendarTeorie terminy={terminy} dnes={dnes} />
        </div>
      </section>
    </>
  );
}
