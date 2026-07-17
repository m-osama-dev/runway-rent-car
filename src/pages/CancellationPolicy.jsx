import PageHero from "../components/PageHero";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "free-cancellation", title: "Free Cancellation" },
  { id: "late-cancellations", title: "Late Cancellations" },
  { id: "no-shows", title: "No-Shows" },
  { id: "rescheduling", title: "Rescheduling" },
  { id: "how-to-cancel", title: "How to Cancel or Reschedule" },
  { id: "refunds", title: "Refund Method & Timeline" },
  { id: "exceptional", title: "Exceptional Circumstances" },
  { id: "contact", title: "Contact Us" },
];

export default function CancellationPolicy() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cancellation Policy"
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
                This Cancellation Policy explains how cancellations,
                no-shows, and rescheduling are handled for bookings made
                with RunwayRent, whether reserved through this website,
                WhatsApp, or any other channel we operate.
              </p>

              <div id="overview" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  1. Overview
                </h2>
                <p>
                  We understand travel plans can change. This policy applies
                  to all vehicle bookings and is confirmed again with our
                  team at the time of booking, since some vehicle categories
                  or long-term rentals may carry separate terms agreed in
                  writing.
                </p>
              </div>

              <div id="free-cancellation" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  2. Free Cancellation
                </h2>
                <p>
                  Cancellations made at least 12 hours before the scheduled
                  pick-up time are fully refundable. Any advance payment or
                  deposit made will be returned in full using the original
                  payment method where possible.
                </p>
              </div>

              <div id="late-cancellations" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  3. Late Cancellations
                </h2>
                <p>
                  Cancellations made within 12 hours of the scheduled pick-up
                  time may be subject to a charge equivalent to one day's
                  rental at the agreed rate. This helps cover the vehicle
                  being held and unavailable to other renters at short
                  notice.
                </p>
              </div>

              <div id="no-shows" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  4. No-Shows
                </h2>
                <p>
                  If a booked vehicle is not collected at the agreed pick-up
                  time and we have not been notified of a delay or
                  cancellation, the booking is treated as a no-show and the
                  full first-day rate applies. The vehicle may also be
                  released for other bookings after a reasonable grace
                  period.
                </p>
              </div>

              <div id="rescheduling" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  5. Rescheduling
                </h2>
                <p>
                  Rescheduling a booking to a new date or time is free of
                  charge up to 12 hours before the original pick-up time,
                  subject to availability of the same vehicle for the new
                  dates. Rescheduling requested within 12 hours of pick-up
                  is treated as a late cancellation and rebooking, and may
                  incur the late cancellation charge above.
                </p>
              </div>

              <div id="how-to-cancel" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  6. How to Cancel or Reschedule
                </h2>
                <p>
                  To cancel or reschedule, message our team directly on
                  WhatsApp with your booking details as early as possible.
                  We recommend cancelling or rescheduling in writing (via
                  WhatsApp or email) rather than by phone call, so there is
                  a clear record of the time the request was made.
                </p>
              </div>

              <div id="refunds" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  7. Refund Method & Timeline
                </h2>
                <p>
                  Eligible refunds are processed using the same method the
                  original payment was made through, and typically
                  completed within 5–7 business days. Refund timelines for
                  bank transfers or third-party payment providers may vary
                  depending on that provider's own processing times, which
                  are outside our control.
                </p>
              </div>

              <div id="exceptional" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  8. Exceptional Circumstances
                </h2>
                <p>
                  In cases beyond either party's reasonable control — such
                  as severe weather, natural disasters, government
                  restrictions, or a documented medical emergency — we will
                  work with you in good faith on a fair outcome, which may
                  include a full refund, credit toward a future booking, or
                  a fee waiver, evaluated on a case-by-case basis.
                </p>
              </div>

              <div id="contact" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  9. Contact Us
                </h2>
                <p>
                  Questions about this Cancellation Policy, or a specific
                  booking, can be sent to{" "}
                  <a
                    href="mailto:hello@runwayrent.pk"
                    className="text-runway font-semibold hover:underline"
                  >
                    hello@runwayrent.pk
                  </a>
                  , or directly to our team on WhatsApp.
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