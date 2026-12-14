import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { zpracujTerminy, type Termin } from "@/components/teorie/lekce";
import { kontakt, teorie } from "@/data/site";

export const metadata: Metadata = { title: "Návrhy: teorie", robots: { index: false, follow: false } };

/** Termíny z podkladu autoškoly (prosinec 2026), ve tvaru, v jakém je vrátí Google tabulka */
const ukazka = `Datum,Téma,Čas
16.12.2026,1,
20.12.2026,2,
23.12.2026 ??,3,`;
const terminy = zpracujTerminy(ukazka, "2026-12-14");

const DNY = ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"];
const DNY_KRATCE = ["Ne", "Po", "Út", "St", "Čt", "Pá", "So"];
const MESICE = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];
const MESICE_1 = ["Leden", "Únor", "Březen", "Duben", "Květen", "Červen", "Červenec", "Srpen", "Září", "Říjen", "Listopad", "Prosinec"];
const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

function rozloz(iso: string) {
  const [r, m, d] = iso.split("-").map(Number);
  const den = new Date(Date.UTC(r, m - 1, d)).getUTCDay();
  return { r, m, d, den: DNY[den], denKratce: DNY_KRATCE[den] };
}
const tema = (t: Termin["tema"]) => (t === "PP" ? null : teorie.temata[t - 1]);
const nazev = (t: Termin["tema"]) => tema(t)?.nazev ?? teorie.prvniPomoc;
const cas = (t: Termin) => t.cas || teorie.cas;
const nejblizsi = (cislo: number) => terminy.find((t) => t.tema === cislo);

function Nepotvrzeno() {
  return (
    <span className="skew-shape inline-block bg-volt px-3 py-0.5 font-display text-[0.7rem] font-bold uppercase tracking-wider text-ink">
      Termín upřesníme
    </span>
  );
}

