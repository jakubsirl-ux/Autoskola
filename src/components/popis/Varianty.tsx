"use client";

import Link from "next/link";
import { useState } from "react";
import { doplnky, kurzy, popisyKurzu, type PopisKurzu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

const kicker = "Popis kurzů";
const title = "Co vás v kurzu čeká";
const text = "Podmínky, rozsah výcviku a co všechno budete smět řídit.";

/** Cena a základní údaje ke kurzu (automat je příplatek, proto se bere z doplňků) */
function info(id: string) {
  const k = kurzy.find((x) => x.id === id);
  if (k) return { cena: k.cena + (k.jednotka ? ` ${k.jednotka}` : ""), frekvence: k.frekvence, vek: k.vek };
  if (id === "automat") {
    const d = doplnky.flatMap((g) => g.polozky).find((x) => x.nazev.includes("automatickou"));
    return { cena: d ? `+${d.cena} ke kurzu` : undefined, frekvence: undefined, vek: undefined };
  }
  return { cena: undefined, frekvence: undefined, vek: undefined };
}

function Odrazky({ body }: { body?: string[] }) {
  if (!body) return null;
  return (
    <ul className="space-y-2.5">
      {body.map((b) => (
        <li key={b} className="flex gap-3">
          <span className="mt-1.5 h-3 w-3 shrink-0 -skew-x-12 bg-signal" />
          <span className="font-medium">{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Udaje({ id, className = "" }: { id: string; className?: string }) {
  const i = info(id);
  const radky = [
    i.vek && ["Věk", i.vek],
    i.frekvence && ["Jízdy", i.frekvence],
    i.cena && ["Cena", i.cena],
  ].filter(Boolean) as [string, string][];
  if (!radky.length) return null;
  return (
    <dl className={`grid gap-3 ${className}`}>
      {radky.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
          <dt className="text-sm text-ink/55">{k}</dt>
          <dd className={`text-right font-semibold ${k === "Cena" ? "font-display text-lg text-signal" : ""}`}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Obsah({ p }: { p: PopisKurzu }) {
  return (
    <div className="space-y-4 text-lg leading-relaxed text-ink/75">
      {p.odstavce.map((o) => (
        <p key={o}>{o}</p>
      ))}
    </div>
  );
}

/* K1 – záložky nahoře, detail ve dvou sloupcích s údaji a tlačítkem */
export function K1() {
  const [id, setId] = useState(popisyKurzu[0].id);
  const p = popisyKurzu.find((x) => x.id === id) ?? popisyKurzu[0];
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div role="tablist" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {popisyKurzu.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                x.id === id ? "bg-signal text-white shadow-md shadow-signal/25" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-ink"
              }`}
            >
              {x.zalozka}
            </button>
          ))}
        </div>
        <div key={p.id} className="mt-6 grid gap-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-ink/5 sm:p-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="font-display text-3xl font-bold">{p.nadpis}</h3>
            <div className="mt-5">
              <Obsah p={p} />
            </div>
            {p.body && (
              <div className="mt-6">
                <Odrazky body={p.body} />
              </div>
            )}
          </div>
          <aside className="flex flex-col rounded-2xl bg-cream p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">V kostce</p>
            <Udaje id={p.id} className="mt-4" />
            <Link href="/prihlasit-se" className="skew-shape mt-auto bg-signal py-3 text-center font-bold text-white transition hover:bg-signal-dark lg:mt-8">
              Přihlásit se do kurzu
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* K2 – rozbalovací seznam kurzů s cenou v řádku */
export function K2() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading kicker={kicker} title={title} text={text} />
          </div>
          <div className="space-y-3">
            {popisyKurzu.map((p, n) => {
              const i = info(p.id);
              return (
                <details key={p.id} open={n === 0} className="group rounded-3xl bg-white px-6 shadow-sm ring-1 ring-ink/5 open:shadow-lg sm:px-8">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-6">
                    <span className="flex-1">
                      <span className="block font-display text-xl font-bold">{p.nadpis}</span>
                      {i.frekvence && <span className="text-sm text-ink/55">{i.frekvence}</span>}
                    </span>
                    {i.cena && <span className="hidden font-display text-lg font-bold text-signal sm:block">{i.cena}</span>}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream text-lg text-signal transition group-open:rotate-45 group-open:bg-signal group-open:text-white">
                      +
                    </span>
                  </summary>
                  <div className="space-y-5 border-t border-ink/10 pb-8 pt-6">
                    <Obsah p={p} />
                    <Odrazky body={p.body} />
                    <Link href="/prihlasit-se" className="skew-shape inline-block bg-ink px-6 py-3 text-sm font-bold text-white hover:bg-signal">
                      Přihlásit se
                    </Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* K3 – mřížka karet, každá se dá otočit na detail */
export function K3() {
  const [otoceno, setOtoceno] = useState<string | null>(null);
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text="Klikněte na kurz a ukážeme vám podrobnosti." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popisyKurzu.map((p) => {
            const on = otoceno === p.id;
            const i = info(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setOtoceno(on ? null : p.id)}
                aria-expanded={on}
                className={`flex min-h-72 flex-col rounded-3xl p-7 text-left transition ${
                  on ? "bg-signal text-white shadow-xl shadow-signal/25" : "bg-white shadow-sm ring-1 ring-ink/5 hover:-translate-y-1 hover:shadow-lg"
                }`}
              >
                <span className={`text-xs font-bold uppercase tracking-[0.2em] ${on ? "text-volt" : "text-signal"}`}>{p.zalozka}</span>
                <span className="mt-2 font-display text-2xl font-bold">{p.nadpis}</span>
                {on ? (
                  <span className="mt-4 space-y-3 text-sm leading-relaxed text-white/90">
                    {p.odstavce.map((o) => (
                      <span key={o} className="block">{o}</span>
                    ))}
                    {p.body?.map((b) => (
                      <span key={b} className="flex gap-2">
                        <span className="mt-1.5 h-2 w-3 shrink-0 -skew-x-12 bg-volt" />
                        {b}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="mt-3 line-clamp-3 text-ink/65">{p.odstavce[0]}</span>
                )}
                <span className="mt-auto flex items-end justify-between gap-4 pt-6">
                  {i.cena ? (
                    <span className={`font-display text-xl font-bold ${on ? "" : "text-signal"}`}>{i.cena}</span>
                  ) : (
                    <span />
                  )}
                  <span className={`text-sm font-bold ${on ? "text-white/80" : "text-ink/60"}`}>{on ? "Zavřít ×" : "Více →"}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* K4 – dlouhý článek s lepicím obsahem vlevo */
export function K4() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[15rem_1fr]">
          <nav className="hidden lg:block">
            <ul className="sticky top-28 space-y-1 border-l-2 border-ink/10">
              {popisyKurzu.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#k4-${p.id}`}
                    className="-ml-0.5 block border-l-2 border-transparent py-2 pl-4 font-semibold text-ink/60 transition hover:border-signal hover:text-signal"
                  >
                    {p.zalozka}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="divide-y divide-ink/10 rounded-3xl bg-white px-7 shadow-sm ring-1 ring-ink/5 sm:px-10">
            {popisyKurzu.map((p) => (
              <article key={p.id} id={`k4-${p.id}`} className="scroll-mt-28 py-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold sm:text-3xl">{p.nadpis}</h3>
                  {info(p.id).cena && <span className="font-display text-xl font-bold text-signal">{info(p.id).cena}</span>}
                </div>
                <div className="mt-4 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                  <Obsah p={p} />
                  <Odrazky body={p.body} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* K5 – srovnávací tabulka kurzů B + karty dalších kurzů */
export function K5() {
  const b = ["b", "express", "vip"];
  const radky: { label: string; hodnota: (id: string) => string }[] = [
    { label: "Věk", hodnota: (id) => info(id).vek ?? "–" },
    { label: "Jízdy", hodnota: (id) => info(id).frekvence ?? "–" },
    { label: "Výcvik", hodnota: () => "28 jízd + kompletní teorie" },
    { label: "Vyzvednutí kdekoliv", hodnota: (id) => (id === "vip" ? "✓" : "–") },
    { label: "Automat", hodnota: () => info("automat").cena ?? "–" },
  ];
  const ostatni = popisyKurzu.filter((p) => !b.includes(p.id) && p.id !== "automat");
  const pB = popisyKurzu.find((p) => p.id === "b");
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        {pB && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/70">{pB.odstavce[0]}</p>}
        <div className="mt-10 overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
          <table className="w-full min-w-[40rem] text-left">
            <thead>
              <tr className="border-b border-ink/10">
                <th className="p-6" />
                {b.map((id) => (
                  <th key={id} className={`p-6 font-display text-xl font-bold ${id === "express" ? "bg-signal/5" : ""}`}>
                    {kurzy.find((k) => k.id === id)?.nazev}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {radky.map((r) => (
                <tr key={r.label} className="border-b border-ink/5">
                  <th className="p-6 text-sm font-semibold text-ink/55">{r.label}</th>
                  {b.map((id) => (
                    <td key={id} className={`p-6 font-medium ${id === "express" ? "bg-signal/5" : ""}`}>
                      {r.hodnota(id)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th className="p-6 text-sm font-semibold text-ink/55">Cena</th>
                {b.map((id) => (
                  <td key={id} className={`p-6 ${id === "express" ? "bg-signal/5" : ""}`}>
                    <span className="font-display text-2xl font-bold text-signal">{info(id).cena}</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ostatni.map((p) => (
            <article key={p.id} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
              <h3 className="font-display text-xl font-bold">{p.nadpis}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.odstavce.join(" ")}</p>
              {p.body && (
                <div className="mt-4 text-sm">
                  <Odrazky body={p.body} />
                </div>
              )}
              {info(p.id).cena && <p className="mt-4 font-display text-xl font-bold text-signal">{info(p.id).cena}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
