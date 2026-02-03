"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSupabaseUser } from "../hooks/useSupabaseUser";
import { supabase } from "../lib/supabaseClient";

export default function AuthStatus() {
  const router = useRouter();
  const { user, loading } = useSupabaseUser();
  const [subscriptionStatus, setSubscriptionStatus] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // Load subscription_status once when user changes
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) {
        setSubscriptionStatus(null);
        return;
      }

      setProfileLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("subscription_status")
        .eq("id", user.id)
        .single();

      if (!error) {
        setSubscriptionStatus(data?.subscription_status ?? null);
      } else {
        console.error("AuthStatus profile error:", error);
      }
      setProfileLoading(false);
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return <div className="text-xs text-slate-400">Sitzung wird geladen…</div>;
  }

  // Not logged in
  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.push("/login")}
          className="text-sm text-slate-200 hover:text-yellow-400"
        >
          Login
        </button>
        <button
          onClick={() => router.push("/register")}
          className="text-sm text-slate-950 bg-yellow-400 hover:bg-yellow-300 rounded-full px-3 py-1 font-medium"
        >
          Kostenlos registrieren
        </button>
      </div>
    );
  }

  const email = user.email as string | undefined;
  const isPro =
    subscriptionStatus === "active" || subscriptionStatus === "pro";

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => router.push("/account")}
        className="flex flex-col items-end text-xs sm:text-sm"
      >
        <div className="flex items-center gap-1">
          <span className="text-slate-200 font-medium">
            {email ?? "Eingeloggt"}
          </span>

          {isPro && (
            <span className="rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/40 px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide">
              Pro
            </span>
          )}
        </div>
        <span className="text-[11px] text-slate-400">
          {profileLoading ? "Konto wird geladen…" : "Mein Konto"}
        </span>
      </button>
      <button
        onClick={handleLogout}
        className="text-xs sm:text-sm text-slate-200 border border-slate-600 rounded-full px-3 py-1 hover:border-yellow-400 hover:text-yellow-300"
      >
        Logout
      </button>
    </div>
  );
}
