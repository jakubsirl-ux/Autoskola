import Image from "next/image";
import { kontakt } from "@/data/site";
import { ContactForm } from "../ContactForm";
import { SectionHeading } from "../SectionHeading";
import pobocka from "../../../public/pobocka.jpg";

const tel = (t: string) => `tel:${t.replace(/\s/g, "")}`;

/**
 * Sekce „Kde nás najdete“: stejný vzor jako popis kurzů a dotazy.
 * Vlevo formulář s červenou hranou, vpravo tmavý box s pobočkou a telefony, pod tím mapa.
 */
export function Kontakt() {
  return (
    <section id="kontakt" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          kicker="Napište nám"
          title="Kde nás najdete"
          text="Zastavte se u nás na pobočce, zavolejte, nebo nám napište."
        />

        <div className="mt-10 grid gap-1.5 lg:grid-cols-[1.6fr_1fr]">
          <div className="border-l-[6px] border-signal bg-cream">
            <ContactForm />
          </div>

          <aside className="roh relative flex flex-col overflow-hidden bg-ink text-white">
            <div className="relative h-40">
              <Image
                src={pobocka}
                alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech"
                placeholder="blur"
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
            </div>
            <span aria-hidden className="absolute -right-10 top-0 h-full w-24 -skew-x-[20deg] bg-signal/25" />
            <div className="relative flex flex-1 flex-col p-8 pt-2 sm:p-10 sm:pt-2">
              <p className="stitek text-volt">Pobočka</p>
              <p className="mt-3 font-display text-2xl font-bold">{kontakt.adresa}</p>
              <p className="text-white/70">{kontakt.mesto}</p>

              <p className="stitek mt-8 text-volt">Telefon</p>
              <a href={tel(kontakt.telefon)} className="mt-2 font-display text-2xl font-bold hover:text-volt">
                {kontakt.telefon}
              </a>
              <div className="mt-2 space-y-0.5 text-sm text-white/65">
                {kontakt.telefonyInstruktoru.map((t) => (
                  <a key={t} href={tel(t)} className="block hover:text-white">
                    {t}
                  </a>
                ))}
              </div>

              <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className="btn btn-volt mt-8 self-start">
                Navigovat
              </a>
            </div>
          </aside>
        </div>

        <iframe
          title="Mapa: Autoškola Čtyřka, U náměstí 711, Dolní Břežany"
          src={kontakt.mapaEmbed}
          className="roh-sm mt-1.5 h-80 w-full border-0 grayscale-[0.4]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
