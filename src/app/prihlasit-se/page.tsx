import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { kontakt } from "@/data/site";

export const metadata: Metadata = {
  title: "Přihlásit se",
  description: "Jak se přihlásit do Autoškoly Čtyřka – krok za krokem, žádost ke stažení a kontakt.",
};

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
    text: "Po domluvě podmínek zaplatíte kurz – na splátky je to možné po dohodě. A můžete vyrazit!",
  },
];

export default function PrihlasitSe() {
  return (
    <>
      <section className="bg-glow text-white">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
          <p className="skew-shape inline-block bg-volt px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink">
            Přihláška
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
            Jak se přihlásit
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">
            Pět jednoduchých kroků. Zabere to pár dní a většinu z toho zvládnete z domova.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <ol className="relative space-y-5 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-signal before:to-volt">
          {kroky.map((k, i) => (
            <li key={k.titulek} className="relative flex gap-6">
              <span className="skew-shape relative z-10 flex h-14 w-14 shrink-0 items-center justify-center bg-signal font-display text-xl font-bold text-white">
                {i + 1}
              </span>
              <div className="flex-1 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 sm:p-7">
                <h2 className="font-display text-xl font-bold sm:text-2xl">{k.titulek}</h2>
                <p className="mt-2 leading-relaxed text-ink/70">{k.text}</p>
                {k.akce &&
                  (k.akce.href.startsWith("/") ? (
                    <Link
                      href={k.akce.href}
                      className="mt-4 inline-block font-semibold text-signal hover:text-signal-dark"
                    >
                      {k.akce.label} →
                    </Link>
                  ) : (
                    <a
                      href={k.akce.href}
                      {...("external" in k.akce ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="skew-shape mt-4 inline-block bg-volt px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-volt-bright"
                    >
                      {k.akce.label}
                    </a>
                  ))}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-center font-display text-2xl font-bold">
          Zařaďte s námi správnou rychlost, <span className="text-signal">těšíme se na vás!</span>
        </p>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Máte dotaz k přihlášce?</h2>
            <p className="mt-4 text-lg text-ink/70">
              Napište nám, nebo se zastavte na pobočce {kontakt.adresa}, {kontakt.mesto}.
            </p>
            <a
              href={tel}
              className="skew-shape mt-8 inline-block bg-signal px-7 py-3.5 font-bold text-white transition hover:bg-signal-dark"
            >
              {kontakt.telefon}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
