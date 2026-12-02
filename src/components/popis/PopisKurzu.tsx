"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { doplnky, kurzy, popisyKurzu } from "@/data/site";
import { SectionHeading } from "../SectionHeading";

/** Cena a základní údaje ke kurzu (automat je příplatek, proto se bere z doplňků) */
function info(id: string) {
  const k = kurzy.find((x) => x.id === id);
  if (k) return { cena: k.cena, jednotka: k.jednotka, frekvence: k.frekvence, vek: k.vek };
  if (id === "automat") {
    const d = doplnky.flatMap((g) => g.polozky).find((x) => x.nazev.includes("automatickou"));
    return { cena: d ? `+${d.cena}` : undefined, jednotka: "ke kurzu", frekvence: undefined, vek: undefined };
  }
  return { cena: undefined, jednotka: undefined, frekvence: undefined, vek: undefined };
}

/**
 * Sekce „Co vás v kurzu čeká“: zkosené záložky, bílý panel a tmavý blok „V kostce“.
 * Odkaz ve tvaru #popis-<id> (např. z ceníku) otevře příslušnou záložku.
 */
export function PopisKurzu() {
  const [id, setId] = useState(popisyKurzu[0].id);

  useEffect(() => {
    const zHashe = () => {
      const m = window.location.hash.match(/^#popis-(.+)$/);
      if (!m) return;
      const cil = popisyKurzu.find((p) => p.id === m[1]) ?? popisyKurzu[0];
      setId(cil.id);
      document.getElementById("popis-kurzu")?.scrollIntoView({ behavior: "smooth" });
    };
    zHashe();
    window.addEventListener("hashchange", zHashe);
    return () => window.removeEventListener("hashchange", zHashe);
  }, []);

  const p = popisyKurzu.find((x) => x.id === id) ?? popisyKurzu[0];
  const i = info(p.id);
  const radky = [i.vek && ["Věk", i.vek], i.frekvence && ["Jízdy", i.frekvence]].filter(Boolean) as [string, string][];

  return (
    <section id="popis-kurzu" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          kicker="Popis kurzů"
          title="Co vás v kurzu čeká"
          text="Podmínky, rozsah výcviku a co všechno budete smět řídit."
        />
        <div role="tablist" aria-label="Kurzy" className="-mx-5 mt-10 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {popisyKurzu.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === id}
              aria-controls="popis-panel"
              onClick={() => setId(x.id)}
              className={`skew-shape shrink-0 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide transition ${
                x.id === id ? "bg-signal text-white" : "bg-white text-ink/70 hover:bg-ink hover:text-white"
              }`}
            >
              {x.zalozka}
            </button>
          ))}
        </div>
        <div
          id="popis-panel"
          role="tabpanel"
          className="mt-4 grid bg-white [clip-path:polygon(0_0,calc(100%-2.5rem)_0,100%_2.5rem,100%_100%,0_100%)] lg:grid-cols-[1.6fr_1fr]"
        >
          <div className="border-l-[6px] border-signal p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{p.nadpis}</h3>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/75">
              {p.odstavce.map((o) => (
                <p key={o}>{o}</p>
              ))}
            </div>
            {p.body && (
              <ul className="mt-6 space-y-2.5">
                {p.body.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1.5 h-3 w-4 shrink-0 -skew-x-[20deg] bg-signal" />
                    <span className="font-medium">{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <aside className="relative flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-10">
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <p className="relative font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">V kostce</p>
            {radky.length > 0 && (
              <dl className="relative mt-6 space-y-4">
                {radky.map(([k, v]) => (
                  <div key={k} className="border-b border-white/10 pb-3">
                    <dt className="text-xs uppercase tracking-widest text-white/50">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {i.cena && (
              <p className="relative mt-6">
                <span className="font-display text-4xl font-bold text-volt">{i.cena}</span>
                {i.jednotka && <span className="ml-2 text-white/60">{i.jednotka}</span>}
              </p>
            )}
            <Link
              href="/prihlasit-se"
              className="skew-shape relative mt-8 bg-volt py-3.5 text-center font-display font-bold uppercase tracking-wide text-ink transition hover:bg-volt-bright lg:mt-auto"
            >
              Přihlásit se do kurzu
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
