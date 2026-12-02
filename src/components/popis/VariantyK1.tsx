"use client";

import Link from "next/link";
import { useState } from "react";
import { doplnky, kurzy, popisyKurzu, type PopisKurzu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

const kicker = "Popis kurzů";
const title = "Co vás v kurzu čeká";
const text = "Podmínky, rozsah výcviku a co všechno budete smět řídit.";

/** Zkosený roh vpravo nahoře */
const rohVpravo = "[clip-path:polygon(0_0,calc(100%-2.5rem)_0,100%_2.5rem,100%_100%,0_100%)]";
/** Zkosené rohy vpravo nahoře a vlevo dole */
const rohyDva = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,2rem_100%,0_calc(100%-2rem))]";

function info(id: string) {
  const k = kurzy.find((x) => x.id === id);
  if (k) return { cena: k.cena, jednotka: k.jednotka, frekvence: k.frekvence, vek: k.vek };
  if (id === "automat") {
    const d = doplnky.flatMap((g) => g.polozky).find((x) => x.nazev.includes("automatickou"));
    return { cena: d ? `+${d.cena}` : undefined, jednotka: "ke kurzu", frekvence: undefined, vek: undefined };
  }
  return { cena: undefined, jednotka: undefined, frekvence: undefined, vek: undefined };
}

function radky(id: string) {
  const i = info(id);
  return [i.vek && ["Věk", i.vek], i.frekvence && ["Jízdy", i.frekvence]].filter(Boolean) as [string, string][];
}

function useKurz() {
  const [id, setId] = useState(popisyKurzu[0].id);
  const p = popisyKurzu.find((x) => x.id === id) ?? popisyKurzu[0];
  return { id, setId, p };
}

