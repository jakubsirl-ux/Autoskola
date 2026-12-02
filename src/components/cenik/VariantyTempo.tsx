"use client";

import Link from "next/link";
import { useState } from "react";
import { kurzy, popisyKurzu, type Kurz } from "@/data/site";
import { LogoMark } from "../Logo";
import { SectionHeading } from "../SectionHeading";
import { Cena, DoplnkyRozbalovaci, DoplnkySkupinyAkordeon, kurzyB, kurzyDalsi } from "./shared";

const title = "Vyberte si kurz, který vám sedne";
const textTempo = "U skupiny B si vybíráte hlavně tempo – jak často chcete jezdit.";
const B = kurzyB(kurzy);
const DALSI = kurzyDalsi(kurzy);
const popisDalsiho = (k: Kurz) => k.obsah?.join(" · ") ?? k.pozn ?? k.kratce;

function TempoBary({ n, off = "bg-white/15", on = "bg-volt" }: { n: number; off?: string; on?: string }) {
  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className={`h-3 flex-1 -skew-x-12 ${i <= n ? on : off}`} />
      ))}
    </div>
  );
}

function Prihlasit({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/prihlasit-se"
      className={`skew-shape bg-volt py-3 text-center font-bold text-ink transition hover:bg-volt-bright ${className}`}
    >
      Přihlásit se
    </Link>
  );
}

