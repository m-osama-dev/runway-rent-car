import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import {
  PiCarFill,
  PiShieldCheckFill,
  PiClockFill,
  PiMapPinFill,
} from "react-icons/pi";

import { whatsAppLinkGeneral } from "../utils/whatsapp";

const journey = [
  {
    year: "2020",
    title: "Company Founded",
    text: "RunwayRent launched with a small fleet focused on airport transfers and city rentals.",
  },
  {
    year: "2022",
    title: "Fleet Expansion",
    text: "Expanded into SUVs, executive sedans and luxury vehicles for business and family travel.",
  },
  {
    year: "2024",
    title: "Nationwide Operations",
    text: "Started serving major cities and airports with faster bookings and improved customer support.",
  },
  {
    year: "Today",
    title: "Trusted Mobility Partner",
    text: "Helping thousands of customers travel comfortably with premium vehicles and reliable service.",
  },
];

const stats = [
  { value: "500+", label: "Vehicles" },
  { value: "50+", label: "Cities" },
  { value: "24/7", label: "Support" },
  { value: "10K+", label: "Bookings" },
];

const team = [
  { name: "Usman Tariq", role: "Founder & CEO" },
  { name: "Ayesha Malik", role: "Operations Director" },
  { name: "Hamza Sheikh", role: "Fleet Manager" },
  { name: "Nida Farooq", role: "Customer Success" },
];

