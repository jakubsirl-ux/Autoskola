"use client";

import { useEffect, useState } from "react";
import { popisyKurzu } from "@/data/site";

// Odkaz ve tvaru #popis-<id> (např. z ceníku) otevře příslušnou záložku.
export function CourseTabs() {
  const [active, setActive] = useState(popisyKurzu[0].id);

  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#popis-(.+)$/);
      if (!m) return;
      const target = popisyKurzu.find((p) => p.id === m[1]) ?? popisyKurzu[0];
      setActive(target.id);
      document.getElementById("popis-kurzu")?.scrollIntoView({ behavior: "smooth" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const kurz = popisyKurzu.find((p) => p.id === active) ?? popisyKurzu[0];

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[16rem_1fr]">
      <div
        role="tablist"
        aria-label="Kurzy"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {popisyKurzu.map((p) => {
          const isActive = p.id === active;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={isActive}
              aria-controls="popis-panel"
              onClick={() => setActive(p.id)}
              className={`shrink-0 rounded-xl px-5 py-3 text-left font-semibold transition ${
                isActive
                  ? "bg-ink text-white shadow-lg"
                  : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-ink hover:ring-ink/30"
              }`}
            >
              <span className="flex items-center justify-between gap-3">
                {p.zalozka}
                <span
                  className={`hidden h-2 w-2 rounded-full lg:block ${isActive ? "bg-volt" : "bg-transparent"}`}
                />
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="popis-panel"
        role="tabpanel"
        className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-10"
      >
        <h3 className="font-display text-2xl font-bold sm:text-3xl">{kurz.nadpis}</h3>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/75">
          {kurz.odstavce.map((o) => (
            <p key={o}>{o}</p>
          ))}
        </div>
        {kurz.body && (
          <ul className="mt-6 space-y-3">
            {kurz.body.map((b) => (
              <li key={b} className="flex gap-3">
                <span className="mt-1.5 h-3 w-3 shrink-0 -skew-x-12 bg-volt" />
                <span className="font-medium">{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
