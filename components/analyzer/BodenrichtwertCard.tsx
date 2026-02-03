"use client";

import React from "react";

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

export default function BodenrichtwertCard({
  data,
}: {
  data: Bodenrichtwert | null | undefined;
}) {
  if (!data) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Bodenrichtwert (amtlich)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Für diese Koordinate wurde keine BRW-Zone gefunden (oder Daten sind
              noch nicht verfügbar).
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-300 ring-1 ring-slate-700">
            n/a
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">
            Bodenrichtwert (amtlich)
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Quelle: {data.source ?? "Amtliche Datenquelle"} · Stichtag:{" "}
            <span className="text-slate-200">{data.stichtag ?? "—"}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-yellow-400/10 px-3 py-1 text-[11px] text-yellow-200 ring-1 ring-yellow-400/30">
            €/m²
          </span>
          <div className="text-right">
            <div className="text-[11px] text-slate-400">BRW</div>
            <div className="text-lg font-semibold text-slate-50">
              {fmtEur0(data.brw_eur_sqm)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
        <KV label="Bezirk" value={data.bezirk} />
        <KV label="Nutzung" value={data.nutzung} />
        <KV label="GFZ" value={fmtNum(data.gfz)} />
        <KV label="Beitragszustand" value={data.beitragszustand} />
        <KV label="Verfahrensart" value={data.verfahrensart} />
        <KV label="Anwert" value={fmtNum(data.anwert)} />
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-slate-300">
        {data.zone_id ? (
          <Pill label={`Zone: ${data.zone_id}`} />
        ) : (
          <Pill label="Zone: —" />
        )}
        {data.lumnum ? <Pill label={`LUM: ${data.lumnum}`} /> : null}
      </div>

      <p className="mt-3 text-[11px] text-slate-500">
        Hinweis: Bodenrichtwerte sind zonale Richtwerte und können je nach
        Grundstückszuschnitt, B-Plan, Erschließung und Objektmerkmalen abweichen.
      </p>
    </div>
  );
}

function KV({ label, value }: { label: string; value?: any }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
      <div className="text-[11px] text-slate-400">{label}</div>
      <div className="mt-1 text-sm font-semibold text-slate-100">
        {value == null || value === "" ? "—" : value}
      </div>
    </div>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-slate-950/70 px-2.5 py-1 ring-1 ring-slate-800">
      {label}
    </span>
  );
}

function fmtEur0(v?: number | null) {
  if (v == null || !Number.isFinite(v)) return "—";
  return `${Math.round(v).toLocaleString("de-DE")} €`;
}
function fmtNum(v?: number | null) {
  if (v == null || !Number.isFinite(v)) return "—";
  // GFZ ist oft mit Dezimalen sinnvoll
  return Number(v).toLocaleString("de-DE", { maximumFractionDigits: 2 });
}