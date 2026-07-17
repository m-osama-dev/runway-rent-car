import PageHero from "../components/PageHero";

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use", title: "How We Use Your Information" },
  { id: "how-we-share", title: "How We Share Information" },
  { id: "whatsapp", title: "WhatsApp Communication" },
  { id: "cookies", title: "Cookies & Tracking" },
  { id: "data-retention", title: "Data Retention" },
  { id: "data-security", title: "Data Security" },
  { id: "your-rights", title: "Your Rights & Choices" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "third-party-links", title: "Third-Party Links" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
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
                This Privacy Policy explains how RunwayRent ("we", "us", or
                "our") collects, uses, discloses, and safeguards your
                information when you visit this website, contact us, or book
                a vehicle rental through any of our channels, including
                WhatsApp.
              </p>

              <div id="introduction" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  1. Introduction
                </h2>
                <p>
                  By using our website or booking services, you agree to the
                  collection and use of information in accordance with this
                  policy. If you do not agree with any part of this policy,
                  please do not use our website or services.
                </p>
              </div>

              <div id="information-we-collect" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  2. Information We Collect
                </h2>
                <p className="mb-3">
                  <span className="font-semibold text-ink">
                    Information you provide directly:
                  </span>{" "}
                  name, phone number, email address, pickup/drop-off details,
                  rental dates, and identification documents such as a
                  driving license or CNIC required to complete a rental
                  agreement.
                </p>
                <p>
                  <span className="font-semibold text-ink">
                    Information collected automatically:
                  </span>{" "}
                  basic technical data such as browser type, device
                  information, approximate location, and pages visited,
                  collected via cookies and similar technologies to help us
                  understand how our website is used. We do not collect
                  payment card information through this website.
                </p>
              </div>

              <div id="how-we-use" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  3. How We Use Your Information
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>To process and confirm your rental bookings.</li>
                  <li>
                    To verify your identity where required for a rental
                    agreement.
                  </li>
                  <li>
                    To communicate with you about your reservation, pickup,
                    or return.
                  </li>
                  <li>
                    To improve our website, fleet offerings, and customer
                    service.
                  </li>
                  <li>
                    To comply with legal obligations, including tax and
                    regulatory record-keeping.
                  </li>
                </ul>
                <p className="mt-3">
                  We do not sell, rent, or trade your personal information to
                  third parties for marketing purposes.
                </p>
              </div>

              <div id="how-we-share" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  4. How We Share Information
                </h2>
                <p>
                  We may share your information with trusted service
                  providers who assist us in operating our business (such as
                  fleet partners or payment processors), and where required
                  by law, court order, or governmental regulation. Any third
                  party we share data with is expected to handle it securely
                  and only for the purpose it was shared.
                </p>
              </div>

              <div id="whatsapp" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  5. WhatsApp Communication
                </h2>
                <p>
                  Bookings and support conversations conducted through
                  WhatsApp are also subject to WhatsApp's own privacy policy
                  and terms of service, in addition to this policy. Messages
                  exchanged with us on WhatsApp are used solely to
                  coordinate your rental and provide customer support.
                </p>
              </div>

              <div id="cookies" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  6. Cookies & Tracking Technologies
                </h2>
                <p>
                  Our website may use cookies and similar technologies to
                  remember your preferences and understand site usage. You
                  can control or disable cookies through your browser
                  settings; doing so may affect some website functionality.
                </p>
              </div>

              <div id="data-retention" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  7. Data Retention
                </h2>
                <p>
                  We retain personal information for as long as necessary to
                  fulfill the purposes outlined in this policy, including
                  any legal, accounting, or reporting requirements, after
                  which it is securely deleted or anonymized.
                </p>
              </div>

              <div id="data-security" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  8. Data Security
                </h2>
                <p>
                  We use reasonable administrative and technical safeguards
                  to protect your information. However, no method of
                  transmission over the internet or electronic storage is
                  completely secure, and we cannot guarantee absolute
                  security.
                </p>
              </div>

              <div id="your-rights" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  9. Your Rights & Choices
                </h2>
                <p>
                  You may request access to, correction of, or deletion of
                  your personal information held by us, subject to
                  applicable law and any legitimate business or legal
                  reasons for retaining it. To make a request, contact us
                  using the details below.
                </p>
              </div>

              <div id="childrens-privacy" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  10. Children's Privacy
                </h2>
                <p>
                  Our services are not directed to individuals under the age
                  of 18. We do not knowingly collect personal information
                  from minors. If you believe a minor has provided us with
                  personal information, please contact us so we can remove
                  it.
                </p>
              </div>

              <div id="third-party-links" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  11. Third-Party Links
                </h2>
                <p>
                  Our website may contain links to third-party sites (such
                  as maps or social media). We are not responsible for the
                  privacy practices or content of those external sites.
                </p>
              </div>

              <div id="changes" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  12. Changes to This Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time. Any
                  changes will be posted on this page with an updated
                  revision date. Continued use of our website or services
                  after changes are posted constitutes acceptance of the
                  revised policy.
                </p>
              </div>

              <div id="contact" className="scroll-mt-24">
                <h2 className="font-display font-semibold text-ink text-lg mb-2">
                  13. Contact Us
                </h2>
                <p>
                  If you have questions about this Privacy Policy or how we
                  handle your information, contact us at{" "}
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