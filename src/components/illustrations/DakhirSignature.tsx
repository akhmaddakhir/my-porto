interface DakhirSignatureProps {
  className?: string;
}

/**
 * Hand-drawn brush-pen "DAKHIR :3" signature lockup shared across sections.
 */
export function DakhirSignature({ className = "w-[240px] sm:w-[292px]" }: DakhirSignatureProps) {
  return (
    <svg
      width="292"
      height="106"
      viewBox="0 0 292 106"
      fill="none"
      role="img"
      aria-label="Dakhir :3"
      className={`h-auto select-none text-accent ${className}`}
    >
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Big expressive D */}
        <path d="M76 20C82 39 86 60 83 79" strokeWidth="6.2" />
        <path
          d="M66 26C97 12 135 20 133 47C131 72 96 85 68 75"
          strokeWidth="6.2"
        />

        {/* Tighter, slightly smaller AKHIR :3 tucked against D */}
        <g transform="translate(114, 74) scale(0.85) translate(-125, -74)">
          {/* A */}
          <path d="M125 86L149 49L158 76" strokeWidth="5.6" />
          <path d="M135 70L160 65" strokeWidth="5.4" />

          {/* K (tallest anchor) */}
          <path d="M161 41L169 75" strokeWidth="5.6" />
          <path d="M187 48L165 62L191 71" strokeWidth="5.6" />

          {/* H (organic slight curve, rising crossbar) */}
          <path d="M194 50Q197 62 199 74" strokeWidth="5.6" />
          <path d="M211 46Q214 59 216 71" strokeWidth="5.6" />
          <path d="M194 62Q205 59 217 57" strokeWidth="5.4" />

          {/* I (compact, rising with baseline) */}
          <path d="M224 47Q226 59 229 70" strokeWidth="5.6" />

          {/* R (fluid handwritten loop & sweeping leg) */}
          <path d="M236 44Q239 57 242 69" strokeWidth="5.6" />
          <path
            d="M236 45C249 41 255 46 252 53C249 58 242 59 239 58"
            strokeWidth="5.6"
          />
          <path d="M244 58Q252 63 259 68" strokeWidth="5.6" />

          {/* :3 (rotated cute face matching CRT monitor) */}
          <circle cx="266" cy="46" r="2.3" fill="currentColor" stroke="none" />
          <circle cx="280" cy="44" r="2.3" fill="currentColor" stroke="none" />
          <path
            d="M264 53C265.5 58 271 58 273 53.5C275 58 280.5 57.5 282 52"
            strokeWidth="3.2"
          />
        </g>
      </g>
    </svg>
  );
}
