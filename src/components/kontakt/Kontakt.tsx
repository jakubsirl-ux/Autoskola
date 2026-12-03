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

function Navigovat({ className = "" }: { className?: string }) {
  return (
    <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className={`inline-block font-semibold underline-offset-4 hover:underline ${className}`}>
      Navigovat →
    </a>
  );
}

/** Sekce „Kde nás najdete“: velká fotka pobočky se šikmým okrajem a adresou, vpravo tmavý formulář, dole mapa */
export function Kontakt() {
  return (
    <section id="kontakt" className="bg-ink text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[28rem] lg:min-h-full">
          <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech" placeholder="blur" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent lg:[clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-12">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Pobočka</p>
            <p className="mt-2 font-display text-3xl font-bold">
              {kontakt.adresa}, {kontakt.mesto}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-6">
              <a href={tel(kontakt.telefon)} className="skew-shape bg-volt px-6 py-3 font-display font-bold text-ink">
                {kontakt.telefon}
              </a>
              <Navigovat className="text-white/80 hover:text-white" />
            </div>
          </div>
        </div>
        <div className="px-5 py-24 sm:px-8 lg:px-16">
          <SectionHeading dark kicker={kicker} title={title} text={text} />
          <div className="mt-10">
            <ContactForm tmavy />
          </div>
          <div className="mt-8">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/50">Instruktoři</p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {kontakt.telefonyInstruktoru.map((t) => (
                <a key={t} href={tel(t)} className="font-semibold text-white/80 hover:text-volt">
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t-4 border-volt">
        <Mapa className="h-72" />
      </div>
    </section>
  );
}
