import { doplnky, type Doplnek, type Kurz } from "@/data/site";

export const kurzyB = (k: Kurz[]) => k.filter((x) => x.skupina === "B");
export const kurzyDalsi = (k: Kurz[]) => k.filter((x) => x.skupina === "dalsi");

export function Cena({ k, className = "" }: { k: Pick<Kurz, "cena" | "jednotka">; className?: string }) {
  return (
    <span className={`whitespace-nowrap font-display font-bold ${className}`}>
      {k.cena}
      {k.jednotka && <span className="ml-1 text-[0.45em] font-semibold opacity-70">{k.jednotka}</span>}
    </span>
  );
}

export function CenaDoplnku({ d, className = "" }: { d: Doplnek; className?: string }) {
  return (
    <span className={`whitespace-nowrap font-display font-bold ${className}`}>
      {d.plus && "+"}
      {d.cena}
    </span>
  );
}

export function Plus({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg transition group-open:rotate-45 ${className}`}
    >
      +
    </span>
  );
}

/** Řádky doplňků – tmavý nebo světlý styl */
export function DoplnkyRadky({ polozky, tone = "dark" }: { polozky: Doplnek[]; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <ul className={`divide-y ${dark ? "divide-white/10" : "divide-ink/10"}`}>
      {polozky.map((d) => (
        <li key={d.nazev} className="flex items-start justify-between gap-6 py-4">
          <div>
            <p className="font-semibold">{d.nazev}</p>
            {d.pozn && <p className={`mt-0.5 text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>{d.pozn}</p>}
          </div>
          <CenaDoplnku d={d} className={`text-lg ${dark ? "text-volt" : "text-signal"}`} />
        </li>
      ))}
    </ul>
  );
}

/** Jeden rozbalovací blok se všemi doplňky (skupiny jako sloupce) */
export function DoplnkyRozbalovaci({
  tone = "dark",
  className = "",
  title = "Doplňkové služby a poplatky",
}: {
  tone?: "dark" | "light";
  className?: string;
  title?: string;
}) {
  const dark = tone === "dark";
  return (
    <details
      className={`group overflow-hidden rounded-3xl ${
        dark ? "bg-black/25 ring-1 ring-white/10" : "bg-white shadow-sm ring-1 ring-ink/5"
      } ${className}`}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 sm:px-8">
        <span>
          <span className="block font-display text-xl font-bold">{title}</span>
          <span className={`text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>
            Příplatky, převod z jiné autoškoly, zkoušky a storno podmínky
          </span>
        </span>
        <Plus className={dark ? "bg-volt text-ink" : "bg-signal text-white"} />
      </summary>
      <div className="grid gap-x-10 px-6 pb-6 sm:px-8 md:grid-cols-2">
        {doplnky.map((g) => (
          <div key={g.skupina} className="mt-4">
            <h4 className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-volt" : "text-signal"}`}>
              {g.skupina}
            </h4>
            <DoplnkyRadky polozky={g.polozky} tone={tone} />
          </div>
        ))}
      </div>
    </details>
  );
}

/** Každá skupina doplňků jako samostatný rozbalovací řádek */
export function DoplnkySkupinyAkordeon({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div className="space-y-3">
      {doplnky.map((g) => (
        <details
          key={g.skupina}
          className={`group rounded-2xl px-6 ${
            dark ? "bg-white/5 ring-1 ring-white/10 open:bg-white/10" : "bg-white shadow-sm ring-1 ring-ink/5"
          }`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5">
            <span className="font-display text-lg font-bold">
              {g.skupina}
              <span className={`ml-2 text-sm font-normal ${dark ? "text-white/50" : "text-ink/50"}`}>
                {g.polozky.length} položky
              </span>
            </span>
            <Plus className={dark ? "bg-white/10 text-volt" : "bg-cream text-signal group-open:bg-signal group-open:text-white"} />
          </summary>
          <div className="pb-3">
            <DoplnkyRadky polozky={g.polozky} tone={tone} />
          </div>
        </details>
      ))}
    </div>
  );
}

export const introText = "Ceny zahrnují teorii, praktické jízdy i výcvik.";
