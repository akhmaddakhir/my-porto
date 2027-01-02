"use client";

import { useEffect, useState } from "react";

const PRINCIPLES = ["fast", "effortless", "intuitive", "smooth", "natural"] as const;

/**
 * Rotating principle word in the Hero headline.
 * Keeps a single calm effect: an underline on hover.
 */
export function HeroPrincipleWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PRINCIPLES.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [index]);

  const currentWord = PRINCIPLES[index];

  return (
    <button
      type="button"
      onClick={() => setIndex((prev) => (prev + 1) % PRINCIPLES.length)}
      aria-label={`Current principle: ${currentWord}. Click to switch.`}
      className="inline-block cursor-pointer border-b-2 border-dashed border-transparent pb-0.5 font-marker text-[0.94em] font-normal text-accent transition-colors duration-150 hover:border-accent focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {currentWord}
    </button>
  );
}
