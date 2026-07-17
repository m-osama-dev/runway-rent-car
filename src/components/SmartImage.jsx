import { useState } from "react";
import { HiOutlinePhotograph } from "react-icons/hi";
import { PiCarProfileFill } from "react-icons/pi";

const iconMap = {
  image: HiOutlinePhotograph,
  car: PiCarProfileFill,
};

/**
 * Loads `src` (local or remote) and shows a soft icon placeholder if the
 * image 404s, times out, or the URL is otherwise broken — so a flaky remote
 * image source (e.g. a placeholder service) never breaks the layout.
 */
export default function SmartImage({ src, alt = "", className = "", icon = "image" }) {
  const [failed, setFailed] = useState(false);
  const Icon = iconMap[icon] || HiOutlinePhotograph;

  if (!src || failed) {
    return (
      <div className={`${className} bg-sky flex items-center justify-center text-runway/40`}>
        <Icon className="text-4xl" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}
