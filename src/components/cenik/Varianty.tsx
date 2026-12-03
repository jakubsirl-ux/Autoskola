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
function Doplnky({ tone = "tmava" }: { tone?: "tmava" | "lista" }) {
  return (
    <details className={`group mt-1.5 bg-white/[0.04] ${tone === "lista" ? "border-t-4 border-volt" : "border-l-[6px] border-volt"}`}>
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

/* C1 – stejné rozvržení, karty bez zaoblení se zkoseným rohem a limetkovou linkou nahoře */
export function C1() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Hlavicka />
        <div className="mt-12 grid gap-1.5 lg:grid-cols-3">
          {B.map((k) => (
            <article
              key={k.id}
              className={`group flex flex-col items-center border-t-4 border-volt bg-gradient-to-b from-signal-dark/70 to-ink-soft p-8 text-center ${roh}`}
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

/* C2 – palubní deska: karty spojené do jednoho pásu, další kurzy jako řádky ceníku */
export function C2() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Hlavicka />
        <div className="mt-12 grid gap-1 bg-white/10 p-1 lg:grid-cols-3">
          {B.map((k) => (
            <article key={k.id} className="group relative flex flex-col bg-ink-soft p-8 transition hover:bg-signal-dark">
              <div className="flex items-end gap-5">
                <Tachometr n={k.jizdyTydne ?? 0} ostry className="w-36 shrink-0" />
                <p className="pb-2 font-display text-sm font-bold uppercase leading-snug tracking-[0.15em] text-volt">{k.frekvence}</p>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 flex-1 text-white/70">{k.kratce}</p>
              <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-white/10 pt-6">
                <Cena k={k} className="text-4xl" />
                <span className="text-sm text-white/50">{k.vek}</span>
              </div>
              <div className="mt-6 flex items-center gap-5">
                <Link href="/prihlasit-se" className="skew-shape flex-1 bg-volt py-3.5 text-center font-display font-bold uppercase tracking-wide text-ink transition hover:bg-volt-bright">
                  Přihlásit se
                </Link>
                <a href={`#popis-${k.id}`} className="text-sm font-semibold text-white/60 transition hover:text-white">
                  Detail →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-between border-b-2 border-white/15 pb-4">
          <h3 className="font-display text-2xl font-bold">Další kurzy</h3>
          <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/40">Cena</span>
        </div>
        <ul>
          {DALSI.map((k) => (
            <li key={k.id}>
              <a href={`#popis-${k.id}`} className="group grid items-center gap-2 border-b border-white/10 py-5 transition hover:bg-white/[0.04] sm:grid-cols-[1fr_auto_auto] sm:gap-8 sm:px-4">
                <span>
                  <span className="block font-display text-xl font-bold group-hover:text-volt">{k.nazev}</span>
                  <span className="text-sm text-white/55">{popisDalsiho(k)}</span>
                </span>
                <Cena k={k} className="text-2xl text-volt" />
                <span className="skew-shape hidden h-9 w-11 items-center justify-center bg-white/10 transition group-hover:bg-volt group-hover:text-ink sm:flex">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Doplnky tone="lista" />
        </div>
      </div>
    </section>
  );
}

/* C3 – dvoubarevné karty: červená hlava s tachometrem šikmo seříznutá, světlá spodní část s cenou */
export function C3() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Hlavicka />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => (
            <article key={k.id} className={`flex flex-col bg-cream text-ink ${roh}`}>
              <div className="flex flex-col items-center bg-signal px-8 pb-14 pt-8 text-white [clip-path:polygon(0_0,100%_0,100%_calc(100%-2.5rem),0_100%)]">
                <Tachometr n={k.jizdyTydne ?? 0} ostry />
                <p className="mt-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">{k.frekvence}</p>
              </div>
              <div className="flex flex-1 flex-col px-8 pb-8 pt-2">
                <h3 className="font-display text-2xl font-bold">{k.nazev}</h3>
                <p className="mt-2 flex-1 text-ink/70">{k.kratce}</p>
                <p className="mt-1 text-sm text-ink/50">{k.vek}</p>
                <Cena k={k} className="mt-6 text-5xl text-signal" />
                <Link href="/prihlasit-se" className="skew-shape mt-6 bg-ink py-3.5 text-center font-display font-bold uppercase tracking-wide text-white transition hover:bg-signal">
                  Přihlásit se
                </Link>
                <a href={`#popis-${k.id}`} className="mt-3 text-center text-sm font-semibold text-ink/60 transition hover:text-ink">
                  Detail kurzu →
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mb-4 mt-14 font-display text-2xl font-bold">Další kurzy</h3>
        <div className="grid gap-3 md:grid-cols-3">
          {DALSI.map((k) => (
            <a key={k.id} href={`#popis-${k.id}`} className={`group relative flex flex-col justify-between bg-white/[0.05] p-6 ring-1 ring-inset ring-white/10 transition hover:bg-volt hover:text-ink ${rohMaly}`}>
              <div>
                <p className="font-display text-xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-sm opacity-60">{popisDalsiho(k)}</p>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <Cena k={k} className="text-3xl text-volt group-hover:text-ink" />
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
