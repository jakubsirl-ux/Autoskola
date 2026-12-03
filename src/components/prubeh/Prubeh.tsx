import { prubeh } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Ikona } from "./Ikona";

/** Sekce „Jak kurzy probíhají“: vodorovná asfaltová silnice přes celou šířku okna se zastávkami */
export function Prubeh() {
  return (
    <section id="prubeh" className="overflow-x-clip bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          kicker="Jak kurzy probíhají"
          title="Pět kroků k řidičáku"
          text="Celým kurzem vás provedeme krok za krokem. Nemusíte nic řešit sami."
        />
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-9 hidden h-12 w-screen -translate-x-1/2 -translate-y-1/2 bg-[#2b2624] lg:block">
            <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {prubeh.map((k, i) => (
              <li key={k.titulek} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative block h-18 w-22 shrink-0">
                  <span className="absolute inset-0 bg-white [clip-path:polygon(1.25rem_0,100%_0,calc(100%-1.25rem)_100%,0_100%)]" />
                  <span className="absolute inset-1 flex items-center justify-center bg-signal text-white [clip-path:polygon(1.1rem_0,100%_0,calc(100%-1.1rem)_100%,0_100%)]">
                    <Ikona typ={k.ikona} className="h-8 w-8" />
                  </span>
                  <span className="skew-shape absolute -right-2 -top-2 flex h-7 w-9 items-center justify-center bg-volt font-display text-sm font-bold text-ink">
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
