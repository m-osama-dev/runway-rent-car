import { useParams, Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { HiChevronRight } from "react-icons/hi";
import { PiShieldCheckFill, PiTagFill, PiChatCircleDotsFill } from "react-icons/pi";

import { services } from "../data/services";
import { whatsAppLinkForService } from "../utils/whatsapp";
import NotFound from "./NotFound";
import PageHero from "../components/PageHero";
import ServiceCard from "../components/ServiceCard";

const trustPoints = [
  { icon: PiShieldCheckFill, title: "Vetted Providers", desc: "Run by our own verified team." },
  { icon: PiTagFill, title: "Transparent Pricing", desc: "Quoted upfront on WhatsApp." },
  { icon: PiChatCircleDotsFill, title: "Fast Confirmation", desc: "Most requests confirmed in minutes." },
];

export default function ServiceDetails() {
  const { serviceId } = useParams();
  const service = services.find((s) => s.id === serviceId);

  if (!service) return <NotFound />;

  const others = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Service" title={service.name} subtitle={service.short} />

      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-12">
        {/* Breadcrumb */}
        <p className="flex items-center gap-1.5 text-xs text-slate mb-6">
          <Link to="/services" className="hover:text-runway transition-colors">
            Services
          </Link>
          <HiChevronRight className="text-[10px]" />
          <span className="text-ink font-medium">{service.name}</span>
        </p>

        <p className="text-sm text-slate leading-6">{service.details}</p>

        <a
          href={whatsAppLinkForService(service)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 bg-runway hover:bg-runway-dark text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          <FaWhatsapp />
          Enquire on WhatsApp
        </a>

        {/* Trust strip */}
        <div className="grid sm:grid-cols-3 gap-3 mt-10">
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
      </section>

      {/* Related services */}
      <section className="bg-cloud py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <h2 className="font-display font-bold text-xl text-ink mb-5">
            Other Services
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}