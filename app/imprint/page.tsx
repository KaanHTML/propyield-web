// app/imprint/page.tsx
import Link from "next/link";

export default function ImprintPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10 py-12">
        <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-tight mb-2">
          Impressum
        </h1>
        <p className="text-sm text-slate-400 mb-8">
          Stand: {new Date().toLocaleDateString("de-DE")}
        </p>

        {/* ✅ WICHTIG: Bitte ALLE Platzhalter unten mit echten Angaben ersetzen.
            Ein Muster-Hinweis gehört NICHT ins Live-Impressum. */}

        <section className="space-y-7 text-[0.98rem] text-slate-200">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              Angaben gemäß § 5 TMG
            </h2>
            <p className="text-slate-200">
              {/* TODO: Wenn UG/GmbH: Firma + Rechtsform + Registergericht + HRB + Geschäftsführer */}
              <span className="text-slate-300">
                {/* Beispielstruktur (ersetzen): */}
              </span>
              <br />
              <span className="text-slate-300">PropYield UG (haftungsbeschränkt)</span>
              <br />
              <span className="text-slate-300">Musterstraße 1</span>
              <br />
              <span className="text-slate-300">60311 Frankfurt am Main</span>
              <br />
              <span className="text-slate-300">Deutschland</span>
              <br />
              <br />
              <span className="text-slate-300">Registergericht:</span>{" "}
              <span className="text-slate-200">Amtsgericht Frankfurt am Main</span>
              <br />
              <span className="text-slate-300">Registernummer:</span>{" "}
              <span className="text-slate-200">HRB XXXXX</span>
              <br />
              <span className="text-slate-300">Vertreten durch:</span>{" "}
              <span className="text-slate-200">Geschäftsführer: [Dein Name]</span>
              <br />
              <span className="text-slate-300">USt-IdNr. (falls vorhanden):</span>{" "}
              <span className="text-slate-200">DEXXXXXXXXX</span>
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">Kontakt</h2>
            <p className="text-slate-300">
              Telefon: +49 (0) 69 000000
              <br />
              E-Mail:{" "}
              <a
                className="text-slate-200 underline underline-offset-4 hover:text-yellow-300"
                href="mailto:kontakt@propyield.de"
              >
                kontakt@propyield.de
              </a>
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p className="text-slate-300">
              {/* TODO: Name der verantwortlichen Person + ladungsfähige Anschrift */}
              [Dein Name]
              <br />
              Musterstraße 1, 60311 Frankfurt am Main, Deutschland
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              Hinweis zur Art der bereitgestellten Inhalte (modellbasierte Marktindikatoren)
            </h2>
            <p className="text-slate-300">
              PropYield stellt ausschließlich <strong>automatisiert erzeugte</strong>,{" "}
              <strong>statistisch modellierte</strong> und <strong>aggregierte</strong>{" "}
              Marktindikatoren (z.&nbsp;B. Vergleichswerte, Spannen, Indizes) zur Verfügung.
              Die Inhalte stellen <strong>keine Immobilienangebote</strong>, keine
              Inseratsdatenbank und keine Auskunft über einzelne Objekte dar.
              <br />
              <br />
              Die dargestellten Werte sind <strong>indikative Schätzungen</strong> und
              dienen ausschließlich der allgemeinen Information. Einzelne Datensätze,
              Anbieter, Plattformen oder konkrete Inserate werden nicht dargestellt und
              sind aus den Ergebnissen nicht rekonstruierbar.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">Haftung für Inhalte</h2>
            <p className="text-slate-300">
              Wir erstellen die Inhalte dieser Website mit großer Sorgfalt. Dennoch können
              wir keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität übernehmen.
              <br />
              <br />
              Eine Haftung für Schäden, die aus der Nutzung der bereitgestellten Inhalte
              entstehen, ist – soweit gesetzlich zulässig – ausgeschlossen. Dieser
              Haftungsausschluss gilt nicht bei <strong>Vorsatz</strong> oder{" "}
              <strong>grober Fahrlässigkeit</strong>. Bei <strong>einfacher Fahrlässigkeit</strong>{" "}
              haften wir nur bei Verletzung wesentlicher Vertragspflichten (Kardinalpflichten)
              und beschränkt auf den vorhersehbaren, typischerweise eintretenden Schaden.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              Keine Anlage-, Steuer-, Rechts- oder Immobilienbewertung im rechtlichen Sinne
            </h2>
            <p className="text-slate-300">
              Die bereitgestellten Daten, Analysen und Vergleichswerte stellen keine Anlage-
              oder Finanzberatung, keine Steuer- oder Rechtsberatung und keine
              Immobilienbewertung im rechtlichen oder berufsrechtlichen Sinne dar (insb.
              keine Verkehrswertermittlung). Sie sind keine Empfehlung zum Kauf, Verkauf
              oder Halten von Immobilien.
              <br />
              <br />
              Nutzer sind verpflichtet, Informationen eigenständig zu prüfen und bei Bedarf
              qualifizierte Berater (z.&nbsp;B. Steuerberater, Rechtsanwalt, Sachverständige)
              hinzuzuziehen.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">Haftung für externe Links</h2>
            <p className="text-slate-300">
              Unsere Website enthält ggf. Links zu externen Websites Dritter. Auf deren
              Inhalte haben wir keinen Einfluss. Deshalb können wir für diese fremden
              Inhalte keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist
              stets der jeweilige Anbieter oder Betreiber verantwortlich.
              <br />
              <br />
              Bei Bekanntwerden von Rechtsverletzungen werden derartige Links umgehend
              entfernt.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">Urheberrecht</h2>
            <p className="text-slate-300">
              Die durch die Seitenbetreiber erstellten Inhalte, Datenmodelle,
              Visualisierungen und Softwarekomponenten auf dieser Website unterliegen dem
              deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet.
              <br />
              <br />
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung
              außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung
              des jeweiligen Rechteinhabers.
            </p>
          </div>
        </section>

        <div className="mt-10 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-yellow-300 underline underline-offset-4"
          >
            Zurück zur Startseite
          </Link>
          <span className="text-slate-700">•</span>
          <Link
            href="/privacy"
            className="text-sm text-slate-400 hover:text-yellow-300 underline underline-offset-4"
          >
            Datenschutzerklärung
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Hinweis: Bitte ersetze sämtliche Platzhalter (HRB, USt-IdNr., Geschäftsführer,
          Adresse, Telefonnummer). Wenn du (noch) keine Eintragung hast, entferne die
          Register-/USt-IdNr.-Zeilen, statt falsche Angaben zu veröffentlichen.
        </p>
      </div>
    </main>
  );
}
