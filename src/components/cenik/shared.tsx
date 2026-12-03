import { type Doplnek, type Kurz } from "@/data/site";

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

/** Tachometr: ručička ukazuje počet jízd týdně (0 až 4). Ostrý = hranaté konce oblouku */
export function Tachometr({ n, ostry = false, className = "w-full max-w-[16rem]" }: { n: number; ostry?: boolean; className?: string }) {
  const konec = ostry ? "butt" : "round";
  const r = 80;
  const delka = Math.PI * r;
  const podil = n / 4;
  const uhel = -90 + 180 * podil;
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden="true">
      <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="14" strokeLinecap={konec} />
      <path
        d="M20 100 A80 80 0 0 1 180 100"
        fill="none"
        stroke="#c3d119"
        strokeWidth="14"
        strokeLinecap={konec}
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
