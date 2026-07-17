import PageHero from "../components/PageHero";

const sections = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility" },
  { id: "booking", title: "Booking & Confirmation" },
  { id: "rental-period", title: "Rental Period & Pricing" },
  { id: "payment", title: "Payment Terms" },
  { id: "vehicle-use", title: "Vehicle Use & Restrictions" },
  { id: "fuel-policy", title: "Fuel Policy" },
  { id: "insurance", title: "Insurance & Liability" },
  { id: "damages", title: "Damages & Loss" },
  { id: "cancellation", title: "Cancellation & Refunds" },
  { id: "late-return", title: "Late Return" },
  { id: "limitation", title: "Limitation of Liability" },
  { id: "governing-law", title: "Governing Law" },
  { id: "changes", title: "Changes to These Terms" },
  { id: "contact", title: "Contact Us" },
];

export default function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Last updated: July 1, 2026"
      />

      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid lg:grid-cols-[220px_1fr] gap-10">
          {/* Table of contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
                On this page
              </p>
              <nav className="space-y-2">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-xs text-slate hover:text-runway transition-colors leading-5"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            <div className="space-y-8 text-sm text-slate leading-6">
              <p>
                These Terms & Conditions ("Terms") govern every booking made
                with RunwayRent ("we", "us", "our"), whether reserved through
                this website, WhatsApp, or any other channel we operate. By
                booking a vehicle with us, you agree to be bound by these
                Terms.
              </p>

              <div id="acceptance" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  1. Acceptance of Terms
                </h2>
                <p>
                  Submitting a booking request, confirming a reservation via
                  WhatsApp, or collecting a vehicle from us constitutes
                  acceptance of these Terms in full. If you do not agree with
                  any part of these Terms, please do not proceed with a
                  booking.
                </p>
              </div>

              <div id="eligibility" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  2. Eligibility
                </h2>
                <p>
                  Renters must be at least 21 years of age and hold a valid
                  CNIC, passport, or driving license as applicable to the
                  rental. Renters providing a chauffeur-driven booking must
                  still provide valid identification for the primary
                  passenger named on the reservation.
                </p>
              </div>

              <div id="booking" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  3. Booking & Confirmation
                </h2>
                <p>
                  A booking is only confirmed once RunwayRent has explicitly
                  confirmed availability, pricing, and pickup details in
                  writing (including via WhatsApp). Verbal or unconfirmed
                  inquiries do not guarantee vehicle availability.
                </p>
              </div>

              <div id="rental-period" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  4. Rental Period & Pricing
                </h2>
                <p>
                  Rates quoted are per day unless otherwise specified in
                  writing. The rental period begins at the agreed pickup
                  time and ends at the agreed return time. Extending a
                  rental beyond the agreed return time without prior
                  approval may incur additional daily charges at our
                  standard rate.
                </p>
              </div>

              <div id="payment" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  5. Payment Terms
                </h2>
                <p>
                  Payment terms (advance deposit, full prepayment, or
                  pay-on-pickup) will be confirmed at the time of booking and
                  may vary by vehicle category, rental duration, or renter
                  location. We do not process card payments through this
                  website.
                </p>
              </div>

              <div id="vehicle-use" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  6. Vehicle Use & Restrictions
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Vehicles must not be used for any illegal activity,
                    racing, or off-road use unless the vehicle and booking
                    are specifically designated for that purpose.
                  </li>
                  <li>
                    Vehicles may not be sub-let, re-rented, or transferred to
                    a third party without our prior written approval.
                  </li>
                  <li>
                    Vehicles may not be driven outside the agreed territory
                    or across international borders without prior written
                    approval.
                  </li>
                  <li>
                    Only the named renter (and any additional drivers
                    declared and approved at booking) may operate the
                    vehicle.
                  </li>
                </ul>
              </div>

              <div id="fuel-policy" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  7. Fuel Policy
                </h2>
                <p>
                  Unless otherwise agreed in writing, vehicles are provided
                  with a set fuel level and must be returned with the same
                  level. A refueling charge plus service fee applies if the
                  vehicle is returned with less fuel than provided.
                </p>
              </div>

              <div id="insurance" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  8. Insurance & Liability
                </h2>
                <p>
                  Vehicles are covered by insurance terms specific to each
                  booking, which will be communicated prior to confirmation.
                  Renters are responsible for any traffic violations,
                  fines, or damage beyond normal wear and tear incurred
                  during the rental period, subject to the applicable
                  insurance coverage and deductible for that booking.
                </p>
              </div>

              <div id="damages" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  9. Damages & Loss
                </h2>
                <p>
                  A vehicle condition report is completed at pickup and
                  return. Any new damage, missing accessories, or loss
                  identified at return that is not covered by the
                  applicable insurance will be charged to the renter at
                  repair or replacement cost.
                </p>
              </div>

              <div id="cancellation" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  10. Cancellation & Refunds
                </h2>
                <p>
                  Cancellation and refund terms depend on how far in advance
                  a booking is cancelled and will be confirmed at the time of
                  booking. Bookings cancelled with little or no notice, or
                  no-shows, may not be eligible for a refund of any advance
                  payment made.
                </p>
              </div>

              <div id="late-return" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  11. Late Return
                </h2>
                <p>
                  Vehicles returned later than the agreed return time without
                  prior approval will be charged for the additional period
                  at our standard daily rate, and may affect availability for
                  the next scheduled renter.
                </p>
              </div>

              <div id="limitation" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  12. Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by law, RunwayRent is not
                  liable for indirect, incidental, or consequential losses
                  arising from vehicle use, delays, or unavailability beyond
                  our reasonable control (including traffic, weather, or
                  mechanical failure not caused by negligence on our part).
                </p>
              </div>

              <div id="governing-law" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  13. Governing Law
                </h2>
                <p>
                  These Terms are governed by the laws of the Islamic
                  Republic of Pakistan, and any disputes arising from a
                  booking will be subject to the exclusive jurisdiction of
                  the courts of Pakistan.
                </p>
              </div>

              <div id="changes" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  14. Changes to These Terms
                </h2>
                <p>
                  We may update these Terms from time to time. Changes will
                  be posted on this page with a revised date. Continued use
                  of our services after changes are posted constitutes
                  acceptance of the revised Terms.
                </p>
              </div>

              <div id="contact" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  15. Contact Us
                </h2>
                <p>
                  Questions about these Terms can be sent to{" "}
                  <a
                    href="mailto:hello@runwayrent.pk"
                    className="text-runway font-semibold hover:underline"
                  >
                    hello@runwayrent.pk
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-xs text-amber-800 leading-5">
                <span className="font-semibold">Note:</span> This is
                placeholder legal text for development purposes. Replace with
                content reviewed and approved by your legal counsel before
                publishing this page publicly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}