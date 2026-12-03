import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Cenik } from "@/components/cenik/Cenik";
import { Dotazy } from "@/components/dotazy/Dotazy";
import { PopisKurzu } from "@/components/popis/PopisKurzu";
import { Prubeh } from "@/components/prubeh/Prubeh";
import { Uvod } from "@/components/uvod/Uvod";
import { LogoMark } from "@/components/Logo";
import { SectionHeading } from "@/components/SectionHeading";
import { kontakt, tym } from "@/data/site";
import pobocka from "../../public/pobocka.jpg";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

export default function Home() {
  return (
    <>
      {/* ÚVOD */}
      <Uvod />

      {/* PRŮBĚH */}
      <Prubeh />

      {/* CENÍK */}
      <Cenik />

      {/* POPIS KURZŮ */}
      <PopisKurzu />

      {/* TÝM */}
      <section id="nas-tym" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <SectionHeading
            kicker="Náš tým"
            title="Instruktoři s trpělivostí"
            text="Vysvětlujeme v klidu a srozumitelně. Instruktora si u nás můžete vybrat sami."
          />
          <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {tym.map((c, i) => (
              <div key={c.jmeno} className="group">
                <div
                  className={`relative flex aspect-[4/5] items-end overflow-hidden rounded-3xl p-6 ${
                    i % 2 === 0
                      ? "bg-gradient-to-br from-signal to-ink"
                      : "bg-gradient-to-br from-ember to-signal-dark"
                  }`}
                >
                  <LogoMark className="absolute -right-6 -top-4 w-40 text-white/10 transition duration-500 group-hover:scale-110" />
                  <span className="font-display text-7xl font-bold text-white/90">
                    {c.jmeno.charAt(0)}
                  </span>
                </div>
                <p className="mt-4 font-display text-xl font-bold">{c.jmeno}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ČASTÉ DOTAZY */}
      <Dotazy />

      {/* KONTAKT */}
      <section id="kontakt" className="bg-glow text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              kicker="Napište nám"
              title="Kde nás najdete"
              text="Zastavte se u nás na pobočce, zavolejte, nebo nám napište."
            />
            <div className="mt-10 overflow-hidden rounded-3xl ring-1 ring-white/10">
              <Image
                src={pobocka}
                alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech"
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-volt">Adresa</dt>
                <dd className="mt-2 text-lg">
                  {kontakt.adresa}
                  <br />
                  {kontakt.mesto}
                </dd>
                <a
                  href={kontakt.mapaOdkaz}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline"
                >
                  Navigovat →
                </a>
              </div>
              <div>
                <dt className="text-sm font-semibold uppercase tracking-widest text-volt">Telefon</dt>
                <dd className="mt-2 text-lg">
                  <a href={tel} className="font-semibold hover:text-volt">
                    {kontakt.telefon}
                  </a>
                </dd>
                <dd className="mt-1 space-y-0.5 text-sm text-white/65">
                  {kontakt.telefonyInstruktoru.map((t) => (
                    <a key={t} href={`tel:${t.replace(/\s/g, "")}`} className="block hover:text-white">
                      {t}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:pt-24">
            <div className="text-ink">
              <ContactForm />
            </div>
          </div>
        </div>
        <iframe
          title="Mapa: Autoškola Čtyřka, U náměstí 711, Dolní Břežany"
          src={kontakt.mapaEmbed}
          className="h-80 w-full border-0 grayscale-[0.4]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
