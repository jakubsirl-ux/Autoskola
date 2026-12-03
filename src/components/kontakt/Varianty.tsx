import Image from "next/image";
import { kontakt } from "@/data/site";
import { ContactForm } from "../ContactForm";
import { SectionHeading } from "../SectionHeading";
import pobocka from "../../../public/pobocka.jpg";

const tel = (t: string) => `tel:${t.replace(/\s/g, "")}`;
const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";
const rohMaly = "[clip-path:polygon(0_0,calc(100%-1.25rem)_0,100%_1.25rem,100%_100%,0_100%)]";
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

function Fotka({ className = "", sizes = "(min-width: 1024px) 40vw, 100vw" }: { className?: string; sizes?: string }) {
  return (
    <Image src={pobocka} alt="Pobočka Autoškoly Čtyřka v Dolních Břežanech" placeholder="blur" sizes={sizes} className={`w-full object-cover ${className}`} />
  );
}

function Navigovat({ className = "" }: { className?: string }) {
  return (
    <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className={`inline-block font-semibold underline-offset-4 hover:underline ${className}`}>
      Navigovat →
    </a>
  );
}

function TelefonyInstruktoru({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-0.5 text-sm ${className}`}>
      {kontakt.telefonyInstruktoru.map((t) => (
        <a key={t} href={tel(t)} className="block hover:underline">
          {t}
        </a>
      ))}
    </div>
  );
}

/* K1 – současné rozvržení, zostřené: fotka se zkoseným rohem, údaje s limetkovou hranou, mapa s pruhem */
export function K1() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading dark kicker={kicker} title={title} text={text} />
          <Fotka className={`mt-10 h-64 sm:h-80 ${roh}`} />
          <dl className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
            <div className="border-l-[6px] border-volt bg-black/25 p-6">
              <dt className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Adresa</dt>
              <dd className="mt-2 text-lg">
                {kontakt.adresa}
                <br />
                {kontakt.mesto}
              </dd>
              <Navigovat className="mt-2 text-sm text-white/70 hover:text-white" />
            </div>
            <div className="border-l-[6px] border-signal bg-black/25 p-6">
              <dt className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Telefon</dt>
              <dd className="mt-2 text-lg">
                <a href={tel(kontakt.telefon)} className="font-display font-bold hover:text-volt">
                  {kontakt.telefon}
                </a>
              </dd>
              <TelefonyInstruktoru className="mt-1 text-white/65" />
            </div>
          </dl>
        </div>
        <div className="lg:pt-24">
          <ContactForm />
        </div>
      </div>
      <div className="border-t-4 border-volt">
        <Mapa className="h-80" />
      </div>
    </section>
  );
}

/* K2 – mapa přes celou šířku, na ní tmavá karta s údaji a bílý formulář */
export function K2() {
  return (
    <section className="relative bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8">
        <SectionHeading dark kicker={kicker} title={title} text={text} />
      </div>
      <div className="relative">
        <Mapa className="h-[22rem] lg:absolute lg:inset-0 lg:h-full" />
        <div className="relative mx-auto grid max-w-7xl gap-1.5 px-5 py-10 sm:px-8 lg:pointer-events-none lg:grid-cols-[22rem_1fr_28rem] lg:py-16">
          <div className={`pointer-events-auto self-start bg-ink p-8 shadow-2xl ${roh}`}>
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Pobočka</p>
            <p className="mt-3 font-display text-2xl font-bold">{kontakt.adresa}</p>
            <p className="text-white/70">{kontakt.mesto}</p>
            <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className="skew-shape mt-6 inline-block bg-volt px-6 py-3 font-display font-bold uppercase tracking-wide text-ink">
              Navigovat
            </a>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Telefon</p>
              <a href={tel(kontakt.telefon)} className="mt-2 block font-display text-2xl font-bold hover:text-volt">
                {kontakt.telefon}
              </a>
              <TelefonyInstruktoru className="mt-2 text-white/65" />
            </div>
          </div>
          <div />
          <div className="pointer-events-auto self-start">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

/* K3 – světlá: tři barevné dlaždice nahoře, pod nimi fotka a formulář, mapa dole */
export function K3() {
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="mt-12 grid gap-1.5 md:grid-cols-3">
          <a href={kontakt.mapaOdkaz} target="_blank" rel="noreferrer" className="group flex flex-col justify-between bg-signal p-7 text-white">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white/70">Adresa</span>
            <span className="mt-6 font-display text-2xl font-bold">
              {kontakt.adresa}
              <span className="block text-lg font-semibold text-white/80">{kontakt.mesto}</span>
            </span>
            <span className="mt-4 text-sm font-semibold text-white/80 group-hover:text-white">Navigovat →</span>
          </a>
          <div className="flex flex-col justify-between bg-volt p-7 text-ink">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-ink/60">Telefon</span>
            <a href={tel(kontakt.telefon)} className="mt-6 font-display text-3xl font-bold hover:underline">
              {kontakt.telefon}
            </a>
            <TelefonyInstruktoru className="mt-4 text-ink/70" />
          </div>
          <a href={kontakt.instagram} target="_blank" rel="noreferrer" className={`group flex flex-col justify-between bg-ink p-7 text-white ${roh}`}>
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Instagram</span>
            <span className="mt-6 font-display text-2xl font-bold">@autoskolactyrka</span>
            <span className="mt-4 text-sm font-semibold text-white/70 group-hover:text-white">Sledujte nás →</span>
          </a>
        </div>
        <div className="mt-1.5 grid gap-1.5 lg:grid-cols-[1fr_1.2fr]">
          <Fotka className="h-full min-h-72" />
          <ContactForm />
        </div>
        <Mapa className={`mt-1.5 h-80 ${rohMaly}`} />
      </div>
    </section>
  );
}

/* K4 – velká fotka vlevo se šikmým okrajem, vpravo tmavý formulář */
export function K4() {
  return (
    <section className="bg-ink text-white">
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

/* K5 – vizitka: obří telefon, štítky s čísly instruktorů, mapa a fotka v rámech */
export function K5() {
  return (
    <section className="bg-glow text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading dark kicker={kicker} title={title} text={text} />
            <p className="mt-12 font-display text-sm font-bold uppercase tracking-[0.2em] text-volt">Zavolejte nám</p>
            <a href={tel(kontakt.telefon)} className="mt-2 block font-display text-5xl font-bold hover:text-volt sm:text-6xl">
              {kontakt.telefon}
            </a>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {kontakt.telefonyInstruktoru.map((t) => (
                <a key={t} href={tel(t)} className="skew-shape bg-white/10 px-5 py-2.5 text-sm font-semibold transition hover:bg-volt hover:text-ink">
                  {t}
                </a>
              ))}
            </div>
            <div className="mt-10 flex items-start gap-4 border-t border-white/10 pt-8">
              <span className="mt-2 h-4 w-7 shrink-0 -skew-x-[20deg] bg-signal" />
              <div>
                <p className="font-display text-2xl font-bold">{kontakt.adresa}</p>
                <p className="text-white/70">{kontakt.mesto}</p>
                <Navigovat className="mt-2 text-sm text-volt" />
              </div>
            </div>
          </div>
          <ContactForm tmavy />
        </div>
        <div className="mt-12 grid gap-1.5 lg:grid-cols-[1.4fr_1fr]">
          <div className={`bg-volt p-1.5 ${roh}`}>
            <Mapa className={`h-80 ${roh}`} />
          </div>
          <Fotka className="h-80" sizes="(min-width: 1024px) 35vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
