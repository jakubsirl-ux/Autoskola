"use client";

import { useActionState } from "react";
import { odeslatZpravu, type StavFormulare } from "@/app/actions/kontakt";
import { kontakt, kurzy } from "@/data/site";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

function Telefon() {
  return (
    <a className="font-semibold text-signal" href={tel}>
      {kontakt.telefon}
    </a>
  );
}

/**
 * Kontaktní formulář. „karta“ = vlastní bílý box se zkoseným rohem,
 * „vlozeny“ = bez boxu, do panelu, který už má pozadí (vstupní pole jsou bílá).
 * Odesílá přes Server Action odeslatZpravu (e-mail přes Resend).
 */
export function ContactForm({
  defaultKurz = "",
  vzhled = "vlozeny",
  vyplnit = false,
}: {
  defaultKurz?: string;
  vzhled?: "karta" | "vlozeny";
  /** roztáhnout formulář na výšku rodiče; pole Zpráva vyplní volné místo */
  vyplnit?: boolean;
}) {
  const [stav, odeslat, odesilam] = useActionState<StavFormulare, FormData>(odeslatZpravu, { stav: "nic" });
  const karta = vzhled === "karta";
  const obal = karta ? "roh bg-white text-ink shadow-sm" : "";
  const field = `w-full border-b-2 border-ink/15 px-4 py-3 text-ink outline-none transition placeholder:text-ink/40 focus:border-signal ${
    karta ? "bg-cream" : "bg-white"
  }`;

  const h = stav.hodnoty ?? {};

  if (stav.stav === "odeslano" || stav.stav === "zkusebni") {
    return (
      <div className={`p-8 sm:p-10 ${obal} ${vyplnit ? "h-full w-full" : ""}`} role="status">
        <p className="font-display text-2xl font-bold">Děkujeme!</p>
        {stav.stav === "odeslano" ? (
          <p className="mt-3 text-ink/70">
            Zprávu jsme dostali a brzy se vám ozveme. Když spěcháte, zavolejte na <Telefon />.
          </p>
        ) : (
          <p className="mt-3 text-ink/70">
            Formulář je zatím ve zkušebním provozu a zprávy ještě neodcházejí. Ozvěte se nám prosím telefonicky na{" "}
            <Telefon />.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      action={odeslat}
      className={`relative grid gap-4 p-6 sm:grid-cols-2 sm:p-10 ${obal} ${vyplnit ? "h-full w-full sm:grid-rows-[auto_auto_auto_1fr]" : ""}`}
    >
      {/* past na roboty: lidé pole nevidí, roboti ho vyplní */}
      <input
        type="text"
        name="web"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <label className="grid gap-1.5 text-sm font-semibold">
        Jméno a příjmení *
        <input name="jmeno" defaultValue={h.jmeno} required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Telefon
        <input name="telefon" defaultValue={h.telefon} type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        E-mail *
        <input name="email" defaultValue={h.email} type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
        Mám zájem o
        <select name="kurz" defaultValue={h.kurz ?? defaultKurz} className={field}>
          <option value="">Zatím nevím, poraďte mi</option>
          {kurzy.map((k) => (
            <option key={k.id} value={k.id}>
              {k.nazev}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
        Zpráva
        <textarea
          name="zprava"
          defaultValue={h.zprava}
          rows={4}
          className={`${field} ${vyplnit ? "flex-1 resize-none" : ""}`}
          placeholder="Na co se chcete zeptat?"
        />
      </label>
      {stav.stav === "chyba" && (
        <p role="alert" className="border-l-4 border-signal bg-signal/10 px-4 py-3 text-sm font-semibold text-ink sm:col-span-2">
          {stav.chyba} Zkuste to prosím znovu, nebo zavolejte na <Telefon />.
        </p>
      )}
      <button
        type="submit"
        disabled={odesilam}
        className="btn btn-signal disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
      >
        {odesilam ? "Odesílám…" : "Odeslat zprávu"}
      </button>
    </form>
  );
}
