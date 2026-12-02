import Link from "next/link";
import { doplnky, kurzy, stitky } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import {
  Cena,
  CenaDoplnku,
  DoplnkyRadky,
  DoplnkyRozbalovaci,
  DoplnkySkupinyAkordeon,
  Plus,
  introText,
  kurzyB,
  kurzyDalsi,
} from "./shared";

const title = "Vyberte si kurz, který vám sedne";

function Stitky({ k, className = "bg-white/10" }: { k: (typeof kurzy)[number]; className?: string }) {
  return (
    <div className="flex flex-wrap gap-2 text-xs font-semibold">
      {stitky(k).map((s) => (
        <span key={s} className={`rounded-full px-3 py-1 ${className}`}>
          {s}
        </span>
      ))}
    </div>
  );
}

/* 1 – Skleněné karty na červeném přechodu + jeden rozbalovací blok */
export function V1() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {kurzy.map((k) => (
            <article
              key={k.id}
              className="flex flex-col rounded-3xl bg-white/[0.07] p-7 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/[0.12] hover:ring-volt/60"
            >
              <Stitky k={k} />
              <h3 className="mt-5 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 flex-1 text-white/70">{k.kratce}</p>
              <Cena k={k} className="mt-6 text-4xl text-volt" />
              {k.pozn && <p className="mt-1 text-sm text-white/60">{k.pozn}</p>}
              <Link
                href="/prihlasit-se"
                className="skew-shape mt-6 bg-volt py-3 text-center text-sm font-bold text-ink transition hover:bg-volt-bright"
              >
                Přihlásit se
              </Link>
            </article>
          ))}
        </div>
        <DoplnkyRozbalovaci className="mt-8" />
      </div>
    </section>
  );
}

