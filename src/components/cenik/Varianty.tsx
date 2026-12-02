import Link from "next/link";
import { kurzy, type Kurz } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

const skupinaB = kurzy.filter((k) => ["b", "automat", "express", "vip"].includes(k.id));
const ostatni = kurzy.filter((k) => ["be", "kondicni"].includes(k.id));

const intro = {
  kicker: "Ceník a služby",
  title: "Vyberte si kurz, který vám sedne",
  text: "Ceny zahrnují teorii, praktické jízdy i výcvik. Platit se dá i na splátky.",
};

function Cena({ k, className = "" }: { k: Kurz; className?: string }) {
  return (
    <span className={`font-display font-bold ${className}`}>
      {k.cena}
      {k.jednotka && <span className="ml-1 text-[0.45em] opacity-60">{k.jednotka}</span>}
    </span>
  );
}

/* ---------- Varianta 1: přehledná srovnávací tabulka ---------- */
export function VariantaTabulka() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading {...intro} />
        <div className="mt-12 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
          <div className="hidden grid-cols-[2.2fr_1fr_1fr_1.1fr_auto] gap-6 border-b border-ink/10 bg-ink px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white/60 md:grid">
            <span>Kurz</span>
            <span>Délka</span>
            <span>Věk</span>
            <span>Cena</span>
            <span className="w-32" />
          </div>
          {kurzy.map((k) => (
            <div
              key={k.id}
              className="grid gap-x-6 gap-y-3 border-b border-ink/5 px-6 py-6 transition last:border-0 hover:bg-cream/70 md:grid-cols-[2.2fr_1fr_1fr_1.1fr_auto] md:items-center md:px-8"
            >
              <div>
                <p className="font-display text-xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-sm text-ink/60">{k.kratce}</p>
              </div>
              <p className="text-sm md:text-base">
                <span className="text-ink/50 md:hidden">Délka: </span>
                {k.delka ?? "individuálně"}
              </p>
              <p className="text-sm md:text-base">
                <span className="text-ink/50 md:hidden">Věk: </span>
                {k.vek}
              </p>
              <Cena k={k} className="text-2xl text-signal" />
              <Link
                href="/prihlasit-se"
                className="skew-shape w-32 bg-volt py-2.5 text-center text-sm font-bold text-ink transition hover:bg-volt-bright"
              >
                Přihlásit se
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Varianta 2: světlé karty rozdělené do skupin ---------- */
function SvetlaKarta({ k }: { k: Kurz }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
      <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-signal via-ember to-volt" />
      <h3 className="font-display text-xl font-bold">{k.nazev}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{k.kratce}</p>
      <Cena k={k} className="mt-6 text-4xl text-ink" />
      <ul className="mt-4 space-y-1.5 text-sm text-ink/70">
        <li className="flex items-center gap-2">
          <span className="h-2 w-3 -skew-x-12 bg-volt" /> {k.vek}
        </li>
        {k.delka && (
          <li className="flex items-center gap-2">
            <span className="h-2 w-3 -skew-x-12 bg-volt" /> {k.delka}
          </li>
        )}
      </ul>
      <Link
        href="/prihlasit-se"
        className="skew-shape mt-6 bg-ink py-3 text-center text-sm font-bold text-white transition group-hover:bg-signal"
      >
        Chci tento kurz
      </Link>
    </article>
  );
}

export function VariantaSkupiny() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading {...intro} />
        <h3 className="mt-14 flex items-center gap-4 font-display text-lg font-bold uppercase tracking-widest text-signal">
          Řidičák skupiny B <span className="h-px flex-1 bg-ink/10" />
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skupinaB.map((k) => (
            <SvetlaKarta key={k.id} k={k} />
          ))}
        </div>
        <h3 className="mt-14 flex items-center gap-4 font-display text-lg font-bold uppercase tracking-widest text-signal">
          Už řidičák máte <span className="h-px flex-1 bg-ink/10" />
        </h3>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ostatni.map((k) => (
            <SvetlaKarta key={k.id} k={k} />
          ))}
          <div className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-ink/15 p-7 sm:col-span-2">
            <p className="font-display text-xl font-bold">Nevíte si rady?</p>
            <p className="mt-2 text-ink/65">Zavolejte nám a společně vybereme kurz, který vám sedne.</p>
            <Link href="/#kontakt" className="mt-4 font-semibold text-signal hover:text-signal-dark">
              Kontaktovat autoškolu →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Varianta 4: výrazné „jízdenky“ v řádcích ---------- */
export function VariantaRady() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark {...intro} />
        <div className="mt-12 space-y-3">
          {kurzy.map((k, i) => (
            <Link
              key={k.id}
              href="/prihlasit-se"
              className="group flex flex-col gap-4 rounded-2xl bg-black/25 p-5 ring-1 ring-white/10 backdrop-blur transition hover:bg-black/40 hover:ring-volt/60 sm:flex-row sm:items-center sm:gap-6 sm:p-4 sm:pr-6"
            >
              <span className="skew-shape hidden h-16 w-20 shrink-0 items-center justify-center bg-white/10 font-display text-2xl font-bold text-volt transition group-hover:bg-volt group-hover:text-ink sm:flex">
                0{i + 1}
              </span>
              <div className="flex-1">
                <p className="font-display text-2xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-white/65">{k.kratce}</p>
              </div>
              <div className="flex gap-2 text-xs font-semibold">
                <span className="rounded-full bg-white/10 px-3 py-1">{k.vek}</span>
                {k.delka && <span className="rounded-full bg-white/10 px-3 py-1">{k.delka}</span>}
              </div>
              <span className="skew-shape flex items-center justify-between gap-4 bg-volt px-6 py-3 text-ink sm:min-w-56">
                <Cena k={k} className="text-2xl" />
                <span className="text-xl transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