function Hero() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:pt-40">
        <p className="skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">Skupina B · Dálkové studium</p>
        <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.02] sm:text-7xl">
          Teoretická <span className="text-volt">výuka.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{teorie.cyklus}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {[`Vždy od ${teorie.cas}`, "6 konzultací", "9 vyučovacích hodin"].map((s) => (
            <span key={s} className="skew-shape bg-white/10 px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wide">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** V1: svislá silnice, každý termín je zastávka s celým popisem tématu */
function V1() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading kicker="Nejbližší termíny" title="Kdy a co se probírá" />
        <ol className="relative mt-12 space-y-6">
          <span aria-hidden className="absolute bottom-0 left-[1.125rem] top-0 w-8 bg-[#2b2624] sm:left-7">
            <span className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
          </span>
          {terminy.map((t) => {
            const { d, m, den } = rozloz(t.datum);
            const tm = tema(t.tema);
            return (
              <li key={t.datum} className="relative flex items-start gap-5 sm:gap-8">
                <span className="relative mt-2 block h-16 w-[4.25rem] shrink-0 sm:h-18 sm:w-22">
                  <span className="absolute inset-0 bg-cream [clip-path:polygon(1.25rem_0,100%_0,calc(100%-1.25rem)_100%,0_100%)]" />
                  <span className="absolute inset-1 flex flex-col items-center justify-center bg-signal font-display leading-none text-white [clip-path:polygon(1.1rem_0,100%_0,calc(100%-1.1rem)_100%,0_100%)]">
                    <span className="text-xl font-bold sm:text-2xl">{d}.</span>
                    <span className="mt-1 text-xs font-bold text-white/80">{m}.</span>
                  </span>
                </span>
                <div className="roh-sm flex-1 border-l-[6px] border-signal bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="stitek text-xs text-signal">
                      {den} · {cas(t)}
                    </p>
                    {!t.potvrzeno && <Nepotvrzeno />}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                    {tm && <span className="text-signal">{tm.cislo}. </span>}
                    {nazev(t.tema)}
                  </h3>
                  {tm && (
                    <>
                      <p className="mt-2 leading-relaxed text-ink/70">{tm.popis}</p>
                      <p className="mt-4 border-l-4 border-volt bg-cream px-4 py-2 text-sm text-ink/80">
                        <span className="font-bold">Samostudium:</span> {tm.samostudium}
                      </p>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** V2: kalendář měsíce s vyznačenými dny výuky a seznam témat vedle */
function V2() {
  const mesice = [...new Set(terminy.map((t) => t.datum.slice(0, 7)))];
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading kicker="Kalendář" title="Rozvrh teorie" text={`Výuka probíhá vždy od ${teorie.cas}.`} />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          {mesice.map((mes) => {
            const [r, m] = mes.split("-").map(Number);
            const prvni = (new Date(Date.UTC(r, m - 1, 1)).getUTCDay() + 6) % 7;
            const pocet = new Date(Date.UTC(r, m, 0)).getUTCDate();
            const bunky = [...Array(prvni).fill(null), ...Array.from({ length: pocet }, (_, i) => i + 1)];
            return (
              <div key={mes} className="roh bg-ink p-6 text-white sm:p-8">
                <p className="font-display text-2xl font-bold">
                  {MESICE_1[m - 1]} <span className="text-white/40">{r}</span>
                </p>
                <div className="mt-6 grid grid-cols-7 gap-1.5 text-center">
                  {["Po", "Út", "St", "Čt", "Pá", "So", "Ne"].map((d) => (
                    <span key={d} className="stitek pb-2 text-[0.65rem] text-white/40">
                      {d}
                    </span>
                  ))}
                  {bunky.map((d, i) => {
                    const t = d && terminy.find((x) => x.datum === `${mes}-${String(d).padStart(2, "0")}`);
                    return (
                      <span
                        key={i}
                        className={`flex aspect-square flex-col items-center justify-center font-display text-sm font-bold ${
                          !d ? "" : t ? (t.potvrzeno ? "skew-shape bg-signal" : "skew-shape bg-volt text-ink") : "bg-white/5 text-white/60"
                        }`}
                      >
                        {d}
                        {t && <span className="text-[0.6rem] opacity-80">{t.tema === "PP" ? "PP" : `téma ${t.tema}`}</span>}
                      </span>
                    );
                  })}
                </div>
                <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/60">
                  <span className="flex items-center gap-2">
                    <span className="skew-shape h-3 w-4 bg-signal" /> Výuka
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="skew-shape h-3 w-4 bg-volt" /> Termín upřesníme
                  </span>
                </div>
              </div>
            );
          })}
          <ul className="space-y-3">
            {terminy.map((t) => {
              const { d, m, denKratce } = rozloz(t.datum);
              return (
                <li key={t.datum} className="roh-sm flex items-center gap-5 border-l-[6px] border-signal bg-cream px-5 py-4">
                  <span className="w-24 shrink-0 whitespace-nowrap font-display text-lg font-bold">
                    {denKratce} {d}. {m}.
                  </span>
                  <span className="font-semibold">{nazev(t.tema)}</span>
                  {!t.potvrzeno && (
                    <span className="ml-auto">
                      <Nepotvrzeno />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** V3: šest témat jako karty, u každého nejbližší termín */
function V3() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading dark kicker="Plán kurzu" title="Šest témat, šest konzultací" text={teorie.shrnuti} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teorie.temata.map((tm) => {
            const t = nejblizsi(tm.cislo);
            const r = t && rozloz(t.datum);
            return (
              <article key={tm.cislo} className="roh flex flex-col border-t-4 border-volt bg-white p-6 text-ink sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="skew-shape flex h-10 w-12 items-center justify-center bg-signal font-display text-lg font-bold text-white">{tm.cislo}</span>
                  <h3 className="font-display text-lg font-bold leading-tight">{tm.nazev}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">{tm.popis}</p>
                <div className="mt-auto pt-6">
                  {t && r ? (
                    <div className="flex flex-wrap items-center gap-3 bg-cream px-4 py-3">
                      <span className="stitek text-xs text-signal">Nejbližší termín</span>
                      <span className="font-display font-bold">
                        {r.denKratce} {r.d}. {MESICE[r.m - 1]}
                      </span>
                      {!t.potvrzeno && <Nepotvrzeno />}
                    </div>
                  ) : (
                    <p className="bg-cream px-4 py-3 text-sm text-ink/60">Termín zatím není vypsaný</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** V4: vodorovná silnice se šesti zastávkami jako v sekci Průběh, pod ní termíny */
function V4() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading kicker="Cesta teorií" title="Šest zastávek k testům" text={`Každá konzultace od ${teorie.cas}.`} />
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-9 hidden h-12 -translate-y-1/2 bg-[#2b2624] lg:block">
            <div className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
          </div>
          <ol className="relative grid gap-8 lg:grid-cols-6 lg:gap-4">
            {teorie.temata.map((tm) => {
              const t = nejblizsi(tm.cislo);
              const r = t && rozloz(t.datum);
              return (
                <li key={tm.cislo} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                  <span className="relative block h-18 w-22 shrink-0">
                    <span className="absolute inset-0 bg-white [clip-path:polygon(1.25rem_0,100%_0,calc(100%-1.25rem)_100%,0_100%)]" />
                    <span
                      className={`absolute inset-1 flex items-center justify-center font-display text-3xl font-bold [clip-path:polygon(1.1rem_0,100%_0,calc(100%-1.1rem)_100%,0_100%)] ${
                        t ? "bg-signal text-white" : "bg-cream text-ink/30"
                      }`}
                    >
                      {tm.cislo}
                    </span>
                  </span>
                  <div className="lg:mt-5">
                    <h3 className="font-display text-base font-bold leading-snug">{tm.nazev}</h3>
                    <p className={`mt-2 font-display text-sm font-bold ${t ? "text-signal" : "text-ink/40"}`}>
                      {r ? `${r.denKratce} ${r.d}. ${r.m}.` : "Termín zatím není"}
                    </p>
                    {t && !t.potvrzeno && (
                      <span className="mt-2 inline-block">
                        <Nepotvrzeno />
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mt-14 divide-y divide-ink/10 border-l-[6px] border-signal bg-cream px-6 sm:px-10">
          {teorie.temata.map((tm) => (
            <details key={tm.cislo} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold sm:text-lg">
                {tm.cislo}. {tm.nazev}
                <span className="skew-shape flex h-9 w-11 shrink-0 items-center justify-center bg-white font-display text-xl font-bold text-signal transition group-open:bg-signal group-open:text-white">
                  <span className="transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink/70 sm:pr-16">{tm.popis}</p>
              <p className="mt-3 text-sm text-ink/80 sm:pr-16">
                <span className="font-bold text-signal">Samostudium:</span> {tm.samostudium}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** V5: přehledný rozvrh jako tabulka, vedle tmavý box s časem a první pomocí, pod tím témata */
function V5() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeading kicker="Rozvrh" title="Termíny konzultací" />
        <div className="mt-10 grid lg:grid-cols-[1.6fr_1fr]">
          <div className="border-l-[6px] border-signal bg-white">
            <div className="hidden grid-cols-[9rem_7rem_1fr] gap-4 border-b border-ink/10 px-8 py-4 sm:grid">
              {["Datum", "Čas", "Téma"].map((h) => (
                <span key={h} className="stitek text-xs text-ink/50">
                  {h}
                </span>
              ))}
            </div>
            {terminy.map((t) => {
              const { d, m, r, den } = rozloz(t.datum);
              return (
                <div key={t.datum} className="grid gap-1 border-b border-ink/10 px-6 py-5 last:border-0 sm:grid-cols-[9rem_7rem_1fr] sm:items-center sm:gap-4 sm:px-8">
                  <div>
                    <p className="font-display text-xl font-bold">
                      {d}. {m}. {r}
                    </p>
                    <p className="text-sm text-ink/60">{den}</p>
                  </div>
                  <p className="font-display font-bold text-signal">{(t.cas || teorie.cas).replace(" do ", " až ")}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold">
                      {t.tema !== "PP" && `${t.tema}. `}
                      {nazev(t.tema)}
                    </p>
                    {!t.potvrzeno && <Nepotvrzeno />}
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="roh relative flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-10">
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <p className="stitek relative text-volt">Výuka teorie</p>
            <p className="relative mt-3 font-display text-3xl font-bold">Vždy od {teorie.cas}</p>
            <p className="relative mt-4 leading-relaxed text-white/75">{teorie.cyklus}</p>
            <div className="relative mt-6 border-l-4 border-volt bg-white/5 px-4 py-3">
              <p className="font-semibold">{teorie.prvniPomoc}</p>
              <p className="text-sm text-white/60">Termín upřesníme</p>
            </div>
            <a href={tel} className="btn btn-volt relative mt-8 self-start">
              {kontakt.telefon}
            </a>
          </aside>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {teorie.temata.map((tm) => (
            <div key={tm.cislo} className="roh-sm bg-white p-6">
              <p className="font-display text-lg font-bold">
                <span className="text-signal">{tm.cislo}.</span> {tm.nazev}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{tm.popis}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const varianty: [string, string, ReactNode][] = [
  ["1", "Svislá silnice s celým popisem tématu u každého termínu", <V1 key="1" />],
  ["2", "Kalendář měsíce a seznam termínů", <V2 key="2" />],
  ["3", "Šest karet témat, u každé nejbližší termín", <V3 key="3" />],
  ["4", "Vodorovná silnice se šesti tématy a rozbalovací popisy", <V4 key="4" />],
  ["5", "Rozvrh jako tabulka, tmavý box s časem a první pomocí", <V5 key="5" />],
];

export default function NavrhyTeorie() {
  return (
    <>
      <Hero />
      {varianty.map(([id, popis, obsah]) => (
        <div key={id} id={`varianta-${id}`}>
          <div className="bg-volt px-5 py-3 font-display font-bold text-ink">
            Varianta {id}: {popis}
          </div>
          {obsah}
        </div>
      ))}
    </>
  );
}
