import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import LocationsMap from "../components/LocationsMap";
import { FaCarSide, FaTruckPickup, FaWhatsapp } from "react-icons/fa";
import { SiToyota, SiHonda, SiFord, SiVolkswagen } from "react-icons/si";
import { BsCarFrontFill } from "react-icons/bs";
import {
  PiTagFill,
  PiCarProfileFill,
  PiAirplaneTiltFill,
  PiHeadsetFill,
  PiMagnifyingGlassBold,
  PiChatCircleDotsFill,
  PiKeyFill,
  PiShieldCheckFill,
  PiWhatsappLogoFill,
  PiVanFill,
  PiStarFill,
  PiUsersThreeFill,
  PiMapPinFill,
  PiCarFill,
} from "react-icons/pi";

import SearchBox from "../components/SearchBox";
import CarCard from "../components/CarCard";
import SmartImage from "../components/SmartImage";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import Carousel3D from "../components/Carousel3D";

import { cars } from "../data/cars";
import { services } from "../data/services";
import { testimonials as testimonialList } from "../data/testimonials";
import { faqs } from "../data/faqs";
import { whatsAppLinkGeneral, buildWhatsAppLink } from "../utils/whatsapp";
import heroAirportBg from "../assets/images/hero/bg.jpg";
import heroCar from "../assets/images/hero/hero-car.png";
import dealEconomy from "../assets/images/deals/economy.jpg";
import dealSuv from "../assets/images/deals/suv.jpg";
import dealLuxury from "../assets/images/deals/luxury.jpg";
import carGroup from "../assets/images/car-group.png";

const brands = [
  { name: "Toyota", icon: SiToyota },
  { name: "Honda", icon: SiHonda },
  { name: "Ford", icon: SiFord },
  { name: "BMW", icon: FaCarSide },
  { name: "Mercedes", icon: BsCarFrontFill },
  { name: "Audi", icon: FaCarSide },
  { name: "Nissan", icon: FaTruckPickup },
  { name: "Volkswagen", icon: SiVolkswagen },
];

const browseCategories = [
  { name: "SUV", icon: PiVanFill },
  { name: "Sedan", icon: PiCarProfileFill },
  { name: "Truck", icon: FaTruckPickup },
  { name: "Coupe", icon: PiStarFill },
  { name: "Hatchback", icon: BsCarFrontFill },
  { name: "Convertible", icon: PiUsersThreeFill },
];

export const whyUs = [
  {
    icon: PiAirplaneTiltFill,
    title: "Airport Pickup",
    desc: "Fast terminal pickup.",
  },
  {
    icon: PiShieldCheckFill,
    title: "Verified Fleet",
    desc: "Clean, inspected cars.",
  },
  {
    icon: PiCarFill,
    title: "Best Rates",
    desc: "No hidden charges.",
  },
  {
    icon: PiHeadsetFill,
    title: "24/7 Support",
    desc: "Always available.",
  },
  {
    icon: PiWhatsappLogoFill,
    title: "Quick Booking",
    desc: "Instant WhatsApp.",
  },
  {
    icon: PiMapPinFill,
    title: "6 Cities",
    desc: "Across Pakistan.",
  },
];

const steps = [
  {
    icon: PiMagnifyingGlassBold,
    title: "Search",
    desc: "Pick your city, car type, and pick-up date.",
  },
  {
    icon: PiCarProfileFill,
    title: "Choose Car",
    desc: "Browse the fleet and compare specs and pricing.",
  },
  {
    icon: PiChatCircleDotsFill,
    title: "Contact on WhatsApp",
    desc: "Confirm details directly with our team.",
  },
  {
    icon: PiKeyFill,
    title: "Pick Up Car",
    desc: "Meet your driver or collect the keys, and go.",
  },
];

const stats = [
  { value: "500+", label: "Cars Listed" },
  { value: "50+", label: "Cities Covered" },
  { value: "24/7", label: "Live Support" },
  { value: "1000+", label: "Happy Clients" },
];

const trustStrip = [
  { value: "500+", label: "Cars in the fleet" },
  { value: "6", label: "Cities across Pakistan" },
  { value: "4.9★", label: "Average rating" },
];

