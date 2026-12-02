// Veškerý obsah webu na jednom místě. Texty, ceny a kontakty upravujte tady.

export const kontakt = {
  telefon: "+420 721 080 126",
  telefonyInstruktoru: ["+420 773 242 528", "+420 737 350 283", "+420 724 889 808"],
  adresa: "U náměstí 711",
  mesto: "252 41 Dolní Břežany",
  instagram: "https://www.instagram.com/autoskolactyrka/",
  mapaEmbed:
    "https://maps.google.com/maps?q=U%20n%C3%A1m%C4%9Bst%C3%AD%20711%2C%20Doln%C3%AD%20B%C5%99e%C5%BEany&z=16&output=embed",
  mapaOdkaz: "https://maps.google.com/?q=U+náměstí+711,+Dolní+Břežany",
  zadostPdf:
    "https://md.gov.cz/getattachment/Dokumenty/Silnicni-doprava/Autoskoly/Zadost-o-prijeti-k-vyuce-a-vycviku/zaDOSTOPrIJETikvyuceavycviku2013.pdf.aspx",
};

export const navigace = [
  { label: "Průběh", href: "/#prubeh" },
  { label: "Ceník", href: "/#cenik" },
  { label: "Popis kurzů", href: "/#popis-kurzu" },
  { label: "Tým", href: "/#nas-tym" },
  { label: "Dotazy", href: "/#caste-dotazy" },
  { label: "Kontakt", href: "/#kontakt" },
];

export type Kurz = {
  id: string;
  nazev: string;
  kratce: string;
  cena: string;
  jednotka?: string;
  delka?: string;
  vek: string;
  overit?: boolean;
};

export const kurzy: Kurz[] = [
  {
    id: "b",
    nazev: "Skupina B – manuál",
    kratce: "Klasický kurz na osobní auto s manuální převodovkou.",
    cena: "25 000 Kč",
    delka: "cca 3 měsíce",
    vek: "od 17 let",
  },
  {
    id: "automat",
    nazev: "Skupina B – automat",
    kratce: "Výcvik jen na autě s automatickou převodovkou.",
    cena: "28 000 Kč",
    delka: "cca 3 měsíce",
    vek: "od 17 let",
  },
  {
    id: "express",
    nazev: "B Express",
    kratce: "Zrychlený kurz, ke zkoušce během pár týdnů.",
    cena: "35 000 Kč",
    delka: "cca 1 měsíc",
    vek: "od 17 let",
  },
  {
    id: "vip",
    nazev: "B VIP",
    kratce: "Vyzvednutí kdekoliv, večery i víkendy, prémiový přístup.",
    cena: "40 000 Kč",
    vek: "od 17 let",
  },
  {
    id: "be",
    nazev: "Skupina B+E",
    kratce: "Řidičák na přívěs nad 750 kg pro držitele skupiny B.",
    cena: "12 000 Kč",
    delka: "cca 1 měsíc",
    vek: "od 18 let",
    overit: true,
  },
  {
    id: "kondicni",
    nazev: "Kondiční jízdy",
    kratce: "Individuální lekce pro rozježdění bez stresu.",
    cena: "800 Kč",
    jednotka: "/ 45 min",
    vek: "od 18 let",
  },
];

export type PopisKurzu = {
  id: string;
  zalozka: string;
  nadpis: string;
  odstavce: string[];
  body?: string[];
};

export const popisyKurzu: PopisKurzu[] = [
  {
    id: "b",
    zalozka: "Skupina B",
    nadpis: "Řidičské oprávnění skupiny B",
    odstavce: [
      "Základní věková hranice je 18 let. Od 17 let se můžete přihlásit v režimu L17 s mentorem – výcvik pak může začít až o 18 měsíců dřív. K přihlášce potřebujete posudek o zdravotní způsobilosti od praktického lékaře.",
      "Výcvik zahrnuje teorii (pravidla provozu, zdravověda, základy údržby vozidla) a zákonné minimum 28 jízd po 45 minutách. Zkouška se skládá z testu na počítači (eTesty) a praktické jízdy se zkušebním komisařem.",
    ],
    body: [
      "Osobní auta a dodávky do 3 500 kg a 8 míst pro cestující",
      "Přívěs do 750 kg",
      "Bonus: skupina AM – skútry s automatem do 125 ccm",
    ],
  },
  {
    id: "express",
    zalozka: "B Express",
    nadpis: "Zrychlený kurz B Express",
    odstavce: [
      "Intenzivní tempo pro ty, kdo potřebují řidičák rychle. Absolvujete 28 hodin jízd a kompletní teorii a ke zkoušce můžete jít během několika týdnů.",
      "Rozsah výcviku zůstává stejný jako u klasického kurzu – zrychlení je jen v hustotě lekcí, ne ve zkratkách.",
    ],
  },
  {
    id: "vip",
    zalozka: "B VIP",
    nadpis: "Kurz B VIP",
    odstavce: [
      "Maximální pohodlí a flexibilita. Jízdy plánujeme podle vás, včetně večerů a víkendů.",
    ],
    body: ["Vyzvednutí a odvezení domů, do práce nebo do školy", "Termíny i večer a o víkendu"],
  },
  {
    id: "automat",
    zalozka: "B Automat",
    nadpis: "Kurz B Automat",
    odstavce: [
      "Celý výcvik probíhá na autě s automatickou převodovkou. Do řidičského průkazu se zapisuje harmonizační kód 78 – oprávnění platí jen pro vozidla s automatem.",
    ],
  },
  {
    id: "be",
    zalozka: "B+E",
    nadpis: "Rozšíření na skupinu B+E",
    odstavce: [
      "Pro tažení přívěsu nad 750 kg. Celková hmotnost soupravy může být až 7 000 kg (tažné vozidlo i přívěs do 3,5 t). Podmínkou je platné řidičské oprávnění skupiny B.",
      "Výcvik obsahuje 8 hodin jízd se zaměřením na couvání a manévrování se soupravou.",
    ],
  },
  {
    id: "kondicni",
    zalozka: "Kondiční jízdy",
    nadpis: "Kondiční jízdy",
    odstavce: [
      "Pro řidiče, kteří dlouho neřídili nebo si za volantem nevěří. Jezdíme v autě s dvojitými pedály, takže je instruktor vždy připravený zasáhnout.",
      "Zaměření si vybíráte sami – parkování, vaše každodenní trasa, jízda po dálnici.",
    ],
  },
];

