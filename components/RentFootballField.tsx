// components/analyzer/RentFootballField.tsx
"use client";

import React from "react";

export type RentFootballFieldProps = {
  postal?: number | null;
  local?: number | null;
  hedonic?: number | null;
};

export default function RentFootballField({
  postal,
  local,
  hedonic,
}: RentFootballFieldProps) {
  const rows = [
    postal != null && !Number.isNaN(postal)
      ? {
          key: "postal",
          label: "PLZ-Medianmiete",
          value: postal,
          color: "bg-sky-400",
        }
      : null,
    local != null && !Number.isNaN(local)
      ? {
          key: "local",
          label: "Lokale Medianmiete",
          value: local,
          color: "bg-emerald-400",
        }
      : null,
    hedonic != null && !Number.isNaN(hedonic)
      ? {
          key: "hedonic",
          label: "Modellbasierte Referenzmiete",
          value: hedonic,
          color: "bg-fuchsia-400",
        }
      : null,
  ].filter(Boolean) as {
    key: string;
    label: string;
    value: number;
    color: string;
  }[];

  if (!rows.length) return null;

  const values = rows.map((r) => r.value);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);

  const minShown = Math.max(0, Math.floor(rawMin - rawMin * 0.05));
  const maxShown = Math.ceil(rawMax + rawMax * 0.05);
  const span = maxShown - minShown || 1;

  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const norm = (v: number) => ((v - minShown) / span) * 100;

  return (
    <div className="mt-4">


      {/* Big average as highlighted KPI */}
      <div className="inline-flex items-baseline gap-2 mb-2">
        <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
          Miet-Football Field
        </span>
        <span className="rounded-full bg-yellow-400/10 px-2 py-0.5 text-[11px] font-semibold text-yellow-300 ring-1 ring-yellow-400/40">
          Ø {avg.toFixed(1)} €/m²
        </span>
      </div>

      <p className="text-[11px] text-slate-400 mb-4">
        Die Marker zeigen PLZ-Median, lokale Medianmiete und die
        modellbasierte Referenzmiete. Die orange gestrichelte Linie markiert
        den Durchschnitt.
      </p>

      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center gap-3">
            <div className="w-40 text-[11px] text-slate-300">{row.label}</div>
            <div className="relative flex-1 h-6 rounded-full bg-slate-900 border border-slate-800">
              {/* Durchschnittslinie */}
              <div
                className="pointer-events-none absolute"
                style={{
                  left: `${norm(avg)}%`,
                  top: "-8px",
                  bottom: "-8px",
                }}
              >
                <div className="h-full border-l-2 border-dashed border-amber-400" />
              </div>

              {/* Marker */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 h-3 rounded-full shadow ${row.color}`}
                style={{
                  left: `${norm(row.value)}%`,
                  width: "16px",
                }}
              />
            </div>
            <div className="w-24 text-[11px] text-slate-100 text-right">
              {row.value.toFixed(1)} €/m²
            </div>
          </div>
        ))}
      </div>

      {/* Label direkt an der Linie */}
      <div className="mt-2 flex justify-center text-[11px] text-amber-300 font-semibold">
        Ø {avg.toFixed(1)} €/m²
      </div>
    </div>
  );
}
