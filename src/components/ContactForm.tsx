"use client";

import { useState } from "react";
import { kontakt, kurzy } from "@/data/site";

/**
 * Kontaktní formulář. „karta“ = vlastní bílý box se zkoseným rohem,
 * „vlozeny“ = bez boxu, do panelu, který už má pozadí (vstupní pole jsou bílá).
 * Formulář zatím nikam neodesílá. Napojení na e-mail doplníme, až bude znám cílový e-mail.
 */
export function ContactForm({ defaultKurz = "", vzhled = "vlozeny" }: { defaultKurz?: string; vzhled?: "karta" | "vlozeny" }) {
  const [sent, setSent] = useState(false);
  const karta = vzhled === "karta";
  const obal = karta ? "roh bg-white text-ink shadow-sm" : "";
  const field = `w-full border-b-2 border-ink/15 px-4 py-3 text-ink outline-none transition placeholder:text-ink/40 focus:border-signal ${
    karta ? "bg-cream" : "bg-white"
  }`;

  if (sent) {
    return (
      <div className={`p-8 sm:p-10 ${obal}`}>
        <p className="font-display text-2xl font-bold">Děkujeme!</p>
        <p className="mt-3 text-ink/70">
          Formulář je zatím ve zkušebním provozu a zprávy ještě neodcházejí. Ozvěte se nám prosím telefonicky na{" "}
          <a className="font-semibold text-signal" href={`tel:${kontakt.telefon.replace(/\s/g, "")}`}>
            {kontakt.telefon}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      className={`grid gap-4 p-6 sm:grid-cols-2 sm:p-10 ${obal}`}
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
      <button type="submit" className="btn btn-signal sm:col-span-2 sm:justify-self-start">
        Odeslat zprávu
      </button>
    </form>
  );
}
