"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { kontakt } from "@/data/site";

const tel = `tel:${kontakt.telefon.replace(/\s/g, "")}`;

function Sipka() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Objeví se po odrolování z úvodu.
 * Desktop: zkosené tlačítko „nahoru“ vpravo dole.
 * Mobil: spodní lišta Zavolat / Přihlásit se / nahoru (palcem dosažitelné akce).
 */
export function PlovouciAkce() {
  const [videt, setVidet] = useState(false);

  useEffect(() => {
    const onScroll = () => setVidet(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nahoru = () => window.scrollTo({ top: 0 });
  const stav = videt ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0";

  return (
    <>
      {/* desktop */}
      <button
        type="button"
        onClick={nahoru}
        aria-label="Zpět nahoru"
        tabIndex={videt ? 0 : -1}
        className={`skew-shape fixed bottom-6 right-6 z-40 hidden h-12 w-16 items-center justify-center bg-volt text-ink shadow-lg transition duration-300 hover:bg-volt-bright lg:flex ${stav}`}
      >
        <Sipka />
      </button>

      {/* mobil */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex gap-1.5 border-t border-white/10 bg-ink/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur transition duration-300 lg:hidden ${stav}`}
      >
        <a href={tel} tabIndex={videt ? 0 : -1} className="btn btn-ghost flex-1 px-3 py-3 text-sm">
          Zavolat
        </a>
        <Link href="/prihlasit-se" tabIndex={videt ? 0 : -1} className="btn btn-volt flex-1 px-3 py-3 text-sm">
          Přihlásit se
        </Link>
        <button
          type="button"
          onClick={nahoru}
          aria-label="Zpět nahoru"
          tabIndex={videt ? 0 : -1}
          className="skew-shape flex w-14 shrink-0 items-center justify-center bg-white/10 text-white"
        >
          <Sipka />
        </button>
      </div>
    </>
  );
}
