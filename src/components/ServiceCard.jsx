import { Link } from "react-router-dom";
import {
  PiAirplaneTiltFill,
  PiMapTrifoldFill,
  PiHeartFill,
  PiBriefcaseFill,
  PiCalendarCheckFill,
  PiSteeringWheelFill,
} from "react-icons/pi";
import { HiArrowRight } from "react-icons/hi";

const iconMap = {
  plane: PiAirplaneTiltFill,
  map: PiMapTrifoldFill,
  heart: PiHeartFill,
  briefcase: PiBriefcaseFill,
  calendar: PiCalendarCheckFill,
  steering: PiSteeringWheelFill,
};

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || PiMapTrifoldFill;

  return (
    <div className="group bg-white rounded-xl border border-slate-200 p-4 hover:border-runway/30 hover:shadow-md transition-all duration-300 text-center">

      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-runway/10 text-runway text-xl transition-all duration-300 group-hover:bg-runway group-hover:text-white">
        <Icon />
      </div>

      <h3 className="font-display text-sm font-semibold text-ink">
        {service.name}
      </h3>

      <p className="mt-2 text-xs leading-5 text-slate line-clamp-2">
        {service.short}
      </p>

      <Link
        to={`/services/${service.id}`}
        className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-runway hover:gap-2 transition-all"
      >
        Learn More
        <HiArrowRight className="text-xs" />
      </Link>

    </div>
  );
}