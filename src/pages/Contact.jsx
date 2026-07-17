import { useForm } from "react-hook-form";
import { FaWhatsapp } from "react-icons/fa";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import PageHero from "../components/PageHero";
import LocationsMap from "../components/LocationsMap";
import { buildWhatsAppLink } from "../utils/whatsapp";

const contactDetails = [
  { icon: HiOutlinePhone, label: "Phone", value: "+92 300 1234567" },
  { icon: HiOutlineMail, label: "Email", value: "hello@runwayrent.pk" },
  {
    icon: HiOutlineLocationMarker,
    label: "Office",
    value: "Blue Area, Islamabad, Pakistan",
  },
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm();

  const onSubmit = (data) => {
    const message = `Hi! My name is ${data.name}.\nEmail: ${data.email}\nMessage: ${data.message}`;
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a real person"
        subtitle="Reach us on WhatsApp for the fastest response, or send a message below."
      />

      <section className="max-w-6xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2 className="font-display font-bold text-xl text-ink mb-5">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Name
                </label>
                <input
                  {...register("name", { required: true })}
                  className="w-full mt-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-runway"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">
                    Name is required.
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </label>
                <input
                  type="email"
                  {...register("email", { required: true })}
                  className="w-full mt-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-runway"
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    Email is required.
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Message
                </label>
                <textarea
                  rows={5}
                  {...register("message", { required: true })}
                  className="w-full mt-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-colors focus:border-runway resize-none"
                  placeholder="How can we help?"
                />
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1">
                    Message is required.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-runway hover:bg-runway-dark text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors"
              >
                <FaWhatsapp />
                Send via WhatsApp
              </button>

              {isSubmitSuccessful && (
                <p className="text-xs text-green-600">
                  Opening WhatsApp with your message...
                </p>
              )}
            </form>
          </div>

          {/* Contact info + map */}
          <div className="space-y-3">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-runway/10 text-runway text-base shrink-0">
                  <item.icon />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.label}</p>
                  <p className="text-xs text-slate mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="rounded-xl overflow-hidden border border-slate-200 h-56">
              <LocationsMap />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}