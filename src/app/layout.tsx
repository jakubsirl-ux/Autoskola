import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Geist } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PlovouciAkce } from "@/components/PlovouciAkce";
import { WEB } from "@/data/site";
import { ogZaklad } from "@/data/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(WEB),
  applicationName: "Autoškola Čtyřka",
  title: {
    default: "Autoškola Čtyřka, Dolní Břežany",
    template: "%s | Autoškola Čtyřka",
  },
  description:
    "Rodinná autoškola v Dolních Břežanech. Řidičák skupiny B, automat, zrychlený kurz, B+E i kondiční jízdy s trpělivými instruktory.",
  alternates: { canonical: "/" },
  openGraph: { ...ogZaklad, url: "/" },
};

/** Barva lišty mobilního prohlížeče ladí s tmavou hlavičkou */
export const viewport: Viewport = {
  themeColor: "#1a0a08",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={`${geistSans.variable} ${chakra.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <PlovouciAkce />
      </body>
    </html>
  );
}
