"use client";

import { useState } from "react";
import { teorie } from "@/data/site";
import type { Termin } from "./lekce";

const DNY = ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"];
const MESICE = ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"];
const MESICE_2 = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];

export type VzhledKalendare = "seznam" | "detail" | "akordeon";

const klic = (r: number, m: number) => `${r}-${String(m).padStart(2, "0")}`;
const posun = (mes: string, o: number) => {
  const [r, m] = mes.split("-").map(Number);
  const d = new Date(Date.UTC(r, m - 1 + o, 1));
  return klic(d.getUTCFullYear(), d.getUTCMonth() + 1);
};
const info = (iso: string) => {
  const [r, m, d] = iso.split("-").map(Number);
  return { d, m, r, den: DNY[new Date(Date.UTC(r, m - 1, d)).getUTCDay()] };
};
const tema = (t: Termin) => (t.tema === "PP" ? null : teorie.temata[t.tema - 1]);
const nazev = (t: Termin) => tema(t)?.nazev ?? teorie.prvniPomoc;
const cas = (t: Termin) => (t.cas || teorie.cas).replace(" do ", " až ");

function Nepotvrzeno() {
  return (
    <span className="skew-shape inline-block bg-volt px-3 py-0.5 font-display text-[0.7rem] font-bold uppercase tracking-wider text-ink">
      Termín upřesníme
    </span>
  );
}

function Sipka({ vlevo = false }: { vlevo?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d={vlevo ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="square" />
    </svg>
  );
}

/** Popis tématu: název, čas, popis a samostudium */
function PopisLekce({ t, velky = false }: { t: Termin; velky?: boolean }) {
  const tm = tema(t);
  const { d, m, den } = info(t.datum);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <p className="stitek text-xs text-signal">
          {den} {d}. {MESICE_2[m - 1]} · {cas(t)}
        </p>
        {!t.potvrzeno && <Nepotvrzeno />}
      </div>
      <h3 className={`mt-2 font-display font-bold ${velky ? "text-2xl sm:text-3xl" : "text-xl"}`}>
        {tm && <span className="text-signal">{tm.cislo}. </span>}
        {nazev(t)}
      </h3>
      {tm && (
        <>
          <p className="mt-3 leading-relaxed text-ink/70">{tm.popis}</p>
          <p className="mt-4 border-l-4 border-volt bg-cream px-4 py-2 text-sm text-ink/80">
            <span className="font-bold">Samostudium:</span> {tm.samostudium}
          </p>
        </>
      )}
    </div>
  );
}

/**
 * Kalendář teorie s přepínáním měsíců. Vpravo popisy lekcí vybraného měsíce.
 * vzhled: „seznam“ = všechny lekce měsíce pod sebou, „detail“ = jedna vybraná lekce (klik na den),
 * „akordeon“ = rozbalovací lekce a měsíce jako záložky.
 */
