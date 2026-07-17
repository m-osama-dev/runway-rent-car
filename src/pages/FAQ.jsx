import { useState } from "react";
import { HiOutlineSearch, HiOutlineChatAlt2 } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

import PageHero from "../components/PageHero";
import { faqs } from "../data/faqs";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

export default function FAQ() {
  const [query, setQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(query.toLowerCase()) ||
      faq.answer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" />

      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-12">
        <p className="text-center text-sm text-slate max-w-lg mx-auto mb-8">
          Quick answers on bookings, pricing, documents and pickup — search
          below, or reach out directly if you can't find what you need.
        </p>

        {/* Search filter */}
        <div className="relative max-w-md mx-auto mb-10">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a question..."
            className="w-full rounded-full border border-slate-200 bg-white pl-11 pr-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-runway/50"
          />
        </div>

        {/* FAQ list */}
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-14 border border-dashed border-slate-200 rounded-2xl">
            <p className="text-sm font-semibold text-ink">
              No matching questions
            </p>
            <p className="text-sm text-slate mt-1">
              Try a different search term, or ask us directly below.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => (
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
        )}
      </section>

      {/* Still have questions — CTA */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-5 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-cloud px-6 py-8 text-center">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-runway/10 text-runway text-xl">
              <HiOutlineChatAlt2 />
            </div>

            <h2 className="font-display text-xl font-bold text-ink">
              Still have questions?
            </h2>
            <p className="mt-1.5 text-sm text-slate max-w-sm mx-auto">
              Our team replies fast on WhatsApp — no forms, no waiting on hold.
            </p>

            <a
              href={whatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-runway px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-runway-dark"
            >
              <FaWhatsapp />
              Chat With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}