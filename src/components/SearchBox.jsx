import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineSearch,
  HiChevronDown,
  HiCheck,
} from "react-icons/hi";
import { PiCarProfile, PiAirplaneTilt, PiSteeringWheel, PiCalendarCheck } from "react-icons/pi";

import { cities } from "../data/cities";
import { categories } from "../data/cars";

const tabs = [
  { id: "rental", label: "Car Rental", icon: HiOutlineSearch },
  { id: "airport", label: "Airport Transfer", icon: PiAirplaneTilt },
  { id: "chauffeur", label: "Chauffeur", icon: PiSteeringWheel },
  { id: "monthly", label: "Monthly Rental", icon: PiCalendarCheck },
];

/**
 * Custom dropdown — replaces the native <select> so the open menu can be
 * fully styled (rounded corners, shadow, hover states, selected checkmark)
 * instead of falling back to the browser's plain option list.
 */
function CustomSelect({
  icon: Icon,
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
  variant = "field", // "field" (Pickup/Dropoff) | "pill" (Vehicle)
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isPill = variant === "pill";

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${isPill ? "w-[110px] shrink-0" : "flex-1 min-w-[130px]"}`}
    >
      <p
        className={
          isPill
            ? "text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1"
            : "text-[11px] text-gray-400 font-medium mb-1"
        }
      >
        {label}
      </p>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={
          isPill
            ? `group w-full flex items-center gap-1.5 rounded-full border bg-gradient-to-b from-white to-runway/[0.06] pl-1 pr-2 py-1 shadow-[0_1px_2px_rgba(0,0,0,.04)] transition-all duration-200 ${
                open
                  ? "border-runway/50 ring-2 ring-runway/10"
                  : "border-runway/15 hover:border-runway/30 hover:shadow-[0_2px_8px_rgba(0,0,0,.07)]"
              }`
            : "w-full flex items-center gap-1.5 text-left"
        }
      >
        {isPill ? (
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-runway text-white shrink-0">
            <Icon className="text-[13px]" />
          </span>
        ) : (
          <Icon className="text-runway text-base shrink-0" />
        )}

        <span
          className={`flex-1 truncate ${
            isPill
              ? "text-[12.5px] font-semibold tracking-tight"
              : "text-[14px] font-medium"
          } ${value ? "text-gray-800" : "text-gray-400 font-normal"}`}
        >
          {value || placeholder}
        </span>

        <HiChevronDown
          className={`${
            isPill ? "text-runway/60 text-[11px]" : "text-gray-400 text-sm"
          } shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown panel — always mounted, faded/scaled for a smooth open/close */}
      <div
        className={`absolute left-0 z-50 mt-2 w-max min-w-full max-h-64 overflow-y-auto rounded-xl border border-gray-100 bg-white shadow-[0_16px_40px_rgba(0,0,0,.14)] p-1.5 origin-top transition-all duration-150 ${
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {options.map((opt) => {
          const isSelected = opt === value;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 text-left px-3 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                isSelected
                  ? "bg-runway text-white"
                  : "text-gray-700 hover:bg-runway/8"
              }`}
            >
              {opt}
              {isSelected && <HiCheck className="text-sm shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SearchBox() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("rental");
  const [pickupCity, setPickupCity] = useState("");
  const [dropoffCity, setDropoffCity] = useState("");
  const [vehicle, setVehicle] = useState("");

  const { register, handleSubmit } = useForm({
    defaultValues: {
      pickupDate: "",
      returnDate: "",
    },
  });

  const onSubmit = (data) => {
    const params = new URLSearchParams();
    params.set("tab", activeTab);
    if (pickupCity) params.set("pickup", pickupCity);
    if (dropoffCity) params.set("dropoff", dropoffCity);
    if (data.pickupDate) params.set("pickupDate", data.pickupDate);
    if (data.returnDate) params.set("returnDate", data.returnDate);
    if (vehicle) params.set("vehicle", vehicle);

    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="relative z-30 -mt-10 lg:-mt-12 px-4 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,.08)] overflow-visible">
          {/* Nav row — one active filled pill, rest plain icon + label */}
          <div className="flex items-center gap-2 px-4 pt-3 pb-2 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors
                  ${
                    isActive
                      ? "bg-runway text-white"
                      : "text-gray-500 hover:text-runway"
                  }`}
                >
                  <Icon className="text-base" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="h-px bg-gray-100" />

          {/* Booking Bar — no vertical borders, generous gaps, values never truncate */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-wrap lg:flex-nowrap items-start gap-x-8 gap-y-4 px-5 py-4 overflow-visible"
          >
            <CustomSelect
              icon={HiOutlineLocationMarker}
              label="Pickup"
              value={pickupCity}
              onChange={setPickupCity}
              options={cities.map((city) => city.name)}
              placeholder="Select City"
            />

            <CustomSelect
              icon={HiOutlineLocationMarker}
              label="Dropoff"
              value={dropoffCity}
              onChange={setDropoffCity}
              options={cities.map((city) => city.name)}
              placeholder="Select City"
            />

            {/* Pickup Date */}
            <div className="min-w-[140px]">
              <p className="text-[11px] text-gray-400 font-medium mb-1">
                Pickup Date
              </p>
              <div className="flex items-center gap-1.5">
                <HiOutlineCalendar className="text-runway text-base shrink-0" />
                <input
                  type="date"
                  {...register("pickupDate")}
                  className="w-full bg-transparent outline-none text-[14px] font-medium text-gray-800"
                />
              </div>
            </div>

            {/* Return Date */}
            <div className="min-w-[140px]">
              <p className="text-[11px] text-gray-400 font-medium mb-1">
                Return Date
              </p>
              <div className="flex items-center gap-1.5">
                <HiOutlineCalendar className="text-runway text-base shrink-0" />
                <input
                  type="date"
                  {...register("returnDate")}
                  className="w-full bg-transparent outline-none text-[14px] font-medium text-gray-800"
                />
              </div>
            </div>

            <CustomSelect
              icon={PiCarProfile}
              label="Vehicle"
              value={vehicle}
              onChange={setVehicle}
              options={categories}
              placeholder="Any"
              variant="pill"
            />

            {/* Search Button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-runway text-white font-semibold text-[14px] rounded-lg transition-colors duration-300 hover:bg-runway-dark px-6 py-3 w-full lg:w-auto shrink-0 lg:self-end"
            >
              <HiOutlineSearch className="text-base" />
              <span>Search Cars</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}