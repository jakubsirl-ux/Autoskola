"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { doplnky, kurzy, popisyKurzu, stitky } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import {
  Cena,
  CenaDoplnku,
  DoplnkyRadky,
  DoplnkySkupinyAkordeon,
  introText,
  kurzyB,
  kurzyDalsi,
} from "./shared";

const title = "Vyberte si kurz, který vám sedne";

/* 3 – Interaktivní výběr: seznam vlevo, detail vpravo, doplňky v akordeonu */
export function V3() {
  const [id, setId] = useState(kurzy[0].id);
  const k = kurzy.find((x) => x.id === id) ?? kurzy[0];
  const popis = popisyKurzu.find((p) => p.id === id);

  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text="Klikněte na kurz a hned uvidíte, co v něm získáte." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-2" role="radiogroup" aria-label="Kurzy">
            {kurzy.map((x) => {
              const on = x.id === id;
              return (
                <button
                  key={x.id}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setId(x.id)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition ${
                    on ? "bg-signal text-white shadow-lg shadow-signal/30" : "bg-ink-soft ring-1 ring-white/10 hover:ring-white/30"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? "border-volt" : "border-white/30"}`}>
                      {on && <span className="h-2 w-2 rounded-full bg-volt" />}
                    </span>
                    <span className="font-semibold">{x.nazev}</span>
                  </span>
                  <Cena k={x} className={on ? "text-volt" : "text-white/60"} />
                </button>
              );
            })}
          </div>
          <div key={k.id} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-signal to-signal-dark p-8 sm:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/40 blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {stitky(k).map((s) => (
                  <span key={s} className="rounded-full bg-black/20 px-3 py-1">
                    {s}
                  </span>
                ))}
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold sm:text-4xl">{k.nazev}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/85">{popis?.odstavce[0] ?? k.kratce}</p>
              {popis?.body && (
                <ul className="mt-5 space-y-2">
                  {popis.body.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 h-2 w-3 shrink-0 -skew-x-12 bg-volt" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/20 pt-6">
                <div>
                  <Cena k={k} className="text-5xl" />
                  {k.pozn && <p className="mt-1 text-sm text-white/70">{k.pozn}</p>}
                </div>
                <Link href="/prihlasit-se" className="skew-shape bg-volt px-7 py-3.5 font-bold text-ink hover:bg-volt-bright">
                  Přihlásit se do kurzu
                </Link>
              </div>
            </div>
          </div>
        </div>
        <h3 className="mb-4 mt-12 font-display text-2xl font-bold">Doplňkové služby a poplatky</h3>
        <DoplnkySkupinyAkordeon />
      </div>
    </section>
  );
}

/* 5 – Zvýrazněný hlavní kurz + menší kurzy, doplňky přes tlačítko */
export function V5() {
  const [open, setOpen] = useState(false);
  const [hlavni, ...ostatni] = kurzy;
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1.4fr]">
          <article className="relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-signal via-signal-dark to-ink p-8 text-white sm:p-10">
            <span className="skew-shape self-start bg-volt px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">
              Základní kurz
            </span>
            <h3 className="mt-6 font-display text-4xl font-bold">{hlavni.nazev}</h3>
            <p className="mt-3 text-lg text-white/80">{hlavni.kratce}</p>
            <ul className="mt-6 space-y-2">
              {stitky(hlavni).map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="h-2 w-3 -skew-x-12 bg-volt" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Cena k={hlavni} className="text-6xl" />
              <Link href="/prihlasit-se" className="skew-shape mt-6 block bg-volt py-4 text-center font-bold text-ink hover:bg-volt-bright">
                Přihlásit se do kurzu
              </Link>
            </div>
          </article>
          <div className="grid gap-4 sm:grid-cols-2">
            {ostatni.map((k) => (
              <article key={k.id} className="flex flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:ring-signal/40 sm:last:col-span-2">
                <h3 className="font-display text-xl font-bold">{k.nazev}</h3>
                <p className="mt-1 flex-1 text-sm text-ink/60">{stitky(k).join(" · ") || k.kratce}</p>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <Cena k={k} className="text-3xl text-signal" />
                  <Link href="/prihlasit-se" className="text-sm font-bold text-ink/70 hover:text-signal">
                    Vybrat →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="skew-shape bg-ink px-8 py-4 font-bold text-white transition hover:bg-signal"
          >
            {open ? "Skrýt doplňkové služby" : "Zobrazit doplňkové služby a poplatky"}
          </button>
        </div>
        <div className={`grid transition-all duration-500 ${open ? "mt-8 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="grid gap-5 md:grid-cols-2">
              {doplnky.map((g) => (
                <div key={g.skupina} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
                  <h4 className="font-display text-lg font-bold text-signal">{g.skupina}</h4>
                  <DoplnkyRadky polozky={g.polozky} tone="light" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8 – Přepínač Kurzy / Doplňkové služby */
export function V8() {
  const [tab, setTab] = useState<"kurzy" | "doplnky">("kurzy");
  return (
    <section className="bg-signal-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
          <div role="tablist" className="flex rounded-full bg-black/30 p-1.5 ring-1 ring-white/10">
            {(
              [
                ["kurzy", "Kurzy"],
                ["doplnky", "Doplňkové služby"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                  tab === id ? "bg-volt text-ink" : "text-white/70 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {tab === "kurzy" ? (
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {kurzy.map((k) => (
              <article key={k.id} className="flex flex-col rounded-3xl bg-white p-7 text-ink shadow-xl shadow-black/20">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">
                  {k.skupina === "B" ? "Skupina B" : "Další kurzy"}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">{k.nazev}</h3>
                <p className="mt-2 flex-1 text-ink/65">{k.kratce}</p>
                <p className="mt-4 text-sm font-medium text-ink/60">{stitky(k).join(" · ")}</p>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-5">
                  <Cena k={k} className="text-3xl text-signal" />
                  <Link href="/prihlasit-se" className="skew-shape bg-signal px-5 py-2.5 text-sm font-bold text-white hover:bg-signal-dark">
                    Přihlásit
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {doplnky.map((g) => (
              <div key={g.skupina} className="rounded-3xl bg-black/25 p-6 ring-1 ring-white/10 sm:p-8">
                <h4 className="font-display text-xl font-bold text-volt">{g.skupina}</h4>
                <DoplnkyRadky polozky={g.polozky} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* 9 – Bento mřížka, doplňky ve vysouvacím panelu */
export function V9() {
  const dialog = useRef<HTMLDialogElement>(null);
  const b = kurzyB(kurzy);
  const dalsi = kurzyDalsi(kurzy);
  const barvy = ["bg-signal", "bg-ember", "bg-signal-dark"];
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={introText} />
        <div className="mt-12 grid auto-rows-[minmax(11rem,auto)] gap-4 md:grid-cols-4">
          {b.map((k, i) => (
            <Link
              key={k.id}
              href="/prihlasit-se"
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition hover:brightness-110 ${barvy[i]} ${
                i === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"
              }`}
            >
              <div>
                <h3 className={`font-display font-bold ${i === 0 ? "text-4xl" : "text-2xl"}`}>{k.nazev}</h3>
                <p className="mt-2 text-white/80">{k.frekvence}</p>
                {i === 0 && <p className="mt-4 max-w-sm text-lg text-white/80">{k.kratce}</p>}
              </div>
              <div className="mt-6 flex items-end justify-between">
                <Cena k={k} className={i === 0 ? "text-6xl" : "text-4xl"} />
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-xl transition group-hover:translate-x-1 group-hover:bg-volt group-hover:text-ink">
                  →
                </span>
              </div>
            </Link>
          ))}
          {dalsi.map((k) => (
            <Link
              key={k.id}
              href="/prihlasit-se"
              className="flex flex-col justify-between rounded-3xl bg-ink-soft p-6 ring-1 ring-white/10 transition hover:ring-volt/60"
            >
              <div>
                <h3 className="font-display text-xl font-bold">{k.nazev}</h3>
                <p className="mt-1 text-sm text-white/60">{k.obsah?.join(" · ") ?? k.pozn ?? k.vek}</p>
              </div>
              <Cena k={k} className="mt-4 text-3xl text-volt" />
            </Link>
          ))}
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            className="group flex flex-col justify-between rounded-3xl bg-volt p-6 text-left text-ink transition hover:bg-volt-bright"
          >
            <span className="font-display text-xl font-bold">Doplňkové služby a poplatky</span>
            <span className="mt-4 flex items-center justify-between text-sm font-bold">
              Zobrazit ceník
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-volt transition group-hover:scale-110">+</span>
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-xl bg-ink-soft p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-white/10 bg-ink-soft px-6 py-5">
          <p className="font-display text-xl font-bold">Doplňkové služby a poplatky</p>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl hover:bg-white/20"
            aria-label="Zavřít"
          >
            ×
          </button>
        </div>
        <div className="px-6 pb-10">
          {doplnky.map((g) => (
            <div key={g.skupina} className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-volt">{g.skupina}</h4>
              <ul className="divide-y divide-white/10">
                {g.polozky.map((d) => (
                  <li key={d.nazev} className="flex items-start justify-between gap-6 py-4">
                    <div>
                      <p className="font-semibold">{d.nazev}</p>
                      {d.pozn && <p className="mt-0.5 text-sm text-white/60">{d.pozn}</p>}
                    </div>
                    <CenaDoplnku d={d} className="text-lg text-volt" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </dialog>
    </section>
  );
}
