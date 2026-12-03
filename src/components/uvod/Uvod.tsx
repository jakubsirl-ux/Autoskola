import Image from "next/image";
import Link from "next/link";
import { kontakt, vyhody } from "@/data/site";
import { LogoMark } from "../Logo";
import pobocka from "../../../public/pobocka.jpg";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

/** Úvodní sekce: text vlevo, logo s telefonem vpravo, v pozadí vpravo fotka pobočky ztrácející se do tmy */
export function Uvod() {
  return (
    <section className="bg-glow relative overflow-hidden text-white">
      <div className="absolute inset-y-0 right-0 w-[60%] [mask-image:linear-gradient(to_right,transparent,black_45%)]">
        <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="60vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-40">
        <div>
          <p className="skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
            Rodinná autoškola · Dolní Břežany
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] sm:text-7xl">
            Zařaďte s&nbsp;námi <span className="text-volt">správnou rychlost.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Trpěliví instruktoři, klidná atmosféra a příprava, po které budete za volantem opravdu jistí. Od
            přihlášky až po řidičák.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/prihlasit-se" className="skew-shape bg-volt px-8 py-4 text-lg font-bold text-ink transition hover:bg-volt-bright">
              Přihlásit se do kurzu
            </Link>
            <Link href="#cenik" className="skew-shape bg-white/10 px-8 py-4 text-lg font-semibold text-white transition hover:bg-white/20">
              Ceník kurzů
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <LogoMark className="w-full text-volt drop-shadow-[0_20px_60px_rgba(195,209,25,0.35)]" />
          <a
            href={tel}
            className="group absolute -bottom-8 left-0 block border-l-[6px] border-volt bg-white p-5 pr-10 text-ink shadow-2xl [clip-path:polygon(0_0,calc(100%-1.5rem)_0,100%_1.5rem,100%_100%,0_100%)]"
          >
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-signal">Máte otázku? Zavolejte nám</span>
            <span className="mt-1 block font-display text-2xl font-bold group-hover:text-signal">{kontakt.telefon}</span>
          </a>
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
    </section>
  );
}