const deals = [
  {
    name: "Economy Deal",
    car: "Suzuki Cultus or similar",
    category: "Economy",
    price: 5500,
    period: "/day",
    features: [
      "Suzuki Cultus or similar",
      "Free 100km/day",
      "In-city delivery",
    ],
    image: dealEconomy,
  },
  {
    name: "SUV Deal",
    car: "Fortuner or similar",
    category: "SUV",
    price: 22000,
    period: "/day",
    features: [
      "Fortuner or similar",
      "Driver included",
      "Airport priority lane",
    ],
    image: dealSuv,
    highlight: true,
  },
  {
    name: "Luxury Deal",
    car: "Land Cruiser or similar",
    category: "Luxury",
    price: 45000,
    period: "/day",
    features: [
      "Land Cruiser or similar",
      "Chauffeur included",
      "Red-carpet arrival",
    ],
    image: dealLuxury,
  },
];

export default function Home() {
  const featured = cars.filter((c) => c.featured).slice(0, 5);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const node = stepRefs.current[activeStep];
    if (node) {
      requestAnimationFrame(() => {
        setLineHeight(node.offsetTop + node.offsetHeight / 2);
      });
    }
  }, [activeStep]);
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-ink rounded-2xl">
        {/* Background */}
        <SmartImage
          src={heroAirportBg}
          alt="Airport runway"
          className="absolute inset-0 w-full h-full object-cover"
          icon="image"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08131f]/95 via-[#08131f]/85 to-[#08131f]/55" />

        {/* Soft Glow */}
        <div className="absolute right-0 top-0 h-[380px] w-[380px] rounded-full bg-runway/15 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 items-center gap-10">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-[11px] uppercase tracking-[0.3em] text-gold font-medium">
                Airport & City Car Rentals • Pakistan
              </span>

              <h1 className="mt-4 font-display font-bold text-white leading-tight text-4xl lg:text-5xl max-w-xl">
                Your Journey,
                <br />
                <span className="text-runway-light">Our Runway.</span>
              </h1>

              <p className="mt-5 max-w-lg text-white/70 text-[15px] leading-7">
                Premium airport and city car rentals with instant booking,
                transparent pricing, and reliable pickup across Pakistan.
              </p>

              {/* Features */}
              <div className="mt-7 flex flex-wrap gap-5">
                {[
                  {
                    icon: PiAirplaneTiltFill,
                    label: "Airport Pickup",
                  },
                  {
                    icon: PiTagFill,
                    label: "Fixed Pricing",
                  },
                  {
                    icon: PiHeadsetFill,
                    label: "24/7 Support",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/10">
                      <item.icon className="text-runway-light text-sm" />
                    </div>

                    <span className="text-sm text-white/85">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsAppLinkGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-runway px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-runway-dark hover:-translate-y-0.5"
                >
                  <FaWhatsapp />
                  Book Now
                </a>

                <Link
                  to="/fleet"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20"
                >
                  View Fleet
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-8 flex gap-8 border-t border-white/10 pt-6 flex-wrap">
                {trustStrip.map((item) => (
                  <div key={item.label}>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/55">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              {/* Badge */}
              <div className="absolute top-4 right-6 z-20 rounded-lg bg-white px-4 py-2 shadow-lg">
                <p className="text-[9px] uppercase tracking-[0.25em] text-gray-500">
                  TERMINAL 3
                </p>

                <p className="mt-1 text-xs font-semibold text-runway">
                  ✈ ARRIVALS
                </p>
              </div>

              {/* Car Glow */}
              <div className="absolute h-[320px] w-[320px] rounded-full bg-runway/15 blur-[90px]" />

              {/* Transparent PNG */}
              <SmartImage
                src={heroCar}
                alt="Premium Rental Car"
                icon="car"
                className="relative z-10 w-full max-w-[520px] object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,.35)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 1.1 Search */}
      <section>
        <div className="max-w-6xl mx-auto px-5 lg:px-8 relative -mb-14 sm:-mb-16">
          <SearchBox />
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20">
        <div className="text-center mb-3">
          <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
            WHY CHOOSE US
          </span>

          <h2 className="mt-2 font-display font-bold text-2xl lg:text-3xl text-ink">
            Premium Rental Experience
          </h2>

          <p className="mt-2 max-w-xl mx-auto text-sm text-slate">
            Reliable service. Premium cars. Transparent pricing.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {whyUs.map((w, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl border border-slate-200 p-2 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-runway/10 text-runway text-sm transition-all duration-300 group-hover:bg-runway group-hover:text-white">
                <w.icon />
              </div>

              <h3 className="mt-2 text-[10px] font-semibold text-ink leading-tight">
                {w.title}
              </h3>

              <p className="mt-0.5 text-[9px] leading-4 text-slate">
                {w.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Fleet */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
              FEATURED FLEET
            </span>

            <h2 className="mt-2 text-2xl lg:text-3xl font-display font-bold text-ink">
              Popular Rental Cars
            </h2>

            <p className="mt-2 text-sm text-slate">
              Choose from our most booked vehicles.
            </p>
          </div>

          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 rounded-full border border-runway px-5 py-2.5 text-sm font-semibold text-runway transition-all duration-300 hover:bg-runway hover:text-white"
          >
            View All Fleet
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {featured.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* 4. Browse by Brand & Category */}
      <section className="grid grid-cols-1 lg:grid-cols-[8fr_6fr] gap-4 lg:gap-5 max-w-7xl mx-auto px-5 lg:px-8 py-8">
        {/* Brands */}

        <div className="bg-gradient-to-br from-white to-slate-50/80 rounded-2xl border border-slate-200 px-4 sm:px-5 py-4 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-ink">Browse by Brands</h3>

            <Link
              to="/fleet"
              className="text-xs font-semibold text-runway hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-between gap-4 sm:gap-3">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                to={`/fleet?brand=${encodeURIComponent(brand.name)}`}
                className="group flex flex-col items-center w-[64px] sm:w-auto"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-base text-slate shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-runway group-hover:border-runway group-hover:text-white group-hover:shadow-md">
                  <brand.icon />
                </div>

                <span className="mt-1 text-[10px] text-slate text-center leading-tight">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Categories */}

        <div className="bg-gradient-to-br from-runway to-runway-dark rounded-2xl px-4 sm:px-5 py-4 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">
              Browse by Categories
            </h3>

            <Link
              to="/fleet"
              className="text-xs font-semibold text-white hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="flex flex-wrap justify-center sm:justify-between gap-4 sm:gap-3">
            {browseCategories.map((category) => (
              <Link
                key={category.name}
                to={`/fleet?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col items-center w-[64px] sm:w-auto"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-base text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-runway group-hover:shadow-md">
                  <category.icon />
                </div>

                <span className="mt-1 text-[10px] text-center leading-tight text-white">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== Exclusive Deals ==================== */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* Heading */}

          <div className="text-center mb-10">
            <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
              Exclusive Deals
            </span>

            <h2 className="mt-2 font-display text-3xl font-bold text-ink">
              Great Rides. Better Prices.
            </h2>

            <p className="mt-2 text-sm text-slate max-w-xl mx-auto">
              Save more with our most popular rental packages.
            </p>
          </div>

          {/* Cards */}

          <Carousel3D
            items={deals}
            interval={3500}
            renderItem={(d, isCenter) => (
              <div
                className={`w-[230px] sm:w-[270px] group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isCenter
                    ? "shadow-2xl border-runway"
                    : "shadow-md border-slate-200"
                }`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={d.image || dealEconomy}
                    alt={d.car}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {d.highlight && (
                    <span className="absolute top-3 right-3 rounded-full bg-gold px-2 py-1 text-[9px] font-bold uppercase text-ink">
                      Popular
                    </span>
                  )}

                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-runway">
                    {d.category}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-ink">{d.name}</h3>
                  <p className="mt-1 text-xs font-medium text-runway">{d.car}</p>

                  <div className="mt-3 flex items-end gap-1">
                    <span className="text-2xl font-bold text-runway">
                      PKR {d.price.toLocaleString()}
                    </span>
                    <span className="mb-1 text-[11px] text-slate">{d.period}</span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {d.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs text-slate">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-runway/10 text-[9px] text-runway">
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppLink(
                      `Hi! I'm interested in the ${d.name} package (${d.car}) for PKR ${d.price.toLocaleString()}${d.period}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex h-10 items-center justify-center rounded-lg bg-runway text-xs font-semibold text-white transition hover:bg-runway-dark"
                  >
                    Reserve Now
                  </a>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* 6. Services */}
      <section className="bg-cloud py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
                Services
              </span>

              <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                Beyond Just a Rental
              </h2>
            </div>

            <Link
              to="/services"
              className="text-sm font-semibold text-runway hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works + Live Locations Map */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            {/* LEFT — steps, line lands exactly on the active step */}
            <div className="pl-1 md:pl-14">
              <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
                How It Works
              </span>
              <h2 className="mt-2 mb-8 font-display text-3xl font-bold text-ink">
                Rent Your Car in 4 Easy Steps
              </h2>

              <div className="relative pl-10">
                <div className="absolute left-4 top-1 bottom-1 w-[3px] bg-slate-100 rounded-full" />
                <motion.div
                  className="absolute left-4 top-1 w-[3px] bg-runway rounded-full"
                  animate={{ height: lineHeight }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />

                <div className="space-y-10">
                  {steps.map((step, index) => {
                    const isActive = index <= activeStep;
                    return (
                      <div
                        key={index}
                        ref={(el) => {
                          stepRefs.current[index] = el;
                        }}
                        className="relative flex gap-4 items-start"
                      >
                        <div
                          className={`absolute -left-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-500 ${
                            isActive
                              ? "bg-runway border-runway text-white"
                              : "bg-white border-slate-200 text-slate-300"
                          }`}
                        >
                          <step.icon className="text-sm" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-semibold text-ink">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-slate">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — live Google Map, 6 cities, auto-animated */}
            <div>
              <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.3em]">
                Locations
              </span>
              <h2 className="mt-2 mb-8 font-display text-3xl font-bold text-ink">
                Available Across Pakistan
              </h2>
              <h4 className="font-display text-base font-thin text-slate inline-block mb-4">
                Islamabad | Lahore | Karachi | Multan | Rawalpindi | Peshawar
              </h4>

              <LocationsMap />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Stats Banner */}
      <section className="bg-gradient-to-r from-runway to-runway-dark py-10">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/70">
              Our Achievements
            </span>

            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Trusted by Thousands
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/10 backdrop-blur-sm px-4 py-4 text-center transition-all duration-300 hover:bg-white/15 hover:-translate-y-1"
              >
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-white">
                  {s.value}
                </h3>

                <div className="mx-auto my-2 h-px w-8 bg-white/25" />

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.35em]">
              Testimonials
            </span>

            <h2 className="mt-2 font-display text-3xl font-bold text-ink">
              What Our Customers Say
            </h2>

            <p className="mt-2 text-sm text-slate">
              Trusted by thousands of happy travelers across Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonialList.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ Preview */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          {/* Heading */}

          <div className="text-center mb-8">
            <span className="text-runway text-[11px] font-semibold uppercase tracking-[0.35em]">
              Frequently Asked Questions
            </span>

            <h2 className="mt-2 font-display text-3xl font-bold text-ink">
              Everything You Need to Know
            </h2>

            <p className="mt-2 text-sm text-slate">
              Quick answers before you book your ride.
            </p>
          </div>

          {/* FAQ */}

          <div className="space-y-3">
            {faqs.slice(0, 5).map((faq) => (
              <details
                key={faq.id}
                className="group rounded-xl border border-slate-200 bg-white px-5 py-4 transition-all duration-300 hover:border-runway/30 hover:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink">
                  {faq.question}

                  <span className="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-runway/10 text-runway transition-all duration-300 group-open:rotate-45 group-open:bg-runway group-open:text-white">
                    +
                  </span>
                </summary>

                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          {/* Button */}

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-full border border-runway px-5 py-2.5 text-sm font-semibold text-runway transition-all duration-300 hover:bg-runway hover:text-white"
            >
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Final CTA — booking banner with real photo */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ink to-runway">
            {/* Background Glow */}
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -left-16 bottom-0 h-52 w-52 rounded-full bg-runway-light/10 blur-3xl" />

            <div className="relative grid lg:grid-cols-2 items-center gap-10 px-8 py-10 lg:px-12">
              {/* Left */}

              <div>
                <span className="text-gold text-[11px] font-semibold uppercase tracking-[0.35em]">
                  Ready to Drive?
                </span>

                <h2 className="mt-3 font-display text-3xl lg:text-4xl font-bold text-white leading-tight">
                  Reserve Your Car
                  <br />
                  In Just 2 Minutes
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/75">
                  Airport pickups, city rentals, business travel and wedding
                  cars. Send us your travel details on WhatsApp and we'll
                  confirm your booking instantly.
                </p>

                {/* Trust Points */}

                <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/80">
                  <span>✓ Instant Confirmation</span>

                  <span>✓ 24/7 Support</span>

                  <span>✓ No Hidden Charges</span>
                </div>

                {/* Buttons */}

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={whatsAppLinkGeneral()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-runway transition hover:bg-gray-100"
                  >
                    <FaWhatsapp className="text-lg" />
                    Book on WhatsApp
                  </a>

                  <Link
                    to="/fleet"
                    className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Browse Fleet
                  </Link>
                </div>
              </div>

              {/* Right */}

              <div className="flex justify-center">
                <SmartImage
                  src={carGroup}
                  alt="Premium rental car"
                  className="max-h-[260px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,.45)]"
                  icon="car"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}