import Link from "next/link";
import { kurzy, type Kurz } from "@/data/site";
import { SectionHeading } from "../SectionHeading";
import { Cena, DoplnkyRozbalovaci, kurzyB, kurzyDalsi } from "./shared";

const B = kurzyB(kurzy);
const DALSI = kurzyDalsi(kurzy);
const popisDalsiho = (k: Kurz) => k.obsah?.join(" · ") ?? k.pozn ?? k.kratce;

/** Tachometr – ručička ukazuje počet jízd týdně (0–4) */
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

export function Cenik() {
  return (
    <section id="cenik" className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          dark
          kicker="Ceník a služby"
          title="Vyberte si kurz, který vám sedne"
          text="Zvolte tempo, které vám vyhovuje – ručička ukazuje počet jízd týdně."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {B.map((k) => (
            <article
              key={k.id}
              className="flex flex-col items-center rounded-[2rem] bg-gradient-to-b from-signal-dark/70 to-ink-soft p-8 text-center ring-1 ring-white/10 transition hover:ring-volt/50"
            >
              <Tachometr n={k.jizdyTydne ?? 0} />
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-volt">{k.frekvence}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{k.nazev}</h3>
              <p className="mt-2 flex-1 text-white/70">{k.kratce}</p>
              <p className="mt-1 text-sm text-white/50">{k.vek}</p>
              <Cena k={k} className="mt-6 text-5xl" />
              <Link
                href="/prihlasit-se"
                className="skew-shape mt-6 w-full bg-volt py-3 text-center font-bold text-ink transition hover:bg-volt-bright"
              >
                Přihlásit se
              </Link>
              <a
                href={`#popis-${k.id}`}
                className="mt-3 text-sm font-semibold text-white/60 transition hover:text-white"
              >
                Detail kurzu →
              </a>
            </article>
          ))}
        </div>

        <h3 className="mb-4 mt-14 font-display text-2xl font-bold">Další kurzy</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {DALSI.map((k) => (
            <a
              key={k.id}
              href={`#popis-${k.id}`}
              className="group flex flex-col justify-between rounded-3xl bg-black/30 p-6 ring-1 ring-white/10 transition hover:ring-volt/60"
            >
              <div>
                <p className="font-display text-xl font-bold">{k.nazev}</p>
                <p className="mt-1 text-sm text-white/60">{popisDalsiho(k)}</p>
              </div>
              <div className="mt-5 flex items-end justify-between">
                <Cena k={k} className="text-3xl text-volt" />
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
            </a>
          ))}
        </div>

        <DoplnkyRozbalovaci className="mt-5" />
      </div>
    </section>
  );
}
