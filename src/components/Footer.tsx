import Link from "next/link";
import { kontakt, navigace } from "@/data/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs font-display text-lg text-white">
            Zařaďte s námi správnou rychlost!
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-volt">Web</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navigace.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/prihlasit-se" className="hover:text-white">
                Přihlásit se
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-volt">Kontakt</h2>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>
              {kontakt.adresa}
              <br />
              {kontakt.mesto}
            </p>
            <p>
              <a href={`tel:${kontakt.telefon.replace(/\s/g, "")}`} className="hover:text-white">
                {kontakt.telefon}
              </a>
            </p>
            <p>
              <a href={kontakt.instagram} className="hover:text-white" target="_blank" rel="noreferrer">
                Instagram @autoskolactyrka
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-white/40 sm:px-8">
          © 2026 Autoškola Čtyřka
        </p>
      </div>
    </footer>
  );
}
