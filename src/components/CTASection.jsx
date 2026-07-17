import { FaWhatsapp } from "react-icons/fa";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

export default function CTASection({
  title = "Need a Car Today?",
  subtitle = "Book instantly on WhatsApp, no forms, no waiting.",
  buttonLabel = "Chat Now",
}) {
  return (
    <section className="bg-runway">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 py-16 text-center">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-3">{title}</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">{subtitle}</p>
        <a
          href={whatsAppLinkGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white hover:bg-sky text-runway font-display font-bold px-8 py-3.5 rounded-full transition-colors"
        >
          <FaWhatsapp className="text-xl" /> {buttonLabel}
        </a>
      </div>
    </section>
  );
}
