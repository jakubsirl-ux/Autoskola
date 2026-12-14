import { cacheLife } from "next/cache";

export type Lekce = { datum: string; cas: string; tema: string };

/**
 * Odkaz na Google tabulku zveřejněnou jako CSV
 * (Soubor → Sdílet → Publikovat na web → CSV).
 * Sloupce: Datum | Čas | Téma, první řádek je záhlaví.
 */
export const LEKCE_CSV = "";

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

/** Převede řádky tabulky na nejbližších 12 lekcí (od dneška v pražském čase), seřazených podle data a času */
export function zpracujLekce(csv: string, dnes: string): Lekce[] {
  return parseCsv(csv)
    .slice(1)
    .map(([datum = "", cas = "", tema = ""]) => ({ datum: naIso(datum), cas: cas.trim(), tema: tema.trim() }))
    .filter((l): l is Lekce => !!l.datum && !!l.tema && l.datum >= dnes)
    .sort((a, b) => (a.datum + a.cas.padStart(5, "0")).localeCompare(b.datum + b.cas.padStart(5, "0")))
    .slice(0, 12);
}

export const dnesVPraze = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date());

/** Načte lekce z Google tabulky. Výsledek se drží v cache a obnovuje zhruba po 5 minutách. */
export async function nactiLekce(): Promise<Lekce[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  if (!LEKCE_CSV) return [];
  try {
    const res = await fetch(LEKCE_CSV);
    if (!res.ok) return [];
    return zpracujLekce(await res.text(), dnesVPraze());
  } catch {
    return [];
  }
}
