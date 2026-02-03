"use client";
import React from "react";
import { MapPin, Calendar, Home, Ruler, Building, Landmark } from "lucide-react";

interface CompItem {
  distance_m: number | null;
  area_sqm?: number | null;
  rooms?: number | null;
  year_built?: number | null;
  price_per_sqm?: number | null;
  total_price?: number | null;
  listing_type: "rental" | "purchase";
  postal_code?: string | null;
  published_date?: string | null;
}

interface CompsTableProps {
  comps: CompItem[];
}

export default function CompsTable({ comps }: CompsTableProps) {
  if (!comps || comps.length === 0) {
    return (
      <div className="mt-6 rounded-2xl bg-slate-900/80 border border-slate-700 p-6 text-slate-300 text-sm">
        Für diese Lage konnten derzeit keine vergleichbaren Angebote gefunden werden.
      </div>
    );
  }

  return (
    <section className="mt-10">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Vergleichbare Angebote in der Umgebung</h2>
        <p className="text-slate-400 text-xs mt-1">
          Die relevantesten Objekte innerhalb von ~400 Metern
        </p>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {comps.map((c, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-slate-900/80 border border-slate-700 shadow-xl px-5 py-4
                       hover:border-yellow-300 hover:shadow-yellow-400/10 transition-all duration-200"
          >
            {/* Preis pro m² — Hauptzahl */}
            <div className="text-yellow-300 text-lg font-bold">
              {c.price_per_sqm
                ? `${c.price_per_sqm.toLocaleString("de-DE")} €/m²`
                : "—"}
            </div>

            {/* Gesamtpreis */}
            <div className="text-slate-400 text-xs mb-2">
              {c.total_price
                ? `${c.total_price.toLocaleString("de-DE")} € gesamt`
                : "—"}
            </div>

            {/* Infos Grid */}
            <div className="grid grid-cols-2 gap-y-1 text-[11px] text-slate-300 mb-3">
              <div className="flex items-center gap-1">
                <Ruler className="h-3 w-3" />
                {c.area_sqm ? `${c.area_sqm} m²` : "—"}
              </div>

              <div className="flex items-center gap-1">
                <Home className="h-3 w-3" />
                {c.rooms ?? "—"} Zimmer
              </div>

              <div className="flex items-center gap-1">
                <Building className="h-3 w-3" />
                {c.year_built ?? "—"}
              </div>

              <div className="flex items-center gap-1">
                <Landmark className="h-3 w-3" />
                {c.postal_code ?? "—"}
              </div>

              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {c.published_date?.slice(0, 10) ?? "—"}
              </div>

              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {c.distance_m ? `${Math.round(c.distance_m)} m` : "—"}
              </div>
            </div>

            {/* Badge */}
            <div>
              <span
                className={`inline-block rounded-full px-3 py-[2px] text-[10px] font-semibold
                  ${
                    c.listing_type === "rental"
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30"
                      : "bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30"
                  }
                `}
              >
                {c.listing_type === "rental" ? "Miete" : "Kauf"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
