// Veškerý obsah webu na jednom místě. Texty, ceny a kontakty upravujte tady.

/** Hlavní adresa webu (doména bez www přesměrovává sem) */
export const WEB = "https://www.autoskolactyrka.cz";

export const kontakt = {
  telefon: "+420 721 080 126",
  telefonyInstruktoru: ["+420 773 242 528", "+420 737 350 283", "+420 724 889 808"],
  adresa: "U náměstí 711",
  mesto: "252 41 Dolní Břežany",
  oteviraciDoba: { dny: "Pondělí, středa, neděle", cas: "18:00 do 20:00", jinak: "nebo po telefonické domluvě" },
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
  skupina: "B" | "dalsi";
  vek?: string;
  frekvence?: string;
  /** počet jízd týdně – pro vizuální porovnání kurzů B */
  jizdyTydne?: number;
  obsah?: string[];
  pozn?: string;
};

export const kurzy: Kurz[] = [
  {
    id: "b",
    nazev: "Standardní kurz B",
    kratce: "Klasický kurz v klidném tempu, jízdy jednou týdně.",
    cena: "25 990 Kč",
    skupina: "B",
    vek: "od 16,5 roku",
    frekvence: "1× týdně, bez víkendu",
    jizdyTydne: 1,
  },
  {
    id: "express",
    nazev: "Rychlý kurz B",
    kratce: "Zrychlené tempo pro ty, kdo potřebují řidičák dřív.",
    cena: "33 990 Kč",
    skupina: "B",
    vek: "od 16,5 roku",
    frekvence: "3× týdně + víkend",
    jizdyTydne: 3,
  },
  {
    id: "vip",
    nazev: "VIP kurz B",
    kratce: "Nejrychlejší tempo, vyzvednutí kdekoliv a maximální flexibilita.",
    cena: "39 990 Kč",
    skupina: "B",
    vek: "od 16,5 roku",
    frekvence: "4× týdně vč. víkendu",
    jizdyTydne: 4,
  },
  {
    id: "skoleni",
    nazev: "Školení začínajících řidičů",
    kratce: "Teorie, jízdy a společné vyhodnocení pro čerstvé řidiče.",
    cena: "14 990 Kč",
    skupina: "dalsi",
    obsah: ["1 h teorie", "3 h jízdy", "1 h vyhodnocení"],
  },
  {
    id: "be",
    nazev: "Skupina B+E",
    kratce: "Řidičák na přívěs nad 750 kg pro držitele skupiny B.",
    cena: "12 990 Kč",
    skupina: "dalsi",
    vek: "od 18 let",
  },
  {
    id: "kondicni",
    nazev: "Kondiční jízdy",
    kratce: "Individuální lekce pro rozježdění bez stresu.",
    cena: "990 Kč",
    jednotka: "/ 45 min",
    skupina: "dalsi",
    pozn: "V rámci kurzu 790 Kč / 45 min",
  },
];

export type Doplnek = {
  nazev: string;
  cena: string;
  pozn?: string;
  /** zobrazit jako příplatek „+“ */
  plus?: boolean;
  /** převzato ze vzorového screenshotu – ověřit s autoškolou */
  overit?: boolean;
};

