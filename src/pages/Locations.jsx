import { FaWhatsapp } from "react-icons/fa";
import { PiMapPinFill, PiCarFill, PiAirplaneTiltFill } from "react-icons/pi";

import PageHero from "../components/PageHero";
import LocationCard from "../components/LocationCard";
import LocationsMap from "../components/LocationsMap";
import { cities } from "../data/cities";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

export default function Locations() {
  const totalCars = cities.reduce((sum, city) => sum + city.carsAvailable, 0);

  const stats = [
    { icon: PiMapPinFill, value: `${cities.length}`, label: "Cities Covered" },
    { icon: PiCarFill, value: `${totalCars}+`, label: "Vehicles Available" },
    { icon: PiAirplaneTiltFill, value: "24/7", label: "Airport Pickup" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Six cities, one fleet"
        subtitle="Airport-ready pickup and citywide drop-off wherever you land."
      />

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        {/* Quick stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-runway/10 text-runway text-lg shrink-0">
                <s.icon />
              </div>
              <div>
                <p className="text-lg font-bold text-ink leading-tight">{s.value}</p>
                <p className="text-xs text-slate">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live map of all cities */}
        <div className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3 text-center">
            Live Coverage Map
          </p>
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
            <LocationsMap />
          </div>
        </div>

        {/* City cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city) => (
            <LocationCard key={city.id} city={city} />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-cloud px-6 py-8 text-center">
            <h2 className="font-display text-xl font-bold text-ink">
              Don't see your city listed?
            </h2>
            <p className="mt-1.5 text-sm text-slate max-w-sm mx-auto">
              Message us — we regularly arrange one-off deliveries outside
              our core cities.
            </p>

            <a
              href={whatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-runway px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-runway-dark"
            >
              <FaWhatsapp />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}