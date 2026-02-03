"use client";

import {
  TramFront,
  Train,
  ShoppingCart,
  Hospital,
  GraduationCap,
} from "lucide-react";

type Amenities = {
  u_bahn_distance_m: number | null;
  s_bahn_distance_m: number | null;
  tram_distance_m: number | null;
  supermarket_distance_m: number | null;
  hospital_distance_m: number | null;
  university_distance_m: number | null;
  amenity_score: number | null;
};

type AmenityCardProps = {
  amenities: Amenities | null | undefined;
};

function formatDistance(d: number | null): string {
  if (d == null || Number.isNaN(d)) return "–";
  if (d < 1000) return `${Math.round(d)} m`;
  return `${(d / 1000).toFixed(1)} km`;
}

function scoreColor(score: number | null): string {
  if (score == null) return "border-slate-700 text-slate-200";
  if (score >= 80) return "border-emerald-400 text-emerald-100";
  if (score >= 60) return "border-amber-400 text-amber-100";
  return "border-rose-400 text-rose-100";
}

function scoreLabel(score: number | null): string {
  if (score == null) return "N/A";
  if (score >= 80) return "Top-Lage";
  if (score >= 60) return "Gut";
  if (score >= 40) return "Okay";
  return "Schwach";
}

export default function AmenityCard({ amenities }: AmenityCardProps) {
  if (!amenities) return null;

  const score = amenities.amenity_score ?? null;
  const scoreClasses = scoreColor(score);

  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-900 p-4 sm:p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
      <div className="flex items-stretch justify-between gap-4">
        {/* LEFT: amenity list */}
        <div className="flex flex-1 flex-col gap-3 text-sm text-slate-100">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300 ring-1 ring-slate-700">
              Lage &amp; Infrastruktur
            </span>
            {score != null && (
              <span className="text-[11px] text-slate-400">
                Kürzeste Distanzen zu ÖPNV &amp; Versorgung
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 mt-1">
            <AmenityRow
              label="U-Bahn"
              Icon={TramFront}
              value={formatDistance(amenities.u_bahn_distance_m)}
            />
            <AmenityRow
              label="S-Bahn"
              Icon={Train}
              value={formatDistance(amenities.s_bahn_distance_m)}
            />
            <AmenityRow
              label="Tram"
              Icon={TramFront}
              value={formatDistance(amenities.tram_distance_m)}
            />
            <AmenityRow
              label="Supermarkt"
              Icon={ShoppingCart}
              value={formatDistance(amenities.supermarket_distance_m)}
            />
            <AmenityRow
              label="Krankenhaus"
              Icon={Hospital}
              value={formatDistance(amenities.hospital_distance_m)}
            />
            <AmenityRow
              label="Universität"
              Icon={GraduationCap}
              value={formatDistance(amenities.university_distance_m)}
            />
          </div>
        </div>

        {/* RIGHT: score circle as strong accent */}
        <div className="flex items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-yellow-400/10 blur-md" />
            <div
              className={
                "relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-[3px] bg-slate-950 text-center text-xs font-medium " +
                " " +
                scoreClasses
              }
            >
              <div className="text-[0.65rem] uppercase tracking-[0.16em] text-slate-300">
                Amenity
              </div>
              <div className="text-2xl font-semibold leading-tight text-yellow-300">
                {score != null ? Math.round(score) : "–"}
              </div>
              <div className="text-[0.7rem] text-slate-200">
                {scoreLabel(score)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type AmenityRowProps = {
  label: string;
  Icon: any;
  value: string;
};

function AmenityRow({ label, Icon, value }: AmenityRowProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-yellow-300">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-[0.65rem] uppercase tracking-[0.14em] text-slate-400">
          {label}
        </span>
        <span className="text-xs font-semibold text-slate-100">{value}</span>
      </div>
    </div>
  );
}