export const doplnky: { skupina: string; polozky: Doplnek[] }[] = [
  {
    skupina: "Příplatky ke kurzu",
    polozky: [
      { nazev: "Kurz s automatickou převodovkou", cena: "4 990 Kč", plus: true, pozn: "O tuto částku se navýší cena zvoleného kurzu", overit: true },
      { nazev: "Výuka a výcvik v anglickém jazyce", cena: "5 990 Kč", plus: true, pozn: "O tuto částku se navýší cena zvoleného kurzu" },
      { nazev: "Kondiční jízda v rámci kurzu", cena: "790 Kč", pozn: "45 minut" },
    ],
  },
  {
    skupina: "Služby",
    polozky: [
      { nazev: "Převod z jiné autoškoly", cena: "6 990 Kč", pozn: "V ceně je zahrnuta jedna vyučovací hodina" },
      { nazev: "Vrácení řidičského průkazu", cena: "10 990 Kč", pozn: "Pro skupinu B, každá další skupina +4 990 Kč" },
      { nazev: "Rozložení platby na dvě splátky", cena: "1 000 Kč", overit: true },
    ],
  },
  {
    skupina: "Zkoušky",
    polozky: [
      { nazev: "Úřední poplatek k závěrečné zkoušce", cena: "700 Kč" },
      { nazev: "Opakovaný test", cena: "1 000 Kč", pozn: "Za každý další pokus" },
      { nazev: "Opakovaná jízda", cena: "1 000 Kč", pozn: "Za každý další pokus" },
    ],
  },
  {
    skupina: "Storno a zrušení",
    polozky: [
      { nazev: "Storno poplatek", cena: "3 000 Kč", pozn: "V případě přerušení kurzu ze strany žáka", overit: true },
      { nazev: "Zrušení domluvené jízdy", cena: "1 000 Kč", pozn: "24 hodin předem a méně. Neplatí při akutních zdravotních obtížích s omluvenkou od lékaře.", overit: true },
      { nazev: "Zrušená či neomluvená zkouška", cena: "1 000 Kč", pozn: "48 hodin předem a méně. Neplatí při akutních zdravotních obtížích s omluvenkou od lékaře.", overit: true },
    ],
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
      "Základní věková hranice je 18 let. Přihlásit se ale můžete dřív: výcvik může začít až 18 měsíců před 18. narozeninami, tedy už v 16 a půl letech. Od 17 let pak můžete řídit v režimu L17 s mentorem. K přihlášce potřebujete posudek o zdravotní způsobilosti od praktického lékaře.",
      "Výcvik zahrnuje teorii (pravidla provozu, zdravověda, základy údržby vozidla) a zákonné minimum 28 jízd po 45 minutách. Zkouška se skládá z testu na počítači (eTesty) a praktické jízdy se zkušebním komisařem.",
    ],
    body: [
      "Osobní auta a dodávky do 3 500 kg a 8 míst pro cestující",
      "Nebrzděný vozík do 750 kg, nebo přívěs, pokud hmotnost celé soupravy nepřesáhne 3 500 kg",
      "Bonus: skupina AM, tedy skútry s automatem do 125 ccm",
    ],
  },
  {
    id: "express",
    zalozka: "Rychlý kurz",
    nadpis: "Rychlý kurz skupiny B",
    odstavce: [
      "Intenzivní tempo pro ty, kdo potřebují řidičák rychle. Jezdíte 3× týdně a k tomu o víkendu, absolvujete 28 hodin jízd a kompletní teorii.",
      "Rozsah výcviku zůstává stejný jako u klasického kurzu. Zrychlení je jen v hustotě lekcí, ne ve zkratkách.",
    ],
  },
  {
    id: "vip",
    zalozka: "VIP kurz",
    nadpis: "VIP kurz skupiny B",
    odstavce: [
      "Maximální pohodlí a nejrychlejší tempo: jízdy 4× týdně včetně víkendu, plánované podle vás.",
    ],
    body: ["Vyzvednutí a odvezení domů, do práce nebo do školy", "Termíny i večer a o víkendu"],
  },
  {
    id: "automat",
    zalozka: "B Automat",
    nadpis: "Kurz B Automat",
    odstavce: [
      "Celý výcvik probíhá na autě s automatickou převodovkou. Do řidičského průkazu se zapisuje harmonizační kód 78, oprávnění tedy platí jen pro vozidla s automatem.",
    ],
  },
  {
    id: "be",
    zalozka: "B+E",
    nadpis: "Rozšíření na skupinu B+E",
    odstavce: [
      "Řidičský průkaz pro skupinu B+E opravňuje k řízení jízdní soupravy tvořené motorovým vozidlem skupiny B a přípojným vozidlem o největší povolené hmotnosti vyšší než 750 kg. Maximální přípustná hmotnost soupravy je 7 000 kg. Podmínkou je platné řidičské oprávnění skupiny B.",
      "Výcvik obsahuje 8 hodin jízd se zaměřením na couvání a manévrování se soupravou.",
    ],
  },
  {
    id: "kondicni",
    zalozka: "Kondiční jízdy",
    nadpis: "Kondiční jízdy",
    odstavce: [
      "Pro řidiče, kteří dlouho neřídili nebo si za volantem nevěří. Jezdíme v autě s dvojitými pedály, takže je instruktor vždy připravený zasáhnout.",
      "Zaměření si vybíráte sami: parkování, vaše každodenní trasa, jízda po dálnici.",
    ],
  },
  {
    id: "skoleni",
    zalozka: "Školení řidičů",
    nadpis: "Školení začínajících řidičů",
    odstavce: [
      "Krátké školení pro čerstvé řidiče, kteří chtějí získat jistotu v běžném provozu.",
    ],
    body: ["1 hodina teorie", "3 hodiny jízdy s instruktorem", "1 hodina společného vyhodnocení"],
  },
];

