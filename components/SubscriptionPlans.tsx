"use client";

import { useState } from "react";
import { useSupabaseUser } from "../hooks/useSupabaseUser";
import { CheckCircle2, Sparkles } from "lucide-react";

type PlanId = "monthly" | "quarterly" | "yearly";

const monthlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY ?? "";
const quarterlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_QUARTERLY ?? "";
const yearlyPriceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_YEARLY ?? "";

const PLAN_PRICE_MAP: Record<PlanId, string> = {
  monthly: monthlyPriceId,
  quarterly: quarterlyPriceId,
  yearly: yearlyPriceId,
};

export default function SubscriptionPlans() {
  const { user } = useSupabaseUser();
  const [loadingPlan, setLoadingPlan] = useState<PlanId | null>(null);

  const handleCheckout = async (plan: PlanId) => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    const priceId = PLAN_PRICE_MAP[plan];
    if (!priceId) {
      alert("Preis-ID für diesen Plan ist nicht konfiguriert.");
      return;
    }

    try {
      setLoadingPlan(plan);

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId,
          userId: user.id,
          email: user.email,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Checkout API error:", data);
        throw new Error(data?.error || "Fehler beim Starten des Checkouts");
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("Keine Checkout-URL erhalten.");
      }
    } catch (e: any) {
      console.error(e);
      alert(e?.message ?? "Checkout konnte nicht gestartet werden.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section className="mt-8">
      {/* Gradient background wrapper */}
      <div className="relative rounded-3xl bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 p-[1px] shadow-[0_18px_45px_rgba(15,23,42,0.45)]">
        <div className="rounded-3xl bg-slate-950/95 px-5 py-6 md:px-7 md:py-7">
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-yellow-300/10 px-3 py-1 text-[11px] font-medium tracking-wide text-yellow-200 ring-1 ring-yellow-300/40">
                <Sparkles className="h-3 w-3" />
                <span>Upgrade auf PropYield Pro</span>
              </div>
              <h3 className="mt-3 text-lg md:text-xl font-semibold text-white">
                Unbegrenzte Analysen & volle Markttransparenz
              </h3>
              <p className="mt-1 text-[11px] md:text-xs text-slate-300 max-w-xl">
                Du hast dein kostenloses Kontingent ausgeschöpft. Wähle einen
                Plan, um{" "}
                <span className="font-semibold text-yellow-200">
                  unbegrenzt Analysen
                </span>{" "}
                durchzuführen – jederzeit kündbar, ohne Mindestlaufzeit.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            <PlanCard
              title="Monatlich"
              subtitle="Maximale Flexibilität"
              price="29 €"
              priceHint="pro Monat, monatlich kündbar"
              description={[
                "Ideal zum Testen oder einzelne Deals",
                "Voller Zugriff auf alle Analyse-Features",
                "Jederzeit zum nächsten Monat kündbar",
              ]}
              badge="Flexibel"
              highlight={false}
              onClick={() => handleCheckout("monthly")}
              loading={loadingPlan === "monthly"}
            />

            <PlanCard
              title="3 Monate"
              subtitle="Für aktive Anleger"
              price="79 €"
              priceHint="alle 3 Monate, kündbar zum Intervallende"
              description={[
                "Perfekt für mehrere Transaktionen",
                "Sinnvoll für aktiven Dealflow",
                "Leicht rabattiert gegenüber monatlich",
              ]}
              badge="Beliebt"
              highlight
              onClick={() => handleCheckout("quarterly")}
              loading={loadingPlan === "quarterly"}
            />

            <PlanCard
              title="Jährlich"
              subtitle="Bester Preis"
              price="249 €"
              priceHint="pro Jahr, effektiv ~20,75 €/Monat"
              description={[
                "Für professionelle Vielnutzer",
                "Maximaler Rabatt auf den Monatsplan",
                "Kündbar zum Jahresende",
              ]}
              badge="Bester Deal"
              highlight={false}
              onClick={() => handleCheckout("yearly")}
              loading={loadingPlan === "yearly"}
            />
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-[10px] md:text-[11px] text-slate-300">
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Jederzeit kündbar</span>
              </div>
              <span className="opacity-40">•</span>
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Sichere Abrechnung über Stripe</span>
              </div>
              <span className="opacity-40">•</span>
              <div className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                <span>Kein Risiko, kein Kleingedrucktes</span>
              </div>
            </div>
                <p className="mt-3 text-[11px] text-slate-400">
                Abrechnung erfolgt sicher über unseren Zahlungsdienstleister. 
                Dein Abo kannst du jederzeit direkt in deinem{" "}
                <span className="text-slate-200 font-medium">PropYield-Account</span>{" "}
                mit einem Klick kündigen.
                </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type PlanCardProps = {
  title: string;
  subtitle?: string;
  price: string;
  priceHint: string;
  description: string[];
  badge?: string;
  highlight?: boolean;
  onClick: () => void;
  loading?: boolean;
};

function PlanCard({
  title,
  subtitle,
  price,
  priceHint,
  description,
  badge,
  highlight,
  onClick,
  loading,
}: PlanCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-4 md:p-5 transition-all duration-200 ${
        highlight
          ? "border-yellow-300 bg-gradient-to-b from-yellow-300/15 via-yellow-200/5 to-slate-900/60 shadow-[0_10px_30px_rgba(250,204,21,0.35)] scale-[1.02]"
          : "border-slate-700/60 bg-slate-900/70 hover:border-yellow-300/60 hover:bg-slate-900/90 hover:shadow-[0_10px_25px_rgba(15,23,42,0.85)]"
      }`}
    >
      {badge && (
        <span
          className={`absolute -top-3 right-3 rounded-full px-3 py-[3px] text-[10px] font-semibold tracking-wide ${
            highlight
              ? "bg-yellow-300 text-slate-900"
              : "bg-slate-800 text-yellow-200"
          }`}
        >
          {badge}
        </span>
      )}

      <div className="mb-3">
        <h4 className="text-sm font-semibold text-white">{title}</h4>
        {subtitle && (
          <p className="mt-0.5 text-[11px] text-slate-300/90">{subtitle}</p>
        )}
      </div>

      <div className="mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-xl md:text-2xl font-bold text-yellow-300">
            {price}
          </span>
        </div>
        <p className="text-[11px] text-slate-300/80">{priceHint}</p>
      </div>

      <ul className="mb-4 space-y-1.5 text-[11px] text-slate-200">
        {description.map((line, idx) => (
          <li key={idx} className="flex items-start gap-1.5">
            <span className="mt-[3px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-yellow-300/80" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={onClick}
        disabled={loading}
        className={`mt-auto inline-flex items-center justify-center rounded-xl px-3 py-2.5 text-xs font-semibold tracking-wide transition-all ${
          highlight
            ? "bg-yellow-300 text-slate-900 hover:bg-yellow-200"
            : "bg-slate-900 text-yellow-300 hover:bg-slate-800"
        } disabled:opacity-60 disabled:cursor-not-allowed`}
      >
        {loading ? "Loading…" : "Subscribe"}
      </button>
    </div>
  );
}
