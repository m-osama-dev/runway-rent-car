import { Link } from "react-router-dom";
import {
  PiSeatFill,
  PiGasPumpFill,
  PiSnowflakeBold,
  PiSteeringWheelFill,
} from "react-icons/pi";
import CarPhoto from "./CarPhoto";
import { whatsAppLinkForCar } from "../utils/whatsapp";

export default function CarCard({ car }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Image */}
      <div className="h-28 overflow-hidden bg-sky">
        <CarPhoto
          src={car.image}
          alt={car.name}
          color={car.color}
          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">

        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-runway">
          {car.category}
        </span>

        <h3 className="mt-1 font-display text-sm font-semibold text-ink truncate">
          {car.name}
        </h3>

        {/* Specs */}
        <div className="mt-2 grid grid-cols-2 gap-y-1 text-[10px] text-ink-soft">

          <span className="flex items-center gap-1">
            <PiSeatFill className="text-runway text-xs" />
            {car.seats}
          </span>

          <span className="flex items-center gap-1">
            <PiSteeringWheelFill className="text-runway text-xs" />
            {car.transmission}
          </span>

          <span className="flex items-center gap-1">
            <PiGasPumpFill className="text-runway text-xs" />
            {car.fuel}
          </span>

          <span className="flex items-center gap-1">
            <PiSnowflakeBold className="text-runway text-xs" />
            {car.ac ? "AC" : "No AC"}
          </span>

        </div>

        {/* Price */}
        <div className="mt-2 border-t border-slate-100 pt-2">
          <span className="text-base font-bold text-ink">
            Rs {car.price.toLocaleString()}
          </span>
          <span className="ml-1 text-[10px] text-slate">
            /day
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-3 flex gap-2">

          <Link
            to={`/fleet/${car.id}`}
            className="flex-1 rounded-md border border-runway px-2 py-1.5 text-center text-[10px] font-semibold text-runway transition hover:bg-runway hover:text-white"
          >
            Details
          </Link>

          <a
            href={whatsAppLinkForCar(car)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-md bg-runway px-2 py-1.5 text-center text-[10px] font-semibold text-white transition hover:bg-runway-dark"
          >
            Book
          </a>

        </div>

      </div>
    </div>
  );
}