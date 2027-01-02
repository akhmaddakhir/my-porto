interface CatSketchIllustrationProps {
  activeCount: number;
}

/**
 * Hand-drawn sketchbook line-art illustration (pure SVG paths) with 3 progressive
 * detail stages revealed as checklist items are ticked. Depicts a cozy cat
 * garden-picnic scene in the same clean organic ink line-art style as HeroIllustration.
 */
export function CatSketchIllustration({
  activeCount,
}: CatSketchIllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className="h-full w-full text-accent"
    >
      <defs>
        <clipPath id="contact-cat-frame-clip">
          <path d="M18 18C92 10 190 11 261 18C269 20 271 27 271 37C274 106 272 187 268 254C267 264 261 269 250 270C179 274 95 273 28 270C17 269 11 262 10 251C7 179 8 96 11 35C12 25 14 19 18 18Z" />
        </clipPath>

        {/* Organic sketchbook pencil/ink tooth */}
        <filter
          id="sketch-ink-texture"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves="3"
            seed="11"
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

      <g clipPath="url(#contact-cat-frame-clip)" filter="url(#sketch-ink-texture)">
        {/* STAGE 1 (1+ active): Garden meadow, picnic blanket & Cat #1 enjoying tea */}
        <g
          className={`transition-opacity duration-300 motion-reduce:transition-none ${
            activeCount >= 1 ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Soft rolling hill & grass tufts */}
          <path
            d="M8 214C78 202 188 204 272 218"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M28 210L24 196M35 209L38 197M238 214L234 200M246 215L252 202"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />

          {/* Checkered picnic blanket */}
          <path
            d="M40 226L94 206H198L158 242H40Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M78 212L64 236M116 208L98 240M154 208L134 240M62 222H172"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Cat #1: Cozy cat sitting on the picnic blanket holding a warm teacup */}
          {/* Curled tail */}
          <path
            d="M124 208C142 212 152 198 144 186"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Body & scarf */}
          <path
            d="M82 212C80 186 88 168 100 162H122C132 168 136 186 134 212Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M96 160C106 168 118 168 126 160L124 170C115 174 107 174 98 170Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Cat #1 Head */}
          <path
            d="M90 142L86 118L102 129C108 127 116 127 122 129L136 118L132 142C136 150 132 161 120 164C111 166 102 166 95 162C88 158 86 149 90 142Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M91 125L98 131L92 136Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M131 125L124 131L130 136Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          {/* Happy eyes & :3 smile */}
          <path
            d="M100 145C102 141 106 141 108 145M116 145C118 141 122 141 124 145"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M109 150H113L111 152ZM106 154C108 156 110 155 111 152C112 155 114 156 116 154"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Whiskers */}
          <path
            d="M78 145L88 147M77 150L88 150M134 147L144 145M134 150L145 150"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Teacup held in paws */}
          <path
            d="M74 180H92L89 196H77Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M74 184C69 184 69 190 74 191M80 173C78 168 82 164 80 159M86 173C84 168 88 164 86 159"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        {/* STAGE 2 (2+ active): Arched garden trellis, teapot & Cat #2 peeking from a flower basket */}
        <g
          className={`transition-opacity duration-300 motion-reduce:transition-none ${
            activeCount >= 2 ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Arched garden trellis in background */}
          <path
            d="M66 206V110C66 56 100 32 142 32C184 32 218 56 218 110V206"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M78 206V112C78 66 106 44 142 44C178 44 206 66 206 112V206"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Trellis cross-bars */}
          <path
            d="M66 146H78M66 176H78M206 146H218M206 176H218"
            stroke="currentColor"
            strokeWidth="1.35"
          />

          {/* Teapot on picnic blanket */}
          <path
            d="M150 202C150 192 172 192 172 202C172 212 168 218 161 218C154 218 150 212 150 202Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M156 194C158 189 164 189 166 194M150 202L142 196M172 198C178 198 178 208 171 208"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Cat #2 peeking out of a woven garden basket on right */}
          <g>
            <path
              d="M196 196L194 176L206 185C211 183 217 183 221 185L232 175L231 196Z"
              fill="var(--canvas)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <circle cx="206" cy="190" r="1.9" fill="currentColor" />
            <circle cx="220" cy="190" r="1.9" fill="currentColor" />
            <path
              d="M184 196H244L238 232H190Z"
              fill="var(--canvas)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M194 206H234M196 216H232M206 196V232M222 196V232"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <circle cx="198" cy="197" r="3.5" fill="var(--canvas)" stroke="currentColor" strokeWidth="1.45" />
            <circle cx="230" cy="197" r="3.5" fill="var(--canvas)" stroke="currentColor" strokeWidth="1.45" />
          </g>
        </g>

        {/* STAGE 3 (3 active): Hanging lantern, perched bird, butterflies & foreground blooms/bushes */}
        <g
          className={`transition-opacity duration-300 motion-reduce:transition-none ${
            activeCount >= 3 ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Hanging paper lantern from top of arch */}
          <path d="M142 44V60" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
          <ellipse
            cx="142"
            cy="72"
            rx="11"
            ry="13"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M133 68H151M133 76H151M142 85V91"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Tiny bird perched on top-right of arch */}
          <path
            d="M188 46C188 34 198 28 206 32C212 35 212 43 206 48C200 52 192 50 188 46Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M210 38L216 40L210 42" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          <circle cx="203" cy="37" r="1.4" fill="currentColor" />

          {/* Fluttering butterflies */}
          <g transform="translate(46 92) rotate(-14)">
            <path
              d="M0 0C-9 -11 -16 -5 -10 4C-14 9 -7 13 0 5C7 13 14 9 10 4C16 -5 9 -11 0 0Z"
              fill="var(--canvas)"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
          <g transform="translate(226 88) rotate(16)">
            <path
              d="M0 0C-8 -9 -14 -4 -9 3C-12 8 -6 11 0 4C6 11 12 8 9 3C14 -4 8 -9 0 0Z"
              fill="var(--canvas)"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </g>

          {/* Left & right foreground garden bushes with daisies */}
          <path
            d="M12 270C10 248 22 232 38 232C46 218 64 218 72 232C86 230 98 244 96 270Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <g transform="translate(42 204)">
            <path
              d="M0 -6C-6 -18 6 -18 0 -6M6 -2C17 -10 22 -1 6 -2M4 5C14 17 2 22 4 5M-5 4C-16 15 -20 5 -5 4M-6 -3C-18 -10 -13 -19 -6 -3"
              fill="var(--canvas)"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="0" r="4.5" fill="var(--canvas)" stroke="currentColor" strokeWidth="1.4" />
          </g>
          <path d="M42 210V232" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />

          <path
            d="M196 270C194 252 204 238 220 238C228 224 248 224 256 238C268 238 274 250 272 270Z"
            fill="var(--canvas)"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />

          {/* Fluffy clouds in upper sky */}
          <path
            d="M28 52C36 42 50 42 56 50C64 42 76 44 78 52"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Organic hand-drawn sketchbook frame border */}
      <path
        d="M18 18C92 10 190 11 261 18C269 20 271 27 271 37C274 106 272 187 268 254C267 264 261 269 250 270C179 274 95 273 28 270C17 269 11 262 10 251C7 179 8 96 11 35C12 25 14 19 18 18Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#sketch-ink-texture)"
      />
    </svg>
  );
}
