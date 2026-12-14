import Image from "next/image";
import { kontakt } from "@/data/site";
import { ContactForm } from "../ContactForm";
import { SectionHeading } from "../SectionHeading";
import pobocka from "../../../public/pobocka.jpg";

const tel = (t: string) => `tel:${t.replace(/\s/g, "")}`;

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
function Udaje() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <p className="stitek text-volt">Pobočka</p>
        <p className="mt-3 font-display text-2xl font-bold">{kontakt.adresa}</p>
        <p className="text-white/75">{kontakt.mesto}</p>
        <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className="btn btn-volt mt-5">
          Navigovat
        </a>
      </div>
      <div>
        <p className="stitek text-volt">Telefon</p>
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
      <div className="border-l-4 border-volt bg-white/5 px-5 py-4 sm:col-span-2">
        <p className="stitek text-volt">Otevírací doba</p>
        <p className="mt-2 font-display text-xl font-bold">
          {kontakt.oteviraciDoba.dny} <span className="text-volt">{kontakt.oteviraciDoba.cas}</span>
        </p>
        <p className="text-sm text-white/75">
          {kontakt.oteviraciDoba.jinak.charAt(0).toUpperCase() + kontakt.oteviraciDoba.jinak.slice(1)}:{" "}
          <a href={tel(kontakt.telefon)} className="font-semibold text-white hover:underline">
            {kontakt.telefon}
          </a>
        </p>
      </div>
    </div>
  );
}

/** Sekce „Kde nás najdete“: tmavě červený přechod jako v úvodu, vlevo fotka a údaje, vpravo formulář, dole mapa */
export function Kontakt({
  id = "kontakt",
  kicker = "Napište nám",
  title = "Kde nás najdete",
  text = "Zastavte se u nás na pobočce, zavolejte, nebo nám napište.",
}: { id?: string; kicker?: string; title?: string; text?: string }) {
  return (
    <section id={id} className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col">
            <SectionHeading dark kicker={kicker} title={title} text={text} />
            <div className="roh-sm relative mt-10 h-44 overflow-hidden sm:h-56">
              <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech" placeholder="blur" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-8">
              <Udaje />
            </div>
          </div>
          <div className="flex">
            <ContactForm vzhled="karta" vyplnit />
          </div>
        </div>
        <div className="mt-12 border-t-4 border-volt">
          <Mapa className="h-64 sm:h-80" />
        </div>
      </div>
    </section>
  );
}
