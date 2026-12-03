"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { dotazy, kontakt, temataDotazu, type TemaDotazu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;
const kicker = "Časté dotazy";
const title = "Na co se nás ptáte";
const text = "Nenašli jste odpověď? Zavolejte nám, rádi vše vysvětlíme.";
const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";
const cislo = (n: number) => String(n + 1).padStart(2, "0");

/** Zkosený čtverec s plus, který se při otevření změní na křížek */
function Plus({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span
      className={`skew-shape flex h-9 w-11 shrink-0 items-center justify-center font-display text-xl font-bold transition group-open:bg-signal group-open:text-white ${
        tone === "dark" ? "bg-white/10 text-volt" : "bg-cream text-signal"
      }`}
    >
      <span className="transition group-open:rotate-45">+</span>
    </span>
  );
}

function TelefonTlacitko({ tone = "signal" }: { tone?: "signal" | "volt" }) {
  return (
    <a
      href={tel}
      className={`skew-shape inline-block px-7 py-3.5 font-display font-bold uppercase tracking-wide transition ${
        tone === "volt" ? "bg-volt text-ink hover:bg-volt-bright" : "bg-signal text-white hover:bg-signal-dark"
      }`}
    >
      {kontakt.telefon}
    </a>
  );
}

/* F1 – nadpis vlevo, vpravo očíslovaný seznam s červenou hranou u otevřené otázky */
export function F1() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker={kicker} title={title} text={text} />
            <div className="mt-8">
              <TelefonTlacitko />
            </div>
          </div>
          <div className="space-y-1.5">
            {dotazy.map((d, n) => (
              <details key={d.otazka} open={n === 0} className="group border-l-[6px] border-transparent bg-white transition open:border-signal">
                <summary className="flex cursor-pointer list-none items-center gap-5 px-6 py-5">
                  <span className="w-7 shrink-0 font-display text-sm font-bold text-ink/30 group-open:text-signal">{cislo(n)}</span>
                  <span className="flex-1 font-semibold sm:text-lg">{d.otazka}</span>
                  <Plus />
                </summary>
                <p className="-mt-1 pb-6 pl-[4.5rem] pr-20 leading-relaxed text-ink/70">{d.odpoved}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* F2 – zkosené záložky podle témat, panel se zkoseným rohem, tmavý box s telefonem */
export function F2() {
  const [tema, setTema] = useState<TemaDotazu>(temataDotazu[0].id);
  const vyber = dotazy.filter((d) => d.tema === tema);
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text="Vyberte téma a najděte odpověď." />
        <div role="tablist" className="-mx-5 mt-10 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {temataDotazu.map((t) => {
            const pocet = dotazy.filter((d) => d.tema === t.id).length;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={t.id === tema}
                onClick={() => setTema(t.id)}
                className={`skew-shape flex shrink-0 items-center gap-2 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide transition ${
                  t.id === tema ? "bg-signal text-white" : "bg-white text-ink/70 hover:bg-ink hover:text-white"
                }`}
              >
                {t.nazev}
                <span className={t.id === tema ? "text-white/60" : "text-ink/35"}>{pocet}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 grid lg:grid-cols-[1.6fr_1fr]">
          <div key={tema} className="divide-y divide-ink/10 border-l-[6px] border-signal bg-white px-6 sm:px-10">
            {vyber.map((d, n) => (
              <details key={d.otazka} open={n === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold sm:text-lg">
                  {d.otazka}
                  <Plus />
                </summary>
                <p className="mt-3 pr-16 leading-relaxed text-ink/70">{d.odpoved}</p>
              </details>
            ))}
          </div>
          <aside className={`relative flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-10 ${roh}`}>
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <p className="relative font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">Nenašli jste odpověď?</p>
            <p className="relative mt-4 text-lg leading-relaxed text-white/75">
              Zavolejte nám. Rádi vám vše vysvětlíme a poradíme, jaký kurz se pro vás hodí.
            </p>
            <div className="relative mt-8 lg:mt-auto">
              <TelefonTlacitko tone="volt" />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* F3 – mřížka karet se zkoseným rohem, otevřená karta ztmavne */
export function F3() {
  const pul = Math.ceil(dotazy.length / 2);
  const sloupce = [dotazy.slice(0, pul), dotazy.slice(pul)];
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading kicker={kicker} title={title} text={text} />
          <TelefonTlacitko />
        </div>
        <div className="mt-12 grid gap-3 lg:grid-cols-2">
          {sloupce.map((s, k) => (
            <div key={k} className="space-y-3">
              {s.map((d, n) => (
                <details key={d.otazka} className={`group bg-white transition open:bg-ink open:text-white ${roh}`}>
                  <summary className="flex cursor-pointer list-none items-start gap-4 p-6">
                    <span className="mt-0.5 font-display text-2xl font-bold leading-none text-signal group-open:text-volt">?</span>
                    <span className="flex-1 font-semibold sm:text-lg">{d.otazka}</span>
                    <span className="font-display text-xs font-bold text-ink/30 group-open:text-white/40">{cislo(k * pul + n)}</span>
                  </summary>
                  <p className="-mt-2 px-6 pb-6 pl-[3.25rem] leading-relaxed text-white/75">{d.odpoved}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* F4 – vlevo seznam otázek, vpravo velká odpověď (na mobilu klasický rozbalovací seznam) */
export function F4() {
  const [vybrano, setVybrano] = useState(0);
  const d = dotazy[vybrano];
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />

        {/* mobil */}
        <div className="mt-10 space-y-1.5 lg:hidden">
          {dotazy.map((x) => (
            <details key={x.otazka} className="group bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold">
                {x.otazka}
                <Plus />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink/70">{x.odpoved}</p>
            </details>
          ))}
        </div>

        {/* desktop */}
        <div className="mt-12 hidden gap-1.5 lg:grid lg:grid-cols-[1fr_1.1fr]">
          <div role="tablist" aria-orientation="vertical" className="bg-white p-2">
            {dotazy.map((x, n) => (
              <button
                key={x.otazka}
                role="tab"
                aria-selected={n === vybrano}
                onClick={() => setVybrano(n)}
                onMouseEnter={() => setVybrano(n)}
                className={`flex w-full items-center gap-4 px-4 py-3 text-left font-semibold transition ${
                  n === vybrano ? "bg-ink text-white" : "text-ink/70 hover:bg-cream hover:text-ink"
                }`}
              >
                <span className={`font-display text-xs ${n === vybrano ? "text-volt" : "text-ink/30"}`}>{cislo(n)}</span>
                <span className="flex-1">{x.otazka}</span>
                <span className={`transition ${n === vybrano ? "translate-x-0 text-volt" : "-translate-x-2 opacity-0"}`}>→</span>
              </button>
            ))}
          </div>
          <div className="sticky top-28 flex flex-col self-start bg-signal p-12 text-white [clip-path:polygon(0_0,calc(100%-3rem)_0,100%_3rem,100%_100%,0_100%)]">
            <span className="font-display text-8xl font-bold leading-none text-white/15">{cislo(vybrano)}</span>
            <h3 key={d.otazka} className="mt-4 font-display text-3xl font-bold">{d.otazka}</h3>
            <span className="mt-5 block h-1.5 w-20 -skew-x-[20deg] bg-volt" />
            <p className="mt-6 text-xl leading-relaxed text-white/90">{d.odpoved}</p>
            <div className="mt-12 flex flex-wrap items-center gap-5 border-t border-white/20 pt-8">
              <span className="text-white/70">Máte jinou otázku?</span>
              <a href={tel} className="skew-shape bg-ink px-6 py-3 font-display font-bold uppercase tracking-wide text-white transition hover:bg-ink-soft">
                {kontakt.telefon}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* F5 – vyhledávání a otázky rozdělené do témat */
export function F5() {
  const [hledat, setHledat] = useState("");
  const normal = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const nalezene = useMemo(() => {
    const q = normal(hledat.trim());
    return q ? dotazy.filter((d) => normal(d.otazka + " " + d.odpoved).includes(q)) : dotazy;
  }, [hledat]);
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionHeading kicker={kicker} title={title} text="Napište, co vás zajímá, nebo projděte otázky podle témat." />
          <label className="relative block">
            <span className="sr-only">Hledat v dotazech</span>
            <input
              type="search"
              value={hledat}
              onChange={(e) => setHledat(e.target.value)}
              placeholder="Např. splátky, zkouška, víkend…"
              className="w-full border-b-4 border-ink bg-white px-6 py-5 text-lg outline-none transition placeholder:text-ink/35 focus:border-signal"
            />
            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 font-display text-sm font-bold uppercase tracking-widest text-ink/30">
              {nalezene.length} / {dotazy.length}
            </span>
          </label>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {temataDotazu.map((t) => {
            const polozky = nalezene.filter((d) => d.tema === t.id);
            if (!polozky.length) return null;
            return (
              <div key={t.id}>
                <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
                  <span className="h-4 w-7 -skew-x-[20deg] bg-signal" />
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide">{t.nazev}</h3>
                </div>
                <div className="divide-y divide-ink/10">
                  {polozky.map((d) => (
                    <details key={d.otazka} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold">
                        {d.otazka}
                        <span className="mt-0.5 font-display text-lg font-bold leading-none text-signal transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-2 pr-6 text-sm leading-relaxed text-ink/70">{d.odpoved}</p>
                    </details>
                  ))}
                </div>
              </div>
            );
          })}
          <div className={`flex flex-col justify-between bg-ink p-8 text-white ${roh}`}>
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">
                {nalezene.length ? "Pořád nejasno?" : "Nic jsme nenašli"}
              </p>
              <p className="mt-3 leading-relaxed text-white/75">Zavolejte nám nebo se podívejte, jak se přihlásit.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <TelefonTlacitko tone="volt" />
              <Link href="/prihlasit-se" className="px-2 py-3.5 font-semibold text-white/80 hover:text-white">
                Jak se přihlásit →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
