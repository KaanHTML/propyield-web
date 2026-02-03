'use client';
import { GoogleMap, MarkerF, OverlayViewF, CircleF } from '@react-google-maps/api';
import { useEffect, useState } from 'react';

type RentalPoint = {
  Latitude: number;
  Longitude: number;
  rent_per_sqm: number | null;
  address?: string | null;
  postal_code?: string | null;
  dist_m: number;
};

type NearbySummary = {
  samples: number;
  median_rent_per_sqm: number | null;
};

const RADIUS_M = 500;

export default function NearbyMap({ lat, lon }: { lat: number; lon: number }) {
  const [points, setPoints] = useState<RentalPoint[]>([]);
  const [summary, setSummary] = useState<NearbySummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    if (!lat || !lon) return;
    setLoading(true);
    setError(null);

    Promise.all([
      fetch(`/api/nearby_rentals?lat=${lat}&lon=${lon}&radius_m=${RADIUS_M}&limit=200`).then(r => r.json()),
      fetch(`/api/nearby_rentals_summary?lat=${lat}&lon=${lon}&radius_m=${RADIUS_M}`).then(r => r.json()),
    ])
      .then(([pointsData, summaryData]) => {
        setPoints(pointsData);
        setSummary(summaryData);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [lat, lon]);

  return (
    <div className="relative h-[450px] w-full overflow-hidden rounded-2xl border border-slate-800 shadow-[0_12px_35px_rgba(15,23,42,0.9)]">
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={{ lat, lng: lon }}
        zoom={16}
        options={{
          // lock the map
          disableDefaultUI: true,
          clickableIcons: false,
          gestureHandling: 'none',
          draggable: false,
          zoomControl: false,
          keyboardShortcuts: false,
          disableDoubleClickZoom: true,
          styles: MAP_STYLE,
        }}
      >
        {/* analyzed address marker */}
        <MarkerF position={{ lat, lng: lon }} />

        {/* 500 m radius */}
        <CircleF
          center={{ lat, lng: lon }}
          radius={RADIUS_M}
          options={{
            fillColor: '#60a5fa33',
            strokeColor: '#3b82f6',
            strokeOpacity: 0.6,
            strokeWeight: 1,
          }}
        />

        {/* nearby rent badges */}
        {points.map((p, i) => (
          <OverlayViewF
            key={i}
            position={{ lat: p.Latitude, lng: p.Longitude }}
            mapPaneName="overlayMouseTarget"
          >
            <div
              className="rounded-xl bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-900 shadow-md ring-1 ring-gray-300"
              style={{ transform: 'translate(-50%, -100%)' }}
              title={p.address ?? ''}
            >
              {p.rent_per_sqm != null ? `${p.rent_per_sqm.toFixed(1)} €/m²` : '—'}
            </div>
          </OverlayViewF>
        ))}
      </GoogleMap>

      {/* median summary box (server-side value) */}
      <div className="pointer-events-none absolute right-3 top-3">
        <div className="
          pointer-events-auto
          rounded-2xl
          bg-slate-950/90
          px-4 py-3
          shadow-[0_12px_35px_rgba(0,0,0,0.7)]
          ring-1 ring-slate-700
          text-slate-100
        ">
          <div className="text-[11px] text-slate-400">
            Median-Miete (500 m)
          </div>
          <div className="mt-1 text-lg font-semibold">
            {summary?.median_rent_per_sqm != null
              ? `${summary.median_rent_per_sqm.toFixed(1)} €/m²`
              : '—'}
          </div>
          <div className="mt-0.5 text-[10px] text-slate-500">
            {summary?.samples ?? 0} Angebote
          </div>
        </div>
      </div>

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 text-sm text-slate-100">
          Mietangebote werden geladen…
        </div>
      )}
      {error && (
        <div className="absolute bottom-2 left-2 rounded-md bg-rose-100/90 px-2 py-1 text-xs text-rose-700 shadow-sm">
          {error}
        </div>
      )}
    </div>
  );
}

const MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#1d1f25" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1d1f25" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8a8fa1" }] },

  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#2a2d37" }]
  },
  {
    featureType: "administrative.country",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6e7385" }]
  },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9da2b2" }]
  },

  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8a8fa1" }]
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#1f2229" }]
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6d7280" }]
  },

  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#2a2d37" }]
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#7f8393" }]
  },
  {
    featureType: "road.arterial",
    elementType: "geometry",
    stylers: [{ color: "#353944" }]
  },

  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#2a2d37" }]
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6d7280" }]
  },

  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#0d1117" }]
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#4e5461" }]
  }
];

