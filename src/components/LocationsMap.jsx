import { useEffect, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { cities } from "../data/cities";

// Real coordinates for each city — matched to the `id` fields in data/cities.js.
const cityCoordinates = {
  islamabad: { lat: 33.6844, lng: 73.0479 },
  rawalpindi: { lat: 33.5651, lng: 73.0169 },
  lahore: { lat: 31.5497, lng: 74.3436 },
  karachi: { lat: 24.8607, lng: 67.0011 },
  peshawar: { lat: 34.0151, lng: 71.5249 },
  multan: { lat: 30.1575, lng: 71.4249 },
};

function createMarkerIcon(active) {
  const height = active ? 34 : 24;
  const width = height * 0.75;

  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;display:flex;align-items:flex-end;justify-content:center;width:${width}px;height:${height}px;">
        ${
          active
            ? `<span style="position:absolute;bottom:-2px;left:50%;transform:translateX(-50%);width:20px;height:8px;border-radius:9999px;background:rgba(220,38,38,0.35);animation:pulseRing 1.6s ease-out infinite;"></span>`
            : ""
        }
        <svg
          width="${width}"
          height="${height}"
          viewBox="0 0 24 36"
          style="filter: drop-shadow(0 2px 3px rgba(0,0,0,.35)); transition: all .4s ease;"
        >
          <path
            d="M12 0C5.373 0 0 5.373 0 12c0 9 12 24 12 24s12-15 12-24c0-6.627-5.373-12-12-12z"
            fill="#DC2626"
            stroke="#ffffff"
            stroke-width="1.5"
          />
          <circle cx="12" cy="12" r="4.5" fill="#ffffff" />
        </svg>
      </div>
    `,
    iconSize: [width, height],
    iconAnchor: [width / 2, height],
  });
}

// Simple top-down car icon, default orientation facing "up" (north),
// so rotating it by a compass bearing points it the right way.
function createCarIcon(angle) {
  return L.divIcon({
    className: "",
    html: `
      <div style="transform: rotate(${angle}deg); transform-origin: center; filter: drop-shadow(0 2px 3px rgba(0,0,0,.35));">
        <svg width="22" height="22" viewBox="0 0 24 24">
          <rect x="7" y="1.5" width="10" height="21" rx="4.5" fill="#1856DB" stroke="#ffffff" stroke-width="1.4"/>
          <rect x="9" y="4.5" width="6" height="5" rx="1.6" fill="#ffffff" opacity="0.9"/>
          <circle cx="9.3" cy="17" r="1.1" fill="#ffffff" opacity="0.85"/>
          <circle cx="14.7" cy="17" r="1.1" fill="#ffffff" opacity="0.85"/>
        </svg>
      </div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}
function toDeg(rad) {
  return (rad * 180) / Math.PI;
}

function bearingBetween(start, end) {
  const startLat = toRad(start.lat);
  const startLng = toRad(start.lng);
  const endLat = toRad(end.lat);
  const endLng = toRad(end.lng);

  const dLng = endLng - startLng;
  const y = Math.sin(dLng) * Math.cos(endLat);
  const x =
    Math.cos(startLat) * Math.sin(endLat) -
    Math.sin(startLat) * Math.cos(endLat) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

// Quadratic bezier point along a gentle arc between two cities,
// instead of a straight line — reads more like a flight path.
function arcPoint(start, end, t) {
  const mid = { lat: (start.lat + end.lat) / 2, lng: (start.lng + end.lng) / 2 };
  const dx = end.lng - start.lng;
  const dy = end.lat - start.lat;
  const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
  const bow = dist * 0.18;

  const perp = { lat: -dx / dist, lng: dy / dist };
  const control = {
    lat: mid.lat + perp.lat * bow,
    lng: mid.lng + perp.lng * bow,
  };

  const lat = (1 - t) ** 2 * start.lat + 2 * (1 - t) * t * control.lat + t ** 2 * end.lat;
  const lng = (1 - t) ** 2 * start.lng + 2 * (1 - t) * t * control.lng + t ** 2 * end.lng;
  return { lat, lng };
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// Smoothly pans the map to whichever city is currently active.
function FlyToActive({ position }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(position, map.getZoom(), { duration: 1 });
  }, [position, map]);
  return null;
}

export default function LocationsMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carPos, setCarPos] = useState(null);
  const [carAngle, setCarAngle] = useState(0);
  const prevCoordsRef = useRef(null);
  const animRef = useRef(null);

  // Auto-cycle which city is active every few seconds.
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cities.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  // Drive a car icon along a curved, progressively-drawn path between cities.
  useEffect(() => {
    const newCoords = cityCoordinates[cities[activeIndex]?.id];
    if (!newCoords) return;

    const prevCoords = prevCoordsRef.current;

    if (prevCoords) {
      const duration = 1500;
      const startTime = performance.now();

      const step = (now) => {
        const rawT = Math.min((now - startTime) / duration, 1);
        const t = easeInOutQuad(rawT);

        const current = arcPoint(prevCoords, newCoords, t);
        const ahead = arcPoint(prevCoords, newCoords, Math.min(t + 0.02, 1));

        setCarPos(current);
        setCarAngle(bearingBetween(current, ahead));

        if (rawT < 1) {
          animRef.current = requestAnimationFrame(step);
        } else {
          setTimeout(() => {
            setCarPos(null);
          }, 300);
        }
      };

      animRef.current = requestAnimationFrame(step);
    }

    prevCoordsRef.current = newCoords;

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [activeIndex]);

  const activeCity = cities[activeIndex];
  const activeCoords = cityCoordinates[activeCity?.id];

  return (
    <div className="relative isolate w-full h-[260px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
      <style>{`
        @keyframes pulseRing {
          0% { transform: scale(0.6); opacity: 0.7; }
          100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>

      <MapContainer
        center={[30.3753, 69.3451]}
        zoom={5.6}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {activeCoords && (
          <FlyToActive position={[activeCoords.lat, activeCoords.lng]} />
        )}

        {carPos && (
          <Marker
            position={[carPos.lat, carPos.lng]}
            icon={createCarIcon(carAngle)}
          />
        )}

        {cities.map((city, index) => {
          const coords = cityCoordinates[city.id];
          if (!coords) return null;
          const isActive = index === activeIndex;

          return (
            <Marker
              key={city.id}
              position={[coords.lat, coords.lng]}
              icon={createMarkerIcon(isActive)}
            >
              <Popup>
                <strong>{city.name}</strong>
                <br />
                {city.carsAvailable} cars available
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}