/** Další kurzy jako tři dlaždice */
function DalsiDlazdice({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {DALSI.map((k) => (
        <Link
          key={k.id}
          href="/prihlasit-se"
          className={`group flex flex-col justify-between rounded-3xl p-6 transition ${
            dark
              ? "bg-black/30 ring-1 ring-white/10 hover:ring-volt/60"
              : "bg-white shadow-sm ring-1 ring-ink/5 hover:ring-signal/40"
          }`}
        >
          <div>
            <p className="font-display text-xl font-bold">{k.nazev}</p>
            <p className={`mt-1 text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>{popisDalsiho(k)}</p>
          </div>
          <div className="mt-5 flex items-end justify-between">
            <Cena k={k} className={`text-3xl ${dark ? "text-volt" : "text-signal"}`} />
            <span className="transition group-hover:translate-x-1">→</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* 10 – původní: sloupce s ukazatelem jízd týdně */
export function T0() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={textTempo} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => (
            <article
              key={k.id}
              className={`flex flex-col rounded-3xl p-8 ${
                k.id === "express" ? "bg-signal shadow-2xl shadow-signal/30 lg:-my-4 lg:py-12" : "bg-black/30 ring-1 ring-white/10"
              }`}
            >
              <h3 className="font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 text-white/75">{k.kratce}</p>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-white/60">Jízdy týdně</p>
              <div className="mt-2">
                <TempoBary n={k.jizdyTydne ?? 0} />
              </div>
              <p className="mt-2 font-semibold">{k.frekvence}</p>
              <Cena k={k} className="mt-8 text-5xl" />
              <Prihlasit className="mt-6" />
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-black/30 p-6 ring-1 ring-white/10 sm:p-8">
          <h3 className="font-display text-xl font-bold">Další kurzy</h3>
          <ul className="mt-2 divide-y divide-white/10">
            {DALSI.map((k) => (
              <li key={k.id} className="flex items-start justify-between gap-6 py-4">
                <div>
                  <p className="font-semibold">{k.nazev}</p>
                  <p className="text-sm text-white/60">{popisDalsiho(k)}</p>
                </div>
                <Cena k={k} className="text-xl text-volt" />
              </li>
            ))}
          </ul>
        </div>
        <DoplnkyRozbalovaci className="mt-5" title="Doplňkové služby" />
      </div>
    </section>
  );
}

/* A – tachometry */
function Tachometr({ n }: { n: number }) {
  const r = 80;
  const delka = Math.PI * r;
  const podil = n / 4;
  const uhel = -90 + 180 * podil;
  return (
    <svg viewBox="0 0 200 120" className="w-full max-w-[16rem]" aria-hidden="true">
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="14" strokeLinecap="round" />
      <path
        d="M20 100 A80 80 0 0 1 180 100"
        fill="none"
        stroke="#c3d119"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={`${delka * podil} ${delka}`}
      />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = Math.PI - (Math.PI * i) / 4;
        return (
          <text
            key={i}
            x={100 + 58 * Math.cos(a)}
            y={104 - 58 * Math.sin(a)}
            textAnchor="middle"
            className="fill-white/50 text-[11px] font-bold"
          >
            {i}
          </text>
        );
      })}
      <g transform={`rotate(${uhel} 100 100)`}>
        <polygon points="96,100 104,100 100,52" fill="#fff" />
      </g>
      <circle cx="100" cy="100" r="9" fill="#c8321f" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}

export function TA() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text="Zvolte tempo, které vám vyhovuje – ručička ukazuje počet jízd týdně." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => (
            <article
              key={k.id}
              className="flex flex-col items-center rounded-[2rem] bg-gradient-to-b from-signal-dark/70 to-ink-soft p-8 text-center ring-1 ring-white/10 transition hover:ring-volt/50"
            >
              <Tachometr n={k.jizdyTydne ?? 0} />
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-volt">{k.frekvence}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 text-white/70">{k.kratce}</p>
              <Cena k={k} className="mt-6 text-5xl" />
              <Prihlasit className="mt-6 w-full" />
            </article>
          ))}
        </div>
        <h3 className="mb-4 mt-14 font-display text-2xl font-bold">Další kurzy</h3>
        <DalsiDlazdice />
        <DoplnkyRozbalovaci className="mt-5" />
      </div>
    </section>
  );
}

/* B – řadicí páka: „zařaďte správnou rychlost“ */
const pozice: Record<number, { x: number; y: number }> = {
  1: { x: 30, y: 25 },
  2: { x: 30, y: 125 },
  3: { x: 100, y: 25 },
  4: { x: 100, y: 125 },
  5: { x: 170, y: 25 },
};

function Radicka({ stupen }: { stupen: number }) {
  const p = pozice[stupen];
  return (
    <svg viewBox="0 0 200 150" className="w-44" aria-hidden="true">
      <g stroke="rgb(255 255 255 / 0.2)" strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M30 25 V125 M100 25 V125 M170 25 V125 M30 75 H170" />
      </g>
      <path d={`M100 75 L${p.x} 75 L${p.x} ${p.y}`} stroke="#c3d119" strokeWidth="8" strokeLinecap="round" fill="none" />
      {Object.entries(pozice).map(([n, q]) => (
        <text
          key={n}
          x={q.x}
          y={q.y < 75 ? q.y - 9 : q.y + 22}
          textAnchor="middle"
          className={`text-[18px] font-bold ${Number(n) === stupen ? "fill-volt" : "fill-white/40"}`}
        >
          {n}
        </text>
      ))}
      <circle cx={p.x} cy={p.y} r="13" fill="#c8321f" stroke="#c3d119" strokeWidth="4" />
    </svg>
  );
}

export function TB() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title="Zařaďte si správnou rychlost" text="Čím vyšší rychlostní stupeň, tím víc jízd týdně a tím dřív máte řidičák." />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => (
            <article key={k.id} className="relative flex flex-col overflow-hidden rounded-3xl bg-black/30 p-8 ring-1 ring-white/10">
              <span className="pointer-events-none absolute -right-4 -top-10 font-display text-[10rem] font-bold leading-none text-white/[0.04]">
                {k.jizdyTydne}
              </span>
              <Radicka stupen={k.jizdyTydne ?? 1} />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-volt">{k.jizdyTydne}. rychlost</p>
              <h3 className="mt-2 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-4 text-white/70">{k.kratce}</p>
              <p className="mt-4 font-semibold">{k.frekvence}</p>
              <Cena k={k} className="mt-8 text-5xl" />
              <Prihlasit className="mt-6" />
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl bg-black/30 p-6 ring-1 ring-white/10 sm:p-8">
            <h3 className="font-display text-xl font-bold">Další kurzy</h3>
            <ul className="mt-2 divide-y divide-white/10">
              {DALSI.map((k) => (
                <li key={k.id} className="flex items-start justify-between gap-6 py-4">
                  <div>
                    <p className="font-semibold">{k.nazev}</p>
                    <p className="text-sm text-white/60">{popisDalsiho(k)}</p>
                  </div>
                  <Cena k={k} className="text-xl text-volt" />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-display text-xl font-bold">Doplňkové služby a poplatky</h3>
            <DoplnkySkupinyAkordeon />
          </div>
        </div>
      </div>
    </section>
  );
}

/* C – interaktivní přepínač tempa */
export function TC() {
  const [id, setId] = useState(B[1].id);
  const k = B.find((x) => x.id === id) ?? B[0];
  const popis = popisyKurzu.find((p) => p.id === id);
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title="Jak často chcete jezdit?" text="Vyberte tempo a hned uvidíte, který kurz vám sedne." />
        <div role="radiogroup" aria-label="Tempo jízd" className="mt-10 grid gap-3 sm:grid-cols-3">
          {B.map((x) => {
            const on = x.id === id;
            return (
              <button
                key={x.id}
                role="radio"
                aria-checked={on}
                onClick={() => setId(x.id)}
                className={`rounded-2xl p-5 text-left transition ${on ? "bg-volt text-ink" : "bg-black/30 ring-1 ring-white/10 hover:ring-white/30"}`}
              >
                <p className="font-display text-2xl font-bold">{x.frekvence}</p>
                <p className={`mt-1 text-sm font-semibold ${on ? "text-ink/70" : "text-white/60"}`}>{x.nazev}</p>
                <div className="mt-4">
                  <TempoBary n={x.jizdyTydne ?? 0} on={on ? "bg-ink" : "bg-volt"} off={on ? "bg-ink/15" : "bg-white/15"} />
                </div>
              </button>
            );
          })}
        </div>
        <div key={k.id} className="relative mt-5 overflow-hidden rounded-[2rem] bg-signal p-8 sm:p-12">
          <LogoMark className="pointer-events-none absolute -bottom-10 -right-10 w-96 text-black/10" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <h3 className="font-display text-4xl font-bold">{k.nazev}</h3>
              <p className="mt-4 max-w-xl text-lg text-white/85">{popis?.odstavce[0] ?? k.kratce}</p>
              <p className="mt-4 font-semibold">{k.vek} · {k.frekvence}</p>
            </div>
            <div className="lg:text-right">
              <Cena k={k} className="text-6xl" />
              <Prihlasit className="mt-6 block px-10 lg:inline-block" />
            </div>
          </div>
        </div>
        <h3 className="mb-4 mt-14 font-display text-2xl font-bold">Další kurzy</h3>
        <DalsiDlazdice />
        <DoplnkyRozbalovaci className="mt-5" />
      </div>
    </section>
  );
}

/* D – světlá verze */
export function TD() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker="Ceník a služby" title={title} text={textTempo} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => {
            const hl = k.id === "express";
            return (
              <article
                key={k.id}
                className={`flex flex-col rounded-3xl p-8 ${
                  hl ? "bg-signal text-white shadow-2xl shadow-signal/30 lg:-my-4 lg:py-12" : "bg-white shadow-sm ring-1 ring-ink/5"
                }`}
              >
                <h3 className="font-display text-2xl font-bold">{k.nazev}</h3>
                <p className={`mt-2 ${hl ? "text-white/80" : "text-ink/65"}`}>{k.kratce}</p>
                <p className={`mt-6 text-xs font-bold uppercase tracking-[0.2em] ${hl ? "text-white/70" : "text-ink/50"}`}>Jízdy týdně</p>
                <div className="mt-2 flex gap-1.5">
                  {[1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className={`h-3 flex-1 -skew-x-12 ${
                        i <= (k.jizdyTydne ?? 0) ? (hl ? "bg-volt" : "bg-signal") : hl ? "bg-white/25" : "bg-ink/10"
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-2 font-semibold">{k.frekvence}</p>
                <Cena k={k} className={`mt-8 text-5xl ${hl ? "" : "text-signal"}`} />
                <Link
                  href="/prihlasit-se"
                  className={`skew-shape mt-6 py-3 text-center font-bold transition ${
                    hl ? "bg-volt text-ink hover:bg-volt-bright" : "bg-ink text-white hover:bg-signal"
                  }`}
                >
                  Přihlásit se
                </Link>
              </article>
            );
          })}
        </div>
        <h3 className="mb-4 mt-14 font-display text-2xl font-bold">Další kurzy</h3>
        <DalsiDlazdice tone="light" />
        <DoplnkyRozbalovaci className="mt-5" tone="light" />
      </div>
    </section>
  );
}

/* E – řádky se silnicí: auto ujede tím dál, čím víc jízd týdně */
function Silnice({ n }: { n: number }) {
  const pct = (n / 4) * 100;
  return (
    <div className="relative h-10 overflow-hidden rounded-full bg-[#2a2422] ring-1 ring-white/10">
      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-signal-dark to-signal" style={{ width: `${pct}%` }} />
      <div className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.6)_0_14px,transparent_14px_28px)]" />
      <div
        className="absolute top-1/2 flex h-8 w-12 -translate-x-full -translate-y-1/2 items-center justify-center rounded-full bg-volt"
        style={{ left: `calc(${pct}% - 4px)` }}
      >
        <LogoMark className="h-4 text-ink" />
      </div>
    </div>
  );
}

