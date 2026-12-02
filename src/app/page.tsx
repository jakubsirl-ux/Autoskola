import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CourseTabs } from "@/components/CourseTabs";
import { LogoMark } from "@/components/Logo";
import { SectionHeading } from "@/components/SectionHeading";
import { dotazy, kontakt, kurzy, prubeh, tym, vyhody } from "@/data/site";
import pobocka from "../../public/pobocka.jpg";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

export default function Home() {
  return (
    <>
      {/* ÚVOD */}
      <section className="bg-glow relative overflow-hidden text-white">
        <LogoMark className="pointer-events-none absolute -right-24 top-24 w-[42rem] max-w-none text-volt opacity-[0.07] lg:hidden" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pb-28 lg:pt-40">
          <div>
            <p className="skew-shape inline-block bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur">
              Rodinná autoškola · Dolní Břežany
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] sm:text-7xl">
              Zařaďte s&nbsp;námi <span className="text-volt">správnou rychlost.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Trpěliví instruktoři, klidná atmosféra a příprava, po které budete za volantem
              opravdu jistí. Od přihlášky až po řidičák.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/prihlasit-se"
                className="skew-shape bg-volt px-8 py-4 text-lg font-bold text-ink transition hover:bg-volt-bright"
              >
                Přihlásit se do kurzu
              </Link>
              <Link
                href="#cenik"
                className="skew-shape bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Ceník kurzů
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 -z-10 rounded-full bg-ember/30 blur-3xl" />
            <LogoMark className="w-full text-volt drop-shadow-[0_20px_60px_rgba(195,209,25,0.35)]" />
            <div className="absolute -bottom-6 left-0 rounded-2xl bg-white p-5 text-ink shadow-2xl">
              <p className="text-sm text-ink/60">Máte otázku? Zavolejte nám</p>
              <a href={tel} className="font-display text-2xl font-bold hover:text-signal">
                {kontakt.telefon}
              </a>
            </div>
          </div>
        </div>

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
      </section>

      {/* PRŮBĚH */}
      <section id="prubeh" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          kicker="Jak kurzy probíhají"
          title="Čtyři kroky k řidičáku"
          text="Celý kurz vás provedeme krok za krokem. Nemusíte nic řešit sami."
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {prubeh.map((k, i) => (
            <li
              key={k.titulek}
              className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="font-display text-6xl font-bold text-signal/30 transition group-hover:text-signal">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">{k.titulek}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{k.text}</p>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-signal to-volt transition group-hover:scale-x-100" />
            </li>
          ))}
        </ol>
      </section>

      {/* CENÍK */}
      <section id="cenik" className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <SectionHeading
            dark
            kicker="Ceník a služby"
            title="Vyberte si kurz, který vám sedne"
            text="Ceny zahrnují teorii, praktické jízdy i výcvik. Platit se dá i na splátky."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {kurzy.map((k) => (
              <article
                key={k.id}
                className="group flex flex-col rounded-3xl bg-ink-soft p-7 ring-1 ring-white/10 transition hover:ring-volt/60"
              >
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-white/10 px-3 py-1">{k.vek}</span>
                  {k.delka && <span className="rounded-full bg-white/10 px-3 py-1">{k.delka}</span>}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{k.nazev}</h3>
                <p className="mt-2 flex-1 text-white/65">{k.kratce}</p>
                <p className="mt-6 font-display text-4xl font-bold text-volt">
                  {k.cena}
                  {k.jednotka && <span className="ml-1 text-lg text-white/60">{k.jednotka}</span>}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <Link
                    href="/prihlasit-se"
                    className="skew-shape bg-volt px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-volt-bright"
                  >
                    Přihlásit se
                  </Link>
                  <a
                    href={`#popis-${k.id}`}
                    className="px-3 py-2.5 text-sm font-semibold text-white/70 transition hover:text-white"
                  >
                    Detail kurzu →
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/50">
            Správní poplatek za první zkoušku je 700 Kč (hradí se magistrátu). Opakovaný test 100
            Kč, opakovaná jízda 400 Kč. Lékařský posudek a jízdy navíc se hradí zvlášť.
          </p>
        </div>
      </section>

      {/* POPIS KURZŮ */}
      <section id="popis-kurzu" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          kicker="Popis kurzů"
          title="Co vás v kurzu čeká"
          text="Podmínky, rozsah výcviku a co všechno budete smět řídit."
        />
        <CourseTabs />
      </section>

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
      <section id="caste-dotazy" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker="Časté dotazy"
              title="Na co se nás ptáte"
              text="Nenašli jste odpověď? Zavolejte nám, rádi vše vysvětlíme."
            />
            <a
              href={tel}
              className="skew-shape mt-8 inline-block bg-signal px-7 py-3.5 font-bold text-white transition hover:bg-signal-dark"
            >
              {kontakt.telefon}
            </a>
          </div>
          <div className="divide-y divide-ink/10 rounded-3xl bg-white px-6 shadow-sm ring-1 ring-ink/5 sm:px-8">
            {dotazy.map((d) => (
              <details key={d.otazka} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold sm:text-lg">
                  {d.otazka}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-signal transition group-open:rotate-45 group-open:bg-signal group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-12 leading-relaxed text-ink/70">{d.odpoved}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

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
          title="Mapa – Autoškola Čtyřka, U náměstí 711, Dolní Břežany"
          src={kontakt.mapaEmbed}
          className="h-80 w-full border-0 grayscale-[0.4]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