export type IkonaKroku = "prihlaska" | "teorie" | "jizdy" | "nanecisto" | "ridicak";

export const prubeh: { titulek: string; text: string; ikona: IkonaKroku }[] = [
  {
    titulek: "Podání přihlášky",
    text: "Vyplňte formuláře, zastavte se u lékaře a společně vybereme ten nejlepší kurz pro vás.",
    ikona: "prihlaska",
  },
  {
    titulek: "Teoretická výuka",
    text: "Ovládněte pravidla silničního provozu snadno a srozumitelně v naší moderní učebně.",
    ikona: "teorie",
  },
  {
    titulek: "Praktické jízdy",
    text: "Usedněte za volant a pod dohledem trpělivého instruktora získejte jistotu v každé zatáčce.",
    ikona: "jizdy",
  },
  {
    titulek: "Zkouška nanečisto",
    text: "Vyzkoušejte si testy i jízdu v klidu nanečisto, abyste ke zkoušce šli bez zbytečných nervů.",
    ikona: "nanecisto",
  },
  {
    titulek: "Úspěšná zkouška",
    text: "Gratulujeme! S řidičákem v kapse a úsměvem na tváři se z vás stává sebevědomý řidič.",
    ikona: "ridicak",
  },
];
export const vyhody = [
  "Výběr instruktora",
  "Platba ve dvou splátkách",
  "Nová moderní učebna",
  "Přestup z jiné autoškoly",
];

export const tym = [
  { jmeno: "Jakub" },
  { jmeno: "Věra" },
  { jmeno: "Martin F." },
  { jmeno: "Martin Č." },
];

export type TemaDotazu = "prihlaska" | "platby" | "vycvik" | "zkousky" | "autoskola";

export const temataDotazu: { id: TemaDotazu; nazev: string }[] = [
  { id: "prihlaska", nazev: "Přihláška" },
  { id: "platby", nazev: "Cena a platby" },
  { id: "vycvik", nazev: "Výcvik" },
  { id: "zkousky", nazev: "Zkoušky" },
  { id: "autoskola", nazev: "O autoškole" },
];

export const dotazy: { tema: TemaDotazu; otazka: string; odpoved: string }[] = [
  {
    tema: "prihlaska",
    otazka: "Co potřebuji k zápisu?",
    odpoved:
      "Posudek o zdravotní způsobilosti od praktického lékaře a vyplněnou žádost o přijetí k výuce a výcviku (ke stažení na stránce Přihlásit se).",
  },
  {
    tema: "prihlaska",
    otazka: "Jak se do autoškoly přihlásím?",
    odpoved:
      "Postup najdete na stránce Přihlásit se. Nebo rovnou zavolejte některému z instruktorů a vše domluvíme.",
  },
  {
    tema: "platby",
    otazka: "Co je v ceně kurzu?",
    odpoved:
      "Teorie, praktické jízdy a výcvik. Správní poplatky, lékařský posudek a případné jízdy navíc se obvykle hradí zvlášť.",
  },
  { tema: "platby",
    otazka: "Dá se platit na splátky?", odpoved: "Ano, platbu lze rozložit na dvě splátky (poplatek 1 000 Kč)." },
  {
    tema: "platby",
    otazka: "Vrací se peníze, když kurz nedokončím?",
    odpoved: "Záleží na tom, v jaké fázi kurz ukončíte, a na podmínkách. Rádi vám vše vysvětlíme.",
  },
  { tema: "vycvik",
    otazka: "Jak často probíhají jízdy?", odpoved: "Termíny jízd plánujeme individuálně podle vás." },
  {
    tema: "vycvik",
    otazka: "Můžu si domluvit místo začátku nebo konce jízdy?",
    odpoved: "V některých případech ano, po domluvě s instruktorem. U kurzu B VIP je vyzvednutí samozřejmostí.",
  },
  {
    tema: "zkousky",
    otazka: "Jak probíhá závěrečná zkouška?",
    odpoved:
      "Skládá se z testu na počítači a praktické jízdy se zkušebním komisařem. Když se nepovede, domluvíme opravný termín, obvykle co nejdřív podle kapacity úřadu.",
  },
  {
    tema: "zkousky",
    otazka: "Kolik stojí zkouška a případné opravy?",
    odpoved:
      "Úřední poplatek k závěrečné zkoušce je 700 Kč. Každý další pokus stojí 1 000 Kč za test i za jízdu.",
  },
  {
    tema: "autoskola",
    otazka: "Kde sídlíte a kde probíhá teorie?",
    odpoved: "U náměstí 711 v Dolních Břežanech. Teorie probíhá v naší nové moderní učebně.",
  },
  { tema: "vycvik",
    otazka: "Dá se teorie studovat online?", odpoved: "Zatím ne, ale připravujeme to." },
  {
    tema: "autoskola",
    otazka: "Mají instruktoři trpělivý přístup?",
    odpoved: "Ano. Zakládáme si na klidném a srozumitelném vysvětlování bez stresu.",
  },
  {
    tema: "prihlaska",
    otazka: "Můžu k vám přestoupit z jiné autoškoly?",
    odpoved:
      "Ano. Stačí, když vám původní autoškola vystaví potvrzení o odučených hodinách a lekcích. Převod stojí 6 990 Kč a v ceně je jedna vyučovací hodina.",
  },
  {
    tema: "vycvik",
    otazka: "Jezdíte i o víkendech nebo večer?",
    odpoved: "Podle kurzu a předchozí domluvy ano.",
  },
  { tema: "autoskola",
    otazka: "Můžu si vybrat instruktora?", odpoved: "Ano, můžete si vybrat ze všech našich instruktorů." },
];

