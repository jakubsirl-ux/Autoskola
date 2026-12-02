import { prubeh } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Ikona } from "./Ikona";

const kicker = "Jak kurzy probíhají";
const title = "Pět kroků k řidičáku";
const text = "Celým kurzem vás provedeme krok za krokem. Nemusíte nic řešit sami.";

/* Body na klikaté silnici – leží přesně na křivce (viz cesta níže) */
const body = [
  { x: 300, y: 70 },
  { x: 120, y: 190 },
  { x: 300, y: 310 },
  { x: 120, y: 430 },
  { x: 300, y: 550 },
];
const silnice =
  "M300 -20 L300 70 C300 130 120 130 120 190 C120 250 300 250 300 310 C300 370 120 370 120 430 C120 490 300 490 300 550 L300 640";

/* P1 – seznam vlevo, klikatá silnice s ikonami vpravo (nejblíž originálu) */
export function P1() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <ol className="space-y-4">
            {prubeh.map((k, i) => (
              <li
                key={k.titulek}
                className="group flex gap-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span
                  className={`w-16 shrink-0 font-display text-5xl font-bold leading-none ${i % 2 === 0 ? "text-signal" : "text-ink"}`}
                >
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{k.titulek}</h3>
                  <p className="mt-1 leading-relaxed text-ink/70">{k.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <svg viewBox="0 0 420 620" className="hidden w-full max-w-md justify-self-center lg:block" aria-hidden="true">
            <path d={silnice} fill="none" stroke="#c8321f" strokeWidth="74" />
            <path d={silnice} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="14 14" opacity="0.8" />
            {body.map((b, i) => (
              <g key={i}>
                <circle cx={b.x} cy={b.y} r="38" fill="#1a0a08" stroke="#c3d119" strokeWidth="4" />
                <foreignObject x={b.x - 20} y={b.y - 20} width="40" height="40">
                  <div className="flex h-full w-full items-center justify-center text-volt">
                    <Ikona typ={prubeh[i].ikona} className="h-8 w-8" />
                  </div>
                </foreignObject>
                <text
                  x={b.x + (b.x > 200 ? 56 : -56)}
                  y={b.y + 8}
                  textAnchor="middle"
                  className="fill-ink font-display text-[22px] font-bold"
                >
                  0{i + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

/* P2 – vodorovná silnice s ikonami, texty pod ní */
export function P2() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker={kicker} title={title} text={text} />
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-9 hidden h-12 -translate-y-1/2 rounded-full bg-signal lg:block">
            <div className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.75)_0_16px,transparent_16px_32px)]" />
          </div>
          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {prubeh.map((k, i) => (
              <li key={k.titulek} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="relative flex h-18 w-18 shrink-0 items-center justify-center rounded-full bg-ink text-volt ring-4 ring-volt">
                  <Ikona typ={k.ikona} className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-volt font-display text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                </span>
                <div className="lg:mt-4">
                  <h3 className="font-display text-xl font-bold">{k.titulek}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{k.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* P3 – svislá silnice uprostřed, kroky střídavě vlevo a vpravo */
export function P3() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-2xl text-center [&>div]:mx-auto">
          <SectionHeading dark kicker={kicker} title={title} text={text} />
        </div>
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute bottom-0 left-7 top-0 w-14 -translate-x-1/2 rounded-full bg-black/40 ring-1 ring-white/10 md:left-1/2">
            <div className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.6)_0_16px,transparent_16px_32px)]" />
          </div>
          <ol className="relative space-y-10">
            {prubeh.map((k, i) => {
              const vpravo = i % 2 === 1;
              return (
                <li key={k.titulek} className="relative grid items-center md:grid-cols-2 md:gap-24">
                  <span className="absolute left-7 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-volt text-ink shadow-lg shadow-black/30 md:left-1/2">
                    <Ikona typ={k.ikona} className="h-7 w-7" />
                  </span>
                  <div
                    className={`ml-20 rounded-3xl bg-white/[0.08] p-6 ring-1 ring-white/15 backdrop-blur md:ml-0 ${
                      vpravo ? "md:col-start-2" : "md:text-right"
                    }`}
                  >
                    <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Krok {i + 1}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold">{k.titulek}</h3>
                    <p className="mt-2 leading-relaxed text-white/75">{k.text}</p>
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

/* P4 – pět karet s ikonou a ukazatelem postupu */
export function P4() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {prubeh.map((k, i) => (
            <li
              key={k.titulek}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="pointer-events-none absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-signal/[0.07]">
                {i + 1}
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-signal text-white transition group-hover:bg-ink group-hover:text-volt">
                <Ikona typ={k.ikona} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug">{k.titulek}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{k.text}</p>
              <div className="mt-6 flex gap-1">
                {prubeh.map((_, j) => (
                  <span key={j} className={`h-1.5 flex-1 -skew-x-12 ${j <= i ? "bg-signal" : "bg-ink/10"}`} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
