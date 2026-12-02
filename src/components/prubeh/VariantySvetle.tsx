import { prubeh } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Ikona } from "./Ikona";

type Silnice = "cervena" | "asfalt";

const kicker = "Jak kurzy probíhají";
const title = "Pět kroků k řidičáku";
const text = "Celým kurzem vás provedeme krok za krokem. Nemusíte nic řešit sami.";

const pruhy = {
  vodorovne: "bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]",
  svisle: "bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.75)_0_16px,transparent_16px_32px)]",
};

/* 2 na bílém – vodorovná silnice se zastávkami */
export function P2Bila({ silnice }: { silnice: Silnice }) {
  const cervena = silnice === "cervena";
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="relative mt-16">
          <div
            className={`absolute left-0 right-0 top-9 hidden h-12 -translate-y-1/2 rounded-full lg:block ${
              cervena ? "bg-signal" : "bg-[#2b2624] shadow-inner"
            }`}
          >
            <div className={`absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 ${pruhy.vodorovne}`} />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {prubeh.map((k, i) => (
              <li key={k.titulek} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span
                  className={`relative flex h-18 w-18 shrink-0 items-center justify-center rounded-full shadow-lg ${
                    cervena
                      ? "bg-white text-signal ring-4 ring-signal"
                      : "bg-signal text-white ring-4 ring-white"
                  }`}
                >
                  <Ikona typ={k.ikona} className="h-8 w-8" />
                  <span
                    className={`absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full font-display text-sm font-bold ${
                      cervena ? "bg-ink text-white" : "bg-volt text-ink"
                    }`}
                  >
                    {i + 1}
                  </span>
                </span>
                <div className="lg:mt-4">
                  <h3 className="font-display text-xl font-bold">{k.titulek}</h3>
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

/* 3 na bílém – svislá silnice uprostřed, kroky střídavě vlevo a vpravo */
export function P3Bila({ silnice }: { silnice: Silnice }) {
  const cervena = silnice === "cervena";
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl text-center [&>div]:mx-auto">
          <SectionHeading kicker={kicker} title={title} text={text} />
        </div>
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div
            className={`absolute bottom-0 left-7 top-0 w-14 -translate-x-1/2 rounded-full md:left-1/2 ${
              cervena ? "bg-signal" : "bg-[#2b2624]"
            }`}
          >
            <div className={`absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 ${pruhy.svisle}`} />
          </div>
          <ol className="relative space-y-10">
            {prubeh.map((k, i) => {
              const vpravo = i % 2 === 1;
              return (
                <li key={k.titulek} className="relative grid items-center md:grid-cols-2 md:gap-24">
                  <span
                    className={`absolute left-7 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg md:left-1/2 ${
                      cervena ? "bg-white text-signal ring-4 ring-signal" : "bg-volt text-ink ring-4 ring-white"
                    }`}
                  >
                    <Ikona typ={k.ikona} className="h-7 w-7" />
                  </span>
                  <div
                    className={`relative ml-20 rounded-3xl bg-cream p-6 transition hover:shadow-lg md:ml-0 ${
                      vpravo ? "md:col-start-2" : "md:text-right"
                    }`}
                  >
                    <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-signal">Krok {i + 1}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{k.titulek}</h3>
                    <p className="mt-2 leading-relaxed text-ink/70">{k.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