const trustPoints = [
  {
    title: "Professionally Maintained Fleet",
    text: "Every vehicle is cleaned, inspected and serviced regularly to ensure comfort and safety.",
  },
  {
    title: "Transparent Pricing",
    text: "No hidden charges. Clear pricing before you confirm your booking.",
  },
  {
    title: "Fast WhatsApp Booking",
    text: "Reserve your preferred vehicle within minutes through our support team.",
  },
  {
    title: "Airport Specialists",
    text: "Reliable pickup and drop-off services for major airports across Pakistan.",
  },
  {
    title: "Corporate Solutions",
    text: "Flexible rental plans for companies, executives and long-term business travel.",
  },
  {
    title: "24/7 Customer Support",
    text: "Our team is available around the clock whenever you need assistance.",
  },
];

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#08131f]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,.18),transparent_40%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08131f] via-[#08131f]/95 to-[#08131f]/70" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 lg:pt-20 pb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.3em] text-gold">
              About RunwayRent
            </span>

            <h1 className="mt-4 font-display text-3xl lg:text-4xl font-bold text-white leading-tight">
              Premium Car Rentals
              <br />
              Across Pakistan
            </h1>

            <p className="mt-4 max-w-xl text-white/70 text-sm leading-7">
              RunwayRent delivers reliable airport transfers, city rentals,
              corporate mobility and luxury travel experiences through a
              professionally managed fleet designed around comfort,
              transparency and customer satisfaction.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-runway px-6 py-2.5 text-sm font-semibold text-white hover:bg-runway-dark transition"
              >
                <FaWhatsapp />
                Book on WhatsApp
              </a>

              <Link
                to="/fleet"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                Explore Fleet
              </Link>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {[
              {
                icon: PiCarFill,
                title: "Modern Fleet",
                text: "Economy, SUVs and luxury vehicles maintained to premium standards.",
              },
              {
                icon: PiShieldCheckFill,
                title: "Trusted Service",
                text: "Transparent pricing with no hidden costs or unexpected fees.",
              },
              {
                icon: PiClockFill,
                title: "24/7 Assistance",
                text: "Dedicated support before, during and after every booking.",
              },
              {
                icon: PiMapPinFill,
                title: "Nationwide Coverage",
                text: "Serving major airports and cities throughout Pakistan.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-4"
              >
                <card.icon className="text-runway-light text-lg mb-3" />
                <h3 className="text-white text-sm font-semibold">{card.title}</h3>
                <p className="text-white/60 text-[12px] mt-1.5 leading-5">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
                Our Story
              </span>

              <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3 leading-tight">
                Driven by service.
                <br />
                Built on trust.
              </h2>

              <p className="mt-4 text-sm text-slate leading-6">
                RunwayRent began with a simple idea: make renting a car in
                Pakistan effortless. Travelers arriving at airports often
                faced long waits, confusing pricing and limited vehicle
                options. We wanted to change that experience by offering a
                service focused on convenience, reliability and transparency.
              </p>

              <p className="mt-3 text-sm text-slate leading-6">
                What started with a small fleet has grown into a trusted
                rental network serving tourists, families, business
                professionals and corporate clients. Every booking reflects
                our commitment to quality vehicles, punctual service and
                exceptional customer care.
              </p>
            </div>

            {/* Right */}
            <div className="relative">
              <div className="rounded-2xl bg-runway p-6 text-white shadow-xl">
                <span className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                  Our Commitment
                </span>

                <h3 className="font-display text-xl font-bold mt-3 leading-snug">
                  Every journey
                  <br />
                  deserves confidence.
                </h3>

                <p className="mt-3 text-sm text-white/80 leading-6">
                  Whether you're travelling for business, attending a
                  wedding, exploring northern Pakistan or simply commuting
                  within the city, our team ensures your vehicle is ready
                  exactly when you need it.
                </p>

                <div className="mt-6 space-y-4">
                  {[
                    {
                      title: "Professionally Maintained Fleet",
                      text: "Clean, inspected and road-ready vehicles.",
                    },
                    {
                      title: "Fast WhatsApp Booking",
                      text: "Confirm your reservation in minutes.",
                    },
                    {
                      title: "Customer First Approach",
                      text: "Friendly service from booking until vehicle return.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm shrink-0">
                        ✓
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold">{item.title}</h4>
                        <p className="text-[12px] text-white/70 mt-0.5">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION • VISION • VALUES */}
      <section className="bg-cloud py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
              What Drives Us
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3">
              More than just
              <br />
              renting cars.
            </h2>

            <p className="mt-3 text-sm text-slate leading-6">
              Every decision we make is guided by customer satisfaction,
              transparency and a commitment to delivering premium mobility
              experiences across Pakistan.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            {[
              {
                icon: "🎯",
                title: "Our Mission",
                text: "To simplify car rentals through reliable vehicles, transparent pricing and exceptional customer support, making every journey comfortable from booking to drop-off.",
              },
              {
                icon: "🚀",
                title: "Our Vision",
                text: "To become Pakistan's most trusted premium mobility brand, connecting travelers with dependable transportation in every major city and airport.",
              },
              {
                icon: "⭐",
                title: "Core Values",
                text: "Integrity, punctuality, customer-first service and continuous improvement define every interaction and every vehicle we deliver.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-runway/10 flex items-center justify-center text-lg text-runway">
                  {item.icon}
                </div>

                <h3 className="font-display text-base font-bold text-ink mt-3">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-slate leading-6">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
                Why Choose RunwayRent
              </span>

              <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3">
                Premium service
                <br />
                without the complexity.
              </h2>

              <p className="mt-3 text-sm text-slate leading-6">
                We understand that renting a car should feel effortless.
                That's why we've streamlined every step, from instant
                WhatsApp bookings to transparent pricing and dependable
                support.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mt-6">
                {[
                  {
                    title: "Transparent Pricing",
                    text: "No hidden charges or surprise fees.",
                  },
                  {
                    title: "Clean Vehicles",
                    text: "Professionally maintained before every booking.",
                  },
                  {
                    title: "Instant Booking",
                    text: "Confirm reservations quickly through WhatsApp.",
                  },
                  {
                    title: "Nationwide Coverage",
                    text: "Airport and city rentals across Pakistan.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <h4 className="text-sm font-semibold text-ink">
                      ✓ {item.title}
                    </h4>
                    <p className="text-[12px] text-slate mt-1 leading-5">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-runway to-[#0A4CBF] p-6 text-white shadow-xl">
              <span className="text-[11px] uppercase tracking-[0.3em] text-white/60">
                Customer Promise
              </span>

              <h3 className="font-display text-xl font-bold mt-3 leading-snug">
                We don't just
                <br />
                hand over keys.
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/80">
                Every booking is handled by experienced staff focused on
                punctuality, communication and delivering vehicles in
                excellent condition. Our goal is to make transportation one
                less thing you need to worry about.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { value: "500+", label: "Premium Vehicles" },
                  { value: "50+", label: "Operating Cities" },
                  { value: "24/7", label: "Customer Support" },
                  { value: "1000+", label: "Happy Customers" },
                ].map((s) => (
                  <div key={s.label}>
                    <h4 className="text-xl font-bold">{s.value}</h4>
                    <p className="text-white/70 text-[12px] mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY JOURNEY */}
      <section className="bg-cloud py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
              Our Journey
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3">
              Growing with every
              <br />
              successful journey.
            </h2>

            <p className="mt-3 text-sm text-slate leading-6">
              From a handful of vehicles to serving customers across
              Pakistan, every milestone reflects our commitment to dependable
              mobility.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-300 -translate-x-1/2" />

            <div className="space-y-8">
              {journey.map((item, index) => (
                <div
                  key={item.year}
                  className={`grid lg:grid-cols-2 gap-6 items-center ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                      <span className="inline-flex rounded-full bg-runway/10 text-runway px-3 py-1 text-[11px] font-semibold">
                        {item.year}
                      </span>

                      <h3 className="font-display text-base font-bold text-ink mt-3">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate leading-6">
                        {item.text}
                      </p>
                    </div>
                  </div>

                  <div className="hidden lg:flex justify-center">
                    <div className="w-3 h-3 rounded-full bg-runway border-4 border-cloud z-10" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY STATISTICS */}
      <section className="py-14 bg-[#08131f]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-gold text-[11px] uppercase tracking-[0.3em]">
              By The Numbers
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mt-3">
              Trusted across Pakistan.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-4 text-center"
              >
                <h3 className="font-display text-2xl font-bold text-white">
                  {item.value}
                </h3>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.25em] text-white/60">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
              Leadership
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3">
              Meet the people behind RunwayRent.
            </h2>

            <p className="mt-3 text-sm text-slate leading-6">
              A passionate team dedicated to delivering premium rental
              experiences through professionalism, innovation and customer
              care.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="h-36 bg-gradient-to-br from-runway to-[#0A4CBF] flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white text-base font-bold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>

                <div className="p-4 text-center">
                  <h3 className="font-display text-sm font-bold text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-runway text-[12px]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CUSTOMERS TRUST US */}
      <section className="bg-cloud py-14">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-runway text-[11px] uppercase tracking-[0.3em] font-semibold">
              Customer Promise
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-ink mt-3">
              Every booking is backed by
              <br />
              our commitment to excellence.
            </h2>

            <p className="mt-3 text-sm text-slate leading-6">
              We focus on reliability, comfort and professionalism so every
              customer enjoys a smooth rental experience from the first
              message until the vehicle is returned.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustPoints.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-runway/10 flex items-center justify-center text-runway text-sm font-bold mb-3">
                  ✓
                </div>

                <h3 className="font-display text-sm font-bold text-ink">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-[12px] text-slate leading-5">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM CTA */}
      <section className="relative overflow-hidden bg-[#08131f]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,.15),transparent_40%)]" />

        <div className="relative max-w-6xl mx-auto px-5 lg:px-8 py-14">
          <div className="rounded-2xl bg-gradient-to-r from-runway to-[#0A4CBF] p-6 lg:p-10 text-center shadow-xl">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-white">
              Ready to Drive?
            </span>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mt-4 leading-tight">
              Experience Premium
              <br />
              Car Rentals Today
            </h2>

            <p className="max-w-xl mx-auto mt-3 text-sm text-white/80 leading-6">
              Whether you're travelling for business, family vacations,
              airport transfers or special occasions, RunwayRent is ready to
              provide a premium vehicle with professional service and
              transparent pricing.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <a
                href={whatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm text-runway font-semibold hover:bg-slate-100 transition"
              >
                <FaWhatsapp />
                Book on WhatsApp
              </a>

              <Link
                to="/fleet"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-2.5 text-sm text-white font-semibold hover:bg-white/10 transition"
              >
                Browse Our Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}