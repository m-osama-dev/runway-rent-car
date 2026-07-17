import { Link } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiArrowRight,
} from "react-icons/hi";

export default function LocationCard({ city }) {
  return (
    <Link
      to={`/locations/${city.id}`}
      className="group bg-white rounded-xl border border-slate-200 px-4 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-runway/30 hover:shadow-lg"
    >
      {/* Icon */}

      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-runway/10 text-runway transition-all duration-300 group-hover:bg-runway group-hover:text-white">
        <HiOutlineLocationMarker className="text-lg" />
      </div>

      {/* City */}

      <h3 className="mt-3 font-display text-base font-semibold text-ink">
        {city.name}
      </h3>

      {/* Cars */}

      <p className="mt-1 text-xs text-slate">
        {city.carsAvailable}+ Vehicles
      </p>

      {/* Link */}

      <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-runway">
        Explore
        <HiArrowRight className="transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}