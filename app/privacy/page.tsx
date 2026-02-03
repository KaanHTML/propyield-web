// app/privacy/page.tsx
import Link from "next/link";

export default function PrivacyPage() {
  const updated = new Date().toLocaleDateString("de-DE");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10 py-12">
        <h1 className="text-[2rem] md:text-[2.4rem] font-semibold tracking-tight mb-2">
          Datenschutzerklärung
        </h1>
        <p className="text-sm text-slate-400 mb-8">Stand: {updated}</p>

        {/* ✅ WICHTIG: Muster-Hinweise gehören NICHT in eine live Datenschutzerklärung.
            Bitte unten die Platzhalter (Firma, Adresse, Tools, Aufbewahrung, Subprozessoren) korrekt ersetzen. */}

        <div className="space-y-7 text-[0.98rem] text-slate-200">
          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">1. Verantwortlicher</h2>
            <p className="text-slate-300">
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
              <br />
              {/* TODO: Bei UG/GmbH: juristische Person nennen, nicht Privatname */}
              <span className="text-slate-200">PropYield UG (haftungsbeschränkt)</span>
              <br />
              <span className="text-slate-300">Musterstraße 1</span>
              <br />
              <span className="text-slate-300">60311 Frankfurt am Main</span>
              <br />
              <span className="text-slate-300">Deutschland</span>
              <br />
              <span className="text-slate-300">
                E-Mail:{" "}
                <a
                  className="text-slate-200 underline underline-offset-4 hover:text-yellow-300"
                  href="mailto:datenschutz@propyield.de"
                >
                  datenschutz@propyield.de
                </a>
              </span>
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              2. Überblick: Welche Daten wir verarbeiten
            </h2>
            <p className="text-slate-300">
              Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung
              und Nutzung von PropYield erforderlich ist. Je nach Nutzung können dies
              insbesondere sein:
            </p>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              <li>
                <strong>Accountdaten</strong> (z.&nbsp;B. E-Mail-Adresse, Login-Status,
                Nutzer-ID; Authentifizierung über einen Auth-Provider wie Supabase).
              </li>
              <li>
                <strong>Abonnement-/Zahlungsdaten</strong> (z.&nbsp;B. Zahlungsstatus,
                Rechnungsinformationen; Zahlungsabwicklung über Stripe). Wir erhalten
                dabei in der Regel <strong>keine</strong> vollständigen Zahlungs-
                karteninformationen.
              </li>
              <li>
                <strong>Nutzungsdaten</strong> (z.&nbsp;B. Anzahl und Zeitpunkt von Analysen,
                Feature-Nutzung, ggf. Quoten-/Trial-Status).
              </li>
              <li>
                <strong>Technische Zugriffsdaten</strong> (z.&nbsp;B. IP-Adresse, Datum/Uhrzeit,
                Referrer, Browser-/Geräteinformationen; Server-Logs).
              </li>
              <li>
                <strong>Inhalts-/Eingabedaten</strong> (z.&nbsp;B. Adress- oder Objektangaben,
                die du im Analyzer eingibst). Diese können personenbezogen sein, wenn du
                z.&nbsp;B. eine private Adresse eingibst.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">3. Zwecke der Verarbeitung</h2>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li>Bereitstellung der Plattform, Registrierung/Login und Nutzerverwaltung</li>
              <li>Bereitstellung der Analysefunktionen inkl. Ergebnisdarstellung</li>
              <li>Abonnementverwaltung, Zahlungsabwicklung, Betrugsprävention</li>
              <li>Fehleranalyse, Performance, Stabilität und IT-Sicherheit</li>
              <li>Kommunikation im Zusammenhang mit deinem Account (z.&nbsp;B. Support-Anfragen)</li>
              <li>Optionale Produktupdates/Marketing nur bei entsprechender Einwilligung</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">4. Rechtsgrundlagen</h2>
            <p className="text-slate-300">
              Wir verarbeiten personenbezogene Daten nur, wenn dies gesetzlich erlaubt ist.
              Typische Rechtsgrundlagen sind:
            </p>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              <li>
                <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> (Vertrag/Anbahnung) – z.&nbsp;B.
                Account, Nutzung der Plattform, Bereitstellung von Analysen, Support.
              </li>
              <li>
                <strong>Art. 6 Abs. 1 lit. c DSGVO</strong> (rechtliche Pflicht) – z.&nbsp;B.
                handels-/steuerrechtliche Aufbewahrungspflichten für Abrechnungsdaten.
              </li>
              <li>
                <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> (berechtigtes Interesse) – z.&nbsp;B.
                IT-Sicherheit, Missbrauchs-/Betrugsprävention, Systemstabilität.
              </li>
              <li>
                <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> (Einwilligung) – z.&nbsp;B.
                für optionale Kommunikation oder bestimmte Cookies/Tracking.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              5. Empfänger &amp; Dienstleister (Hosting, Auth, Payment, Maps)
            </h2>
            <p className="text-slate-300">
              Für den Betrieb von PropYield nutzen wir sorgfältig ausgewählte Dienstleister.
              Diese verarbeiten Daten nur nach unseren Weisungen und – soweit erforderlich –
              auf Grundlage von Verträgen zur Auftragsverarbeitung (Art.&nbsp;28 DSGVO).
            </p>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              <li>
                <strong>Hosting/Infrastructure</strong> (z.&nbsp;B. Server-Hosting, Datenbanken)
                <br />
                {/* TODO: tatsächlichen Provider benennen (z.B. Vercel/AWS/Hetzner/etc.) */}
                Beispiel: Vercel / AWS / Hetzner (bitte ersetzen).
              </li>
              <li>
                <strong>Authentifizierung &amp; Datenbank</strong> (z.&nbsp;B. Supabase)
              </li>
              <li>
                <strong>Zahlungsabwicklung</strong> (z.&nbsp;B. Stripe) – Abonnementstatus,
                Rechnungs-/Zahlungsdaten, Betrugsprävention
              </li>
              <li>
                <strong>Kartendienstleistungen/Geocoding</strong> (z.&nbsp;B. Google Maps APIs)
                – zur Darstellung von Karten sowie Geocoding/Entfernungsberechnung
              </li>
              {/* TODO: Analytics/Monitoring nennen, falls genutzt (z.B. Plausible, PostHog, Sentry) */}
            </ul>

            <p className="mt-3 text-slate-300">
              <strong>Drittlandtransfer:</strong> Je nach Dienstleister kann eine Verarbeitung
              auch in Ländern außerhalb der EU/des EWR (insb. USA) stattfinden. In diesen Fällen
              stellen wir – soweit erforderlich – geeignete Garantien sicher (z.&nbsp;B.
              Standardvertragsklauseln gemäß Art.&nbsp;46 DSGVO) und achten auf zusätzliche
              Schutzmaßnahmen.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              6. Cookies, Einwilligungen &amp; Tracking
            </h2>
            <p className="text-slate-300">
              Wir setzen Cookies und vergleichbare Technologien ein, soweit dies für den Betrieb
              der Website erforderlich ist oder du eingewilligt hast. Technisch notwendige Cookies
              sind für grundlegende Funktionen (z.&nbsp;B. Login, Sicherheitsmechanismen) erforderlich.
            </p>
            <p className="mt-3 text-slate-300">
              Sofern wir Analyse-/Marketing-Technologien einsetzen, erfolgt dies ausschließlich auf
              Grundlage deiner Einwilligung (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;a DSGVO i.&nbsp;V.&nbsp;m.
              §&nbsp;25 TTDSG). Du kannst deine Einwilligung jederzeit über das Cookie-Banner bzw.
              die Cookie-Einstellungen widerrufen oder anpassen.
            </p>
            <p className="mt-3 text-slate-300">
              {/* TODO: Wenn du KEIN Tracking nutzt, kannst du den Absatz unten entfernen. */}
              Falls du einen Adblocker nutzt oder Cookies deaktivierst, können einzelne Funktionen
              eingeschränkt sein.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              7. Eingaben im Analyzer (Adress-/Objektdaten)
            </h2>
            <p className="text-slate-300">
              Wenn du im Analyzer Adress- oder Objektdaten eingibst, verarbeiten wir diese Eingaben,
              um die Analyse zu berechnen und anzuzeigen. Diese Daten können personenbezogen sein,
              sofern sie einen Bezug zu einer identifizierbaren Person herstellen (z.&nbsp;B. private
              Wohnadresse).
            </p>
            <p className="mt-3 text-slate-300">
              Rechtsgrundlage ist Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;b DSGVO (Bereitstellung der
              vereinbarten Funktion) sowie Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO (Betrieb, Sicherheit,
              Missbrauchsprävention). Sofern du das Speichern von Analysen nutzt, werden Ergebnisse
              in deinem Account hinterlegt; andernfalls werden Eingaben nur so lange verarbeitet,
              wie dies zur Berechnung erforderlich ist (technische Zwischenspeicherung).
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              8. Server-Logs &amp; Sicherheitsmaßnahmen
            </h2>
            <p className="text-slate-300">
              Beim Aufruf der Website werden automatisch Server-Logfiles erzeugt (z.&nbsp;B. IP-Adresse,
              Datum/Uhrzeit, aufgerufene Seite, Statuscodes). Diese Verarbeitung erfolgt zur
              Gewährleistung der Sicherheit (z.&nbsp;B. Abwehr von Angriffen), zur Stabilität sowie
              zur Fehleranalyse (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO).
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              9. Speicherdauer &amp; Löschung
            </h2>
            <p className="text-slate-300">
              Wir speichern personenbezogene Daten nur so lange, wie es für die genannten Zwecke
              erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen. Anschließend werden
              die Daten gelöscht oder anonymisiert.
            </p>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              <li>
                <strong>Accountdaten:</strong> solange dein Account besteht; nach Löschung – soweit
                möglich – unverzügliche Löschung/anonymisierte Archivierung.
              </li>
              <li>
                <strong>Abrechnungsdaten:</strong> gemäß handels- und steuerrechtlichen Pflichten
                (regelmäßig bis zu 10 Jahre).
              </li>
              <li>
                <strong>Server-Logs:</strong> grundsätzlich nur kurzfristig (z.&nbsp;B. 7–30 Tage),
                sofern keine sicherheitsrelevanten Ereignisse eine längere Speicherung erfordern.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">10. Deine Rechte</h2>
            <p className="text-slate-300">
              Du hast nach der DSGVO insbesondere folgende Rechte:
            </p>
            <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
              <li>Auskunft (Art.&nbsp;15 DSGVO)</li>
              <li>Berichtigung (Art.&nbsp;16 DSGVO)</li>
              <li>Löschung (Art.&nbsp;17 DSGVO)</li>
              <li>Einschränkung der Verarbeitung (Art.&nbsp;18 DSGVO)</li>
              <li>Datenübertragbarkeit (Art.&nbsp;20 DSGVO)</li>
              <li>Widerspruch gegen bestimmte Verarbeitungen (Art.&nbsp;21 DSGVO)</li>
              <li>Widerruf von Einwilligungen (Art.&nbsp;7 Abs.&nbsp;3 DSGVO)</li>
            </ul>
            <p className="mt-3 text-slate-300">
              Zur Ausübung deiner Rechte genügt eine Nachricht an{" "}
              <a
                className="text-slate-200 underline underline-offset-4 hover:text-yellow-300"
                href="mailto:datenschutz@propyield.de"
              >
                datenschutz@propyield.de
              </a>
              .
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
              <p className="text-slate-300">
                <strong>Widerspruchsrecht (Art.&nbsp;21 DSGVO):</strong> Wenn wir Daten auf Grundlage
                berechtigter Interessen (Art.&nbsp;6 Abs.&nbsp;1 lit.&nbsp;f DSGVO) verarbeiten, kannst
                du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit
                Widerspruch einlegen.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">11. Aufsichtsbehörde</h2>
            <p className="text-slate-300">
              Du hast zudem das Recht, dich bei einer Datenschutzaufsichtsbehörde zu beschweren,
              wenn du der Ansicht bist, dass die Verarbeitung deiner personenbezogenen Daten gegen
              die DSGVO verstößt (Art.&nbsp;77 DSGVO).
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              12. Automatisierte Entscheidungen / Profiling
            </h2>
            <p className="text-slate-300">
              Eine ausschließlich automatisierte Entscheidungsfindung im Sinne von Art.&nbsp;22 DSGVO
              (einschließlich Profiling) findet nicht statt. Die von PropYield bereitgestellten
              Analysen sind modellbasierte Informationsangebote und entfalten keine rechtliche Wirkung
              gegenüber dir.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold mb-2 text-slate-100">
              13. Änderungen dieser Datenschutzerklärung
            </h2>
            <p className="text-slate-300">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, um sie an technische oder
              rechtliche Entwicklungen anzupassen. Es gilt jeweils die auf dieser Seite veröffentlichte
              aktuelle Version.
            </p>
          </section>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-slate-400 hover:text-yellow-300 underline underline-offset-4"
          >
            Zurück zur Startseite
          </Link>
          <span className="text-slate-700">•</span>
          <Link
            href="/imprint"
            className="text-sm text-slate-400 hover:text-yellow-300 underline underline-offset-4"
          >
            Impressum
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Hinweis: Bitte ersetze Platzhalter (Firma/Adresse/Provider). Wenn du Analytics/Monitoring
          nutzt, musst du diese Tools konkret benennen und – sofern erforderlich – eine Einwilligung
          via Cookie-Banner einholen.
        </p>
      </div>
    </main>
  );
}
