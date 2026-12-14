import { connection } from "next/server";

/** Jeden termín teorie: téma 1 až 6, nebo "PP" = přednáška první pomoci */
export type Termin = { datum: string; tema: number | "PP"; cas: string; potvrzeno: boolean };

/**
 * Odkaz na Google tabulku zveřejněnou jako CSV
 * (Soubor → Sdílet → Publikovat na web → CSV).
 * Sloupce: Datum | Téma | Čas, první řádek je záhlaví.
 * Téma = číslo 1 až 6 nebo PP (první pomoc). Čas je nepovinný. Otazník kdekoli v datu = termín ještě není potvrzený.
 */
export const LEKCE_CSV =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPUZzI-6ZY7ogroijvylKQXU6JbAeov2G7dPKhnLYnEYgy5KL39WyaYfwJg6BN4eQPjy9GPvkhlvtP/pub?gid=1464181690&single=true&output=csv";

/** Termíny z rozvrhu, který poslala autoškola (prosinec 2026). Použijí se, dokud není připojená Google tabulka. */
const ZALOHA = `Datum,Téma,Čas
16.12.2026,1,
20.12.2026,2,
23.12.2026 ??,3,`;

/** Jednoduchý CSV parser: čárky, uvozovky a zalomení uvnitř uvozovek */
function parseCsv(text: string): string[][] {
  const radky: string[][] = [];
  let radek: string[] = [];
  let pole = "";
  let vUvozovkach = false;
  for (let i = 0; i < text.length; i++) {
    const z = text[i];
    if (vUvozovkach) {
      if (z === '"' && text[i + 1] === '"') {
        pole += '"';
        i++;
      } else if (z === '"') vUvozovkach = false;
      else pole += z;
    } else if (z === '"') vUvozovkach = true;
    else if (z === ",") {
      radek.push(pole);
      pole = "";
    } else if (z === "\n" || z === "\r") {
      if (z === "\r" && text[i + 1] === "\n") i++;
      radek.push(pole);
      radky.push(radek);
      radek = [];
      pole = "";
    } else pole += z;
  }
  if (pole || radek.length) {
    radek.push(pole);
    radky.push(radek);
  }
  return radky;
}

/** „15. 12. 2026“, „15.12.2026“ nebo „2026-12-15“ → „2026-12-15“ */
function naIso(datum: string): string | null {
  const d = datum.trim();
  let m = d.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  m = d.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return null;
}

/** Převede řádky tabulky na nadcházející termíny (od dneška v pražském čase), seřazené podle data */
export function zpracujTerminy(csv: string, dnes: string): Termin[] {
  const terminy: Termin[] = [];
  for (const [datum = "", tema = "", cas = ""] of parseCsv(csv).slice(1)) {
    const iso = naIso(datum);
    const t = tema.trim().toUpperCase();
    const cislo = Number(t);
    if (!iso || iso < dnes) continue;
    if (t !== "PP" && !(Number.isInteger(cislo) && cislo >= 1 && cislo <= 6)) continue;
    terminy.push({ datum: iso, tema: t === "PP" ? "PP" : cislo, cas: cas.trim(), potvrzeno: !datum.includes("?") });
  }
  return terminy.sort((a, b) => a.datum.localeCompare(b.datum));
}

export const dnesVPraze = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date());

/**
 * Načte termíny z Google tabulky (dokud není připojená, ze zálohy) při každém zobrazení stránky,
 * aby změny v tabulce byly vidět hned. Google sám zveřejněnou tabulku obnovuje zhruba do 5 minut.
 */
export async function nactiTerminy(): Promise<{ terminy: Termin[]; dnes: string }> {
  await connection();
  const dnes = dnesVPraze();
  let csv = ZALOHA;
  if (LEKCE_CSV) {
    try {
      const res = await fetch(LEKCE_CSV, { cache: "no-store" });
      if (res.ok) csv = await res.text();
    } catch {
      // při výpadku Googlu zůstane záloha
    }
  }
  return { terminy: zpracujTerminy(csv, dnes), dnes };
}
