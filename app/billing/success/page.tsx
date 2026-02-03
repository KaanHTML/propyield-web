"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSupabaseUser } from "../../../hooks/useSupabaseUser";

export default function BillingSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useSupabaseUser();

  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");

    if (!sessionId || authLoading) return;
    if (!user) {
      // falls keine Session – zurück zum Login
      router.push("/login");
      return;
    }

    const confirm = async () => {
      try {
        setStatus("processing");
        setErrorMsg(null);

        const res = await fetch("/api/billing/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            userId: user.id,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          console.error("Billing confirm API error:", data);
          throw new Error(data?.error || "Konnte Abo nicht bestätigen.");
        }

        setStatus("done");
      } catch (e: any) {
        console.error(e);
        setStatus("error");
        setErrorMsg(e?.message ?? "Unbekannter Fehler.");
      }
    };

    confirm();
  }, [searchParams, authLoading, user, router]);

  const handleGoToAnalyze = () => {
    router.push("/analyze");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
        {status === "processing" || status === "idle" ? (
          <>
            <h1 className="text-xl font-semibold mb-2">
              Abo wird aktiviert …
            </h1>
            <p className="text-sm text-slate-300">
              Wir bestätigen gerade deine Zahlung und schalten dein{" "}
              <span className="font-semibold text-yellow-300">
                PropYield Pro
              </span>{" "}
              Abo frei.
            </p>
          </>
        ) : null}

        {status === "done" && (
          <>
            <h1 className="text-xl font-semibold mb-2">
              PropYield Pro ist aktiviert ✅
            </h1>
            <p className="text-sm text-slate-300 mb-4">
              Dein Abo ist jetzt aktiv. Du kannst ab sofort{" "}
              <span className="font-semibold text-yellow-300">
                unbegrenzt Analysen
              </span>{" "}
              durchführen.
            </p>
            <button
              onClick={handleGoToAnalyze}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-yellow-300 text-slate-900 px-4 py-2 text-sm font-semibold hover:bg-yellow-200"
            >
              Zurück zum Analyzer
            </button>
          </>
        )}

        {status === "error" && (
          <>
            <h1 className="text-xl font-semibold mb-2 text-red-400">
              Abo konnte nicht bestätigt werden
            </h1>
            <p className="text-sm text-slate-300 mb-4">
              Leider ist ein Fehler aufgetreten:
              <br />
              <span className="text-red-300 text-xs">{errorMsg}</span>
            </p>
            <button
              onClick={handleGoToAnalyze}
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-slate-800 text-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-700"
            >
              Zurück zum Analyzer
            </button>
          </>
        )}
      </div>
    </main>
  );
}