/** Teoretická výuka skupiny B: rámcový plán dálkového studia (podklad od autoškoly, prosinec 2026) */
export const teorie = {
  /** výchozí čas lekce, když v tabulce není vyplněný */
  cas: "18:00 do 20:00",
  cyklus:
    "Jeden cyklus má 9 vyučovacích hodin v 6 lekcích. Další učivo si osvojíte samostudiem. Cyklus se v průběhu měsíce opakuje podle rozvrhu autoškoly.",
  prvniPomoc: "Přednáška ze základů první pomoci",
  temata: [
    {
      cislo: 1,
      nazev: "Teorie jízdy a základy bezpečné jízdy",
      popis:
        "Role řidiče, základní principy řízení, ovládací prvky, poloha za volantem, výhled a vnímání situace. Úvod do bezpečnostních zásad a odpovědnosti řidiče.",
      samostudium: "Nastudovat základní pojmy, ovládací prvky a úvodní kapitolu bezpečné jízdy.",
    },
    {
      cislo: 2,
      nazev: "Bezpečná jízda a úvod do pravidel provozu",
      popis:
        "Fyzikální základy pohybu vozidla, adheze, reakční a brzdná dráha, bezpečný odstup. Základní pravidla, povinnosti řidiče a účastníků provozu.",
      samostudium: "Nastudovat obecná ustanovení zákona, povinnosti řidiče a základní dopravní značení.",
    },
    {
      cislo: 3,
      nazev: "Dopravní značení a řízení provozu",
      popis:
        "Svislé a vodorovné dopravní značky, světelné signály, pokyny policistů, přechody, železniční přejezdy a dopravní zařízení. Výklad významu v konkrétních situacích.",
      samostudium: "Procvičit význam značek a signálů na obrazových příkladech.",
    },
    {
      cislo: 4,
      nazev: "Křižovatky a přednost v jízdě",
      popis:
        "Přednost v jízdě, přednost zprava, křižovatky řízené a neřízené, odbočování, změna jízdního pruhu, připojování, otáčení a couvání. Rozbor pořadí průjezdu.",
      samostudium: "Vyřešit sadu modelových křižovatek a situačních úloh.",
    },
    {
      cislo: 5,
      nazev: "Jízdní úkony a kontrola vozidla",
      popis:
        "Předjíždění, objíždění, zastavení a stání, rychlost, jízda v obci, mimo obec a na dálnici, jízda za zhoršených podmínek, nehoda a povinnosti účastníků. Základní kontrola vozidla.",
      samostudium: "Nastudovat konstrukci vozidla, pneumatiky, brzdy, osvětlení, provozní kapaliny a kontrolu před jízdou.",
    },
    {
      cislo: 6,
      nazev: "Údržba vozidla, první pomoc a opakování",
      popis:
        "Základní údržba a kontrola vozidla. Zabezpečení místa nehody, přivolání pomoci, základní první pomoc. Souhrnné opakování, testové otázky a rozbor chyb.",
      samostudium: "Dokončit samostatné opakování všech tematických celků a připravit se na závěrečné přezkoušení.",
    },
  ],
};