export function KalendarTeorie({ terminy, dnes, vzhled }: { terminy: Termin[]; dnes: string; vzhled: VzhledKalendare }) {
  const prvniMes = dnes.slice(0, 7);
  const posledni = terminy.at(-1)?.datum.slice(0, 7) ?? prvniMes;
  const mesice: string[] = [];
  for (let mes = prvniMes; mes <= posledni || mesice.length < 3; mes = posun(mes, 1)) mesice.push(mes);

  const [mes, setMes] = useState(prvniMes);
  const vMesici = terminy.filter((t) => t.datum.startsWith(mes));
  const [vybrany, setVybrany] = useState<string | undefined>(terminy[0]?.datum);
  const detail = vMesici.find((t) => t.datum === vybrany) ?? vMesici[0];
  const i = mesice.indexOf(mes);
  const [r, m] = mes.split("-").map(Number);

  const prvniDen = (new Date(Date.UTC(r, m - 1, 1)).getUTCDay() + 6) % 7;
  const pocet = new Date(Date.UTC(r, m, 0)).getUTCDate();
  const bunky = [...Array(prvniDen).fill(null), ...Array.from({ length: pocet }, (_, n) => n + 1)];

  const kalendar = (
    <div className="roh bg-ink p-5 text-white sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setMes(mesice[i - 1])}
          disabled={i <= 0}
          aria-label="Předchozí měsíc"
          className="skew-shape flex h-10 w-12 items-center justify-center bg-white/10 transition hover:bg-volt hover:text-ink disabled:pointer-events-none disabled:opacity-25"
        >
          <Sipka vlevo />
        </button>
        <p className="font-display text-xl font-bold sm:text-2xl" aria-live="polite">
          {MESICE[m - 1]} <span className="text-white/40">{r}</span>
        </p>
        <button
          type="button"
          onClick={() => setMes(mesice[i + 1])}
          disabled={i >= mesice.length - 1}
          aria-label="Další měsíc"
          className="skew-shape flex h-10 w-12 items-center justify-center bg-white/10 transition hover:bg-volt hover:text-ink disabled:pointer-events-none disabled:opacity-25"
        >
          <Sipka />
        </button>
      </div>
      <div className="mt-6 grid grid-cols-7 gap-1 text-center sm:gap-1.5">
        {["Po", "Út", "St", "Čt", "Pá", "So", "Ne"].map((d) => (
          <span key={d} className="stitek pb-2 text-[0.65rem] tracking-[0.15em] text-white/40">
            {d}
          </span>
        ))}
        {bunky.map((d, n) => {
          if (!d) return <span key={n} />;
          const iso = `${mes}-${String(d).padStart(2, "0")}`;
          const t = terminy.find((x) => x.datum === iso);
          const minule = iso < dnes;
          if (!t)
            return (
              <span
                key={n}
                className={`flex aspect-square items-center justify-center font-display text-sm font-bold ${
                  minule ? "text-white/20" : "bg-white/5 text-white/60"
                } ${iso === dnes ? "ring-2 ring-inset ring-white/40" : ""}`}
              >
                {d}
              </span>
            );
          const aktivni = vzhled === "detail" && detail?.datum === iso;
          return (
            <button
              key={n}
              type="button"
              onClick={() => {
                setVybrany(iso);
                if (vzhled !== "detail") document.getElementById(`lekce-${iso}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }}
              aria-label={`${d}. ${MESICE_2[m - 1]}: ${nazev(t)}`}
              className={`skew-shape flex aspect-square flex-col items-center justify-center font-display text-sm font-bold transition ${
                aktivni ? "bg-white text-signal" : t.potvrzeno ? "bg-signal text-white hover:brightness-110" : "bg-volt text-ink hover:brightness-110"
              }`}
            >
              {d}
              <span className="text-[0.6rem] opacity-80">{t.tema === "PP" ? "PP" : `téma ${t.tema}`}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
        <span className="flex items-center gap-2">
          <span className="skew-shape h-3 w-4 bg-signal" /> Výuka
        </span>
        <span className="flex items-center gap-2">
          <span className="skew-shape h-3 w-4 bg-volt" /> Termín upřesníme
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 ring-2 ring-inset ring-white/40" /> Dnes
        </span>
      </div>
      <p className="mt-6 border-t border-white/10 pt-5 text-sm text-white/75">
        Výuka probíhá vždy od <span className="font-display font-bold text-volt">{teorie.cas}</span>.
      </p>
    </div>
  );

  const prazdno = (
    <div className="roh-sm border-l-[6px] border-ink/20 bg-white p-8">
      <p className="font-display text-xl font-bold">V tomto měsíci zatím nejsou vypsané termíny</p>
      <p className="mt-2 text-ink/70">Zkuste jiný měsíc, nebo nám zavolejte a domluvíme se.</p>
    </div>
  );

  if (vzhled === "seznam")
    return (
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-24">{kalendar}</div>
        <div className="space-y-4">
          {vMesici.length
            ? vMesici.map((t) => (
                <article key={t.datum} id={`lekce-${t.datum}`} className="roh-sm scroll-mt-24 border-l-[6px] border-signal bg-white p-6 sm:p-8">
                  <PopisLekce t={t} />
                </article>
              ))
            : prazdno}
        </div>
      </div>
    );

  if (vzhled === "detail")
    return (
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          {kalendar}
          {vMesici.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {vMesici.map((t) => {
                const { d, m: mm } = info(t.datum);
                const aktivni = detail?.datum === t.datum;
                return (
                  <button
                    key={t.datum}
                    type="button"
                    onClick={() => setVybrany(t.datum)}
                    className={`skew-shape px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide transition ${
                      aktivni ? "bg-signal text-white" : "bg-white text-ink/70 hover:bg-ink hover:text-white"
                    }`}
                  >
                    {d}. {mm}.
                  </button>
                );
              })}
            </div>
          )}
        </div>
        {detail ? (
          <article key={detail.datum} className="roh border-l-[6px] border-signal bg-white p-8 sm:p-10">
            <PopisLekce t={detail} velky />
          </article>
        ) : (
          prazdno
        )}
      </div>
    );

  return (
    <div>
      <div role="tablist" aria-label="Měsíce" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        {mesice.map((x) => {
          const [rr, mm] = x.split("-").map(Number);
          const pocetLekci = terminy.filter((t) => t.datum.startsWith(x)).length;
          return (
            <button
              key={x}
              type="button"
              role="tab"
              aria-selected={x === mes}
              onClick={() => setMes(x)}
              className={`skew-shape flex shrink-0 items-center gap-2 px-6 py-3 font-display text-sm font-bold uppercase tracking-wide transition ${
                x === mes ? "bg-signal text-white" : "bg-white text-ink/70 hover:bg-ink hover:text-white"
              }`}
            >
              {MESICE[mm - 1]}
              {rr !== Number(prvniMes.slice(0, 4)) && ` ${rr}`}
              <span className={x === mes ? "text-white/60" : "text-ink/35"}>{pocetLekci}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        {kalendar}
        {vMesici.length ? (
          <div className="divide-y divide-ink/10 border-l-[6px] border-signal bg-white px-6 sm:px-8">
            {vMesici.map((t, n) => {
              const { d, m: mm, den } = info(t.datum);
              const tm = tema(t);
              return (
                <details key={t.datum} id={`lekce-${t.datum}`} open={n === 0 || t.datum === vybrany} className="group scroll-mt-24 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <span>
                      <span className="stitek block text-xs text-signal">
                        {den} {d}. {mm}. · {cas(t)}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold">
                        {tm && `${tm.cislo}. `}
                        {nazev(t)}
                      </span>
                      {!t.potvrzeno && (
                        <span className="mt-2 inline-block">
                          <Nepotvrzeno />
                        </span>
                      )}
                    </span>
                    <span className="skew-shape flex h-9 w-11 shrink-0 items-center justify-center bg-cream font-display text-xl font-bold text-signal transition group-open:bg-signal group-open:text-white">
                      <span className="transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  {tm && (
                    <>
                      <p className="mt-3 leading-relaxed text-ink/70 sm:pr-12">{tm.popis}</p>
                      <p className="mt-3 border-l-4 border-volt bg-cream px-4 py-2 text-sm text-ink/80 sm:mr-12">
                        <span className="font-bold">Samostudium:</span> {tm.samostudium}
                      </p>
                    </>
                  )}
                </details>
              );
            })}
          </div>
        ) : (
          prazdno
        )}
      </div>
    </div>
  );
}
