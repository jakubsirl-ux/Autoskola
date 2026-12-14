import { Cenik } from "@/components/cenik/Cenik";
import { Dotazy } from "@/components/dotazy/Dotazy";
import { Kontakt } from "@/components/kontakt/Kontakt";
import { PopisKurzu } from "@/components/popis/PopisKurzu";
import { Prubeh } from "@/components/prubeh/Prubeh";
import { Tym } from "@/components/tym/Tym";
import { Uvod } from "@/components/uvod/Uvod";
import { strukturovanaData } from "@/data/seo";
import { kontakt, WEB } from "@/data/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(strukturovanaData(WEB, kontakt)).replace(/</g, "\\u003c") }}
      />
      {/* ÚVOD */}
      <Uvod />

      {/* PRŮBĚH */}
      <Prubeh />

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
