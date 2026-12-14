import type { Metadata } from "next";
import { metadataStranky } from "@/data/seo";
import Link from "next/link";
import Image from "next/image";
import { Kontakt } from "@/components/kontakt/Kontakt";
import { SectionHeading } from "@/components/SectionHeading";
import { kontakt } from "@/data/site";
import pobocka from "../../../public/pobocka.jpg";

export const metadata: Metadata = metadataStranky(
  "Přihlásit se",
  "Jak se přihlásit do Autoškoly Čtyřka: krok za krokem, žádost ke stažení a kontakt.",
  "/prihlasit-se",
);

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

const kroky = [
  {
    titulek: "Vyberte si kurz",
    text: "Podívejte se do ceníku, který kurz vám nejvíc vyhovuje. Když si nejste jistí, poradíme.",
    akce: { label: "Ceník kurzů", href: "/#cenik" },
  },
  {
    titulek: "Zajděte k praktickému lékaři",
    text: "Nechte si vystavit posudek o zdravotní způsobilosti k řízení motorových vozidel pro zvolenou skupinu.",
  },
  {
    titulek: "Vyplňte žádost o přijetí",
    text: "Vytiskněte si žádost o přijetí k výuce a výcviku (ideálně oboustranně) a v klidu ji vyplňte doma.",
    akce: { label: "Stáhnout žádost (PDF)", href: kontakt.zadostPdf, external: true },
  },
  {
    titulek: "Ozvěte se nám",
    text: "Zavolejte, napište nebo se zastavte osobně. Domluvíme termín zahájení a podmínky.",
    akce: { label: kontakt.telefon, href: tel },
  },
  {
    titulek: "Uhraďte kurzovné",
    text: "Po domluvě podmínek zaplatíte kurz, po dohodě i na splátky. A můžete vyrazit!",
  },
];

const pripravit = ["Posudek od praktického lékaře", "Vyplněnou žádost o přijetí", "Kurzovné, klidně ve dvou splátkách"];

export default function PrihlasitSe() {
  return (
    <>
      {/* úvod ve stejném stylu jako na homepage: tmavě červený přechod, vpravo fotka pobočky */}
      <section className="bg-glow relative overflow-hidden text-white">
        <div className="absolute inset-y-0 right-0 w-[60%] [mask-image:linear-gradient(to_right,transparent,black_45%)]">
          <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="60vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-40">
          <div>
            <p className="skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90">
              Přihláška · Autoškola Čtyřka
            </p>
            <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.02] sm:text-7xl">
              Jak se <span className="text-volt">přihlásit.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Pět jednoduchých kroků. Zabere to pár dní a většinu z toho zvládnete z domova.
            </p>
            <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <a href={kontakt.zadostPdf} target="_blank" rel="noreferrer" className="btn btn-volt px-8 py-4 text-lg">
                Stáhnout žádost (PDF)
              </a>
              <a href={tel} className="btn btn-ghost px-8 py-4 text-lg">
                {kontakt.telefon}
              </a>
            </div>
          </div>

          <div className="roh border-l-[6px] border-volt bg-white p-8 text-ink shadow-2xl sm:p-10">
            <p className="stitek text-signal">Co budete potřebovat</p>
            <ul className="mt-6 space-y-4">
              {pripravit.map((v, i) => (
                <li key={v} className="flex items-center gap-4">
                  <span className="skew-shape flex h-9 w-11 shrink-0 items-center justify-center bg-signal font-display text-sm font-bold text-white">
                    0{i + 1}
                  </span>
                  <span className="font-display text-lg font-bold">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* kroky: svislá silnice se zastávkami jako vodorovná silnice v sekci Průběh */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading kicker="Krok za krokem" title="Pět kroků k přihlášce" text="Postupujte podle kroků. Když si nebudete vědět rady, zavolejte nám." />
          <ol className="relative mt-14 space-y-6">
            <span aria-hidden className="absolute bottom-0 left-[1.125rem] top-0 w-8 bg-[#2b2624] sm:left-7">
              <span className="absolute inset-y-4 left-1/2 w-0.5 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.8)_0_16px,transparent_16px_32px)]" />
            </span>
            {kroky.map((k, i) => (
              <li key={k.titulek} className="relative flex items-start gap-5 sm:gap-8">
                <span className="relative mt-3 block h-14 w-[4.25rem] shrink-0 sm:h-18 sm:w-22">
                  <span className="absolute inset-0 bg-white [clip-path:polygon(1.25rem_0,100%_0,calc(100%-1.25rem)_100%,0_100%)]" />
                  <span className="absolute inset-1 flex items-center justify-center bg-signal font-display text-2xl font-bold text-white [clip-path:polygon(1.1rem_0,100%_0,calc(100%-1.1rem)_100%,0_100%)] sm:text-3xl">
                    {i + 1}
                  </span>
                </span>
                <div className="flex-1 border-l-[6px] border-signal bg-cream p-6 roh-sm sm:p-8">
                  <h2 className="font-display text-xl font-bold sm:text-2xl">{k.titulek}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-ink/70">{k.text}</p>
                  {k.akce &&
                    (k.akce.href.startsWith("/") ? (
                      <Link href={k.akce.href} className="mt-4 inline-block font-semibold text-signal hover:text-signal-dark">
                        {k.akce.label} →
                      </Link>
                    ) : (
                      <a
                        href={k.akce.href}
                        {...("external" in k.akce ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="btn btn-volt mt-5 px-5 py-2.5 text-sm"
                      >
                        {k.akce.label}
                      </a>
                    ))}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-14 text-center font-display text-2xl font-bold sm:text-3xl">
            Zařaďte s námi správnou rychlost, <span className="text-signal">těšíme se na vás!</span>
          </p>
        </div>
      </section>

      <Kontakt
        id="dotaz"
        kicker="Napište nám"
        title="Máte dotaz k přihlášce?"
        text="Zavolejte, napište nám, nebo se zastavte na pobočce."
      />
    </>
  );
}
