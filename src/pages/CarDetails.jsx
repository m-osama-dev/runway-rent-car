import { useParams, Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import {
  PiSeatFill,
  PiGasPumpFill,
  PiSnowflakeBold,
  PiSteeringWheelFill,
  PiCarProfileFill,
} from "react-icons/pi";
import CarPhoto from "../components/CarPhoto";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";
import { whatsAppLinkForCar } from "../utils/whatsapp";
import NotFound from "./NotFound";

export default function CarDetails() {
  const { carId } = useParams();
  const car = cars.find((c) => c.id === carId);

  if (!car) return <NotFound />;

  const related = cars
    .filter((c) => c.category === car.category && c.id !== car.id)
    .slice(0, 3);

  const specs = [
    { icon: PiSeatFill, label: "Seats", value: car.seats },
    {
      icon: PiSteeringWheelFill,
      label: "Transmission",
      value: car.transmission,
    },
    { icon: PiGasPumpFill, label: "Fuel", value: car.fuel },
    {
      icon: PiSnowflakeBold,
      label: "AC",
      value: car.ac ? "Available" : "Not available",
    },
    { icon: PiCarProfileFill, label: "Category", value: car.category },
  ];

  const requirements = [
    "Valid CNIC or passport",
    "Driving license for self-drive bookings",
    "Refundable security deposit (self-drive only)",
  ];

  const included = [
    "Comprehensive insurance",
    "24/7 roadside assistance",
    "Unlimited mileage within city limits",
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-14">
        {/* Breadcrumb */}
        <p className="text-xs text-slate mb-8 font-medium">
          <Link to="/fleet" className="hover:text-runway transition-colors">
            Fleet
          </Link>{" "}
          <span className="text-slate-300 mx-1">/</span> {car.name}
        </p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Image panel */}
          <div className="relative bg-gradient-to-br from-sky to-cloud rounded-3xl overflow-hidden border border-sky aspect-[4/3] lg:aspect-auto lg:h-[460px] flex items-center justify-center">
            {/* Runway accent line */}
            <div className="runway-line absolute top-0 left-0 w-full opacity-60" />

            <CarPhoto
              src={car.image}
              alt={car.name}
              color={car.color}
              className="w-full h-full"
              imgClassName="lg:h-[420px]"
            />

            {/* Unit code placard */}
            <div className="absolute bottom-4 left-4 bg-ink/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
              <p className="text-[8px] uppercase tracking-[0.25em] text-white/50 font-mono">
                Unit Code
              </p>
              <p className="font-mono text-xs font-semibold text-gold mt-0.5">
                {car.id.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Details column */}
          <div>
            <span className="text-xs font-semibold text-runway uppercase tracking-[0.25em]">
              {car.category}
            </span>
            <div className="h-[3px] w-10 mt-2 mb-4 bg-gold rounded-full" />

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight">
              {car.name}
            </h1>
            <p className="text-slate mt-3 text-[15px] leading-7">{car.tagline}</p>

            {/* Instrument-style spec strip */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white overflow-x-auto shadow-sm">
              <div className="flex divide-x divide-slate-200 min-w-max sm:min-w-0">
                {specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex-1 min-w-[92px] px-3 py-4 text-center"
                  >
                    <s.icon className="mx-auto text-runway text-lg mb-1.5" />
                    <p className="text-[8px] uppercase tracking-[0.2em] text-slate">
                      {s.label}
                    </p>
                    <p className="mt-1 font-mono font-semibold text-ink text-[13px]">
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Boarding-pass style price / booking stub */}
            <div className="mt-8 rounded-2xl overflow-hidden bg-gradient-to-br from-ink to-runway-dark shadow-lg">
              <div className="flex items-center justify-between gap-4 flex-wrap p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-mono">
                    Rental Rate
                  </p>
                  <p className="font-mono font-bold text-3xl text-white mt-1">
                    Rs {car.price.toLocaleString()}{" "}
                    <span className="text-sm text-white/60 font-body font-normal">
                      /day
                    </span>
                  </p>
                  <p className="mt-2 text-[10px] text-gold font-mono uppercase tracking-wider">
                    ● Available Now
                  </p>
                </div>

                <a
                  href={whatsAppLinkForCar(car)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-sky text-runway font-display font-bold px-6 py-3 rounded-full transition-colors"
                >
                  <FaWhatsapp /> Book on WhatsApp
                </a>
              </div>

              {/* Perforated tear line */}
              <div className="relative border-t-2 border-dashed border-white/20">
                <span className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-white" />
                <span className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-white" />
              </div>

              <p className="text-center text-[10px] text-white/40 font-mono uppercase tracking-[0.2em] py-3">
                Confirm pickup details on WhatsApp to lock in this rate
              </p>
            </div>

            {/* Requirements / Included manifest */}
            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-display font-semibold text-ink text-sm mb-3">
                  Requirements
                </h3>
                <ul className="text-sm text-slate space-y-2.5">
                  {requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-runway/10 text-[9px] text-runway">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-display font-semibold text-ink text-sm mb-3">
                  Included
                </h3>
                <ul className="text-sm text-slate space-y-2.5">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[9px] text-gold-dark">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cloud py-14">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
              You May Also Like
            </span>
            <h2 className="mt-2 font-display font-bold text-2xl text-ink mb-6">
              Related Cars
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => (
                <CarCard key={c.id} car={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}