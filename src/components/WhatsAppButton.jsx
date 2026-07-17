import { FaWhatsapp } from "react-icons/fa";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsAppLinkGeneral()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-1.5 bg-[#25D366] text-white
                 rounded-full shadow-lg shadow-black/20 px-3 py-2.5 hover:scale-105 active:scale-95
                 transition-transform duration-200 will-change-transform"
    >
      <FaWhatsapp className="text-xl" />
      <span className="hidden sm:inline font-body font-semibold text-xs pr-1">
        Chat on WhatsApp
      </span>
    </a>
  );
}