function Text({ p, tone = "signal" }: { p: PopisKurzu; tone?: "signal" | "volt" }) {
  return (
    <>
      <div className="space-y-4 text-lg leading-relaxed text-ink/75">
        {p.odstavce.map((o) => (
          <p key={o}>{o}</p>
        ))}
      </div>
      {p.body && (
        <ul className="mt-6 space-y-2.5">
          {p.body.map((b) => (
            <li key={b} className="flex gap-3">
              <span className={`mt-1.5 h-3 w-4 shrink-0 -skew-x-[20deg] ${tone === "volt" ? "bg-volt" : "bg-signal"}`} />
              <span className="font-medium">{b}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/* 1A – zkosené záložky, bílý panel se zkoseným rohem, tmavý blok „V kostce“ */
export function K1A() {
  const { id, setId, p } = useKurz();
  const i = info(p.id);
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div role="tablist" className="-mx-5 mt-10 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {popisyKurzu.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={`skew-shape shrink-0 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide transition ${
                x.id === id ? "bg-signal text-white" : "bg-white text-ink/70 hover:bg-ink hover:text-white"
              }`}
            >
              {x.zalozka}
            </button>
          ))}
        </div>
        <div key={p.id} className={`mt-4 grid bg-white lg:grid-cols-[1.6fr_1fr] ${rohVpravo}`}>
          <div className="border-l-[6px] border-signal p-8 sm:p-10">
            <h3 className="font-display text-3xl font-bold">{p.nadpis}</h3>
            <div className="mt-5">
              <Text p={p} />
            </div>
          </div>
          <aside className="relative flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-10">
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <p className="relative font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">V kostce</p>
            <dl className="relative mt-6 space-y-4">
              {radky(p.id).map(([k, v]) => (
                <div key={k} className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-widest text-white/50">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            {i.cena && (
              <p className="relative mt-6">
                <span className="font-display text-4xl font-bold text-volt">{i.cena}</span>
                {i.jednotka && <span className="ml-2 text-white/60">{i.jednotka}</span>}
              </p>
            )}
            <Link
              href="/prihlasit-se"
              className="skew-shape relative mt-auto bg-volt py-3.5 text-center font-display font-bold uppercase tracking-wide text-ink transition hover:bg-volt-bright lg:mt-10"
            >
              Přihlásit se do kurzu
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* 1B – tmavá lišta s čísly kurzů, červený blok „V kostce“ */
export function K1B() {
  const { id, setId, p } = useKurz();
  const i = info(p.id);
  const n = popisyKurzu.findIndex((x) => x.id === p.id) + 1;
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div role="tablist" className="mt-10 flex overflow-x-auto bg-ink p-1.5">
          {popisyKurzu.map((x, k) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={`skew-shape flex shrink-0 items-baseline gap-2 px-5 py-3 text-sm font-bold transition lg:flex-1 lg:justify-center ${
                x.id === id ? "bg-volt text-ink" : "text-white/70 hover:text-white"
              }`}
            >
              <span className={`font-display text-xs ${x.id === id ? "text-ink/60" : "text-volt"}`}>0{k + 1}</span>
              {x.zalozka}
            </button>
          ))}
        </div>
        <div key={p.id} className="mt-1.5 grid gap-1.5 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative overflow-hidden bg-white p-8 sm:p-10">
            <span aria-hidden className="pointer-events-none absolute -right-4 -top-10 font-display text-[11rem] font-bold leading-none text-ink/[0.04]">
              0{n}
            </span>
            <h3 className="relative font-display text-3xl font-bold">{p.nadpis}</h3>
            <span className="relative mt-4 block h-1.5 w-20 -skew-x-[20deg] bg-volt" />
            <div className="relative mt-6">
              <Text p={p} />
            </div>
          </div>
          <aside className={`flex flex-col bg-signal p-8 text-white sm:p-10 ${rohVpravo}`}>
            <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-white/70">V kostce</p>
            <dl className="mt-6 space-y-4">
              {radky(p.id).map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-white/20 pb-3">
                  <dt className="text-sm text-white/70">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            {i.cena && (
              <div className="mt-6">
                <p className="text-xs uppercase tracking-widest text-white/60">Cena</p>
                <p className="font-display text-4xl font-bold">
                  {i.cena}
                  {i.jednotka && <span className="ml-2 font-sans text-base font-medium text-white/70">{i.jednotka}</span>}
                </p>
              </div>
            )}
            <Link
              href="/prihlasit-se"
              className="skew-shape mt-auto bg-ink py-3.5 text-center font-display font-bold uppercase tracking-wide text-white transition hover:bg-ink-soft lg:mt-10"
            >
              Přihlásit se do kurzu →
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* 1C – záložky jako podtržené nadpisy, panel se dvěma zkosenými rohy a pruhy */
export function K1C() {
  const { id, setId, p } = useKurz();
  const i = info(p.id);
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="absolute right-0 top-0 h-60 w-1/2 [mask-image:linear-gradient(to_bottom,black_40%,transparent)] bg-[repeating-linear-gradient(-60deg,rgb(200_50_31/0.07)_0_14px,transparent_14px_28px)] [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div role="tablist" className="-mx-5 mt-10 flex gap-8 overflow-x-auto border-b-2 border-ink/10 px-5 sm:mx-0 sm:px-0">
          {popisyKurzu.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              onClick={() => setId(x.id)}
              className={`relative shrink-0 pb-4 font-display text-base font-bold uppercase tracking-wide transition ${
                x.id === id ? "text-ink" : "text-ink/45 hover:text-ink"
              }`}
            >
              {x.zalozka}
              <span
                className={`absolute -bottom-0.5 left-0 h-1.5 w-full -skew-x-[30deg] bg-signal transition-transform ${
                  x.id === id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
        <div key={p.id} className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <h3 className="font-display text-3xl font-bold">{p.nadpis}</h3>
            <div className="mt-5">
              <Text p={p} />
            </div>
          </div>
          <aside className={`self-start bg-ink p-1 ${rohyDva}`}>
            <div className={`bg-white p-8 ${rohyDva}`}>
              <div className="flex items-center gap-3">
                <span className="h-4 w-7 -skew-x-[20deg] bg-volt" />
                <p className="font-display text-sm font-bold uppercase tracking-[0.25em]">V kostce</p>
              </div>
              <dl className="mt-6 space-y-3">
                {radky(p.id).map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink/20 pb-3">
                    <dt className="text-sm text-ink/55">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {i.cena && (
                <p className="mt-6 font-display text-4xl font-bold text-signal">
                  {i.cena}
                  {i.jednotka && <span className="ml-2 font-sans text-base font-medium text-ink/55">{i.jednotka}</span>}
                </p>
              )}
              <Link
                href="/prihlasit-se"
                className="skew-shape mt-8 block bg-signal py-3.5 text-center font-display font-bold uppercase tracking-wide text-white transition hover:bg-signal-dark"
              >
                Přihlásit se do kurzu
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
