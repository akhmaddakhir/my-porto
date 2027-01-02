import {
  ScrapClarity,
  ScrapDetails,
  ScrapLightweight,
} from "@/components/notebook/PrincipleScraps";

/**
 * Bottom spread of the open 2-page notebook on Home (/).
 * Features 3 realistic overlapping torn-paper scraps with aligned baselines
 * and balanced single-color ink sketches in the corners (no empty dead zones).
 */
export function PrinciplesSection() {
  return (
    <section
      aria-labelledby="principles-heading"
      className="relative flex h-full w-full flex-col justify-start overflow-hidden rounded-[12px] bg-canvas px-5 pt-6 pb-5 text-ink shadow-md sm:rounded-[22px] sm:px-8 sm:pt-6 sm:pb-6 sm:shadow-none md:px-10 md:pt-8 md:pb-8 lg:px-14 lg:pt-10 lg:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(221, 215, 204, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(221, 215, 204, 0.55) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 45%, transparent 88%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-16 bg-gradient-to-b from-ink/[0.14] to-transparent sm:block"
      />

      <h2
        id="principles-heading"
        className="relative z-10 font-serif text-xl leading-tight font-medium tracking-[-0.025em] text-accent sm:text-2xl">
        3 principles I build by
      </h2>

      {/* Centered overlapping 3-scrap paper collage: attached to Page 4, detaches on scroll */}
      <div
        data-scraps-origin
        className="relative z-10 mx-auto my-auto flex w-full max-w-[300px] shrink-0 flex-col items-center py-0 sm:block sm:h-[245px] sm:min-h-[245px] sm:max-w-[600px] md:h-[280px] md:min-h-[280px] lg:h-[310px] lg:min-h-[310px]">
        <ScrapClarity className="relative z-30 origin-center scale-[0.78] -rotate-[4.5deg] self-start min-[420px]:scale-[0.86] sm:absolute sm:top-1/2 sm:left-1/2 sm:scale-[0.84] sm:translate-x-[calc(-50%_-_118px)] sm:translate-y-[calc(-50%_-_52px)] sm:-rotate-[4.5deg] md:scale-[0.92] md:translate-x-[calc(-50%_-_148px)] md:translate-y-[calc(-50%_-_62px)] lg:scale-100" />
        <ScrapLightweight className="relative z-20 -mt-1 origin-center scale-[0.78] rotate-[6deg] self-end min-[420px]:scale-[0.86] sm:mt-0 sm:absolute sm:top-1/2 sm:left-1/2 sm:scale-[0.84] sm:translate-x-[calc(-50%_+_118px)] sm:translate-y-[calc(-50%_-_54px)] sm:rotate-[6.5deg] md:scale-[0.92] md:translate-x-[calc(-50%_+_148px)] md:translate-y-[calc(-50%_-_64px)] lg:scale-100" />
        <ScrapDetails className="relative z-10 -mt-4 origin-center scale-[0.78] -rotate-[1deg] self-center min-[420px]:scale-[0.86] sm:mt-0 sm:absolute sm:top-1/2 sm:left-1/2 sm:scale-[0.84] sm:-translate-x-1/2 sm:translate-y-[calc(-50%_+_56px)] sm:-rotate-[1deg] md:scale-[0.92] md:translate-y-[calc(-50%_+_66px)] lg:scale-100" />
      </div>

      {/* Bottom-left line-art vignette: sleepy cat curled in a hollow mossy log with tiny snail */}
      <svg
        viewBox="0 0 250 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-3 hidden h-auto w-32 opacity-90 sm:block md:w-40 lg:w-48">
        <defs>
          <filter
            id="principles-vignette-ink"
            x="-6%"
            y="-6%"
            width="112%"
            height="112%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.065"
              numOctaves="3"
              seed="14"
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
        <g filter="url(#principles-vignette-ink)">
          {/* Ground stroke & grass tufts */}
          <path
            d="M4 122H244"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M14 122L10 108M21 122L24 110M214 122L210 108M222 122L228 109M232 122L238 112"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Hollow mossy log */}
          <path
            d="M44 122C38 106 42 84 62 78L164 74C182 74 192 92 186 122Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M72 90H118M88 102H144M132 86H164"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Sprouting twig & leaves on top of log */}
          <path
            d="M150 74C152 60 162 48 174 44M156 62C146 56 142 46 146 38C154 44 158 52 156 62Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Sleepy cat curled inside/on the log */}
          <path
            d="M84 77C82 60 94 48 112 48C130 48 142 58 140 75Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M86 64L84 46L96 54C101 52 108 52 113 55L122 46L120 64C121 72 114 78 103 78C92 78 86 72 86 64Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M94 64C96 67 100 67 102 64M108 64C110 67 114 67 116 64"
            stroke="var(--accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Curled tail */}
          <path
            d="M140 68C152 70 156 80 148 86"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Floating Zz */}
          <path
            d="M90 34H97L91 40H98M104 26H109L105 31H110"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Tiny snail on the left */}
          <circle
            cx="24"
            cy="111"
            r="8"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.1"
          />
          <path
            d="M24 111C24 108 27 108 27 111C27 114 22 115 20 112"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 122H36C40 122 40 117 36 116"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M34 116L37 109M38 117L42 111"
            stroke="var(--accent)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Bottom-right line-art vignette: playful kitten chasing a butterfly over wild clovers */}
      <svg
        viewBox="0 0 240 135"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-0 hidden h-auto w-32 opacity-90 sm:block md:w-40 lg:w-48">
        <g filter="url(#principles-vignette-ink)">
          {/* Ground stroke & grass tufts */}
          <path
            d="M6 122H234"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M16 122L12 108M23 122L26 110M194 122L190 108M202 122L208 109M218 122L222 111"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Fluffy foreground bush on right */}
          <path
            d="M148 122C144 108 154 96 168 96C174 84 192 84 200 96C212 94 224 104 222 122Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />

          {/* Wild daisy & clover on left */}
          <path
            d="M44 122C42 102 44 86 50 72"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <g transform="translate(52 64)">
            <path
              d="M0 -6C-6 -18 6 -18 0 -6M6 -2C17 -10 22 -1 6 -2M4 5C14 17 2 22 4 5M-5 4C-16 15 -20 5 -5 4M-6 -3C-18 -10 -13 -19 -6 -3"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle
              cx="0"
              cy="0"
              r="4.5"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2"
            />
          </g>

          {/* Playful kitten reaching up */}
          <path
            d="M150 118C164 114 170 100 164 90"
            stroke="var(--accent)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M110 122C108 104 116 90 128 86L146 86C154 92 156 106 154 122Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Raised paw reaching for butterfly */}
          <path
            d="M114 96L96 80"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M118 72L116 52L129 61C134 59 140 59 145 61L157 52L155 72C158 80 153 88 137 89C122 89 115 81 118 72Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M120 59L126 64L120 68Z"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M153 59L147 64L153 68Z"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="130" cy="74" r="2" fill="var(--accent)" />
          <circle cx="144" cy="74" r="2" fill="var(--accent)" />
          <path
            d="M134 79C136 81 138 81 140 79"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Fluttering butterfly & dashed flight trail */}
          <path
            d="M72 48C82 40 94 42 102 52"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeDasharray="3 4"
            strokeLinecap="round"
          />
          <g transform="translate(88 58) rotate(-18)">
            <path
              d="M0 0C-10 -12 -18 -6 -12 4C-16 10 -8 14 0 6C8 14 16 10 12 4C18 -6 10 -12 0 0Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </section>
  );
}
