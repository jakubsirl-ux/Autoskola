import { kontakt, tym } from "@/data/site";
import { LogoMark } from "../Logo";
import { SectionHeading } from "../SectionHeading";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;
const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";
const kicker = "Náš tým";
const title = "Instruktoři s trpělivostí";
const text = "Vysvětlujeme v klidu a srozumitelně. Instruktora si u nás můžete vybrat sami.";
const pismeno = (j: string) => j.charAt(0);

/* T1 – současná mřížka, zostřená: karty se zkoseným rohem, pod jménem limetkový pruh */
export function T1() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="mt-14 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          {tym.map((c, i) => (
            <div key={c.jmeno} className="group">
              <div
                className={`relative flex aspect-[4/5] items-end overflow-hidden p-6 ${roh} ${
                  i % 2 === 0 ? "bg-gradient-to-br from-signal to-ink" : "bg-gradient-to-br from-ember to-signal-dark"
                }`}
              >
                <LogoMark className="absolute -right-6 -top-4 w-40 text-white/10 transition duration-500 group-hover:scale-110" />
                <span className="font-display text-8xl font-bold leading-none text-white/90">{pismeno(c.jmeno)}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="h-3 w-5 -skew-x-[20deg] bg-volt transition-all group-hover:w-8" />
                <p className="font-display text-xl font-bold">{c.jmeno}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* T2 – tmavá sekce, obrysová písmena v limetkové, karta po najetí zčervená */
export function T2() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading dark kicker={kicker} title={title} text={text} />
        <div className="mt-14 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          {tym.map((c, i) => (
            <div key={c.jmeno} className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden bg-ink-soft p-6 transition hover:bg-signal">
              <span className="font-display text-sm font-bold text-volt group-hover:text-white/70">0{i + 1}</span>
              <span
                aria-hidden
                className="absolute -bottom-10 -right-4 font-display text-[16rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_rgb(195_209_25/0.5)] group-hover:[-webkit-text-stroke:2px_rgb(255_255_255/0.5)]"
              >
                {pismeno(c.jmeno)}
              </span>
              <p className="relative font-display text-2xl font-bold">{c.jmeno}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* T3 – nadpis vlevo, vpravo šikmé karty vedle sebe a tlačítko pro výběr instruktora */
export function T3() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading kicker={kicker} title={title} text={text} />
          <a href={tel} className="skew-shape mt-8 inline-block bg-signal px-7 py-3.5 font-display font-bold uppercase tracking-wide text-white transition hover:bg-signal-dark">
            Vybrat instruktora
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
          {tym.map((c, i) => (
            <div key={c.jmeno} className={`group text-center ${i % 2 === 1 ? "sm:mt-12" : ""}`}>
              <div className="mx-auto flex aspect-[3/5] items-center justify-center bg-signal transition group-hover:bg-ink [clip-path:polygon(25%_0,100%_0,75%_100%,0_100%)]">
                <span className="font-display text-7xl font-bold text-volt">{pismeno(c.jmeno)}</span>
              </div>
              <p className="mt-4 font-display text-lg font-bold">{c.jmeno}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* T4 – typografická: jména velkým písmem pod sebou, řádek po najetí zčervená */
export function T4() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading kicker={kicker} title={title} text={text} />
          <a href={tel} className="mt-8 inline-flex items-center gap-3 font-display text-xl font-bold hover:text-signal">
            <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
            {kontakt.telefon}
          </a>
        </div>
        <ul className="border-t-2 border-ink">
          {tym.map((c, i) => (
            <li key={c.jmeno} className="group relative flex items-center gap-6 overflow-hidden border-b border-ink/10 px-4 py-6 transition hover:bg-signal hover:text-white">
              <span className="font-display text-sm font-bold text-signal group-hover:text-volt">0{i + 1}</span>
              <span className="flex-1 font-display text-5xl font-bold sm:text-6xl">{c.jmeno}</span>
              <LogoMark className="w-20 text-ink/10 transition group-hover:text-volt" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* T5 – karty s místem pro fotku (zatím šrafování a iniciála), dole tmavý box s výzvou */
export function T5() {
  return (
    <section className="bg-[#f1efec]">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading kicker={kicker} title={title} text={text} />
        <div className="mt-14 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
          {tym.map((c) => (
            <div key={c.jmeno} className="group bg-white">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-[repeating-linear-gradient(-55deg,#f1efec_0_12px,#e8e4df_12px_24px)]">
                <span className="font-display text-8xl font-bold text-ink/15 transition group-hover:text-signal">{pismeno(c.jmeno)}</span>
                <span className="absolute bottom-0 left-0 h-2 w-full origin-left scale-x-0 bg-volt transition-transform group-hover:scale-x-100" />
              </div>
              <div className="flex items-center gap-3 p-5">
                <span className="h-3 w-5 -skew-x-[20deg] bg-signal" />
                <p className="font-display text-xl font-bold">{c.jmeno}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={`mt-1.5 flex flex-wrap items-center justify-between gap-6 bg-ink p-8 text-white ${roh}`}>
          <p className="text-lg">
            <span className="font-display font-bold text-volt">Instruktora si vyberete sami.</span> Zavolejte a domluvíme, kdo vám sedne.
          </p>
          <a href={tel} className="skew-shape bg-volt px-7 py-3.5 font-display font-bold text-ink transition hover:bg-volt-bright">
            {kontakt.telefon}
          </a>
        </div>
      </div>
    </section>
  );
}