export const prubeh = [
  {
    titulek: "Přihláška",
    text: "Vyberete si kurz, vyplníte žádost o přijetí a od praktického lékaře si vyzvednete posudek.",
  },
  {
    titulek: "Teorie",
    text: "Pravidla provozu, zdravověda a údržba vozidla v nové moderní učebně v Dolních Břežanech.",
  },
  {
    titulek: "Jízdy",
    text: "Minimálně 28 jízd po 45 minutách s trpělivým instruktorem. Termíny plánujeme individuálně.",
  },
  {
    titulek: "Zkouška",
    text: "Test na počítači a praktická jízda s komisařem. Pak už jen převezmete řidičák.",
  },
];

export const vyhody = [
  "Výběr instruktora",
  "Platba na splátky po domluvě",
  "Nová moderní učebna",
  "Přestup z jiné autoškoly",
];

export const tym = [
  { jmeno: "Jakub" },
  { jmeno: "Věra" },
  { jmeno: "Martin F." },
  { jmeno: "Martin Č." },
];

export const dotazy = [
  {
    otazka: "Co potřebuji k zápisu?",
    odpoved:
      "Posudek o zdravotní způsobilosti od praktického lékaře a vyplněnou žádost o přijetí k výuce a výcviku (ke stažení na stránce Přihlásit se).",
  },
  {
    otazka: "Jak se do autoškoly přihlásím?",
    odpoved:
      "Postup najdete na stránce Přihlásit se. Nebo rovnou zavolejte některému z instruktorů a vše domluvíme.",
  },
  {
    otazka: "Co je v ceně kurzu?",
    odpoved:
      "Teorie, praktické jízdy a výcvik. Správní poplatky, lékařský posudek a případné jízdy navíc se obvykle hradí zvlášť.",
  },
  { otazka: "Dá se platit na splátky?", odpoved: "Ano, po vzájemné domluvě." },
  {
    otazka: "Vrací se peníze, když kurz nedokončím?",
    odpoved: "Záleží na tom, v jaké fázi kurz ukončíte, a na podmínkách. Rádi vám vše vysvětlíme.",
  },
  { otazka: "Jak často probíhají jízdy?", odpoved: "Termíny jízd plánujeme individuálně podle vás." },
  {
    otazka: "Můžu si domluvit místo začátku nebo konce jízdy?",
    odpoved: "V některých případech ano, po domluvě s instruktorem. U kurzu B VIP je vyzvednutí samozřejmostí.",
  },
  {
    otazka: "Jak probíhá závěrečná zkouška?",
    odpoved:
      "Skládá se z testu na počítači a praktické jízdy se zkušebním komisařem. Když se nepovede, domluvíme opravný termín – obvykle co nejdřív podle kapacity úřadu.",
  },
  {
    otazka: "Kolik stojí zkouška a případné opravy?",
    odpoved:
      "První zkouška stojí 700 Kč (platí se magistrátu). Opakovaný test 100 Kč, opakovaná jízda 400 Kč.",
  },
  {
    otazka: "Kde sídlíte a kde probíhá teorie?",
    odpoved: "U náměstí 711 v Dolních Břežanech. Teorie probíhá v naší nové moderní učebně.",
  },
  { otazka: "Dá se teorie studovat online?", odpoved: "Zatím ne, ale připravujeme to." },
  {
    otazka: "Mají instruktoři trpělivý přístup?",
    odpoved: "Ano. Zakládáme si na klidném a srozumitelném vysvětlování bez stresu.",
  },
  {
    otazka: "Můžu k vám přestoupit z jiné autoškoly?",
    odpoved:
      "Ano. Stačí, když vám původní autoškola vystaví potvrzení o odučených hodinách a lekcích.",
  },
  {
    otazka: "Jezdíte i o víkendech nebo večer?",
    odpoved: "Podle kurzu a předchozí domluvy ano.",
  },
  { otazka: "Můžu si vybrat instruktora?", odpoved: "Ano, můžete si vybrat ze všech našich instruktorů." },
];
