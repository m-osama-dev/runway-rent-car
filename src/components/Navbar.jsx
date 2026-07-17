import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FaCarSide } from "react-icons/fa";
import { whatsAppLinkGeneral } from "../utils/whatsapp";

const links = [
  { to: "/", label: "Home" },
  { to: "/fleet", label: "Fleet" },
  { to: "/locations", label: "Locations" },
  { to: "/services", label: "Services" },
  { to: "/deals", label: "Deals" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const tickingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5"
          : "bg-white/90 backdrop-blur-md"
      }`}
    >
      {/* Road Strip */}
      <div className="relative h-6 bg-gray-800 overflow-hidden">
        <div className="absolute inset-y-1/2 left-0 w-full -translate-y-1/2 border-t-2 border-dashed border-yellow-300"></div>
      </div>

      <nav
        className={`max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-[57px]" : "h-[67px]"
        }`}
      >
        {/* Logo */}
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-xl bg-runway text-white flex items-center justify-center shadow-md">
            <FaCarSide className="text-lg" />
          </div>

          <div>
            <h2 className="font-display font-bold text-xl tracking-tight text-ink">
              RunwayRent
            </h2>

            <p className="text-[11px] uppercase tracking-[3px] text-gray-500">
              Premium Rentals
            </p>
          </div>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative font-semibold text-[15px] transition-all duration-300 pb-1
                ${
                  isActive
                    ? "text-runway"
                    : "text-ink-soft hover:text-runway"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-[2.5px] rounded-full bg-runway transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Button */}
        <div className="hidden lg:block">
          <a
            href={whatsAppLinkGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-runway px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-runway-dark hover:shadow-xl"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-3xl text-ink"
          aria-label="Toggle Menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-white border-t border-gray-200 px-6 py-5 flex flex-col gap-5 shadow-md">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive
                    ? "text-runway"
                    : "text-gray-700 hover:text-runway"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <a
            href={whatsAppLinkGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-runway py-3 text-center font-semibold text-white transition-all duration-300 hover:bg-runway-dark"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}