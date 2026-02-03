import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Map,
  Percent,
  LineChart,
  Building2,
  Sparkles,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import MapCard from "../components/MapCard";
import GoogleMapsLoader from "../components/GoogleMapsLoader";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* HERO */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-10 px-6 lg:px-10 py-12 md:py-16 lg:py-20 md:flex-row md:items-center">
          {/* Left: Text */}
          <div className="md:w-[52%]">
            {/* Brand-Block (einzige Wortmarke auf der Seite) */}
            <div className="flex items-center gap-3 mb-4">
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
            </div>

            <HeroTag>
              <Sparkles className="h-3 w-3 mr-1" />
              Modellbasierte Immobilienanalyse für Deutschland
            </HeroTag>

            <h1 className="mt-5 text-[2.6rem] leading-tight md:text-[3.2rem] md:leading-tight font-semibold tracking-tight">
              Transparente Immobilien­analysen.{" "}
              <span className="block mt-1">
                <span className="relative inline-block">
                  <span className="relative z-10 text-yellow-300">
                    Objektiv. Präzise. Schnell.
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 bottom-1 h-2 bg-yellow-300/40 -z-10 rounded-full blur-[2px]" />
                </span>
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[0.95rem] md:text-[0.98rem] text-slate-300">
              PropYield hilft dir, Kaufpreise und Mietrenditen von
              Wohn­immobilien realistisch einzuordnen – mit lokalen
              Marktindikatoren, hedonischen Referenzwerten und einer klaren
              Einschätzung, ob ein Deal zum Markt passt.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-[0_14px_40px_rgba(250,204,21,0.55)] hover:bg-yellow-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.95)] transition"
              >
                Jetzt kostenlos testen
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-4 py-2.5 text-[13px] font-medium text-slate-200 hover:border-yellow-400 hover:bg-slate-900 transition"
              >
                Funktionen ansehen
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 text-[11px] text-slate-400">
              <Badge>Lokale Preis- &amp; Mietmediane</Badge>
              <Badge>Hedonische Referenzmodelle</Badge>
              <Badge>Vergleichsräume im Umfeld</Badge>
            </div>
          </div>

          {/* Right: Map window */}
          <div className="relative flex justify-center md:w-[48%] md:justify-end">
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center md:justify-end">
              <div className="h-72 w-72 md:h-80 md:w-80 rounded-full bg-yellow-400/20 blur-3xl" />
            </div>

            <div className="rounded-[26px] bg-gradient-to-br from-yellow-300/40 via-yellow-400/10 to-slate-900/60 p-[1px] shadow-[0_22px_60px_rgba(15,23,42,0.95)] max-w-lg w-full">
              <div className="rounded-[24px] border border-slate-800 bg-slate-950 overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/70 px-4 py-3">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-slate-300">
                    <span className="inline-flex items-center rounded-full bg-yellow-400 text-slate-950 px-2 py-0.5">
                      Karte
                    </span>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] text-slate-400">
                    Demo-Ansicht
                  </span>
                </div>

                <div className="h-[260px] md:h-[320px] bg-slate-900">
                  <GoogleMapsLoader>
                    <MapCard />
                  </GoogleMapsLoader>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 bg-slate-900/80 px-4 py-2.5">
                  <span className="text-[11px] text-slate-400">
                    Adresse &amp; Kaufpreis im Analyzer eingeben, um aktualisierte
                    Marktindikatoren zu berechnen.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section id="method" className="border-b border-slate-800 bg-slate-900/60">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 shadow-[0_18px_45px_rgba(15,23,42,0.8)] overflow-hidden">
            <div className="grid gap-0 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-800">
              <Metric
                value="10k+"
                label="ANALYSIERTE DATENPUNKTE"
                sub="Aggregierte Miet- & Kaufpreisindikatoren aus Deutschland"
              />
              <Metric
                value="Big 4"
                label="STÄDTE ABGEDECKT"
                sub="Aktuell z. B. Frankfurt, Berlin, Hamburg, München"
              />
              <Metric
                value="Wöchentlich"
                label="AKTUALISIERUNG"
                sub="Periodische Neuberechnung der Medianwerte"
              />
              <Metric
                value="< 5s"
                label="ZEIT ZUR ANALYSE"
                sub="Von Adresseingabe zur ersten Renditeeinschätzung"
              />
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-500">
            *PropYield stellt aggregierte, modellbasierte Marktindikatoren bereit.
            Es werden keine Inserate oder Einzelobjektdaten angezeigt.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-slate-950">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
          <h2 className="text-[1.7rem] md:text-[2rem] font-semibold tracking-tight">
            Was PropYield für dich berechnet
          </h2>
          <p className="mt-2 max-w-2xl text-[0.95rem] text-slate-300">
            Für Buy-to-Let-Investoren, Vermieter und Berater, die in wenigen
            Sekunden wissen möchten, ob ein Objekt preislich und
            renditetechnisch zum Umfeld passt.
          </p>

          <div className="mt-9 grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon={<BarChart3 className="h-5 w-5" />}
              title="Lokale Marktmediane"
              text="Miet- und Kaufpreis-Mediane für die unmittelbare Umgebung (250–500 m) und die zugehörige PLZ-Region."
            />
            <FeatureCard
              icon={<Percent className="h-5 w-5" />}
              title="Implied Yield & Vergleich"
              text="Sofortige Prüfung, ob die Zielrendite zum lokalen Markt passt – inkl. Delta zur typischen Bruttomietrendite."
            />
            <FeatureCard
              icon={<LineChart className="h-5 w-5" />}
              title="Historische Entwicklung"
              text="Zeitreihe der PLZ-Mediane für Miete, Kaufpreis und Rendite – um Trends zu erkennen statt nur Momentaufnahmen."
            />
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <FeatureCard
              icon={<Map className="h-5 w-5" />}
              title="Mikrolage & Erreichbarkeit"
              text="Analyse der Mikrolage via ÖPNV, Supermarkt, Krankenhaus & Universität – verdichtet in einem Amenity-Score."
            />
            <FeatureCard
              icon={<Building2 className="h-5 w-5" />}
              title="Vergleichbare Objekte (Referenzen)"
              text="Bis zu 10 vergleichbare Referenzobjekte im Umfeld (~400 m) – abgeleitet/anonymisiert nach Fläche, Zimmern, Jahrgang und Preisniveau."
            />
          </div>
        </div>
      </section>

      {/* ANALYZER PREVIEW / TEASER */}
      <section
        id="preview"
        className="bg-slate-900/80 border-y border-slate-800"
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-[1.7rem] md:text-[2rem] font-semibold tracking-tight">
              Ein Blick in den Analyzer
            </h2>
            <p className="mt-2 max-w-xl text-[0.95rem] text-slate-300">
              Die Oberfläche im Analyzer zeigt dir auf einen Blick, wie sich
              dein Deal in die lokale Marktstruktur einordnet – von der
              Bruttomietrendite über Marktmediane bis hin zur Preisentwicklung
              deiner PLZ.
            </p>

            <ul className="mt-5 space-y-2 text-[0.95rem] text-slate-300">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300" />
                <span>
                  <span className="font-semibold text-white">
                    Zusammenfassung der aktuellen Analyse
                  </span>{" "}
                  mit PLZ, Stichprobe, Mediane und Einschätzung.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-yellow-300" />
                <span>
                  <span className="font-semibold text-white">
                    Miet- & Kaufpreis-Football-Fields
                  </span>{" "}
                  zeigen PLZ-Median, lokale Mediane und modellbasierte Referenz.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-300" />
                <span>
                  <span className="font-semibold text-white">
                    Orange Benchmark-Linie
                  </span>{" "}
                  markiert den Durchschnitt und macht Über-/Unterrendite
                  sofort sichtbar.
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/analyze"
                className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-[0_14px_40px_rgba(250,204,21,0.55)] hover:bg-yellow-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.95)] transition"
              >
                Eigene Adresse testen
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-[11px] text-slate-400">
                Beispielansicht – reale Analysen basieren auf aggregierten,
                modellbasierten Marktindikatoren.
              </span>
            </div>
          </div>

          {/* Right: Preview Card */}
          <AnalyzerPreviewCard />
        </div>
      </section>

      {/* HOW IT WORKS / USE CASES */}
      <section
        id="usecases"
        className="bg-slate-900/70 border-y border-slate-800"
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14">
          <h2 className="text-[1.7rem] md:text-[2rem] font-semibold tracking-tight">
            In drei Schritten zur fundierten Einschätzung
          </h2>
          <ol className="mt-7 grid gap-6 md:grid-cols-3">
            <Step
              n={1}
              title="Adresse & Eckdaten eingeben"
              text="Adresse per Autocomplete auswählen, Kaufpreis oder Zielkaltmiete hinterlegen und (optional) weitere Objektdetails ergänzen."
            />
            <Step
              n={2}
              title="PropYield berechnet den Marktvergleich"
              text="Wir ordnen dein Objekt in statistische Vergleichsräume ein, berechnen lokale Mediane, hedonische Referenzwerte und die implied Yield."
            />
            <Step
              n={3}
              title="Ergebnis interpretieren & entscheiden"
              text="Du siehst auf einen Blick, ob der Deal zum Markt passt – inkl. Vergleichsobjekten und Mikrolage-Score."
            />
          </ol>

          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Keine Kreditkarte für erste Tests nötig</span>
              </div>
              <span className="opacity-40">•</span>
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Jederzeit kündbare Abos</span>
              </div>
              <span className="opacity-40">•</span>
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Fokus auf Datenqualität & Transparenz</span>
              </div>
            </div>

            <Link
              href="/analyze"
              className="inline-flex items-center gap-2 self-start rounded-full bg-yellow-400 px-5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-[0_14px_40px_rgba(250,204,21,0.55)] hover:bg-yellow-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.95)] transition"
            >
              Analyzer starten
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-[1400px] mx-auto grid gap-4 px-6 lg:px-10 py-8 text-[13px] text-slate-400 md:grid-cols-3 md:items-center">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} PropYield</span>
          </div>
          <div className="text-center text-slate-500">
            Entwickelt für datengetriebene Immobilien­investoren
          </div>
          <div className="flex justify-start md:justify-end gap-4">
            <Link
              href="/privacy"
              className="hover:text-yellow-300 underline-offset-4 hover:underline"
            >
              Datenschutz
            </Link>
            <Link
              href="/imprint"
              className="hover:text-yellow-300 underline-offset-4 hover:underline"
            >
              Impressum
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ---------- small components ---------- */

function HeroTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-yellow-300/10 px-3 py-1 text-[11px] font-medium text-yellow-200 ring-1 ring-yellow-300/40">
      {children}
    </span>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-[11px] text-slate-300 shadow-[0_10px_25px_rgba(15,23,42,0.9)]">
      {children}
    </span>
  );
}

function Metric({
  value,
  label,
  sub,
}: {
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <div className="px-5 py-5 text-center">
      <div className="text-[1.8rem] md:text-[2rem] font-semibold text-yellow-300">
        {value}
      </div>
      <div className="mt-1 text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-slate-400">
        {label}
      </div>
      <div className="mt-2 text-[11px] md:text-[12px] text-slate-400 leading-snug">
        {sub}
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.9)] hover:border-yellow-400/70 hover:bg-slate-900 transition">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-300">
        {icon}
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-300">
        {text}
      </p>
    </div>
  );
}

function Step({
  n,
  title,
  text,
}: {
  n: number;
  title: string;
  text: string;
}) {
  return (
    <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-[0_14px_40px_rgba(15,23,42,0.9)]">
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-yellow-400 text-sm font-semibold text-slate-950">
          {n}
        </span>
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-300">
        {text}
      </p>
    </li>
  );
}

/* ---------- Analyzer preview card ---------- */

function AnalyzerPreviewCard() {
  return (
    <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-5 shadow-[0_18px_45px_rgba(15,23,42,0.9)] overflow-hidden">
      {/* Demo label */}
      <div className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-[10px] text-slate-300 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        Beispielansicht · leicht verpixelt
      </div>

      {/* SUMMARY ROW */}
      <div className="grid gap-3 md:grid-cols-3 mb-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3">
          <div className="text-[11px] text-slate-400 mb-1">PLZ</div>
          <div className="text-lg font-semibold text-white">80797</div>
          <div className="mt-2 text-[11px] text-slate-400">
            Stichprobe: <span className="text-slate-100">n = 43</span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3">
          <div className="text-[11px] text-slate-400 mb-1">PLZ-Mediane</div>
          <div className="space-y-1 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span>Miete</span>
              <span className="text-slate-100">34,8 €/m²</span>
            </div>
            <div className="flex justify-between">
              <span>Kaufpreis</span>
              <span className="text-slate-100">10.065 €/m²</span>
            </div>
            <div className="flex justify-between">
              <span>Bruttorendite</span>
              <span className="text-emerald-300">4,15 %</span>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Einschätzung</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300 border border-emerald-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Good
            </span>
          </div>
          <div className="mt-3 text-[11px] text-slate-300">
            Δ vs. lokale Rendite{" "}
            <span className="font-semibold text-emerald-300 inline-flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +3,24 pp
            </span>
          </div>
        </div>
      </div>

      {/* RENT FOOTBALL FIELD */}
      <FootballPreview
        title="Mietniveau im Vergleich"
        badge="Ø 32,1 €/m²"
        subtitle="MIET-FOOTBALL FIELD"
        explainer="Die Marker zeigen PLZ-Medianmiete, lokale Medianmiete und die modellbasierte Referenzmiete. Die gestrichelte Linie markiert den Durchschnitt."
        labels={[
          "PLZ-Medianmiete",
          "Lokale Medianmiete",
          "Modellbasierte Referenzmiete",
        ]}
        values={["34,8 €/m²", "31,7 €/m²", "29,9 €/m²"]}
        markerPositions={["70%", "50%", "30%"]}
      />

      {/* PRICE FOOTBALL FIELD */}
      <FootballPreview
        title="Kaufpreis im Vergleich"
        badge="Ø 12.104 €/m²"
        subtitle="KAUFPREIS-FOOTBALL FIELD"
        explainer="Die Marker zeigen PLZ-Medianpreis, lokalen Medianpreis und den modellbasierten Referenzpreis. Die gestrichelte Linie markiert den Durchschnitt."
        labels={[
          "PLZ-Medianpreis",
          "Lokaler Medianpreis",
          "Modellbasierter Referenzpreis",
        ]}
        values={["10.065 €/m²", "13.132 €/m²", "13.116 €/m²"]}
        markerPositions={["30%", "70%", "68%"]}
        className="mt-5"
      />

      {/* Blur overlay for “teaser” look */}
      <div className="pointer-events-none absolute inset-0 bg-slate-950/20 backdrop-blur-[1.5px] z-10" />
    </div>
  );
}

