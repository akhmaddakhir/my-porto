"use client";

import { useState } from "react";

const MARQUEE_PHRASES = [
  "Every day, every night, every second of my life.",
  "Let it rain, let it shine, I will choose you every time.",
  "Every beat, every breath, every minute I have left.",
  "You're the only thing in life I've ever had.",
] as const;

const CHORUS_LINE = "THAT I WANTED TO LAAAST FOREVER!";

function MusicClusterIcon({ idSuffix }: { idSuffix: string }) {
  const stemGradId = `music-stem-${idSuffix}`;
  const headGradId = `music-head-${idSuffix}`;
  const shadowId = `music-shadow-${idSuffix}`;

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
    >
      <defs>
        <linearGradient
          id={stemGradId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#9387DB" />
          <stop offset="55%" stopColor="#7568BF" />
          <stop offset="100%" stopColor="#584B9B" />
        </linearGradient>

        <radialGradient id={headGradId} cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#A69BE8" />
          <stop offset="55%" stopColor="#7B6EC6" />
          <stop offset="100%" stopColor="#564998" />
        </radialGradient>

        <filter id={shadowId} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="-0.7"
            dy="0.9"
            stdDeviation="0.8"
            floodColor="#1B1633"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      {/* Top-left eighth note */}
      <g>
        <path
          d="M9.0 5.4C9.0 4.95 9.32 4.58 9.76 4.5L15.1 3.55C15.48 3.48 15.82 3.78 15.82 4.16V6.95C15.82 7.32 15.55 7.65 15.18 7.72L11.4 8.4V15.5H9.0V5.4Z"
          fill={`url(#${stemGradId})`}
        />
        <circle cx="7.6" cy="15.5" r="3.6" fill={`url(#${headGradId})`} />
      </g>

      {/* Mid-right eighth note */}
      <g>
        <path
          d="M25.8 8.0C25.8 7.55 26.12 7.18 26.56 7.1L31.9 6.15C32.28 6.08 32.62 6.38 32.62 6.76V9.55C32.62 9.92 32.35 10.25 31.98 10.32L28.2 11.0V18.2H25.8V8.0Z"
          fill={`url(#${stemGradId})`}
        />
        <circle cx="24.4" cy="18.2" r="3.6" fill={`url(#${headGradId})`} />
      </g>

      {/* Bottom-center eighth note (foreground) */}
      <g filter={`url(#${shadowId})`}>
        <path
          d="M15.8 12.0C15.8 11.55 16.12 11.18 16.56 11.1L21.9 10.15C22.28 10.08 22.62 10.38 22.62 10.76V13.55C22.62 13.92 22.35 14.25 21.98 14.32L18.2 15.0V22.0H15.8V12.0Z"
          fill={`url(#${stemGradId})`}
        />
        <circle cx="14.4" cy="22.0" r="3.6" fill={`url(#${headGradId})`} />
      </g>
    </svg>
  );
}

/**
 * Interactive scrolling lyric strip for LANY's "Last Forever".
 * Reveals the climax chorus line on hover (desktop) or tap/focus (touch & keyboard).
 */
export function LyricMarquee() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto mt-10 flex w-full max-w-[720px] justify-center">
      <button
        type="button"
        aria-pressed={revealed}
        aria-label="Lyrics to Last Forever by LANY, hover or tap to reveal the chorus"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setRevealed(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setRevealed(false);
        }}
        onClick={() => setRevealed((prev) => !prev)}
        className="group relative flex h-14 w-full cursor-pointer items-center justify-center rounded-full px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:h-16"
      >
        {/* Scrolling marquee layer */}
        <span
          aria-hidden={revealed}
          className={`flex w-full min-w-0 items-center gap-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 ${
            revealed
              ? "pointer-events-none scale-[0.97] opacity-0"
              : "scale-100 opacity-100"
          }`}
        >
          <MusicClusterIcon idSuffix="left" />

          <span
            className="relative block min-w-0 flex-1 overflow-hidden whitespace-nowrap"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <span className="lyric-marquee flex w-max flex-nowrap items-center whitespace-nowrap font-marker text-[16px] leading-none tracking-wide text-canvas/90 sm:text-[18px]">
              {[0, 1].map((copyIndex) => (
                <span
                  key={copyIndex}
                  aria-hidden={copyIndex === 1}
                  className="flex shrink-0 flex-nowrap items-center gap-16 pr-16 whitespace-nowrap"
                >
                  {MARQUEE_PHRASES.map((phrase) => (
                    <span key={phrase} className="shrink-0 whitespace-nowrap">
                      {phrase}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </span>

          <MusicClusterIcon idSuffix="right" />
        </span>

        {/* Hover / tap climax chorus layer */}
        <span
          aria-hidden={!revealed}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 text-center font-marker text-[clamp(13px,4vw,32px)] leading-none tracking-wide text-canvas whitespace-nowrap transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            revealed
              ? "-translate-y-1/2 scale-100 opacity-100"
              : "pointer-events-none translate-y-[calc(-50%+6px)] scale-[0.97] opacity-0"
          }`}
        >
          {CHORUS_LINE}
        </span>
      </button>
    </div>
  );
}
