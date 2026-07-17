import { useParams, Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { cities } from "../data/cities";
import { cars } from "../data/cars";
import CarCard from "../components/CarCard";
import PageHero from "../components/PageHero";
import { buildWhatsAppLink } from "../utils/whatsapp";
import NotFound from "./NotFound";

export default function CityDetails() {
  const { cityId } = useParams();
  const city = cities.find((c) => c.id === cityId);

  if (!city) return <NotFound />;

  const availableCars = cars.slice(0, 6);

  return (
    <>
      <PageHero eyebrow="Location" title={city.name} subtitle={city.description} />

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <p className="text-xs text-slate mb-6">
          <Link to="/locations" className="hover:text-runway">Locations</Link> / {city.name}
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-cloud border border-sky rounded-2xl p-6">
            <HiOutlineLocationMarker className="text-runway text-2xl mb-2" />
            <p className="text-xs text-slate uppercase tracking-wide">Airport</p>
            <p className="font-semibold text-ink">{city.airport}</p>
          </div>
          <div className="bg-cloud border border-sky rounded-2xl p-6">
            <p className="text-xs text-slate uppercase tracking-wide">Cars Available</p>
            <p className="font-mono font-bold text-2xl text-runway">{city.carsAvailable}+</p>
          </div>
          <div className="bg-runway rounded-2xl p-6 flex flex-col justify-between">
            <p className="text-white/80 text-sm mb-3">Need a car in {city.name} right now?</p>
            <a
              href={buildWhatsAppLink(`Hi! I'd like to book a car in ${city.name}. Could you share available options?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-sky text-runway font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              <FaWhatsapp /> Contact on WhatsApp
            </a>
          </div>
        </div>

        <h2 className="font-display font-bold text-2xl text-ink mb-6">Available Cars</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {availableCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-sky h-72 bg-sky flex items-center justify-center text-slate text-sm">
          Map placeholder — embed Google Maps for {city.name} here
        </div>
      </section>
    </>
  );
}
