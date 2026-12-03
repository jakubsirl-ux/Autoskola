import Image from "next/image";
import Link from "next/link";
import { kontakt, kurzy, prubeh, tym, vyhody } from "@/data/site";
import { LogoMark } from "../Logo";
import pobocka from "../../../public/pobocka.jpg";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;
const kurzyB = kurzy.filter((k) => k.skupina === "B");
const perex =
  "Trpěliví instruktoři, klidná atmosféra a příprava, po které budete za volantem opravdu jistí. Od přihlášky až po řidičák.";
const roh = "[clip-path:polygon(0_0,calc(100%-1.5rem)_0,100%_1.5rem,100%_100%,0_100%)]";

function Stitek({ className = "" }: { className?: string }) {
  return (
    <p className={`skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 ${className}`}>
      Rodinná autoškola · Dolní Břežany
    </p>
  );
}

function Nadpis({ className = "" }: { className?: string }) {
  return (
    <h1 className={`font-display font-bold leading-[1.02] ${className}`}>
      Zařaďte s&nbsp;námi <span className="text-volt">správnou rychlost.</span>
    </h1>
  );
}

function Tlacitka({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <Link href="/prihlasit-se" className="skew-shape bg-volt px-8 py-4 text-lg font-bold text-ink transition hover:bg-volt-bright">
        Přihlásit se do kurzu
      </Link>
      <Link href="#cenik" className="skew-shape bg-white/10 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/20">
        Ceník kurzů
      </Link>
    </div>
  );
}

