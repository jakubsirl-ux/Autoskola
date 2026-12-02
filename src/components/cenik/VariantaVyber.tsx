"use client";

import Link from "next/link";
import { useState } from "react";
import { kurzy, popisyKurzu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

/* ---------- Varianta 3: interaktivní výběr – seznam vlevo, detail vpravo ---------- */
export function VariantaVyber() {
  const [id, setId] = useState(kurzy[0].id);
  const k = kurzy.find((x) => x.id === id) ?? kurzy[0];
  const popis = popisyKurzu.find((p) => p.id === id);

  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          dark
          kicker="Ceník a služby"
          title="Vyberte si kurz, který vám sedne"
          text="Klikněte na kurz a hned uvidíte cenu, délku i co v něm získáte."
        />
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
                    on ? "bg-volt text-ink" : "bg-ink-soft text-white ring-1 ring-white/10 hover:ring-white/30"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        on ? "border-ink" : "border-white/30"
                      }`}
                    >
                      {on && <span className="h-2 w-2 rounded-full bg-ink" />}
                    </span>
                    <span className="font-semibold">{x.nazev}</span>
                  </span>
                  <span className={`font-display font-bold ${on ? "" : "text-white/60"}`}>{x.cena}</span>
                </button>
              );
            })}
          </div>

          <div
            key={k.id}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-signal to-signal-dark p-8 sm:p-10"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/40 blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="rounded-full bg-black/20 px-3 py-1">{k.vek}</span>
                {k.delka && <span className="rounded-full bg-black/20 px-3 py-1">{k.delka}</span>}
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold sm:text-4xl">{k.nazev}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/85">
                {popis?.odstavce[0] ?? k.kratce}
              </p>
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
                <p className="font-display text-5xl font-bold">
                  {k.cena}
                  {k.jednotka && <span className="ml-1 text-xl text-white/70">{k.jednotka}</span>}
                </p>
                <Link
                  href="/prihlasit-se"
                  className="skew-shape bg-volt px-7 py-3.5 font-bold text-ink transition hover:bg-volt-bright"
                >
                  Přihlásit se do kurzu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
