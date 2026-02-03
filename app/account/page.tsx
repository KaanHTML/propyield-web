"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSupabaseUser } from "../../hooks/useSupabaseUser";
import { supabase } from "../../lib/supabaseClient";

type Profile = {
  analysis_count: number | null;
  subscription_status?: string | null;
  subscription_plan?: string | null; // 👈 neu
};

export default function AccountPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useSupabaseUser();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelMessage, setCancelMessage] = useState<string | null>(null);

  // Protect route: redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  // Profil laden
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      setLoadingProfile(true);
      setError(null);

      const { data, error } = await supabase
        .from("profiles")
        .select("analysis_count, subscription_status, subscription_plan")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error(error);
        setError("Profil konnte nicht geladen werden.");
      } else {
        setProfile({
          analysis_count: data.analysis_count,
          subscription_status: data.subscription_status ?? null,
          subscription_plan: data.subscription_plan ?? null,
        });
      }
      setLoadingProfile(false);
    };

    loadProfile();
  }, [user]);

  // Kündigungs-Handler
  async function handleCancelSubscription() {
    if (!user || !profile) return;
    setCancelLoading(true);
    setCancelMessage(null);

    try {
      const res = await fetch("/api/subscription/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Kündigung fehlgeschlagen.");
      }

      // Profil im State updaten
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              subscription_status: "cancel_at_period_end",
            }
          : prev
      );

      setCancelMessage(
        "Dein Abo wird zum Ende der aktuellen Abrechnungsperiode beendet. " +
          "Bis dahin hast du weiterhin vollen Zugriff."
      );
    } catch (e: any) {
      console.error(e);
      setCancelMessage(
        e?.message ?? "Es ist ein Fehler bei der Kündigung aufgetreten."
      );
    } finally {
      setCancelLoading(false);
    }
  }

  if (authLoading || (!user && !authLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <p className="text-slate-300">Lade dein Konto…</p>
      </div>
    );
  }

  // Ableitung: hat dieser User irgendein aktives/gekündigtes Pro-Abo?
  const isPro =
    profile?.subscription_status === "active" ||
    profile?.subscription_status === "pro" ||
    profile?.subscription_status === "cancel_at_period_end";

  // Schön lesbarer Plan-Name
  const planLabel = (() => {
    if (!isPro) return "Kostenlos (Free-Plan)";
    switch (profile?.subscription_plan) {
      case "monthly":
        return "Monatlich";
      case "quarterly":
        return "3 Monate";
      case "yearly":
        return "Jährlich";
      default:
        return "Pro-Abo";
    }
  })();

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-4">Mein Konto</h1>
        <p className="text-sm text-slate-300 mb-6">
          Verwalte deinen PropYield-Zugang, Analysen und Abos.
        </p>

        <div className="space-y-4">
          {/* Basisdaten */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-sm font-semibold text-slate-100 mb-2">
              Basisdaten
            </h2>
            <dl className="text-sm space-y-1">
              <div className="flex justify-between">
                <dt className="text-slate-400">E-Mail</dt>
                <dd className="text-slate-100">{user?.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">User-ID</dt>
                <dd className="text-slate-500 text-xs">{user?.id}</dd>
              </div>
            </dl>
          </div>

          {/* Nutzung & Freikontingent + Kündigung */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-sm font-semibold text-slate-100 mb-2">
              Nutzung & Freikontingent
            </h2>

            {loadingProfile && (
              <p className="text-sm text-slate-400">Lade Profil...</p>
            )}

            {error && <p className="text-sm text-red-400">{error}</p>}

            {profile && !loadingProfile && !error && (
              <>
                <dl className="text-sm space-y-1 mb-3">
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Aktueller Plan</dt>
                    <dd className="text-slate-100">{planLabel}</dd>
                  </div>

                  <div className="flex justify-between">
                    <dt className="text-slate-400">Genutzte Analysen</dt>
                    <dd className="text-slate-100">
                      {isPro
                        ? "Unbegrenzte Analysen (Pro-Abo)"
                        : `${profile.analysis_count ?? 0} / 3`}
                    </dd>
                  </div>

                  <div className="flex justify-between">
                    <dt className="text-slate-400">Abo-Status</dt>
                    <dd className="text-slate-100">
                      {profile.subscription_status === "cancel_at_period_end"
                        ? "Kündigt zum Ende der Periode"
                        : profile.subscription_status ?? "Kein aktives Abo"}
                    </dd>
                  </div>
                </dl>

                {/* Kündigungs-Button nur bei aktivem Pro-Abo */}
                {isPro &&
                  profile.subscription_status !== "cancel_at_period_end" && (
                    <button
                      onClick={handleCancelSubscription}
                      disabled={cancelLoading}
                      className="mt-2 rounded-xl bg-slate-800 text-slate-100 px-4 py-2 text-xs font-medium hover:bg-slate-700 disabled:opacity-60"
                    >
                      {cancelLoading
                        ? "Kündige Abo..."
                        : "Abo zum Periodenende kündigen"}
                    </button>
                  )}

                {cancelMessage && (
                  <p className="mt-2 text-[11px] text-slate-400">
                    {cancelMessage}
                  </p>
                )}
              </>
            )}
          </div>

          {/* Nächste Schritte */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-sm font-semibold text-slate-100 mb-2">
              Nächste Schritte
            </h2>
            <p className="text-sm text-slate-300 mb-3">
              Bald kannst du hier dein Abo verwalten, Rechnungen einsehen und
              Zahlungsdaten ändern.
            </p>
            <button
              onClick={() => router.push("/analyze")}
              className="rounded-xl bg-yellow-400 text-slate-950 px-4 py-2 text-sm font-medium hover:bg-yellow-300"
            >
              Zurück zum Analyzer
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
