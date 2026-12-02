const kurzy = [
  {
    skupina: "B",
    nazev: "Osobní automobil",
    popis: "Nejčastější řidičské oprávnění pro osobní auta do 3,5 t.",
  },
  {
    skupina: "A",
    nazev: "Motocykl",
    popis: "Řidičské oprávnění pro motocykly bez omezení výkonu.",
  },
  {
    skupina: "Kondiční jízdy",
    nazev: "Pro jistotu za volantem",
    popis: "Pro ty, kdo řidičák mají, ale dlouho neřídili.",
  },
];

const kroky = [
  { cislo: "1", titulek: "Přihláška", text: "Vyplníte přihlášku a domluvíme termín zahájení." },
  { cislo: "2", titulek: "Teorie", text: "Výuka pravidel provozu, zdravovědy a údržby vozidla." },
  { cislo: "3", titulek: "Jízdy", text: "Praktický výcvik s instruktorem v reálném provozu." },
  { cislo: "4", titulek: "Zkouška", text: "Závěrečná zkouška a převzetí řidičského průkazu." },
];

function Doplnit({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-amber-900">{children}</span>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white">
              4
            </span>
            Autoškola Čtyřka
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-600 sm:flex">
            <a href="#kurzy" className="hover:text-red-600">Kurzy</a>
            <a href="#jak-to-probiha" className="hover:text-red-600">Jak to probíhá</a>
            <a href="#kontakt" className="hover:text-red-600">Kontakt</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-red-400">
              Autoškola
            </p>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">
              Řidičák bez stresu, s instruktory, kteří mají trpělivost.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Pracovní text úvodu. Sem přijde krátké představení autoškoly.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#kontakt"
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-500"
              >
                Přihlásit se
              </a>
              <a
                href="#kurzy"
                className="rounded-lg border border-slate-600 px-6 py-3 font-semibold hover:border-slate-400"
              >
                Prohlédnout kurzy
              </a>
            </div>
          </div>
        </section>

        <section id="kurzy" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 className="text-3xl font-bold">Kurzy</h2>
          <p className="mt-2 text-slate-600">Nabídku kurzů a ceny upravíme podle podkladů.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {kurzy.map((k) => (
              <article
                key={k.skupina}
                className="flex flex-col rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <span className="text-sm font-semibold text-red-600">{k.skupina}</span>
                <h3 className="mt-1 text-xl font-bold">{k.nazev}</h3>
                <p className="mt-3 flex-1 text-slate-600">{k.popis}</p>
                <p className="mt-6 font-semibold">
                  Cena: <Doplnit>doplnit</Doplnit>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="jak-to-probiha" className="scroll-mt-20 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold">Jak to probíhá</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {kroky.map((k) => (
                <li key={k.cislo}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 font-bold text-white">
                    {k.cislo}
                  </span>
                  <h3 className="mt-4 font-bold">{k.titulek}</h3>
                  <p className="mt-1 text-slate-600">{k.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="kontakt" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 className="text-3xl font-bold">Kontakt</h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm font-semibold text-slate-500">Telefon</dt>
              <dd className="mt-1"><Doplnit>doplnit</Doplnit></dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-500">E-mail</dt>
              <dd className="mt-1"><Doplnit>doplnit</Doplnit></dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-500">Adresa</dt>
              <dd className="mt-1"><Doplnit>doplnit</Doplnit></dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-slate-500">
          © Autoškola Čtyřka
        </div>
      </footer>
    </>
  );
}
