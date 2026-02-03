"use client";

import React, { useState, useEffect } from "react";
import SubscriptionPlans from "../../components/SubscriptionPlans";
import { useRouter } from "next/navigation";
import { useSupabaseUser } from "../../hooks/useSupabaseUser";
import { supabase } from "../../lib/supabaseClient";
import CompsTable from "../../components/CompsTable";
import BodenrichtwertCard from "../../components/analyzer/BodenrichtwertCard";


import GoogleMapsLoader from "../../components/GoogleMapsLoader";
import AddressInput, {
  AddressSelectPayload,
} from "../../components/analyzer/AddressInput";
import NearbyMap from "../../components/analyzer/NearbyMap";
import AmenityCard from "../../components/AmenityCard";
import RentFootballField from "../../components/RentFootballField";
import PriceFootballField from "../../components/PriceFootballField";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

/* ---------- types ---------- */

type CompItem = {
  distance_m: number;
  area_sqm: number;
  rooms: number;
  year_built: number | null;
  price_per_sqm: number;
  total_price: number;
  listing_type: "rental" | "purchase";
  postal_code: string | null;
  published_date: string | null;
};

type PlzHistoryPoint = {
  snapshot_date: string;
  median_rent_per_sqm?: number | null;
  median_price_per_sqm?: number | null;
  median_yield?: number | null;
  sample_size: number;
};

type PlzHistoryResponse = {
  plz: string;
  type: "rental" | "purchase";
  points: PlzHistoryPoint[];
};

type Amenities = {
  u_bahn_distance_m: number | null;
  s_bahn_distance_m: number | null;
  tram_distance_m: number | null;
  supermarket_distance_m: number | null;
  hospital_distance_m: number | null;
  university_distance_m: number | null;
  amenity_score: number | null;
};

type Bodenrichtwert = {
  brw_eur_sqm: number | null;
  stichtag: string | null;
  zone_id?: string | null;
  bezirk?: string | null;
  nutzung?: string | null;
  gfz?: number | null;
  beitragszustand?: string | null;
  verfahrensart?: string | null;
  anwert?: number | null;
  lumnum?: string | null;
  source?: string | null;
};

type AnalyzeResponse = {
  median_rent_sqm_local?: number | null;
  median_price_sqm_local?: number | null;
  median_rent_sqm_postal?: number | null;
  median_price_sqm_postal?: number | null;
  median_yield_postal?: number | null;
  implied_yield?: number | null;
  postal_code?: string | null;
  median_yield_local?: number | null;
  local_rent_samples?: number | null;
  local_price_samples?: number | null;
  postal_rent_samples?: number | null;
  postal_price_samples?: number | null;
  delta_vs_local_yield?: number | null;
  verdict?: "Gut" | "Fair" | "Below" | "Insufficient postal data" | null;
  rent_hedonic_per_sqm?: number | null;
  price_hedonic_per_sqm?: number | null;
  amenities?: Amenities | null;
  bodenrichtwert?: Bodenrichtwert | null;
};

