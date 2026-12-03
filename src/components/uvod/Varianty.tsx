import Image from "next/image";
import Link from "next/link";
import { kontakt, vyhody } from "@/data/site";
import { LogoMark } from "../Logo";
import pobocka from "../../../public/pobocka.jpg";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;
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


/** Obsah varianty 1 (text vlevo, logo s telefonem vpravo, výhody jako dlaždice) */
function Obsah1() {
  return (
    <>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-40">
        <div>
          <Stitek />
          <Nadpis className="mt-6 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{perex}</p>
          <Tlacitka className="mt-10" />
        </div>
        <div className="relative hidden lg:block">
          <LogoMark className="w-full text-volt drop-shadow-[0_20px_60px_rgba(195,209,25,0.35)]" />
          <Telefon className="absolute -bottom-8 left-0" />
        </div>
      </div>
      <ul className="relative mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-5 pb-12 sm:px-8 md:grid-cols-4">
        {vyhody.map((v, i) => (
          <li key={v} className="skew-shape flex items-center gap-3 bg-white/[0.06] px-6 py-4 text-sm font-semibold backdrop-blur-sm">
            <span className="font-display text-volt">0{i + 1}</span>
            {v}
          </li>
        ))}
      </ul>
    </>
  );
}

/* 1A – fotka přes celou plochu, ztmavená a přebarvená do teplého tónu */
export function H1A() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="100vw" className="object-cover opacity-35 grayscale" />
      <div className="absolute inset-0 bg-signal-dark mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
      <div className="absolute inset-0 bg-[radial-gradient(50rem_35rem_at_80%_40%,rgb(232_103_60/0.35),transparent_60%)]" />
      <Obsah1 />
    </section>
  );
}

/* 1B – fotka jen vpravo za logem, do stran se ztrácí */
export function H1B() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="absolute inset-y-0 right-0 w-[60%] [mask-image:linear-gradient(to_right,transparent,black_45%)]">
        <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="60vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>
      <Obsah1 />
    </section>
  );
}

/* 1C – fotka ve zkoseném pruhu za logem, jako výřez okna */
export function H1C() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="absolute inset-y-0 right-[8%] hidden w-[42%] [clip-path:polygon(22%_0,100%_0,78%_100%,0_100%)] lg:block">
        <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="42vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-signal/30 to-ink/70" />
      </div>
      <Obsah1 />
    </section>
  );
}
