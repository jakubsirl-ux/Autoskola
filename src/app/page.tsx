import { Cenik } from "@/components/cenik/Cenik";
import { Dotazy } from "@/components/dotazy/Dotazy";
import { Kontakt } from "@/components/kontakt/Kontakt";
import { PopisKurzu } from "@/components/popis/PopisKurzu";
import { Prubeh } from "@/components/prubeh/Prubeh";
import { Teorie } from "@/components/teorie/Teorie";
import { Tym } from "@/components/tym/Tym";
import { Uvod } from "@/components/uvod/Uvod";

export default function Home() {
  return (
    <>
      {/* ÚVOD */}
      <Uvod />

      {/* PRŮBĚH */}
      <Prubeh />
      <Teorie />

      {/* CENÍK */}
      <Cenik />

      {/* POPIS KURZŮ */}
      <PopisKurzu />

      {/* TÝM */}
      <Tym />

      {/* ČASTÉ DOTAZY */}
      <Dotazy />

      {/* KONTAKT */}
      <Kontakt />
    </>
  );
}
