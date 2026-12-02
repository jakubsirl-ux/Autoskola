"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { kontakt, navigace } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/95 shadow-lg shadow-black/20 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Autoškola Čtyřka – úvod" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-white/80 lg:flex">
          {navigace.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-volt">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${kontakt.telefon.replace(/\s/g, "")}`}
            className="text-sm font-semibold text-white transition hover:text-volt"
          >
            {kontakt.telefon}
          </a>
          <Link
            href="/prihlasit-se"
            className="skew-shape bg-volt px-6 py-2.5 text-sm font-bold text-ink transition hover:bg-volt-bright"
          >
            Přihlásit se
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-2 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-2 -rotate-45" : "top-4"}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-10 pt-6 lg:hidden">
          <nav className="flex flex-col">
            {navigace.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-display text-2xl font-semibold text-white"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/prihlasit-se"
            onClick={() => setOpen(false)}
            className="skew-shape mt-8 block bg-volt py-4 text-center font-bold text-ink"
          >
            Přihlásit se
          </Link>
          <a
            href={`tel:${kontakt.telefon.replace(/\s/g, "")}`}
            className="mt-4 block py-3 text-center font-semibold text-white"
          >
            Zavolat {kontakt.telefon}
          </a>
        </div>
      )}
    </header>
  );
}
