import { useState } from "react";
import CarGlyph from "./CarGlyph";

/**
 * Renders a real photo if one exists at `src`. If the file is missing (404) it
 * falls back to the flat vector CarGlyph so the layout never breaks while
 * you're still adding photography.
 */
export default function CarPhoto({ src, alt, color, className = "", imgClassName = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <CarGlyph color={color} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName} object-cover`}
    />
  );
}
