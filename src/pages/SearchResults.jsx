import { useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineAdjustments,
  HiOutlineUserGroup,
} from "react-icons/hi";
import { PiCarProfile, PiGasPump, PiSteeringWheel } from "react-icons/pi";

import { cars, categories } from "../data/cars";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const pickup = searchParams.get("pickup") || "";
  const dropoff = searchParams.get("dropoff") || "";
  const pickupDate = searchParams.get("pickupDate") || "";
  const returnDate = searchParams.get("returnDate") || "";
  const vehicle = searchParams.get("vehicle") || "";

  const results = useMemo(() => {
    let list = [...cars];
    if (vehicle) {
      list = list.filter((car) => car.category === vehicle);
    }
    // Featured cars surface first, then cheapest to most expensive.
    return list.sort((a, b) => {
      if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
      return a.price - b.price;
    });
  }, [vehicle]);

  const updateVehicle = (category) => {
    const params = new URLSearchParams(searchParams);
    if (category) params.set("vehicle", category);
    else params.delete("vehicle");
    navigate(`/search?${params.toString()}`);
  };

  const handleBook = (car) => {
    const message = `🚗 RunwayRent Booking Request

Vehicle: ${car.name} (${car.category})

Pickup City: ${pickup || "Not specified"}
Dropoff City: ${dropoff || "Not specified"}
Pickup Date: ${pickupDate || "Not specified"}
Return Date: ${returnDate || "Not specified"}

Daily Rate: PKR ${car.price.toLocaleString()}

Please confirm availability and pricing.`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-8 py-10">
      {/* Search summary header */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {vehicle ? `${vehicle} cars` : "All available cars"}
            {pickup && (
              <span className="text-gray-400 font-medium"> in {pickup}</span>
            )}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-[13px] text-gray-500">
            {pickup && (
              <span className="flex items-center gap-1">
                <HiOutlineLocationMarker className="text-runway" />
                {pickup}
                {dropoff && dropoff !== pickup ? ` → ${dropoff}` : ""}
              </span>
            )}
            {pickupDate && (
              <span className="flex items-center gap-1">
                <HiOutlineCalendar className="text-runway" />
                {pickupDate}
                {returnDate ? ` – ${returnDate}` : ""}
              </span>
            )}
            <span className="text-gray-400">
              {results.length} {results.length === 1 ? "car" : "cars"} found
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-[13px] font-semibold text-runway hover:underline shrink-0"
        >
          <HiOutlineAdjustments />
          Modify search
        </button>
      </div>

      {/* Category quick filters */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar">
        <FilterPill
          label="All"
          active={!vehicle}
          onClick={() => updateVehicle("")}
        />
        {categories.map((cat) => (
          <FilterPill
            key={cat}
            label={cat}
            active={vehicle === cat}
            onClick={() => updateVehicle(cat)}
          />
        ))}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-200 rounded-2xl">
          <p className="text-lg font-semibold text-gray-700">
            No cars match this search
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Try a different category, or reach out and we'll find something
            close to it.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((car) => (
            <CarCard key={car.id} car={car} onBook={() => handleBook(car)} />
          ))}
        </div>
      )}
    </section>
  );
}

function FilterPill({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors border ${
        active
          ? "bg-runway text-white border-runway"
          : "text-gray-500 border-gray-200 hover:border-runway/40 hover:text-runway"
      }`}
    >
      {label}
    </button>
  );
}

function CarCard({ car, onBook }) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,.04)] hover:shadow-[0_12px_30px_rgba(0,0,0,.08)] transition-shadow duration-300">
      <div
        className="relative h-40 overflow-hidden"
        style={{ backgroundColor: `${car.color}1A` }}
      >
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        {car.featured && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-[11px] font-semibold text-runway px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
        <span
          className="absolute top-3 right-3 text-[11px] font-semibold text-white px-2.5 py-1 rounded-full"
          style={{ backgroundColor: car.color }}
        >
          {car.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-[15px]">{car.name}</h3>
        <p className="text-[12.5px] text-gray-400 mt-0.5">{car.tagline}</p>

        <div className="flex items-center gap-3 mt-3 text-[12px] text-gray-500">
          <span className="flex items-center gap-1">
            <HiOutlineUserGroup className="text-runway" />
            {car.seats}
          </span>
          <span className="flex items-center gap-1">
            <PiSteeringWheel className="text-runway" />
            {car.transmission}
          </span>
          <span className="flex items-center gap-1">
            <PiGasPump className="text-runway" />
            {car.fuel}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div>
            <span className="text-lg font-bold text-gray-900">
              PKR {car.price.toLocaleString()}
            </span>
            <span className="text-[12px] text-gray-400">/day</span>
          </div>
          <button
            type="button"
            onClick={onBook}
            className="flex items-center gap-1.5 bg-runway text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-lg hover:bg-runway-dark transition-colors"
          >
            <PiCarProfile />
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}