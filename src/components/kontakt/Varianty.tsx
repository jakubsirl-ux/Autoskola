import Image from "next/image";
import { kontakt } from "@/data/site";
import { ContactForm } from "../ContactForm";
import { SectionHeading } from "../SectionHeading";
import pobocka from "../../../public/pobocka.jpg";

const tel = (t: string) => `tel:${t.replace(/\s/g, "")}`;
const kicker = "Napište nám";
const title = "Kde nás najdete";
const text = "Zastavte se u nás na pobočce, zavolejte, nebo nám napište.";

function Mapa({ className = "" }: { className?: string }) {
  return (
    <iframe
      title="Mapa: Autoškola Čtyřka, U náměstí 711, Dolní Břežany"
      src={kontakt.mapaEmbed}
      className={`w-full border-0 grayscale-[0.4] ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

/** Adresa, telefony a navigace v bílém textu na tmavém nebo červeném pozadí */
function Udaje({ akcent = "text-volt", btn = "btn-volt" }: { akcent?: string; btn?: string }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <p className={`stitek ${akcent}`}>Pobočka</p>
        <p className="mt-3 font-display text-2xl font-bold">{kontakt.adresa}</p>
        <p className="text-white/75">{kontakt.mesto}</p>
        <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className={`btn ${btn} mt-5`}>
          Navigovat
        </a>
      </div>
      <div>
        <p className={`stitek ${akcent}`}>Telefon</p>
        <a href={tel(kontakt.telefon)} className="mt-3 block font-display text-2xl font-bold hover:underline">
          {kontakt.telefon}
        </a>
        <div className="mt-2 space-y-0.5 text-sm text-white/75">
          {kontakt.telefonyInstruktoru.map((t) => (
            <a key={t} href={tel(t)} className="block hover:text-white">
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* KA – tmavě červený přechod jako v úvodu: stránka začíná i končí stejnou atmosférou */
export function KA() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col">
            <SectionHeading dark kicker={kicker} title={title} text={text} />
            <div className="roh-sm relative mt-10 h-56 overflow-hidden">
              <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech" placeholder="blur" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-8">
              <Udaje />
            </div>
          </div>
          <div className="lg:pt-6">
            <ContactForm vzhled="karta" />
          </div>
        </div>
        <div className="mt-12 border-t-4 border-volt">
          <Mapa className="h-80" />
        </div>
      </div>
    </section>
  );
}

/* KB – plná červená sekce, bílý formulář, mapa v tmavém rámu */
export function KB() {
  return (
    <section className="relative overflow-hidden bg-signal text-white">
      <span aria-hidden className="absolute -right-24 top-0 hidden h-full w-72 -skew-x-[20deg] bg-signal-dark/50 lg:block" />
      <span aria-hidden className="absolute right-52 top-0 hidden h-full w-6 -skew-x-[20deg] bg-volt lg:block" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading dark kicker={kicker} title={title} text={text} />
            <div className="mt-10 border-l-[6px] border-volt bg-black/15 p-8">
              <Udaje btn="btn-ink" />
            </div>
          </div>
          <ContactForm vzhled="karta" />
        </div>
        <div className="roh mt-12 bg-ink p-1.5">
          <Mapa className="roh h-80" />
        </div>
      </div>
    </section>
  );
}

/* KC – světlá sekce, kde hlavní roli hraje mapa; na ní červená karta s údaji, vedle formulář */
export function KC() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker={kicker} title={title} text={text} />
          <a href={tel(kontakt.telefon)} className="btn btn-signal text-lg">
            {kontakt.telefon}
          </a>
        </div>
        <div className="mt-10 grid gap-1.5 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative min-h-[34rem]">
            <Mapa className="absolute inset-0 h-full" />
            <div className="roh relative m-4 max-w-sm bg-signal p-8 text-white shadow-2xl sm:m-6 lg:absolute lg:bottom-0 lg:left-0">
              <p className="stitek text-white/70">Pobočka</p>
              <p className="mt-3 font-display text-2xl font-bold">{kontakt.adresa}</p>
              <p className="text-white/80">{kontakt.mesto}</p>
              <div className="mt-5 space-y-0.5 text-sm text-white/80">
                <p className="stitek mb-1 text-white/70">Instruktoři</p>
                {kontakt.telefonyInstruktoru.map((t) => (
                  <a key={t} href={tel(t)} className="block hover:text-white">
                    {t}
                  </a>
                ))}
              </div>
              <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className="btn btn-volt mt-6">
                Navigovat
              </a>
            </div>
          </div>
          <div className="bg-ink text-white">
            <div className="relative h-36">
              <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech" placeholder="blur" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover opacity-70" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
              <p className="stitek absolute bottom-3 left-6 text-volt sm:left-10">Napište nám</p>
            </div>
            <div className="[&_form]:p-6 [&_form]:sm:p-10 [&_label]:text-white">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