export function TE() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker="Ceník a služby" title={title} text={textTempo} />
        <div className="mt-12 space-y-4">
          {B.map((k) => (
            <article
              key={k.id}
              className="grid items-center gap-6 rounded-3xl bg-ink-soft p-6 ring-1 ring-white/10 transition hover:ring-volt/50 sm:p-8 lg:grid-cols-[1.1fr_1.4fr_auto]"
            >
              <div>
                <h3 className="font-display text-2xl font-bold">{k.nazev}</h3>
                <p className="mt-1 text-white/65">{k.kratce}</p>
              </div>
              <div>
                <p className="mb-2 text-sm font-semibold text-white/80">{k.frekvence}</p>
                <Silnice n={k.jizdyTydne ?? 0} />
              </div>
              <div className="flex items-center gap-5 lg:flex-col lg:items-end lg:gap-3">
                <Cena k={k} className="text-4xl text-volt" />
                <Link href="/prihlasit-se" className="text-sm font-bold text-white/70 hover:text-white">
                  Přihlásit se →
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-display text-xl font-bold">Další kurzy</h3>
            <div className="space-y-3">
              {DALSI.map((k) => (
                <div key={k.id} className="flex items-center justify-between gap-6 rounded-2xl bg-white/5 px-6 py-5 ring-1 ring-white/10">
                  <div>
                    <p className="font-semibold">{k.nazev}</p>
                    <p className="text-sm text-white/60">{popisDalsiho(k)}</p>
                  </div>
                  <Cena k={k} className="text-xl text-volt" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-4 font-display text-xl font-bold">Doplňkové služby a poplatky</h3>
            <DoplnkySkupinyAkordeon />
          </div>
        </div>
      </div>
    </section>
  );
}
