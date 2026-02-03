"use client";

import { useMemo } from "react";
import { GoogleMap, OverlayViewF } from "@react-google-maps/api";

type City = {
  name: string;
  lat: number;
  lng: number;
  rent: string;
  price: string;
  yieldPct: string;
  blurred?: boolean;
  offset?: { x: number; y: number };
};

const CITIES: City[] = [
  { name: "Hamburg",   lat: 53.5511, lng: 9.9937,  rent: "18,10 €/m²", price: "7.100 €/m²",  yieldPct: "3,1 %" },
  { name: "Frankfurt", lat: 50.1109, lng: 8.6821,  rent: "17,80 €/m²", price: "7.800 €/m²",  yieldPct: "2,7 %" },
  { name: "München",   lat: 48.1351, lng: 11.5820, rent: "21,30 €/m²", price: "10.200 €/m²", yieldPct: "2,5 %" },
  {
    name: "Köln",
    lat: 52.0302,
    lng: 8.5325,
    rent: "xx,xx €/m²",
    price: "x.xxx €/m²",
    yieldPct: "x,x %",
    blurred: true,
    offset: { x: -8, y: -10 },
  },
  {
    name: "Leipzig",
    lat: 51.3397,
    lng: 12.3731,
    rent: "xx,xx €/m²",
    price: "x.xxx €/m²",
    yieldPct: "x,x %",
    blurred: true,
    offset: { x: 8, y: -4 },
  },
  {
    name: "Berlin",
    lat: 52.52,
    lng: 13.405,
    rent: "16,50 €/m²",
    price: "6.200 €/m²",
    yieldPct: "3,2 %",
    offset: { x: 16, y: -6 },
  },
];

const containerStyle = { width: "100%", height: "100%" };

const mapStyles: google.maps.MapTypeStyle[] = [
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.stroke", stylers: [{ visibility: "off" }] },
  { elementType: "geometry", stylers: [{ color: "#020617" }] }, // sehr dunkler Hintergrund
  { featureType: "water", stylers: [{ color: "#020617" }] },
  {
    featureType: "administrative.country",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1e293b" }],
  },
  {
    featureType: "administrative.province",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1e293b" }],
  },
];

export default function MapCard() {
  const isGoogleReady =
    typeof window !== "undefined" && !!(window as any).google;
  const center = useMemo(() => ({ lat: 51.1638, lng: 10.4476 }), []);

  if (!isGoogleReady) {
    return (
      <div className="h-full w-full rounded-3xl bg-slate-900/60 animate-pulse" />
    );
  }

  return (
    <div className="relative h-full w-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={5}
        options={{
          styles: mapStyles,
          disableDefaultUI: true,
          draggable: false,
          zoomControl: false,
          scrollwheel: false,
          disableDoubleClickZoom: true,
          keyboardShortcuts: false,
          gestureHandling: "none",
          clickableIcons: false,
        }}
      >
        {CITIES.map((c) => (
          <OverlayViewF
            key={c.name}
            position={{ lat: c.lat, lng: c.lng }}
            mapPaneName="overlayMouseTarget"
          >
            <div
              className="relative"
              style={{
                transform: `translate(calc(-50% + ${c.offset?.x ?? 0}px), calc(-100% + ${
                  c.offset?.y ?? 0
                }px))`,
              }}
            >
              {/* gelber Punkt */}
              <div className="absolute left-1/2 top-full -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-yellow-300 ring-2 ring-slate-900 shadow" />
              {/* Bubble */}
              <div className="rounded-2xl bg-slate-950/90 px-3 py-2 shadow-lg ring-1 ring-slate-800/80 min-w-[170px]">
                <div className="text-xs font-semibold text-slate-50">
                  {c.name}
                </div>
                <div className="mt-1 grid grid-cols-3 gap-2 text-[11px] text-slate-200">
                  <div className="text-center">
                    <div
                      className={`font-semibold text-yellow-300 ${
                        c.blurred ? "blur-[3px] select-none" : ""
                      }`}
                    >
                      {c.rent}
                    </div>
                    <div className="text-[10px] text-slate-400">Miete</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`font-semibold ${
                        c.blurred ? "blur-[3px] select-none" : ""
                      }`}
                    >
                      {c.price}
                    </div>
                    <div className="text-[10px] text-slate-400">Kaufpreis</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`font-semibold text-emerald-300 ${
                        c.blurred ? "blur-[3px] select-none" : ""
                      }`}
                    >
                      {c.yieldPct}
                    </div>
                    <div className="text-[10px] text-slate-400">Rendite</div>
                  </div>
                </div>
              </div>
            </div>
          </OverlayViewF>
        ))}
      </GoogleMap>

      {/* dunkler Verlauf am unteren Rand, damit Google-Attribution eleganter wirkt */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
      <div className="pointer-events-none absolute bottom-2 left-3 text-[10px] text-slate-200/80">
        Beispielhafte Werte · Karte © Google
      </div>
    </div>
  );
}
