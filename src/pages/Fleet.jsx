import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import CarCard from "../components/CarCard";
import { cars, categories } from "../data/cars";

const transmissions = ["Automatic", "Manual"];

export default function Fleet() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [category, setCategory] = useState(initialCategory);
  const [transmission, setTransmission] = useState("All");
  const [maxPrice, setMaxPrice] = useState(60000);
  const [minSeats, setMinSeats] = useState("All");

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (transmission !== "All" && c.transmission !== transmission) return false;
      if (c.price > maxPrice) return false;
      if (minSeats !== "All" && c.seats < Number(minSeats)) return false;
      return true;
    });
  }, [category, transmission, maxPrice, minSeats]);

  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        title="Every car, one WhatsApp message away"
        subtitle="Filter by type, budget, or seats to find the right car for your trip."
      />

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="bg-cloud border border-sky rounded-2xl p-6 h-fit lg:sticky lg:top-24">
          <h3 className="font-display font-semibold text-ink mb-5">Filters</h3>

          <div className="mb-6">
            <label className="text-xs font-semibold text-slate uppercase tracking-wide">Type</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {["All", ...categories].map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                    category === c
                      ? "bg-runway text-white border-runway"
                      : "bg-white text-ink-soft border-sky hover:border-runway/40"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs font-semibold text-slate uppercase tracking-wide">Transmission</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {["All", ...transmissions].map((t) => (
                <button
                  key={t}
                  onClick={() => setTransmission(t)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                    transmission === t
                      ? "bg-runway text-white border-runway"
                      : "bg-white text-ink-soft border-sky hover:border-runway/40"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs font-semibold text-slate uppercase tracking-wide">
              Max Price: Rs {maxPrice.toLocaleString()}/day
            </label>
            <input
              type="range"
              min={5000}
              max={60000}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full mt-3 accent-runway"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate uppercase tracking-wide">Min Seats</label>
            <select
              value={minSeats}
              onChange={(e) => setMinSeats(e.target.value)}
              className="w-full mt-2 rounded-lg border border-sky bg-white px-3 py-2 text-sm text-ink outline-none focus:border-runway"
            >
              {["All", "4", "5", "7", "13"].map((s) => (
                <option key={s} value={s}>{s === "All" ? "Any" : `${s}+`}</option>
              ))}
            </select>
          </div>
        </aside>

        <div>
          <p className="text-sm text-slate mb-5">{filtered.length} cars found</p>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate">
              No cars match these filters. Try widening your search.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
