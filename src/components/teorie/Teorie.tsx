import { SectionHeading } from "../SectionHeading";
import { nactiLekce, type Lekce } from "./lekce";

const MESICE = ["led", "úno", "bře", "dub", "kvě", "čvn", "čvc", "srp", "zář", "říj", "lis", "pro"];
const DNY = ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"];

/** Sekce „Termíny teorie“: svislá silnice se zastávkami, každá lekce má datum, čas a téma */
export function TeorieObsah({ lekce }: { lekce: Lekce[] }) {
  return (
    <section id="teorie" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading
          kicker="Teoretická výuka"
          title="Termíny teorie"
          text="Přehled nejbližších teoretických lekcí a jejich témat."
        />
        <ol className="relative mt-12 space-y-4">
          <span aria-hidden className="absolute bottom-0 left-[1.125rem] top-0 w-8 bg-[#2b2624] sm:left-7">
            <span className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
          </span>
          {lekce.map((l) => {
            const [r, m, d] = l.datum.split("-").map(Number);
            const den = DNY[new Date(Date.UTC(r, m - 1, d)).getUTCDay()];
            return (
              <li key={l.datum + l.cas + l.tema} className="relative flex items-center gap-5 sm:gap-8">
                <span className="relative block h-16 w-[4.25rem] shrink-0 sm:h-18 sm:w-22">
                  <span className="absolute inset-0 bg-cream [clip-path:polygon(1.25rem_0,100%_0,calc(100%-1.25rem)_100%,0_100%)]" />
                  <span className="absolute inset-1 flex flex-col items-center justify-center bg-signal font-display leading-none text-white [clip-path:polygon(1.1rem_0,100%_0,calc(100%-1.1rem)_100%,0_100%)]">
                    <span className="text-xl font-bold sm:text-2xl">{d}.</span>
                    <span className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white/80 sm:text-xs">
                      {MESICE[m - 1]}
                    </span>
                  </span>
                </span>
                <div className="roh-sm flex flex-1 flex-col gap-1 border-l-[6px] border-signal bg-white px-5 py-4 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:py-5">
                  <p className="stitek shrink-0 text-xs text-signal sm:w-44">
                    {den}
                    {l.cas && <span className="text-ink/60"> · {l.cas}</span>}
                  </p>
                  <p className="font-display text-lg font-bold sm:text-xl">{l.tema}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** Načte lekce z Google tabulky. Když žádné nadcházející nejsou, sekce se nezobrazí. */
export async function Teorie() {
  const lekce = await nactiLekce();
  if (!lekce.length) return null;
  return <TeorieObsah lekce={lekce} />;
}
