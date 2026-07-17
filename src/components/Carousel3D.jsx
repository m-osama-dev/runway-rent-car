import { useState, useEffect, useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

/**
 * Generic 3D coverflow carousel: the active item sits centered, scaled up,
 * and in front; the two neighbors sit smaller, lower, rotated back in 3D,
 * and behind it. Auto-advances on an interval, supports clicking a side
 * card to bring it forward, and shows arrow controls on desktop.
 *
 * Works best with exactly 3 items (matches "center + one on each side").
 */
export default function Carousel3D({ items, renderItem, interval = 3500 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);
  const count = items.length;

  // Only run the auto-advance interval while the carousel is actually
  // on screen — avoids continuous 3D transform/paint work when it's
  // scrolled out of view, which otherwise runs nonstop for as long as
  // this page is mounted.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (count < 2 || !isVisible) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, interval);
    return () => clearInterval(timer);
  }, [count, interval, isVisible]);

  const goTo = (index) => {
    setActiveIndex(((index % count) + count) % count);
  };
  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  // Signed distance from the active card, wrapped so it's always
  // the shortest path around the loop (-1, 0, or 1 for a 3-item set).
  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const styleForOffset = (offset) => {
    if (offset === 0) {
      return {
        transform: "translate(-50%, -50%) scale(1.06) translateZ(0) rotateY(0deg)",
        zIndex: 30,
        opacity: 1,
      };
    }
    if (offset === 1) {
      return {
        transform:
          "translate(calc(-50% + 105%), calc(-50% + 24px)) scale(0.88) translateZ(-70px) rotateY(-18deg)",
        zIndex: 10,
        opacity: 0.75,
      };
    }
    if (offset === -1) {
      return {
        transform:
          "translate(calc(-50% - 105%), calc(-50% + 24px)) scale(0.88) translateZ(-70px) rotateY(18deg)",
        zIndex: 10,
        opacity: 0.75,
      };
    }
    // Anything further back (only relevant if you use more than 3 items).
    return {
      transform: "translate(-50%, -50%) scale(0.5) translateZ(-260px)",
      zIndex: 0,
      opacity: 0,
    };
  };

  return (
    <div className="relative max-w-6xl mx-auto">
      <div
        ref={containerRef}
        className="relative mx-auto w-full h-[440px] md:h-[500px] lg:h-[560px]"
        style={{ perspective: "1800px", contain: "layout paint" }}
      >
        {items.map((item, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;

          return (
            <div
              key={index}
              onClick={() => goTo(index)}
              className="absolute left-1/2 top-1/2 transition-all duration-700 ease-out cursor-pointer"
              style={{ ...styleForOffset(offset), transformStyle: "preserve-3d" }}
            >
              {renderItem(item, isCenter)}
            </div>
          );
        })}
      </div>

      {/* Arrow controls — desktop only, side swiping still works via click on side cards */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous"
        className="hidden md:flex items-center justify-center absolute -left-4 lg:-left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg text-slate-500 transition-all duration-300 hover:border-runway hover:text-runway hover:scale-105"
      >
        <HiChevronLeft className="text-xl" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next"
        className="hidden md:flex items-center justify-center absolute -right-4 lg:-right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-lg text-slate-500 transition-all duration-300 hover:border-runway hover:text-runway hover:scale-105"
      >
        <HiChevronRight className="text-xl" />
      </button>
    </div>
  );
}