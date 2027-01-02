import type { ReactNode } from "react";
import {
  DoodleKodama,
  DoodleOnigiri,
  DoodlePochita,
  DoodleRamen,
  DoodleUltraman,
} from "@/components/illustrations/DeskDoodles";

const SPIRAL_RINGS = [0, 1, 2, 3, 4, 5, 6, 7];

interface NotebookShellProps {
  children: ReactNode;
}

/**
 * Sticky scroll runway that pins the 4-page notebook on sm+ screens while
 * scrolling flips Spread 1 (Hero + Principles) to Spread 2 (About).
 */
export function NotebookRunway({ children }: NotebookShellProps) {
  return (
    <div
      data-book-runway
      className="group relative min-h-[280svh] sm:min-h-[340svh]">
      <div data-book-sticky className="sticky top-12 sm:top-14 lg:top-[76px]">
        {children}
      </div>
    </div>
  );
}

/**
 * Physical 4-page open notebook (Hero + Principles -> About) resting on the top half of the studio desk.
 * Closes cleanly with a visible bottom hardcover edge so sections below live directly on the desk.
 */
export function NotebookShell({ children }: NotebookShellProps) {
  return (
    <div className="relative mx-auto w-full max-w-[960px] px-2.5 sm:px-10 lg:px-12">
      <div
        aria-hidden="true"
        className="relative z-20 mx-auto -mb-4 flex w-full max-w-[92%] items-end justify-between px-2 sm:hidden">
        {SPIRAL_RINGS.map((ring) => (
          <div key={ring} className="flex flex-col items-center">
            <div className="h-7 w-2.5 rounded-full border border-ink-subtle/50 bg-gradient-to-r from-surface via-surface-elevated to-ink-subtle/40 shadow-sm" />
            <div className="-mt-2 h-2.5 w-2.5 rounded-full bg-ink shadow-inner" />
          </div>
        ))}
      </div>

      <div className="relative rounded-[18px] bg-transparent p-1.5 sm:rounded-[12px] sm:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 rounded-[18px] bg-accent shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-[bottom] duration-300 ease-out sm:rounded-t-[34px] sm:rounded-b-[28px] sm:shadow-[0_28px_70px_rgba(0,0,0,0.5)] group-data-[page4-visible=true]:sm:bottom-[216px] md:group-data-[page4-visible=true]:bottom-[246px] lg:group-data-[page4-visible=true]:bottom-[286px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden xl:block">
          <DoodlePochita className="absolute top-[13rem] -left-40 -rotate-[10deg] text-canvas/80" />

          <DoodleOnigiri className="absolute bottom-24 -left-36 rotate-[8deg] text-canvas/80" />

          <DoodleRamen className="absolute top-12 -right-40 rotate-[11deg] text-canvas/80" />

          <DoodleUltraman className="absolute top-[22rem] -right-44 -rotate-6 text-canvas/80" />

          <DoodleKodama className="absolute bottom-20 -right-32 rotate-[10deg] text-canvas/80" />
        </div>

        {children}
      </div>
    </div>
  );
}

/**
 * Horizontal spine fold separating notebook spreads with bookmark ribbon tails on desktop.
 */
export function NotebookSpine({
  withRibbon = false,
}: {
  withRibbon?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 hidden h-2.5 w-full bg-gradient-to-b from-ink/20 via-ink/30 to-ink/20 sm:block">
      {withRibbon && (
        <>
          <svg
            width="64"
            height="42"
            viewBox="0 0 64 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -top-2 -left-11 drop-shadow-[0_4px_6px_rgba(0,0,0,0.28)]">
            <path
              d="M64 4C50 4 42 7 34 14L6 34L14 34L12 40L38 22C46 16 53 13 64 13V4Z"
              fill="var(--ink)"
              fillOpacity="0.22"
            />
            <path
              d="M64 2C49 2 39 6 30 13L3 32L14 32L11 39L37 20C45 14 53 11 64 11V2Z"
              fill="var(--accent-soft)"
            />
            <path
              d="M64 3.5C50 3.5 41 7 32 13.5L8 30.5"
              stroke="var(--canvas)"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>

          <svg
            width="58"
            height="48"
            viewBox="0 0 58 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -top-5 -right-10 drop-shadow-[0_4px_6px_rgba(0,0,0,0.28)]">
            <path d="M28 16L48 26L41 44L24 31L28 16Z" fill="var(--accent)" />
            <path
              d="M28 16L48 26L41 44L24 31L28 16Z"
              fill="var(--ink)"
              fillOpacity="0.22"
            />
            <path
              d="M0 10C15 10 29 12 41 19L49 26C37 22 18 20 0 20V10Z"
              fill="var(--accent-soft)"
            />
            <path
              d="M1 11.5C15 11.5 28 13.5 40 19.8"
              stroke="var(--canvas)"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}
    </div>
  );
}