type FootballPreviewProps = {
  title: string;
  badge: string;
  subtitle: string;
  explainer: string;
  labels: string[];
  values: string[];
  markerPositions: string[];
  className?: string;
};

function FootballPreview({
  title,
  badge,
  subtitle,
  explainer,
  labels,
  values,
  markerPositions,
  className,
}: FootballPreviewProps) {
  return (
    <div
      className={`relative rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 ${
        className ?? ""
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-1">
        <h3 className="text-[0.95rem] font-semibold text-white">{title}</h3>
        <span className="inline-flex items-center rounded-full bg-yellow-400/10 px-3 py-1 text-[11px] text-yellow-300 border border-yellow-400/40">
          {badge}
        </span>
      </div>
      <div className="text-[10px] tracking-[0.18em] text-slate-500 uppercase mb-1">
        {subtitle}
      </div>
      <p className="text-[11px] text-slate-400 mb-3">{explainer}</p>

      {/* tracks + markers */}
      <div className="space-y-2">
        {labels.map((label, idx) => (
          <div key={label} className="flex items-center gap-3">
            <span className="w-32 text-[11px] text-slate-300">{label}</span>
            <div className="relative flex-1 h-7 rounded-full bg-slate-950/80 overflow-hidden">
              <div className="absolute inset-0 rounded-full bg-slate-900" />
              {/* vertical dashed line (average) */}
              <div className="absolute left-1/2 top-0 bottom-0 border-l border-dashed border-yellow-400/80" />
              {/* marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: markerPositions[idx] }}
              >
                <span className="inline-block h-3.5 w-3.5 rounded-full bg-gradient-to-br from-sky-300 to-sky-400 shadow-[0_0_0_3px_rgba(15,23,42,0.9)]" />
              </div>
            </div>
            <span className="w-20 text-right text-[11px] text-slate-300">
              {values[idx]}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 text-center text-[11px] text-slate-400">
        Ø {badge}
      </div>
    </div>
  );
}
