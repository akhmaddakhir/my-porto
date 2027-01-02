"use client";

import { useState } from "react";
import { CatSketchIllustration } from "@/components/illustrations/CatSketchIllustration";
import { DakhirSignature } from "@/components/illustrations/DakhirSignature";
import {
  DoodleBirdPeek,
  DoodleSnail,
  DoodleSprig,
} from "@/components/illustrations/DeskDoodles";
import { LyricMarquee } from "@/components/ui/LyricMarquee";
import { SocialLinks } from "@/components/ui/SocialLinks";

const CONTACT_INFO = {
  email: "akhmaddaqiqulm@gmail.com",
  criteria: [
    "Impactful work",
    "Meaningful work",
    "Diversed team of talented folks",
  ],
};

/**
 * Closing "What I look for" postcard resting directly on the dark studio desk.
 */
export function ContactSection() {
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);

  const activeCount = checked.filter(Boolean).length;
  const allChecked = activeCount === CONTACT_INFO.criteria.length;

  const toggleItem = (index: number) => {
    setChecked((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto w-full max-w-[840px] px-5 pt-32 pb-10 sm:px-8 sm:pt-44">
      <div className="relative">
        <DoodleSprig className="pointer-events-none absolute top-1/2 -left-48 hidden -translate-y-1/2 -rotate-12 text-canvas/75 xl:block" />
        <DoodleBirdPeek className="pointer-events-none absolute top-8 -right-28 hidden rotate-6 text-canvas/80 md:block lg:-right-36" />

        <div
          className={`relative z-10 grid grid-cols-1 items-center gap-6 rounded-[24px] bg-canvas px-7 py-8 text-accent shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-9 sm:py-10 md:grid-cols-[1.15fr_1fr] md:gap-6 ${
            allChecked ? "-rotate-[2deg]" : "rotate-0"
          }`}>
          <div className="flex flex-col">
            <div className="border-y-[1.5px] border-accent/80 py-3">
              <h2
                id="contact-heading"
                className="font-serif text-[2rem] leading-none font-normal tracking-tight text-accent sm:text-[2.35rem]">
                What I look for
              </h2>
            </div>

            <ul className="mt-2 divide-y divide-dashed divide-accent/55">
              {CONTACT_INFO.criteria.map((item, index) => {
                const isChecked = checked[index];
                return (
                  <li key={item}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleItem(index)}
                      className="flex w-full cursor-pointer items-center gap-3.5 py-3.5 text-left font-marker text-[15px] text-accent transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-base">
                      <svg
                        width="25"
                        height="25"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 text-accent">
                        <path
                          d="M3.5 5.2C3.6 3.9 4.5 3.4 6 3.4C10 3.3 14.4 3.4 18.2 3.6C19.6 3.7 20.4 4.5 20.5 5.9C20.7 10.1 20.6 14.3 20.3 18.2C20.2 19.6 19.4 20.4 18 20.5C13.8 20.7 9.6 20.6 5.8 20.3C4.4 20.2 3.6 19.4 3.5 18C3.3 13.8 3.3 9.4 3.5 5.2Z"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {isChecked && (
                          <path
                            d="M7 12.5L10.4 16L17.2 8.2"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                      </svg>
                      <span
                        className={
                          isChecked ? "line-through decoration-2" : ""
                        }>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex justify-center">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group relative inline-flex h-[54px] w-[184px] cursor-pointer items-center justify-center font-marker text-[15px] text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base">
                <svg
                  viewBox="0 0 180 54"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full">
                  <path
                    d="M4 6.5C58 4.2 124 4.5 175 6.8C176.5 21 176 35.5 174.5 47.5C119 49.2 59 48.8 5.5 47.2C3.8 34.5 3.5 19.5 4 6.5Z"
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-colors duration-150 group-hover:fill-hairline"
                  />
                </svg>
                <span className="relative z-10">let&apos;s chat!</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative aspect-square w-full max-w-[330px] md:max-w-none">
              <CatSketchIllustration activeCount={activeCount} />
            </div>
          </div>
        </div>

        <div
          aria-hidden={!allChecked}
          className={`pointer-events-none absolute bottom-4 left-1/2 z-[5] aspect-video w-[330px] -translate-x-1/2 overflow-hidden rounded-[4px] shadow-[0_20px_48px_rgba(0,0,0,0.55)] transition-transform duration-[340ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:w-[500px] ${
            allChecked
              ? "translate-y-[calc(100%-2px)] rotate-[1.5deg] scale-100"
              : "translate-y-0 rotate-0 scale-[0.96]"
          }`}>
          <video
            src="/videos/sule-prikitiw.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="block h-full w-full scale-[1.04] object-cover object-center"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-0 mt-8 flex h-[165px] items-center justify-center sm:h-[250px]">
        <DoodleSnail className="pointer-events-none absolute -top-2 -right-24 hidden -rotate-6 text-canvas/75 lg:block xl:-right-40" />
        <svg
          width="190"
          height="135"
          viewBox="0 0 190 135"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-[195px] text-canvas/85 sm:w-[245px]">
          <g filter="url(#desk-doodle-ink)">
            <path
              d="M44 98C22 104 16 122 36 125C58 128 74 114 96 118C122 123 148 129 164 116C174 108 166 96 152 98"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            <path
              d="M32 34L148 22C154 21.5 158 25 159 31L165 86C166 92 162 96 156 97L40 109C34 109.5 30 106 29 100L23 45C22.5 39 26 34.5 32 34Z"
              fill="var(--ink)"
              stroke="currentColor"
              strokeWidth="2.7"
              strokeLinejoin="round"
            />

            <path
              d="M36 42L144 31L149 77L41 88L36 42Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M44 49L136 40M45 55L96 50"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <path
              d="M54 62L131 54L133 73L56 81L54 62Z"
              fill="var(--ink)"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            <circle
              cx="72"
              cy="70"
              r="7.5"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="72" cy="70" r="2.2" fill="currentColor" />
            <path
              d="M72 64V67M72 73V76M66 70H69M75 70H78"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            <circle
              cx="114"
              cy="66"
              r="7.5"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="114" cy="66" r="2.2" fill="currentColor" />
            <path
              d="M114 60V63M114 69V72M108 66H111M117 66H120"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            <path
              d="M52 106L58 92L134 84L142 98"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="74" cy="98" r="2.2" fill="currentColor" />
            <circle cx="120" cy="93" r="2.2" fill="currentColor" />

            <circle cx="32" cy="42" r="1.7" fill="currentColor" />
            <circle cx="150" cy="30" r="1.7" fill="currentColor" />
            <circle cx="38" cy="101" r="1.7" fill="currentColor" />
            <circle cx="156" cy="89" r="1.7" fill="currentColor" />

            <path
              d="M168 24V10L178 7V20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="165" cy="24" r="2.6" fill="currentColor" />
            <circle cx="175" cy="20" r="2.6" fill="currentColor" />
          </g>
        </svg>
      </div>

      <LyricMarquee />

      <div className="relative mt-10 flex flex-col items-center gap-3">
        <SocialLinks tone="desk" />
        <DakhirSignature className="w-[240px] sm:w-[292px]" />
      </div>
    </footer>
  );
}
