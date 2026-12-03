import type { Metadata } from "next";
import Image from "next/image";
import { Uvod } from "@/components/uvod/Uvod";
import pobocka from "../../../public/pobocka.jpg";

export const metadata: Metadata = { title: "Návrhy úvodu", robots: { index: false, follow: false } };

/** A: fotka přes celou šířku, zleva ji překrývá tma, aby byl text čitelný */
const A = (
  <div className="absolute inset-0">
    <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="100vw" className="object-cover object-[70%_55%] opacity-55" />
    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
  </div>
);

/** B: ostrý zkosený panel vpravo, fotka výraznější, podél hrany limetkový pruh */
const B = (
  <div className="absolute inset-y-0 right-0 hidden w-[52%] lg:block">
    <div className="absolute inset-y-0 -left-4 w-3 -skew-x-[14deg] bg-volt" />
    <div className="absolute inset-0 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
      <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="52vw" className="object-cover object-[65%_center] opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
    </div>
  </div>
);

/** C: fotka posunutá doleva za text, logo vpravo zůstává na čistém červeném pozadí */
const C = (
  <div className="absolute inset-y-0 left-0 w-[65%] [mask-image:linear-gradient(to_left,transparent,black_55%)]">
    <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="65vw" className="object-cover object-[60%_center] opacity-30" />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/70" />
  </div>
);

/** D: fotka jako spodní pás přes celou šířku, nahoře se ztrácí do tmy, výlohou za dlaždicemi výhod */
const D = (
  <div className="absolute inset-x-0 bottom-0 h-[80%] [mask-image:linear-gradient(to_bottom,transparent,black_55%)]">
    <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="100vw" className="object-cover object-[center_55%] opacity-55" />
    <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />
  </div>
);

const varianty = [
  ["A", "Přes celou šířku, zleva tma", A],
  ["B", "Zkosený panel vpravo s limetkovou hranou", B],
  ["C", "Fotka vlevo za textem", C],
  ["D", "Spodní pás přes celou šířku", D],
] as const;

export default function NavrhyUvod() {
  return (
    <>
      {varianty.map(([id, popis, pozadi]) => (
        <div key={id} id={`varianta-${id}`}>
          <div className="relative z-10 bg-volt px-5 py-3 font-display font-bold text-ink">
            Varianta {id}: {popis}
          </div>
          <Uvod pozadi={pozadi} />
        </div>
      ))}
    </>
  );
}
