import PageHero from "../components/PageHero";
import { deals } from "../data/deals";
import { whatsAppLinkForDeal } from "../utils/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function Deals() {
  return (
    <>
      <PageHero
        eyebrow="Current Offers"
        title="Deals worth planning around"
        subtitle="Bundled pricing for weekends, airport round trips, monthly contracts, and luxury getaways."
      />
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {deals.map((d) => (
            <div key={d.id} className="bg-white border border-sky rounded-2xl p-7 flex flex-col hover:shadow-lg transition-shadow">
              <span className="text-xs font-semibold text-runway uppercase tracking-wide">{d.category}</span>
              <h3 className="font-display font-bold text-2xl text-ink mt-1">{d.name}</h3>
              <p className="font-mono font-bold text-3xl text-ink mt-3">
                Rs {d.price.toLocaleString()}
                <span className="text-sm text-slate font-body font-normal"> / {d.period}</span>
              </p>
              <ul className="text-sm text-slate space-y-2 my-6 flex-1">
                {d.features.map((f) => (
                  <li key={f} className="flex gap-2"><span className="text-gold">✓</span>{f}</li>
                ))}
              </ul>
              <a
                href={whatsAppLinkForDeal(d)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-runway hover:bg-runway-dark text-white font-semibold rounded-full py-3 transition-colors"
              >
                <FaWhatsapp /> Reserve
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
