"use client";

import { useState } from "react";
import { kontakt, kurzy } from "@/data/site";

const pole = (tmavy: boolean) =>
  `w-full border-b-2 px-4 py-3 outline-none transition ${
    tmavy
      ? "border-white/20 bg-white/[0.06] text-white placeholder:text-white/35 focus:border-volt [&>option]:text-ink"
      : "border-ink/15 bg-cream text-ink placeholder:text-ink/40 focus:border-signal"
  }`;
const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";

// Formulář zatím nikam neodesílá. Napojení na e-mail doplníme, až bude znám cílový e-mail.
export function ContactForm({ defaultKurz = "", tmavy = false }: { defaultKurz?: string; tmavy?: boolean }) {
  const [sent, setSent] = useState(false);
  const field = pole(tmavy);
  const obal = tmavy ? "bg-white/[0.04] text-white" : "bg-white text-ink shadow-sm";

  if (sent) {
    return (
      <div className={`border-l-[6px] border-volt p-8 ${obal} ${roh}`}>
        <p className="font-display text-2xl font-bold">Děkujeme!</p>
        <p className={`mt-3 ${tmavy ? "text-white/70" : "text-ink/70"}`}>
          Formulář je zatím ve zkušebním provozu a zprávy ještě neodcházejí. Ozvěte se nám prosím
          telefonicky na{" "}
          <a className={`font-semibold ${tmavy ? "text-volt" : "text-signal"}`} href={`tel:${kontakt.telefon.replace(/\s/g, "")}`}>
            {kontakt.telefon}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className={`grid gap-4 p-6 sm:grid-cols-2 sm:p-8 ${obal} ${roh}`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="grid gap-1.5 text-sm font-semibold">
        Jméno a příjmení *
        <input name="jmeno" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Telefon
        <input name="telefon" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        E-mail *
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        Mám zájem o
        <select name="kurz" defaultValue={defaultKurz} className={field}>
          <option value="">Zatím nevím, poraďte mi</option>
          {kurzy.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nazev}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        Zpráva
        <textarea name="zprava" rows={4} className={field} placeholder="Na co se chcete zeptat?" />
      </label>
      <button
        type="submit"
        className={`skew-shape px-8 py-4 font-display font-bold uppercase tracking-wide transition sm:col-span-2 sm:justify-self-start ${tmavy ? "bg-volt text-ink hover:bg-volt-bright" : "bg-signal text-white hover:bg-signal-dark"}`}
      >
        Odeslat zprávu
      </button>
    </form>
  );
}
