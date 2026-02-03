import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AuthStatus from "../components/AuthStatus";

export const metadata: Metadata = {
  title: "PropYield",
  description: "Instant property yield checks",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="bg-slate-950 text-white">
        {/* GLOBAL HEADER (einheitlich für alle Pages) */}
        <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
          <div className="mx-auto max-w-[1400px] flex items-center justify-between px-6 lg:px-10 py-3">
            {/* Links: Logo + Name */}
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-yellow-400 via-amber-300 to-yellow-500 text-slate-950 grid place-items-center text-sm font-black shadow-[0_10px_30px_rgba(15,23,42,0.8)]">
                PY
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[18px] font-semibold tracking-tight">
                  PropYield
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-slate-300">
                  beta
                </span>
              </div>
            </Link>

            {/* Mitte: Navigation (nur Desktop) */}
            <nav className="hidden md:flex items-center gap-6 text-[13px] text-slate-300">
              <a className="hover:text-white transition" href="#features">
                Produkt
              </a>
              <a className="hover:text-white transition" href="#method">
                Daten &amp; Methodik
              </a>
              <a className="hover:text-white transition" href="#usecases">
                Einsatzbereiche
              </a>
            </nav>

            {/* Rechts: Auth + Analyzer-Button */}
            <div className="flex items-center gap-3">
              {/* AuthStatus: E-Mail / PRO / Mein Konto / Logout */}
              <div className="hidden sm:flex items-center gap-3">
                <AuthStatus />
              </div>

              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-[13px] font-semibold text-slate-950 hover:bg-yellow-300 transition shadow-[0_10px_30px_rgba(15,23,42,0.9)]"
              >
                Analyzer öffnen
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </header>

        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
