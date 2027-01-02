import { DakhirSignature } from "@/components/illustrations/DakhirSignature";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { HeroPrincipleWord } from "@/components/notebook/HeroPrincipleWord";
import { SocialLinks } from "@/components/ui/SocialLinks";

const PROFILE = {
  name: "Dakhir",
  role: "Mobile App Developer",
  location: "Malang • GMT +7:00",
  headlineTop: "Apps should",
  headlineBottomPrefix: "feel ",
};

/**
 * Top graph-paper spread inside the open 2-page notebook on Home (/).
 * Font pairing:
 * - Signature wordmark: font-signature (Caveat) + hand-drawn SVG swoosh
 * - Role & headline base: font-serif (Newsreader)
 * - Rotating principle word: font-marker (Gloria Hallelujah)
 * - Location / metadata: font-mono (Geist Mono)
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex h-full w-full flex-col justify-center overflow-hidden rounded-[12px] bg-canvas px-5 py-5 text-ink shadow-md sm:rounded-[22px] sm:px-8 sm:py-6 md:px-10 md:py-7 sm:shadow-none lg:px-14 lg:py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(221, 215, 204, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(221, 215, 204, 0.55) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 38%, transparent 78%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 38%, transparent 78%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-4 sm:grid-cols-12 sm:gap-4">
        <div className="relative z-20 sm:col-span-6 md:col-span-5">
          <DakhirSignature className="-ml-3 w-[150px] sm:-ml-4 sm:w-[175px] md:w-[195px] lg:-ml-5 lg:w-[220px]" />

          <p className="mt-2 font-serif text-base text-accent/85 sm:mt-3 sm:text-lg md:text-xl lg:mt-4 lg:text-2xl">
            {PROFILE.role}
          </p>

          <h1
            id="hero-heading"
            className="mt-1.5 font-serif text-[1.75rem] leading-[1.08] font-medium tracking-tight text-accent sm:mt-2 sm:text-[1.95rem] md:text-[2.25rem] lg:mt-3 lg:text-[2.75rem] xl:text-[3rem]">
            {PROFILE.headlineTop}
            <br />
            <span className="lg:whitespace-nowrap">
              {PROFILE.headlineBottomPrefix}
              <HeroPrincipleWord />
            </span>
          </h1>

          <SocialLinks tone="paper" className="mt-3 -ml-2 sm:mt-4 lg:mt-6" />
        </div>

        <div className="relative z-10 flex justify-center sm:col-span-6 sm:justify-end md:col-span-7">
          <HeroIllustration className="h-auto max-h-[165px] w-auto max-w-[230px] shrink-0 sm:max-h-none sm:w-full sm:max-w-full md:w-[106%] md:-mr-3 lg:w-[116%] lg:-mr-8 xl:w-[124%] xl:-mr-12" />
        </div>
      </div>

      {/* Upper half of the lush bridging flower — fuller line-art sketchbook style */}
      <svg
        viewBox="0 0 220 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1 z-20 hidden h-auto w-[96px] sm:block md:w-[116px] lg:left-2 lg:w-[144px]">
        <defs>
          <filter
            id="hero-flower-ink"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.065"
              numOctaves="3"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <g filter="url(#hero-flower-ink)">
          {/* Main arching stems crossing the spine at x=60..76 */}
          <path
            d="M64 140C68 118 76 92 86 62M56 140C50 116 42 94 34 72M74 140C92 126 116 110 138 92"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Broad overlapping foliage leaves */}
          <path
            d="M62 128C36 122 16 106 12 86C34 88 52 104 62 128Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M22 94C36 104 48 114 58 124M36 96L34 106M48 106L44 116"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M72 132C98 130 124 122 142 106C122 98 94 108 72 132Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M84 126C102 120 118 114 132 108"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M68 104C82 88 104 76 122 72C112 92 92 104 68 104Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M54 104C38 94 26 78 24 62C40 68 50 84 54 104Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Full multi-petal bloom #1 (top-center) */}
          <g transform="translate(88 52)">
            <path
              d="M0 -10C-10 -34 10 -34 0 -10M9 -5C28 -22 38 -6 9 -5M9 5C34 14 24 32 9 5M0 10C10 34 -10 34 0 10M-9 5C-26 30 -36 12 -9 5M-9 -5C-36 -8 -26 -24 -9 -5"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <circle
              cx="0"
              cy="0"
              r="9"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2.3"
            />
            <circle cx="-2" cy="-2" r="1.4" fill="var(--accent)" />
            <circle cx="3" cy="-1" r="1.4" fill="var(--accent)" />
            <circle cx="0" cy="3" r="1.4" fill="var(--accent)" />
          </g>

          {/* Plump bloom #2 (left) */}
          <g transform="translate(34 62) rotate(-18)">
            <path
              d="M0 14C-16 10 -20 -10 -8 -24C-2 -32 4 -32 10 -24C20 -10 16 10 0 14Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M0 12C-8 2 -8 -10 0 -24M0 12C8 2 8 -10 0 -24"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>

          {/* Plump bloom #3 (right) */}
          <g transform="translate(142 86) rotate(28)">
            <path
              d="M0 14C-16 10 -18 -10 -6 -24C-1 -30 5 -30 10 -22C20 -8 16 10 0 14Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M0 12C-7 2 -7 -10 0 -22M0 12C7 2 7 -10 0 -22"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>

          {/* Curled botanical tendril & tiny buds */}
          <path
            d="M108 118C124 114 134 124 126 132C120 136 114 130 118 125"
            stroke="var(--accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Subtle page-curvature shadow near center fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-14 bg-gradient-to-b from-transparent to-ink/[0.11] sm:block"
      />
    </section>
  );
}
