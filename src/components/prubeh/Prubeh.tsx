import { prubeh } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Ikona } from "./Ikona";

/** Sekce „Jak kurzy probíhají“ – vodorovná asfaltová silnice se zastávkami */
export function Prubeh() {
  return (
    <section id="prubeh" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          kicker="Jak kurzy probíhají"
          title="Pět kroků k řidičáku"
          text="Celým kurzem vás provedeme krok za krokem. Nemusíte nic řešit sami."
        />
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-9 hidden h-12 -translate-y-1/2 rounded-full bg-[#2b2624] shadow-inner lg:block">
            <div className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {prubeh.map((k, i) => (
              <li key={k.titulek} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-signal text-white shadow-lg ring-4 ring-white">
                  <Ikona typ={k.ikona} className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-volt font-display text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                </span>
                <div className="lg:mt-5">
                  <h3 className="font-display text-xl font-bold lg:whitespace-nowrap">{k.titulek}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{k.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
