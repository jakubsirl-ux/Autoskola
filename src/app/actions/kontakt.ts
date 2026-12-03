"use server";

import { kurzy } from "@/data/site";

export type StavFormulare = { stav: "nic" | "odeslano" | "zkusebni" | "chyba"; chyba?: string; hodnoty?: Record<string, string> };

const text = (fd: FormData, klic: string, max: number) => String(fd.get(klic) ?? "").trim().slice(0, max);

/**
 * Odešle zprávu z kontaktního formuláře e-mailem přes Resend.
 * Potřebuje proměnné RESEND_API_KEY, KONTAKT_EMAIL a KONTAKT_OD (nastavené ve Vercelu).
 * Dokud nejsou nastavené, vrátí stav „zkusebni“ a formulář požádá o zavolání.
 */
export async function odeslatZpravu(_: StavFormulare, fd: FormData): Promise<StavFormulare> {
  // skryté pole, které vyplní jen roboti: tváříme se, že je vše v pořádku
  if (text(fd, "web", 200)) return { stav: "odeslano" };

  const jmeno = text(fd, "jmeno", 120);
  const email = text(fd, "email", 200);
  const telefon = text(fd, "telefon", 40);
  const zprava = text(fd, "zprava", 5000);
  const kurzId = text(fd, "kurz", 60);
  const kurz = kurzy.find((k) => k.id === kurzId)?.nazev ?? "Zatím neví, chce poradit";

  // při chybě vracíme vyplněné hodnoty, aby je React po odeslání nesmazal
  const hodnoty = { jmeno, email, telefon, zprava, kurz: kurzId };

  if (!jmeno || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { stav: "chyba", chyba: "Vyplňte prosím jméno a platný e-mail.", hodnoty };
  }

  const { RESEND_API_KEY: klic, KONTAKT_EMAIL: komu, KONTAKT_OD: od } = process.env;
  if (!klic || !komu || !od) return { stav: "zkusebni" };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${klic}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: od,
      to: [komu],
      reply_to: email,
      subject: `Zpráva z webu: ${jmeno}`,
      text: [
        `Jméno: ${jmeno}`,
        `E-mail: ${email}`,
        `Telefon: ${telefon || "neuvedl"}`,
        `Zájem o: ${kurz}`,
        "",
        zprava || "(bez zprávy)",
        "",
        "Odpovědět můžete přímo na tento e-mail, odpověď půjde odesílateli.",
      ].join("\n"),
    }),
  }).catch(() => null);

  if (!res?.ok) {
    console.error("Resend:", res?.status, await res?.text().catch(() => ""));
    return { stav: "chyba", chyba: "Zprávu se nepodařilo odeslat.", hodnoty };
  }
  return { stav: "odeslano" };
}
