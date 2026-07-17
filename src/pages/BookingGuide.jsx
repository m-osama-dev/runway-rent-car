import { FaWhatsapp } from "react-icons/fa";
import {
  PiMagnifyingGlassBold,
  PiCarProfileFill,
  PiChatCircleDotsFill,
  PiKeyFill,
  PiIdentificationCardFill,
  PiCreditCardFill,
  PiClockFill,
} from "react-icons/pi";

import PageHero from "../components/PageHero";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

const steps = [
  {
    icon: PiMagnifyingGlassBold,
    title: "1. Search",
    desc: "Choose your city, car type, and pick-up date from the Fleet page or the homepage search box.",
  },
  {
    icon: PiCarProfileFill,
    title: "2. Choose a Car",
    desc: "Compare specs, seats, and daily pricing, then open the car you want.",
  },
  {
    icon: PiChatCircleDotsFill,
    title: "3. Message Us on WhatsApp",
    desc: "Tap Book Now — it opens WhatsApp with your car and details pre-filled. Confirm dates and payment with our team.",
  },
  {
    icon: PiKeyFill,
    title: "4. Pick Up Your Car",
    desc: "Meet your driver at arrivals, or collect the keys at our office, and you're on your way.",
  },
];

const whatToBring = [
  {
    icon: PiIdentificationCardFill,
    title: "Valid ID",
    desc: "CNIC, passport, or driving license as applicable to your booking.",
  },
  {
    icon: PiCreditCardFill,
    title: "Payment Confirmation",
    desc: "Any advance payment or deposit agreed with our team on WhatsApp.",
  },
  {
    icon: PiClockFill,
    title: "Arrive On Time",
    desc: "For airport pickups, message us 15–20 minutes before landing.",
  },
];

export default function BookingGuide() {
  return (
    <>
      <PageHero
        eyebrow="Booking Guide"
        title="How booking works"
        subtitle="From search to keys in hand, in four simple steps."
      />

      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-12">
        {/* Steps timeline */}
        <div className="relative pl-14">
          <div className="absolute left-5 top-1 bottom-1 w-px bg-slate-200" />

          <div className="space-y-8">
            {steps.map((s) => (
              <div key={s.title} className="relative">
                <div className="absolute -left-14 flex h-10 w-10 items-center justify-center rounded-xl bg-runway text-white text-base shrink-0">
                  <s.icon />
                </div>
                <h3 className="font-display font-semibold text-ink text-base mb-1">
                  {s.title}
                </h3>
                <p className="text-sm text-slate leading-6">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What you'll need */}
        <div className="mt-14">
          <h2 className="font-display font-bold text-xl text-ink mb-5">
            What You'll Need
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            {whatToBring.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-runway/10 text-runway text-base mb-3">
                  <item.icon />
                </div>
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="text-xs text-slate mt-1 leading-5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-cloud px-6 py-8 text-center">
            <h2 className="font-display text-xl font-bold text-ink">
              Ready to book your car?
            </h2>
            <p className="mt-1.5 text-sm text-slate max-w-sm mx-auto">
              Search the fleet, or message us directly and we'll take it from
              there.
            </p>

            <a
              href={whatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-runway px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-runway-dark"
            >
              <FaWhatsapp />
              Start on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}