import type { Metadata } from "next";
import { TeorieObsah } from "@/components/teorie/Teorie";
import { zpracujLekce } from "@/components/teorie/lekce";

export const metadata: Metadata = { title: "Náhled: termíny teorie", robots: { index: false, follow: false } };

/** Ukázková data ve stejném tvaru, v jakém je vrátí Google tabulka (CSV). Slouží jen pro náhled vzhledu. */
const ukazka = `Datum,Čas,Téma
5. 1. 2027,17:00,Pravidla provozu na pozemních komunikacích
7.1.2027,17:00,Dopravní značky a světelné signály
12. 1. 2027,17:30,Křižovatky a přednost v jízdě
14. 1. 2027,17:00,"Teorie řízení, bezpečná jízda"
19. 1. 2027,16:30,Zdravotní příprava
21. 1. 2027,17:00,Údržba vozidla
1. 1. 2020,17:00,Stará lekce (nemá se zobrazit)`;

export default function NahledTeorie() {
  return <TeorieObsah lekce={zpracujLekce(ukazka, "2026-12-14")} />;
}