export default function AnalyzePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useSupabaseUser();

  // core inputs
  const [lat, setLat] = useState("52.4713");
  const [lon, setLon] = useState("13.3281");
  const [price, setPrice] = useState("6200");
  const [postal, setPostal] = useState("12159");

  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState<AnalyzeResponse | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const [isQuotaExceeded, setIsQuotaExceeded] = useState(false);
  const [usageInfo, setUsageInfo] = useState<{
    analysisCount: number;
    isPro: boolean;
  } | null>(null);

  // advanced inputs
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [areaSqm, setAreaSqm] = useState("");
  const [rooms, setRooms] = useState("");
  const [yearBuilt, setYearBuilt] = useState("");
  const [yearRenovated, setYearRenovated] = useState("");

  const [einbaukueche, setEinbaukueche] = useState(false);
  const [balkonTerrasse, setBalkonTerrasse] = useState(false);
  const [garden, setGarden] = useState(false);
  const [gaesteWc, setGaesteWc] = useState(false);
  const [keller, setKeller] = useState(false);
  const [personenaufzug, setPersonenaufzug] = useState(false);
  const [stufenloserZugang, setStufenloserZugang] = useState(false);
  const [mentionsKfw, setMentionsKfw] = useState(false);

  // PLZ history
  const [rentHistory, setRentHistory] = useState<PlzHistoryResponse | null>(
    null
  );
  const [priceHistory, setPriceHistory] = useState<PlzHistoryResponse | null>(
    null
  );
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [historyLoading, setHistoryLoading] = useState(false);

  // comps
  const [comps, setComps] = useState<CompItem[]>([]);
  const [compsLoading, setCompsLoading] = useState<boolean>(false);

  /* ---------- auth gate ---------- */

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [authLoading, user, router]);

  /* ---------- usage info ---------- */

  useEffect(() => {
    const loadUsage = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("analysis_count, subscription_status")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Usage load error:", {
        message: error?.message,
        details: (error as any)?.details,
        hint: (error as any)?.hint,
        code: (error as any)?.code,
        status: (error as any)?.status,
        });
        return;
      }

      const analysisCount = data?.analysis_count ?? 0;
      const subscriptionStatus = data?.subscription_status ?? null;
      const isPro =
        subscriptionStatus === "active" || subscriptionStatus === "pro";

      setUsageInfo({ analysisCount, isPro });
    };

    loadUsage();
  }, [user]);

  /* ---------- comps fetch ---------- */

  useEffect(() => {
    const fetchComps = async () => {
      setCompsLoading(true);
      try {
        const res = await fetch("/api/comps", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat: Number(lat),
            lon: Number(lon),
            listing_type: "purchase",
            area_sqm: Number(areaSqm),
            rooms: Number(rooms),
            year_built: Number(yearBuilt),
          }),
        });

        if (res.ok) {
          const data = await res.json();
          setComps(data);
        } else {
          console.error("Failed to fetch comps");
        }
      } catch (err) {
        console.error("Error fetching comps", err);
      }
      setCompsLoading(false);
    };

    fetchComps();
  }, [lat, lon, areaSqm, rooms, yearBuilt]);

  /* ---------- helpers ---------- */

  function handleAddressSelect(p: AddressSelectPayload) {
    setLat(p.lat.toFixed(6));
    setLon(p.lon.toFixed(6));
    if (p.postal_code) setPostal(p.postal_code);
  }

  async function fetchPlzHistory(plz: string) {
    try {
      setHistoryLoading(true);
      setHistoryError(null);

      let rentalData: PlzHistoryResponse | null = null;
      const rentalRes = await fetch(
        `/api/history?plz=${encodeURIComponent(plz)}&listing_type=rental`
      );
      if (rentalRes.status === 404) {
        rentalData = null;
      } else if (!rentalRes.ok) {
        throw new Error("Konnte die Miet-Historie nicht laden.");
      } else {
        rentalData = await rentalRes.json();
      }

      let purchaseData: PlzHistoryResponse | null = null;
      const purchaseRes = await fetch(
        `/api/history?plz=${encodeURIComponent(plz)}&listing_type=purchase`
      );
      if (purchaseRes.status === 404) {
        purchaseData = null;
      } else if (!purchaseRes.ok) {
        throw new Error("Konnte die Kaufpreis-Historie nicht laden.");
      } else {
        purchaseData = await purchaseRes.json();
      }

      if (!rentalData && !purchaseData) {
        setRentHistory(null);
        setPriceHistory(null);
        setHistoryError("Keine historischen PLZ-Indikatoren verfügbar.");
      } else {
        setRentHistory(rentalData);
        setPriceHistory(purchaseData);
        setHistoryError(null);
      }
    } catch (err: any) {
      console.error(err);
      setRentHistory(null);
      setPriceHistory(null);
      setHistoryError(err?.message || "Fehler beim Laden der PLZ-Historie");
    } finally {
      setHistoryLoading(false);
    }
  }

  async function runAnalyze() {
    setLoading(true);
    setErr(null);
    setRes(null);
    setIsQuotaExceeded(false);

    try {
      if (!user) {
        throw new Error("Bitte logge dich erneut ein.");
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("analysis_count, subscription_status")
        .eq("id", user.id)
        .single();

      if (profileError) {
        console.error("Error loading profile:", profileError);
        throw new Error("Konnte dein Nutzerprofil nicht laden.");
      }

      const currentCount = profile?.analysis_count ?? 0;
      const subscriptionStatus = profile?.subscription_status ?? null;
      const isPro =
        subscriptionStatus === "active" || subscriptionStatus === "pro";

      setUsageInfo({ analysisCount: currentCount, isPro });

      if (!isPro && currentCount >= 3) {
        setIsQuotaExceeded(true);
        setErr(
          "Du hast dein Freikontingent von 3 Analysen bereits genutzt. " +
            "Wähle einen Plan, um PropYield weiter zu verwenden."
        );
        return;
      }

      const priceNum = Number(String(price).replace(",", "."));
      if (!Number.isFinite(priceNum) || priceNum <= 0) {
        throw new Error("Bitte einen gültigen positiven €/m²-Wert eingeben.");
      }

      const payload: any = {
        lat: Number(lat),
        lon: Number(lon),
        price_per_sqm: priceNum,
        postal_code: postal || null,
      };

      if (showAdvanced) {
        if (areaSqm) payload.area_sqm = Number(areaSqm.replace(",", "."));
        if (rooms) payload.rooms = Number(rooms.replace(",", "."));
        if (yearBuilt) payload.year_built = parseInt(yearBuilt, 10);
        if (yearRenovated)
          payload.year_renovated = parseInt(yearRenovated, 10);

        payload.einbaukueche = einbaukueche;
        payload.balkon_terrasse = balkonTerrasse;
        payload.garden = garden;
        payload.gaeste_wc = gaesteWc;
        payload.keller = keller;
        payload.personenaufzug = personenaufzug;
        payload.stufenloser_zugang = stufenloserZugang;
        payload.mentions_kfw = mentionsKfw;
      }

      const r = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.detail || "Request failed");
      setRes(data);

      if (data?.postal_code) {
        fetchPlzHistory(data.postal_code);
      } else {
        setRentHistory(null);
        setPriceHistory(null);
        setHistoryError(null);
      }

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ analysis_count: currentCount + 1 })
        .eq("id", user.id);

      if (updateError) {
        console.error("Failed to update analysis_count", updateError);
      }

      setUsageInfo({ analysisCount: currentCount + 1, isPro });
    } catch (e: any) {
      console.error(e);
      setErr(e.message || "Unbekannter Fehler");
      setRentHistory(null);
      setPriceHistory(null);
      setHistoryError(null);
    } finally {
      setLoading(false);
    }
  }

  /* ---------- derived values ---------- */

  const postalRent = res?.median_rent_sqm_postal ?? null;
  const localRent = res?.median_rent_sqm_local ?? null;
  const hedonicRent = res?.rent_hedonic_per_sqm ?? null;

  const postalPrice = res?.median_price_sqm_postal ?? null;
  const localPrice = res?.median_price_sqm_local ?? null;
  const hedonicPrice = res?.price_hedonic_per_sqm ?? null;

  const hasAnyHistoryPoints =
    (rentHistory?.points?.length || 0) + (priceHistory?.points?.length || 0) >
    0;

  /* ---------- UI ---------- */

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10 space-y-8">
        {/* Page header */}
        <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Analyzer
            </h1>
            <p className="mt-1 text-sm text-slate-400 max-w-xl">
              Gib eine Adresse und Eckdaten ein, um in Sekunden eine
              modellbasierte Einordnung von Mietniveau, Kaufpreis und Rendite zu
              erhalten.
            </p>
          </div>

          {usageInfo && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {usageInfo.isPro ? (
                <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300 ring-1 ring-emerald-500/40">
                  <span className="mr-1 h-2 w-2 rounded-full bg-emerald-400" />
                  PropYield Pro – unbegrenzte Auswertungen aktiviert
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-slate-300 ring-1 ring-slate-700">
                  Kostenloser Plan ·{" "}
                  <span className="ml-1 font-mono">
                    {usageInfo.analysisCount} / 3
                  </span>{" "}
                  Auswertungen genutzt
                </span>
              )}
            </div>
          )}
        </header>

        {/* Top grid: Inputs (left) + key result (right) */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-stretch">
          {/* LEFT COLUMN – input panel */}
          <section className="flex flex-col gap-4 h-full">
            {/* Adresse */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
              <h2 className="text-sm font-semibold text-slate-100">
                1. Adresse wählen
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Suche eine deutsche Adresse. Koordinaten &amp; PLZ werden
                automatisch übernommen.
              </p>
              <div className="mt-3">
                <GoogleMapsLoader>
                  <AddressInput onSelect={handleAddressSelect} />
                </GoogleMapsLoader>
              </div>
            </div>

            {/* Basisparameter */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)] space-y-4 flex-1">
              <h2 className="text-sm font-semibold text-slate-100">
                2. Objekt- & Preisannahmen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                <L label="Kaufpreis / m² (€/m²)" v={price} set={setPrice} />
                <L
                  label="PLZ (optional, überschreibt Auto-PLZ)"
                  v={postal}
                  set={setPostal}
                />
              </div>

              {/* Advanced toggle */}
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="mt-2 inline-flex items-center text-[11px] font-medium text-slate-300 hover:text-yellow-200"
              >
                <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full border border-slate-600 text-[10px]">
                  {showAdvanced ? "−" : "+"}
                </span>
                Weitere Objektdetails hinzufügen (für robustere Referenzwerte)
              </button>

              {showAdvanced && (
                <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <L
                      label="Wohnfläche (m²)"
                      v={areaSqm}
                      set={setAreaSqm}
                    />
                    <L label="Zimmer" v={rooms} set={setRooms} />
                    <L label="Baujahr" v={yearBuilt} set={setYearBuilt} />
                    <L
                      label="Letzte Sanierung"
                      v={yearRenovated}
                      set={setYearRenovated}
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-slate-200">
                    <Checkbox
                      label="Einbauküche"
                      checked={einbaukueche}
                      onChange={setEinbaukueche}
                    />
                    <Checkbox
                      label="Balkon/Terrasse"
                      checked={balkonTerrasse}
                      onChange={setBalkonTerrasse}
                    />
                    <Checkbox
                      label="Garten"
                      checked={garden}
                      onChange={setGarden}
                    />
                    <Checkbox
                      label="Gäste-WC"
                      checked={gaesteWc}
                      onChange={setGaesteWc}
                    />
                    <Checkbox
                      label="Keller"
                      checked={keller}
                      onChange={setKeller}
                    />
                    <Checkbox
                      label="Aufzug"
                      checked={personenaufzug}
                      onChange={setPersonenaufzug}
                    />
                    <Checkbox
                      label="Stufenloser Zugang"
                      checked={stufenloserZugang}
                      onChange={setStufenloserZugang}
                    />
                    <Checkbox
                      label="KfW (KfW 40 z.B)"
                      checked={mentionsKfw}
                      onChange={setMentionsKfw}
                    />
                  </div>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={runAnalyze}
                  disabled={loading}
                  className="rounded-full bg-yellow-400 px-5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-[0_14px_40px_rgba(250,204,21,0.55)] hover:bg-yellow-300 hover:shadow-[0_18px_50px_rgba(15,23,42,0.95)] transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Auswertung läuft…" : "Auswertung starten"}
                </button>
                {err && (
                  <span className="text-xs text-rose-400 max-w-xs">{err}</span>
                )}
              </div>
            </div>

            {isQuotaExceeded && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                <p className="mb-3 text-xs text-slate-300">
                  Du hast dein kostenloses Kontingent ausgeschöpft. Wähle einen
                  Plan, um weitere Auswertungen durchführen zu können.
                </p>
                <SubscriptionPlans />
              </div>
            )}
          </section>

          {/* RIGHT COLUMN – key summary card */}
          <section className="flex flex-col gap-4 h-full">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_16px_45px_rgba(15,23,42,0.95)] min-h-[220px] flex-1">
              <h2 className="text-sm font-semibold text-slate-100">
                Zusammenfassung der aktuellen Auswertung
              </h2>

              {!res && (
                <p className="mt-3 text-sm text-slate-400">
                  Starte eine Auswertung, um hier eine Einordnung zu Rendite,
                  Miet- und Kaufpreisniveau im Vergleich zu Referenzwerten zu
                  sehen.
                </p>
              )}

              {res && (
                <>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                      <div className="text-[11px] text-slate-400 mb-1">PLZ</div>
                      <div className="text-sm font-semibold">
                        {res.postal_code ?? "—"}
                      </div>
                      <div className="mt-2 text-[11px] text-slate-500">
                        Stichprobe:{" "}
                        {(res.postal_rent_samples ?? 0) +
                          (res.postal_price_samples ?? 0)}{" "}
                        Datenpunkte
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                      <div className="text-[11px] text-slate-400 mb-1">
                        PLZ-Mediane
                      </div>
                      <div className="mt-1 text-xs space-y-0.5 text-slate-200">
                        <div>Miete: {fmtEur(res.median_rent_sqm_postal)}</div>
                        <div>
                          Kaufpreis: {fmtEur(res.median_price_sqm_postal, 0)}
                        </div>
                        <div>
                          Bruttorendite: {fmtPct(res.median_yield_postal)}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] text-slate-400 mb-1">
                          Einschätzung
                        </div>
                        <VerdictBadge verdict={res.verdict ?? null} />
                      </div>
                      <div className="mt-3 text-right">
                        <div className="text-[11px] text-slate-400">
                          Δ vs. lokale Rendite
                        </div>
                        <div className="text-sm font-semibold">
                          {fmtPP(res.delta_vs_local_yield)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 md:grid-cols-3 text-[11px] text-slate-300">
                    <div>
                      <div className="text-slate-400">Implied Yield</div>
                      <div className="text-sm font-semibold">
                        {fmtPct(res.implied_yield)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">
                        Lokale Median-Miete / m²
                      </div>
                      <div className="text-sm font-semibold">
                        {fmtEur(res.median_rent_sqm_local)}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">
                        Lokaler Median-Kaufpreis / m²
                      </div>
                      <div className="text-sm font-semibold">
                        {fmtEur(res.median_price_sqm_local, 0)}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* If result exists, show football fields right under summary */}
            {res && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                  <h3 className="mb-2 text-sm font-semibold text-slate-100">
                    Mietniveau im Vergleich
                  </h3>
                  <RentFootballField
                    postal={postalRent}
                    local={localRent}
                    hedonic={hedonicRent}
                  />
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                  <h3 className="mb-2 text-sm font-semibold text-slate-100">
                    Kaufpreis im Vergleich
                  </h3>
                  <PriceFootballField
                    postal={postalPrice}
                    local={localPrice}
                    hedonic={hedonicPrice}
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* DETAIL-BEREICH NACH DER ERSTEN ANALYSE */}
        {res && (
          <>
            {/* Detailed stats + amenities */}
            <section className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                <h2 className="text-sm font-semibold text-slate-100 mb-3">
                  Kennzahlen im Detail
                </h2>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <Item label="PLZ">{res.postal_code ?? "—"}</Item>
                  <Item label="Implied Yield">{fmtPct(res.implied_yield)}</Item>
                  <Item label="Median Miete / m² (lokal)">
                    {fmtEur(res.median_rent_sqm_local)}
                  </Item>
                  <Item label="Median Preis / m² (lokal)">
                    {fmtEur(res.median_price_sqm_local, 0)}
                  </Item>
                  <Item label="Median Miete / m² (PLZ)">
                    {fmtEur(res.median_rent_sqm_postal)}
                  </Item>
                  <Item label="Median Preis / m² (PLZ)">
                    {fmtEur(res.median_price_sqm_postal, 0)}
                  </Item>
                  <Item label="Lokale Bruttorendite">
                    {fmtPct(res.median_yield_local)}
                  </Item>
                  <Item label="PLZ-Bruttorendite">
                    {fmtPct(res.median_yield_postal)}
                  </Item>
                  <Item label="Hedonische Referenzmiete / m²">
                    {fmtEur(res.rent_hedonic_per_sqm)}
                  </Item>
                  <Item label="Hedonischer Referenzpreis / m²">
                    {fmtEur(res.price_hedonic_per_sqm, 0)}
                  </Item>
                  <Item label="Lokale Miet-Stichprobe">
                    {res.local_rent_samples ?? "—"}
                  </Item>
                  <Item label="Lokale Kauf-Stichprobe">
                    {res.local_price_samples ?? "—"}
                  </Item>
                  <Item label="PLZ Miet-Stichprobe">
                    {res.postal_rent_samples ?? "—"}
                  </Item>
                  <Item label="PLZ Kauf-Stichprobe">
                    {res.postal_price_samples ?? "—"}
                  </Item>
                  <Item label="Δ vs. lokale Rendite">
                    {fmtPP(res.delta_vs_local_yield)}
                  </Item>
                  <Item label="Einschätzung">
                    <VerdictBadge verdict={res.verdict ?? null} />
                  </Item>
                </dl>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                <h2 className="text-sm font-semibold text-slate-100 mb-3">
                  Mikrolage & Amenity-Score
                </h2>
                <AmenityCard amenities={res.amenities ?? null} />
              </div>
            </section>

            {/* Comps */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
              <h2 className="text-sm font-semibold text-slate-100 mb-3">
                Vergleichsobjekte im Umfeld (~400 m)
              </h2>
              {compsLoading ? (
                <div className="text-sm text-slate-400">
                  Referenzobjekte werden geladen…
                </div>
              ) : comps.length === 0 ? (
                <div className="text-sm text-slate-400">
                  Keine passenden Referenzobjekte gefunden.
                </div>
              ) : (
                <CompsTable comps={comps} />
              )}
              <p className="mt-3 text-[11px] text-slate-500">
                Hinweis: Die Tabelle dient der Orientierung im lokalen
                Preisumfeld. Es handelt sich um eine statistische Referenz, nicht
                um eine Beratung oder Zusicherung.
              </p>
            </section>

            {/* PLZ History */}
            <section className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-100">
                Historische Entwicklung (PLZ{" "}
                {rentHistory?.plz ?? priceHistory?.plz ?? res.postal_code})
              </h2>

              {historyLoading && (
                <p className="text-sm text-slate-400">
                  Historische PLZ-Indikatoren werden geladen…
                </p>
              )}

              {!historyLoading && historyError && (
                <p className="text-sm text-rose-400">{historyError}</p>
              )}

              {!historyLoading && !historyError && hasAnyHistoryPoints && (
                <div className="grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                  {rentHistory && rentHistory.points.length > 0 && (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                      <h3 className="mb-2 text-xs font-medium text-slate-200">
                        Median-Kaltmiete €/m² (Mietmarkt)
                      </h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={rentHistory.points}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#1f2937"
                            />
                            <XAxis
                              dataKey="snapshot_date"
                              tick={{ fontSize: 10, fill: "#9ca3af" }}
                              minTickGap={16}
                            />
                            <YAxis
                              tick={{ fontSize: 10, fill: "#9ca3af" }}
                              tickFormatter={(v) =>
                                typeof v === "number" ? v.toFixed(1) : ""
                              }
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#020617",
                                border: "1px solid #1f2937",
                                fontSize: 11,
                              }}
                              formatter={(value: any) =>
                                typeof value === "number"
                                  ? `${value.toFixed(2)} €/m²`
                                  : value
                              }
                              labelFormatter={(label) => `Stichtag: ${label}`}
                            />
                            <Legend
                              wrapperStyle={{
                                fontSize: 10,
                                color: "#e5e7eb",
                              }}
                            />
                            <Line
                              type="monotone"
                              dataKey="median_rent_per_sqm"
                              name="Median Miete €/m²"
                              stroke="#38bdf8"
                              strokeWidth={2}
                              dot={{ r: 3 }}
                              activeDot={{ r: 5 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {priceHistory && priceHistory.points.length > 0 && (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
                      <h3 className="mb-2 text-xs font-medium text-slate-200">
                        Median-Kaufpreis €/m² (Kaufmarkt)
                      </h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={priceHistory.points}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#1f2937"
                            />
                            <XAxis
                              dataKey="snapshot_date"
                              tick={{ fontSize: 10, fill: "#9ca3af" }}
                              minTickGap={16}
                            />
                            <YAxis
                              tick={{ fontSize: 10, fill: "#9ca3af" }}
                              tickFormatter={(v) =>
                                typeof v === "number" ? v.toFixed(0) : ""
                              }
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#020617",
                                border: "1px solid #1f2937",
                                fontSize: 11,
                              }}
                              formatter={(value: any) =>
                                typeof value === "number"
                                  ? `${value.toLocaleString("de-DE")} €/m²`
                                  : value
                              }
                              labelFormatter={(label) => `Stichtag: ${label}`}
                            />
                            <Legend
                              wrapperStyle={{
                                fontSize: 10,
                                color: "#e5e7eb",
                              }}
                            />
                            <Line
                              type="monotone"
                              dataKey="median_price_per_sqm"
                              name="Median Preis €/m²"
                              stroke="#22c55e"
                              strokeWidth={2}
                              dot={{ r: 3 }}
                              activeDot={{ r: 5 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Nearby map */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
              <h2 className="text-sm font-semibold text-slate-100 mb-3">
                Karte: Marktumfeld (ca. 500 m)
              </h2>
              <div className="h-[360px] rounded-2xl overflow-hidden bg-slate-950">
                <GoogleMapsLoader>
                  <NearbyMap lat={Number(lat)} lon={Number(lon)} />
                </GoogleMapsLoader>
              </div>
              <p className="mt-3 text-[11px] text-slate-500">
                Darstellung dient der räumlichen Orientierung. Inhalte können
                unvollständig oder zeitlich verzögert sein.
              </p>
            </section>
            {/* Bodenrichtwert */}
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-100">
                Bodenrichtwert (amtlich)
              </h2>
              <BodenrichtwertCard data={res.bodenrichtwert ?? null} />
            </section>
          </>
        )}
      </div>
    </main>
  );
}

/* ---------- helpers / small components ---------- */

function L({
  label,
  v,
  set,
}: {
  label: string;
  v: string;
  set: (x: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-slate-300">
        {label}
      </label>
      <input
        value={v}
        onChange={(e) => set(e.target.value)}
        className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-yellow-400 focus:border-yellow-400"
      />
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        className="h-3 w-3 rounded border-slate-600 bg-slate-900 text-yellow-400 focus:ring-yellow-400"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

function Item({ label, children }: { label: string; children: any }) {
  return (
    <div>
      <dt className="text-[11px] text-slate-400">{label}</dt>
      <dd className="text-sm font-medium text-slate-100 mt-0.5">{children}</dd>
    </div>
  );
}

function fmtEur(v?: number | null, digits = 2) {
  if (v == null) return "—";
  return `${v.toFixed(digits)} €`;
}

function fmtPct(v?: number | null) {
  if (v == null) return "—";
  return `${(v * 100).toFixed(2)} %`;
}

function fmtPP(delta?: number | null) {
  if (delta == null) return "—";
  const pp = delta * 100;
  const sign = pp > 0 ? "+" : pp < 0 ? "" : "";
  return `${sign}${pp.toFixed(2)} pp`;
}

function VerdictBadge({ verdict }: { verdict?: string | null }) {
  if (!verdict) return null;
  const styles: Record<string, string> = {
    Good: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/40",
    Fair: "bg-slate-500/10 text-slate-200 ring-slate-500/40",
    Below: "bg-rose-500/10 text-rose-300 ring-rose-500/40",
    "Insufficient postal data":
      "bg-amber-500/10 text-amber-200 ring-amber-500/40",
  };
  const cls = styles[verdict] ?? styles["Fair"];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${cls}`}
    >
      {verdict}
    </span>
  );
}
