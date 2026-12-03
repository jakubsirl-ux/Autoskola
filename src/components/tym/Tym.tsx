import { tym } from "@/data/site";
import { LogoMark } from "../Logo";
import { SectionHeading } from "../SectionHeading";

const roh = "[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_2rem,100%_100%,0_100%)]";
const kicker = "Náš tým";
const title = "Instruktoři s trpělivostí";
const text = "Vysvětlujeme v klidu a srozumitelně. Instruktora si u nás můžete vybrat sami.";
const pismeno = (j: string) => j.charAt(0);

/** Sekce „Náš tým“: karty se zkoseným rohem a iniciálou, pod jménem limetkový pruh */
export function Tym() {
  return (
    <section id="nas-tym" className="bg-white">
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
