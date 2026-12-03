import type { Metadata } from "next";
import Image from "next/image";
import { Uvod } from "@/components/uvod/Uvod";
import pobocka from "../../../public/pobocka.jpg";

export const metadata: Metadata = { title: "Návrhy úvodu", robots: { index: false, follow: false } };

/** Stejná fotka jako teď (průhlednost, ztmavení, přechod), mění se jen to, jak daleko doleva sahá */
function Fotka({ obal, maska = "[mask-image:linear-gradient(to_right,transparent,black_45%)]" }: { obal: string; maska?: string }) {
  return (
    <div className={`absolute inset-y-0 ${obal} ${maska}`}>
      <Image src={pobocka} alt="" placeholder="blur" fill priority sizes="80vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
    </div>
  );
}

const varianty = [
  ["0", "Současný stav (60 % šířky zprava)", <Fotka key="0" obal="right-0 w-[60%]" />],
  ["1", "Trochu doleva (66 %)", <Fotka key="1" obal="right-0 w-[66%]" />],
  ["2", "Víc doleva (74 %)", <Fotka key="2" obal="right-0 w-[74%]" />],
  ["3", "Až za text (82 %), přechod začíná dřív", <Fotka key="3" obal="right-0 w-[82%]" maska="[mask-image:linear-gradient(to_right,transparent,black_35%)]" />],
  [
    "4",
    "Stejná šířka, celá posunutá doleva (vpravo se ztrácí)",
    <Fotka key="4" obal="right-[10%] w-[60%]" maska="[mask-image:linear-gradient(to_right,transparent,black_40%,black_80%,transparent)]" />,
  ],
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
