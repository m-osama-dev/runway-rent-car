import { FaStar, FaQuoteRight } from "react-icons/fa";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="group relative bg-white border border-slate-200 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-runway/20 hover:shadow-lg">

      {/* Quote Icon */}
      <FaQuoteRight className="absolute top-5 right-5 text-3xl text-runway/10 group-hover:text-runway/20 transition-all" />

      {/* Rating */}
      <div className="flex gap-1 text-amber-400 text-xs mb-4">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <FaStar key={index} />
        ))}
      </div>

      {/* Review */}
      <p className="text-sm leading-6 text-slate min-h-[90px]">
        "{testimonial.quote}"
      </p>

      {/* Customer */}
      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-runway text-sm font-bold text-white">
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">
            {testimonial.name}
          </h4>

          <p className="text-xs text-slate">
            {testimonial.city}
          </p>
        </div>

      </div>

    </div>
  );
}