"use client";

import { useState } from "react";
import { dotazy, kontakt, temataDotazu, type TemaDotazu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

/** Sekce „Časté dotazy“: zkosené záložky podle témat, rozbalovací otázky a tmavý box s telefonem */
export function Dotazy() {
  const [tema, setTema] = useState<TemaDotazu>(temataDotazu[0].id);
  const vyber = dotazy.filter((d) => d.tema === tema);
  return (
    <section id="caste-dotazy" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker="Časté dotazy" title="Na co se nás ptáte" text="Vyberte téma a najděte odpověď." />
        <div role="tablist" aria-label="Témata" className="-mx-5 mt-10 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {temataDotazu.map((t) => {
            const pocet = dotazy.filter((d) => d.tema === t.id).length;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={t.id === tema}
                aria-controls="dotazy-panel"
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
          <div key={tema} id="dotazy-panel" role="tabpanel" className="divide-y divide-ink/10 border-l-[6px] border-signal bg-white px-6 sm:px-10">
            {vyber.map((d, n) => (
              <details key={d.otazka} open={n === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold sm:text-lg">
                  {d.otazka}
                  <span className="skew-shape flex h-9 w-11 shrink-0 items-center justify-center bg-cream font-display text-xl font-bold text-signal transition group-open:bg-signal group-open:text-white">
                    <span className="transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 pr-16 leading-relaxed text-ink/70">{d.odpoved}</p>
              </details>
            ))}
          </div>
          <aside className="relative flex flex-col overflow-hidden bg-ink p-8 text-white [clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)] sm:p-10">
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <p className="relative font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">Nenašli jste odpověď?</p>
            <p className="relative mt-4 text-lg leading-relaxed text-white/75">
              Zavolejte nám. Rádi vám vše vysvětlíme a poradíme, jaký kurz se pro vás hodí.
            </p>
            <a
              href={tel}
              className="skew-shape relative mt-8 inline-block self-start bg-volt px-7 py-3.5 font-display font-bold uppercase tracking-wide text-ink transition hover:bg-volt-bright lg:mt-auto"
            >
              {kontakt.telefon}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