/* 2 – Plná červená sekce s bílou tabulkou + rozbalovací tabulka doplňků */
export function V2() {
  return (
    <section className="bg-signal text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 overflow-hidden rounded-3xl bg-white text-ink shadow-2xl shadow-black/20">
          {kurzy.map((k) => (
            <div
              key={k.id}
              className="grid items-center gap-x-6 gap-y-3 border-b border-ink/5 px-6 py-6 transition hover:bg-cream md:grid-cols-[1.6fr_1.4fr_auto_auto] md:px-8"
            >
              <div>
                <p className="font-display text-xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-sm text-ink/60">{k.kratce}</p>
              </div>
              <Stitky k={k} className="bg-signal/10 text-signal-dark" />
              <div className="md:text-right">
                <Cena k={k} className="text-2xl text-signal" />
                {k.pozn && <p className="text-xs text-ink/50">{k.pozn}</p>}
              </div>
              <Link
                href="/prihlasit-se"
                className="skew-shape w-36 bg-ink py-2.5 text-center text-sm font-bold text-white transition hover:bg-signal"
              >
                Přihlásit se
              </Link>
            </div>
          ))}
          <details className="group bg-cream">
            <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-5 md:px-8">
              <span className="font-display text-lg font-bold">Doplňkové služby a poplatky</span>
              <Plus className="bg-signal text-white" />
            </summary>
            <div className="grid gap-x-10 px-6 pb-6 md:grid-cols-2 md:px-8">
              {doplnky.map((g) => (
                <div key={g.skupina} className="mt-3">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-signal">{g.skupina}</h4>
                  <DoplnkyRadky polozky={g.polozky} tone="light" />
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

/* 4 – Výrazné „jízdenky“ v řádcích, doplňky jako menší rozbalovací řádky */
export function V4() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 space-y-3">
          {kurzy.map((k, i) => (
            <Link
              key={k.id}
              href="/prihlasit-se"
              className="group flex flex-col gap-4 rounded-2xl bg-black/25 p-5 ring-1 ring-white/10 transition hover:bg-black/40 hover:ring-volt/60 sm:flex-row sm:items-center sm:gap-6 sm:p-4 sm:pr-6"
            >
              <span className="skew-shape hidden h-16 w-20 shrink-0 items-center justify-center bg-signal font-display text-2xl font-bold transition group-hover:bg-volt group-hover:text-ink sm:flex">
                0{i + 1}
              </span>
              <div className="flex-1">
                <p className="font-display text-2xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-white/65">{k.kratce}</p>
              </div>
              <Stitky k={k} />
              <span className="skew-shape flex items-center justify-between gap-4 bg-volt px-6 py-3 text-ink sm:min-w-60">
                <Cena k={k} className="text-2xl" />
                <span className="text-xl transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
        <h3 className="mb-4 mt-12 font-display text-2xl font-bold">Doplňkové služby a poplatky</h3>
        <DoplnkySkupinyAkordeon />
      </div>
    </section>
  );
}

/* 6 – Světlá varianta s červenými akcenty, doplňky po skupinách */
export function V6() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kurzy.map((k) => (
            <article
              key={k.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-signal-dark via-signal to-ember" />
              <Stitky k={k} className="bg-signal/10 text-signal-dark" />
              <h3 className="mt-5 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 flex-1 text-ink/65">{k.kratce}</p>
              <Cena k={k} className="mt-6 text-4xl text-signal" />
              {k.pozn && <p className="mt-1 text-sm text-ink/50">{k.pozn}</p>}
              <Link
                href="/prihlasit-se"
                className="skew-shape mt-6 bg-signal py-3 text-center text-sm font-bold text-white transition hover:bg-signal-dark"
              >
                Chci tento kurz
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-display text-3xl font-bold">Doplňkové služby</h3>
            <p className="mt-3 text-ink/65">Příplatky, služby navíc, poplatky za zkoušky a storno podmínky.</p>
          </div>
          <DoplnkySkupinyAkordeon tone="light" />
        </div>
      </div>
    </section>
  );
}

/* 7 – Ceníková tabule s tečkovanými řádky (jako tabule v učebně) */
function TabuleRadek({ nazev, pozn, cena }: { nazev: string; pozn?: string; cena: React.ReactNode }) {
  return (
    <li className="py-3">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-lg font-semibold">{nazev}</span>
        <span className="mb-1 flex-1 border-b-2 border-dotted border-white/25" />
        {cena}
      </div>
      {pozn && <p className="mt-0.5 text-sm text-white/55">{pozn}</p>}
    </li>
  );
}

export function V7() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 rounded-[2rem] bg-gradient-to-br from-signal-dark via-[#6e1a10] to-ink p-6 ring-8 ring-white/5 sm:p-12">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-volt">Řidičák skupiny B</h3>
              <ul className="mt-2">
                {kurzyB(kurzy).map((k) => (
                  <TabuleRadek
                    key={k.id}
                    nazev={k.nazev}
                    pozn={k.frekvence}
                    cena={<Cena k={k} className="text-xl text-volt" />}
                  />
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-volt">Další kurzy</h3>
              <ul className="mt-2">
                {kurzyDalsi(kurzy).map((k) => (
                  <TabuleRadek
                    key={k.id}
                    nazev={k.nazev}
                    pozn={k.obsah?.join(" · ") ?? k.pozn}
                    cena={<Cena k={k} className="text-xl text-volt" />}
                  />
                ))}
              </ul>
            </div>
          </div>
          <details className="group mt-10 border-t border-white/15 pt-6">
            <summary className="flex cursor-pointer list-none items-center justify-between">
              <span className="font-display text-xl font-bold">Doplňkové služby a poplatky</span>
              <Plus className="bg-volt text-ink" />
            </summary>
            <div className="mt-4 grid gap-x-16 lg:grid-cols-2">
              {doplnky.map((g) => (
                <div key={g.skupina} className="mt-4">
                  <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">{g.skupina}</h4>
                  <ul>
                    {g.polozky.map((d) => (
                      <TabuleRadek
                        key={d.nazev}
                        nazev={d.nazev}
                        pozn={d.pozn}
                        cena={<CenaDoplnku d={d} className="text-lg text-volt" />}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
            <p className="text-white/70">Nevíte, který kurz vybrat? Rádi poradíme.</p>
            <Link href="/prihlasit-se" className="skew-shape bg-volt px-7 py-3 font-bold text-ink hover:bg-volt-bright">
              Přihlásit se
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 10 – Porovnání kurzů B podle počtu jízd týdně + další kurzy vedle */
export function V10() {
  const b = kurzyB(kurzy);
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          dark
          kicker="Ceník a služby"
          title={title}
          text="U skupiny B si vybíráte hlavně tempo – jak často chcete jezdit."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {b.map((k) => (
            <article
              key={k.id}
              className={`relative flex flex-col rounded-3xl p-8 ${
                k.id === "express" ? "bg-signal shadow-2xl shadow-signal/30 lg:-my-4 lg:py-12" : "bg-black/30 ring-1 ring-white/10"
              }`}
            >
              <h3 className="font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 text-white/75">{k.kratce}</p>
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">Jízdy týdně</p>
                <div className="mt-2 flex gap-1.5">
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className={`h-3 flex-1 -skew-x-12 ${n <= (k.jizdyTydne ?? 0) ? "bg-volt" : "bg-white/15"}`}
                    />
                  ))}
                </div>
                <p className="mt-2 font-semibold">{k.frekvence}</p>
              </div>
              <Cena k={k} className="mt-8 text-5xl" />
              <Link
                href="/prihlasit-se"
                className="skew-shape mt-6 bg-volt py-3 text-center font-bold text-ink transition hover:bg-volt-bright"
              >
                Přihlásit se
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-5">
          <div className="rounded-3xl bg-black/30 p-6 ring-1 ring-white/10 sm:p-8">
            <h3 className="font-display text-xl font-bold">Další kurzy</h3>
            <ul className="mt-2 divide-y divide-white/10">
              {kurzyDalsi(kurzy).map((k) => (
                <li key={k.id} className="flex items-start justify-between gap-6 py-4">
                  <div>
                    <p className="font-semibold">{k.nazev}</p>
                    <p className="text-sm text-white/60">{k.obsah?.join(" · ") ?? k.pozn ?? k.kratce}</p>
                  </div>
                  <Cena k={k} className="text-xl text-volt" />
                </li>
              ))}
            </ul>
          </div>
          <DoplnkyRozbalovaci title="Doplňkové služby" />
        </div>
      </div>
    </section>
  );
}