function VyhodyPas() {
  return (
    <div className="relative border-t border-white/10 bg-black/20">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-3 px-5 py-6 text-sm font-medium text-white/85 sm:px-8 md:grid-cols-4">
        {vyhody.map((v) => (
          <li key={v} className="flex items-center gap-3">
            <span className="h-2.5 w-4 shrink-0 -skew-x-12 bg-volt" />
            {v}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Telefon({ className = "" }: { className?: string }) {
  return (
    <a href={tel} className={`group block border-l-[6px] border-volt bg-white p-5 pr-10 text-ink shadow-2xl ${roh} ${className}`}>
      <span className="block text-xs font-bold uppercase tracking-[0.2em] text-signal">Máte otázku? Zavolejte nám</span>
      <span className="mt-1 block font-display text-2xl font-bold group-hover:text-signal">{kontakt.telefon}</span>
    </a>
  );
}

/* H1 – současné rozvržení, zostřené: karta s telefonem bez zaoblení, výhody jako zkosené dlaždice */
export function H1() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 -z-10 rounded-full bg-ember/30 blur-3xl" />
          <LogoMark className="w-full text-volt drop-shadow-[0_20px_60px_rgba(195,209,25,0.35)]" />
          <Telefon className="absolute -bottom-8 left-0" />
        </div>
      </div>
      <ul className="relative mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-5 pb-12 sm:px-8 md:grid-cols-4">
        {vyhody.map((v, i) => (
          <li key={v} className="skew-shape flex items-center gap-3 bg-white/[0.06] px-6 py-4 text-sm font-semibold">
            <span className="font-display text-volt">0{i + 1}</span>
            {v}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* H2 – vpravo fotka pobočky seříznutá šikmo, podél řezu limetkový pruh */
export function H2() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
        <div className="absolute inset-0 -left-6 bg-volt [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
          <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka" placeholder="blur" fill sizes="46vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-44">
        <div className="max-w-2xl">
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <Telefon className="absolute bottom-12 right-8 hidden lg:block" />
      </div>
      <VyhodyPas />
    </section>
  );
}

/* H3 – velký nápis na střed, obří logo jako vodoznak */
export function H3() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <LogoMark className="pointer-events-none absolute left-1/2 top-1/2 w-[70rem] max-w-none -translate-x-1/2 -translate-y-[45%] text-volt opacity-[0.06]" />
      <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-36 text-center sm:px-8 lg:pb-24 lg:pt-48">
        <Stitek />
        <Nadpis className="mt-8 text-5xl sm:text-8xl" />
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
        <Tlacitka className="mt-10 justify-center" />
        <a href={tel} className="mt-8 inline-block font-display text-lg font-bold text-white/70 hover:text-volt">
          nebo volejte {kontakt.telefon}
        </a>
        <ul className="mt-16 flex flex-wrap justify-center gap-2">
          {vyhody.map((v) => (
            <li key={v} className="skew-shape bg-volt/10 px-5 py-2.5 text-sm font-semibold text-volt">
              {v}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* H4 – velký tachometr s ručičkou na čtyřce */
export function H4() {
  const dilky = [0, 1, 2, 3, 4];
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-24 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
          <a href={tel} className="mt-8 inline-flex items-center gap-3 font-display text-xl font-bold hover:text-volt">
            <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
            {kontakt.telefon}
          </a>
        </div>
        <div className="relative hidden lg:block">
          <svg viewBox="0 0 400 260" className="w-full">
            <path d="M40 220 A160 160 0 0 1 360 220" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="28" />
            <path d="M40 220 A160 160 0 0 1 360 220" fill="none" stroke="#c3d119" strokeWidth="28" className="drop-shadow-[0_0_20px_rgba(195,209,25,0.5)]" />
            {dilky.map((d) => {
              const a = Math.PI - (Math.PI * d) / 4;
              const x = 200 + 120 * Math.cos(a);
              const y = 220 - 120 * Math.sin(a);
              return (
                <text key={d} x={x} y={y + 8} textAnchor="middle" className="fill-white/60 font-display text-[22px] font-bold">
                  {d}
                </text>
              );
            })}
            <polygon points="200,212 200,228 352,220" fill="#c8321f" />
            <circle cx="200" cy="220" r="18" fill="#c8321f" />
            <circle cx="200" cy="220" r="7" fill="#1a0a08" />
          </svg>
          <p className="-mt-2 text-center font-display text-sm font-bold uppercase tracking-[0.4em] text-volt">Čtyřka zařazena</p>
        </div>
      </div>
      <VyhodyPas />
    </section>
  );
}

/* H5 – silnice v perspektivě, nápis nad horizontem */
export function H5() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(50rem_30rem_at_50%_45%,rgb(232_103_60/0.45),transparent_70%)]" />
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-72 w-full lg:h-80">
        <polygon points="470,0 530,0 1000,400 0,400" fill="#2b2624" />
        <polygon points="470,0 476,0 60,400 0,400" fill="#c3d119" opacity="0.8" />
        <polygon points="524,0 530,0 1000,400 940,400" fill="#c3d119" opacity="0.8" />
        {[0, 1, 2, 3, 4].map((i) => {
          const y1 = 20 + i * i * 16 + i * 20;
          const y2 = y1 + 12 + i * 10;
          const w1 = 1 + y1 / 120;
          const w2 = 1 + y2 / 120;
          return <polygon key={i} points={`${500 - w1},${y1} ${500 + w1},${y1} ${500 + w2 * 2},${y2} ${500 - w2 * 2},${y2}`} fill="white" opacity="0.85" />;
        })}
      </svg>
      <div className="relative mx-auto max-w-4xl px-5 pb-[22rem] pt-36 text-center sm:px-8 lg:pb-[26rem] lg:pt-44">
        <Stitek />
        <Nadpis className="mt-8 text-5xl sm:text-7xl" />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{perex}</p>
        <Tlacitka className="mt-10 justify-center" />
      </div>
    </section>
  );
}

/* H6 – vpravo dlaždice s rychlými údaji o autoškole */
export function H6() {
  const nejlevnejsi = kurzyB[0];
  const dlazdice = [
    { maly: "Kurz B už od", velky: nejlevnejsi.cena, styl: "bg-volt text-ink", href: "#cenik" },
    { maly: "Jízdy", velky: "1× až 4× týdně", styl: "bg-signal text-white", href: "#popis-kurzu" },
    { maly: "Instruktoři", velky: `${tym.length} k výběru`, styl: "bg-white/[0.07] text-white", href: "#nas-tym" },
    { maly: "Platba", velky: "Ve 2 splátkách", styl: "bg-white/[0.07] text-white", href: "#caste-dotazy" },
  ];
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {dlazdice.map((d, i) => (
            <Link key={d.maly} href={d.href} className={`group flex aspect-[5/4] flex-col justify-between p-6 transition hover:-translate-y-1 ${d.styl} ${i === 1 ? roh : ""}`}>
              <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">{d.maly}</span>
              <span className="font-display text-2xl font-bold leading-tight sm:text-3xl">{d.velky}</span>
            </Link>
          ))}
          <a href={tel} className="skew-shape col-span-2 flex items-center justify-between bg-white px-8 py-5 text-ink">
            <span className="text-sm font-semibold text-ink/60">Zavolejte nám</span>
            <span className="font-display text-2xl font-bold">{kontakt.telefon}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* H7 – obří obrysová čtyřka v pozadí, vpravo pět kroků k řidičáku */
export function H7() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 font-display text-[44rem] font-bold leading-none text-transparent [-webkit-text-stroke:3px_rgb(195_209_25/0.18)]"
      >
        4
      </span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:pb-28 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="border-l-2 border-white/10 pl-8">
          <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-volt">Pět kroků k řidičáku</p>
          <ol className="mt-6 space-y-1.5">
            {prubeh.map((k, i) => (
              <li key={k.titulek} className={`skew-shape flex items-center gap-4 px-6 py-4 font-semibold ${i === 4 ? "bg-volt text-ink" : "bg-white/[0.06]"}`}>
                <span className={`font-display text-lg font-bold ${i === 4 ? "text-ink" : "text-signal"}`}>{i + 1}</span>
                {k.titulek}
              </li>
            ))}
          </ol>
          <a href={tel} className="mt-6 inline-block font-display text-xl font-bold hover:text-volt">
            {kontakt.telefon}
          </a>
        </div>
      </div>
    </section>
  );
}

/* H8 – diagonální řez: tmavá a červená polovina, logo na červené */
export function H8() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 -translate-x-5 bg-volt [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] lg:block" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-signal [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="relative hidden pl-28 lg:block">
          <LogoMark className="ml-auto w-full text-ink" />
          <a href={tel} className="mt-10 block text-right">
            <span className="block text-sm font-bold uppercase tracking-[0.2em] text-white/70">Máte otázku?</span>
            <span className="font-display text-4xl font-bold hover:text-volt">{kontakt.telefon}</span>
          </a>
        </div>
      </div>
      <VyhodyPas />
    </section>
  );
}

/* H9 – fotka pobočky přes celou šířku, dole rychlý výběr kurzu */
export function H9() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka" placeholder="blur" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:pt-44">
        <div className="max-w-2xl">
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="mt-16 grid gap-1.5 md:grid-cols-4">
          {kurzyB.map((k) => (
            <Link key={k.id} href={`#popis-${k.id}`} className="group bg-ink/80 p-5 backdrop-blur transition hover:bg-signal">
              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-volt group-hover:text-white/80">{k.frekvence}</span>
              <span className="mt-2 block font-display text-xl font-bold">{k.nazev}</span>
              <span className="mt-1 block text-white/70">{k.cena}</span>
            </Link>
          ))}
          <a href={tel} className={`flex flex-col justify-center bg-volt p-5 text-ink ${roh}`}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/60">Zavolejte nám</span>
            <span className="mt-1 font-display text-xl font-bold">{kontakt.telefon}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* H10 – logo vpravo, dole šikmý běžící pás s nabídkou */
export function H10() {
  const polozky = [...kurzy.map((k) => k.nazev), ...vyhody];
  const pas = [...polozky, ...polozky];
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-32 pt-32 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:pb-40 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="hidden lg:block">
          <LogoMark className="w-full text-volt drop-shadow-[0_20px_60px_rgba(195,209,25,0.35)]" />
          <a href={tel} className="mt-10 flex items-center justify-end gap-3 font-display text-2xl font-bold hover:text-volt">
            <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
            {kontakt.telefon}
          </a>
        </div>
      </div>
      <div className="absolute inset-x-[-5%] bottom-10 -rotate-2 bg-volt py-4 text-ink">
        <div className="animate-pas flex w-max gap-10 whitespace-nowrap font-display text-lg font-bold uppercase tracking-wide">
          {pas.map((p, i) => (
            <span key={i} className="flex items-center gap-10">
              {p}
              <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
