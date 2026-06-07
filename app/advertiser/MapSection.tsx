"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

/* ── Marker data ── */

const MARKERS = [
  {
    position: [33.5731, -7.5898] as [number, number],
    name: "Stade Mohammed V",
    screens: 8,
    type: "Stadium Board",
    price: "250,000 MAD/slot",
    audience: "45,000",
    city: "Casablanca",
  },
  {
    position: [33.9716, -6.8498] as [number, number],
    name: "Complexe Sportif",
    screens: 5,
    type: "Stadium Board",
    price: "180,000 MAD/slot",
    audience: "28,000",
    city: "Rabat",
  },
  {
    position: [31.6295, -7.9811] as [number, number],
    name: "Grand Stade",
    screens: 6,
    type: "Stadium Board",
    price: "220,000 MAD/slot",
    audience: "38,000",
    city: "Marrakech",
  },
  {
    position: [35.7595, -5.834] as [number, number],
    name: "Stade Ibn Battouta",
    screens: 4,
    type: "Stadium Board",
    price: "150,000 MAD/slot",
    audience: "22,000",
    city: "Tanger",
  },
  {
    position: [34.0181, -5.0078] as [number, number],
    name: "Sports Bar Network",
    screens: 3,
    type: "Sports Bar",
    price: "80,000 MAD/slot",
    audience: "5,000",
    city: "Fes",
  },
];

/* ── Custom green pulsing icon ── */

function createGreenIcon() {
  return L.divIcon({
    className: "",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
    html: `
      <div style="position:relative;width:24px;height:24px">
        <div style="position:absolute;inset:0;border-radius:50%;background:#059669;opacity:0.3;animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite"></div>
        <div style="position:absolute;top:6px;left:6px;width:12px;height:12px;border-radius:50%;background:#059669;border:2px solid #fff"></div>
      </div>
      <style>@keyframes ping{75%,100%{transform:scale(2);opacity:0}}</style>
    `,
  });
}

/* ── Component ── */

interface MapSectionProps {
  selectedLocations: Set<string>;
}

export default function MapSection({ selectedLocations }: MapSectionProps) {
  const icon = createGreenIcon();

  const visibleMarkers =
    selectedLocations.size === 0
      ? MARKERS
      : MARKERS.map((m) => ({
          ...m,
          dimmed: !selectedLocations.has(m.city),
        }));

  return (
    <MapContainer
      center={[28.0, -8.0]}
      zoom={5}
      className="w-full h-full"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />

      {visibleMarkers.map((marker) => (
        <Marker key={marker.name} position={marker.position} icon={icon}>
          <Popup>
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: 12,
                padding: 16,
                minWidth: 200,
                color: "#111",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                {marker.name}
              </p>
              <span
                style={{
                  display: "inline-block",
                  background: "rgba(0,255,135,0.1)",
                  color: "#059669",
                  fontSize: 11,
                  fontWeight: 500,
                  padding: "2px 8px",
                  borderRadius: 20,
                  marginBottom: 12,
                }}
              >
                {marker.type}
              </span>

              <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
                <div>
                  <p style={{ color: "#666", fontSize: 10, marginBottom: 2 }}>
                    Price
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600 }}>
                    {marker.price}
                  </p>
                </div>
                <div>
                  <p style={{ color: "#666", fontSize: 10, marginBottom: 2 }}>
                    Audience
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600 }}>
                    {marker.audience}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span
                  style={{
                    color: "#059669",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {marker.screens} screens
                </span>
              </div>

              <button
                style={{
                  marginTop: 12,
                  width: "100%",
                  background: "#059669",
                  color: "#000",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 0",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Select
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
