import { FaWhatsapp } from "react-icons/fa";
import { PiShieldCheckFill, PiTagFill, PiChatCircleDotsFill } from "react-icons/pi";

import PageHero from "../components/PageHero";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

const trustPoints = [
  {
    icon: PiShieldCheckFill,
    title: "Vetted Providers",
    desc: "Every service is run by our own verified team.",
  },
  {
    icon: PiTagFill,
    title: "Transparent Pricing",
    desc: "No hidden fees, quoted upfront on WhatsApp.",
  },
  {
    icon: PiChatCircleDotsFill,
    title: "Fast Confirmation",
    desc: "Most requests confirmed within minutes.",
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="More than a rental counter"
        subtitle="Airport transfers, weddings, corporate contracts, and self-drive — all booked the same easy way."
      />

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        {/* Trust strip */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {trustPoints.map((point) => (
            <div
              key={point.title}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-runway/10 text-runway text-base shrink-0">
                <point.icon />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{point.title}</p>
                <p className="text-xs text-slate mt-0.5 leading-5">{point.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-cloud px-6 py-8 text-center">
            <h2 className="font-display text-xl font-bold text-ink">
              Don't see what you need?
            </h2>
            <p className="mt-1.5 text-sm text-slate max-w-sm mx-auto">
              Tell us the occasion and we'll put together a custom service on
              the spot.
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