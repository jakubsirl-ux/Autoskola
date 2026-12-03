import Link from "next/link";
import { doplnky, kurzy, type Kurz } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Cena, CenaDoplnku, kurzyB, kurzyDalsi, Tachometr } from "./shared";

const B = kurzyB(kurzy);
const DALSI = kurzyDalsi(kurzy);
const popisDalsiho = (k: Kurz) => k.obsah?.join(" · ") ?? k.pozn ?? k.kratce;
const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";
const rohMaly = "[clip-path:polygon(0_0,calc(100%-1.25rem)_0,100%_1.25rem,100%_100%,0_100%)]";

function Hlavicka() {
  return (
    <SectionHeading
      dark
      kicker="Ceník a služby"
      title="Vyberte si kurz, který vám sedne"
      text="Zvolte tempo, které vám vyhovuje. Ručička ukazuje počet jízd týdně."
    />
  );
}

/** Ostrý rozbalovací blok doplňků */
function Doplnky() {
  return (
    <details className="group mt-1.5 border-l-[6px] border-volt bg-white/[0.04]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 sm:px-8">
        <span>
          <span className="block font-display text-xl font-bold">Doplňkové služby a poplatky</span>
          <span className="text-sm text-white/60">Příplatky, převod z jiné autoškoly, zkoušky a storno podmínky</span>
        </span>
        <span className="skew-shape flex h-10 w-12 shrink-0 items-center justify-center bg-volt font-display text-xl font-bold text-ink">
          <span className="transition group-open:rotate-45">+</span>
        </span>
      </summary>
      <div className="grid gap-x-12 px-6 pb-8 sm:px-8 md:grid-cols-2">
        {doplnky.map((g) => (
          <div key={g.skupina} className="mt-6">
            <h4 className="flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">
              <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
              {g.skupina}
            </h4>
            <ul className="mt-2 divide-y divide-white/10">
              {g.polozky.map((d) => (
                <li key={d.nazev} className="flex items-start justify-between gap-6 py-3.5">
                  <div>
                    <p className="font-semibold">{d.nazev}</p>
                    {d.pozn && <p className="mt-0.5 text-sm text-white/55">{d.pozn}</p>}
                  </div>
                  <CenaDoplnku d={d} className="text-lg text-volt" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

/** Sekce „Ceník a služby“: karty kurzů B s tachometrem, další kurzy a rozbalovací doplňky */
export function Cenik() {
  return (
    <section id="cenik" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Hlavicka />
        <div className="mt-12 grid gap-1.5 lg:grid-cols-3">
          {B.map((k) => (
            <article
              key={k.id}
              className={`flex flex-col items-center border-t-4 border-volt bg-gradient-to-b from-signal-dark/70 to-ink-soft p-8 text-center ${roh}`}
            >
              <Tachometr n={k.jizdyTydne ?? 0} ostry />
              <p className="mt-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">{k.frekvence}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 flex-1 text-white/70">{k.kratce}</p>
              <p className="mt-1 text-sm text-white/50">{k.vek}</p>
              <Cena k={k} className="mt-6 text-5xl" />
              <Link href="/prihlasit-se" className="skew-shape mt-6 w-full bg-volt py-3.5 font-display font-bold uppercase tracking-wide text-ink transition hover:bg-volt-bright">
                Přihlásit se
              </Link>
              <a href={`#popis-${k.id}`} className="mt-3 text-sm font-semibold text-white/60 transition hover:text-white">
                Detail kurzu →
              </a>
            </article>
          ))}
        </div>

        <h3 className="mb-4 mt-14 flex items-center gap-3 font-display text-2xl font-bold">
          <span className="h-4 w-7 -skew-x-[20deg] bg-volt" />
          Další kurzy
        </h3>
        <div className="grid gap-1.5 md:grid-cols-3">
          {DALSI.map((k) => (
            <a key={k.id} href={`#popis-${k.id}`} className={`group flex flex-col justify-between border-l-[6px] border-signal bg-white/[0.04] p-6 transition hover:border-volt hover:bg-white/[0.08] ${rohMaly}`}>
              <div>
                <p className="font-display text-xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-sm text-white/60">{popisDalsiho(k)}</p>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <Cena k={k} className="text-3xl text-volt" />
                <span className="font-display text-xl transition group-hover:translate-x-1">→</span>
              </div>
            </a>
          ))}
        </div>
        <Doplnky />
      </div>
    </section>
  );
}
