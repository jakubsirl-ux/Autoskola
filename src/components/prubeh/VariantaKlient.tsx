"use client";

import Link from "next/link";
import { useState } from "react";
import { prubeh } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Ikona } from "./Ikona";

/* P5 – interaktivní průvodce: kroky vlevo, detail vpravo, šipky dál/zpět */
export function P5() {
  const [i, setI] = useState(0);
  const k = prubeh[i];
  const posledni = i === prubeh.length - 1;
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          dark
          kicker="Jak kurzy probíhají"
          title="Pět kroků k řidičáku"
          text="Proklikejte si, co vás čeká – od přihlášky až po řidičák v kapse."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
          <ol className="space-y-2">
            {prubeh.map((x, j) => {
              const on = j === i;
              const hotovo = j < i;
              return (
                <li key={x.titulek}>
                  <button
                    type="button"
                    onClick={() => setI(j)}
                    aria-current={on ? "step" : undefined}
                    className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition ${
                      on ? "bg-signal shadow-lg shadow-signal/30" : "bg-ink-soft ring-1 ring-white/10 hover:ring-white/30"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display font-bold ${
                        on ? "bg-volt text-ink" : hotovo ? "bg-volt/20 text-volt" : "bg-white/10 text-white/60"
                      }`}
                    >
                      {hotovo ? "✓" : j + 1}
                    </span>
                    <span className="font-semibold">{x.titulek}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div
            key={i}
            className="relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-signal to-signal-dark p-8 sm:p-12"
          >
            <span className="pointer-events-none absolute -bottom-20 right-2 font-display text-[16rem] font-bold leading-none text-black/10">
              {i + 1}
            </span>
            <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-volt text-ink">
              <Ikona typ={k.ikona} className="h-10 w-10" />
            </span>
            <p className="relative mt-8 text-sm font-bold uppercase tracking-[0.2em] text-white/70">
              Krok {i + 1} z {prubeh.length}
            </p>
            <h3 className="relative mt-2 font-display text-3xl font-bold sm:text-4xl">{k.titulek}</h3>
            <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-white/85">{k.text}</p>
            <div className="relative mt-8 flex gap-1.5">
              {prubeh.map((_, j) => (
                <span key={j} className={`h-2 flex-1 -skew-x-12 ${j <= i ? "bg-volt" : "bg-black/20"}`} />
              ))}
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setI((x) => Math.max(0, x - 1))}
                disabled={i === 0}
                className="skew-shape bg-black/25 px-6 py-3 font-bold transition hover:bg-black/40 disabled:opacity-40"
              >
                ← Zpět
              </button>
              {posledni ? (
                <Link href="/prihlasit-se" className="skew-shape bg-volt px-6 py-3 font-bold text-ink hover:bg-volt-bright">
                  Chci začít – přihlásit se
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setI((x) => Math.min(prubeh.length - 1, x + 1))}
                  className="skew-shape bg-volt px-6 py-3 font-bold text-ink transition hover:bg-volt-bright"
                >
                  Další krok →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
