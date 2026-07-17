import { Link } from "react-router-dom";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineClock,
  HiOutlineLocationMarker,
} from "react-icons/hi";

import { whatsAppLinkGeneral } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}

          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-runway font-display text-lg font-bold">
                R
              </div>

              <div>
                <h3 className="font-display text-xl font-bold">RunwayRent</h3>

                <p className="text-xs text-white/50">Premium Car Rentals</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-white/65 max-w-xs">
              Premium airport and city car rentals across Pakistan with instant
              WhatsApp booking and transparent pricing.
            </p>

            {/* Social */}

            <div className="mt-6 flex gap-3">
              <a
                href={whatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-[#25D366] hover:border-[#25D366]"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-runway"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-runway"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-runway"
              >
                <FaTiktok />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link to="/fleet" className="hover:text-white transition">
                  Fleet
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-white transition">
                  Services
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Legal
            </h4>

            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-white transition"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/terms" className="hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link to="/faq" className="hover:text-white transition">
                  FAQ
                </Link>
              </li>

              <li>
                <Link
                  to="/booking-guide"
                  className="hover:text-white transition"
                >
                  Booking Guide
                </Link>
              </li>

              <li>
                <Link
                  to="/cancellation-policy"
                  className="hover:text-white transition"
                >
                  Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Contact
            </h4>

            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <HiOutlineClock className="text-runway text-base" />
                24/7 Customer Support
              </li>

              <li className="flex items-center gap-2">
                <HiOutlinePhone className="text-runway text-base" />
                +92 300 1234567
              </li>

              <li className="flex items-center gap-2">
                <HiOutlineMail className="text-runway text-base" />
                hello@runwayrent.pk
              </li>

              <li className="flex items-center gap-2">
                <HiOutlineLocationMarker className="text-runway text-base" />
                Islamabad, Pakistan
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}

      <div className="border-t border-white/10">
      <div className="relative h-6 bg-black overflow-hidden">
        <div className="absolute inset-y-1/2 left-0 w-full -translate-y-1/2 border-t-2 border-dashed border-yellow-300"></div>
      </div>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} RunwayRent. All rights reserved by RunwayRent.
          </p>

          <p className="text-xs text-white/45 text-center">
            Islamabad • Rawalpindi • Lahore • Karachi • Peshawar • Multan
          </p>
        </div>
      </div>
    </footer>
  );
}
