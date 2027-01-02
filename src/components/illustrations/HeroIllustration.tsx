interface HeroIllustrationProps {
  className?: string;
}

/**
 * Hand-drawn sketchbook ink line-art illustration for the Hero page.
 * Theme: Whimsical Cat Forest Campsite — layered foreground foliage, a tall
 * canvas A-frame tent with lantern & bunting, a cat roasting a marshmallow,
 * and curious woodland friends peeking from the sides.
 */
export function HeroIllustration({ className = "" }: HeroIllustrationProps) {
  return (
    <div className={`relative inline-flex w-full items-end justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-auto w-full"
        role="img"
        aria-label="Ink line illustration of cats camping in the woods: a canvas tent with a lantern, a cat roasting a marshmallow over a campfire, two little owls perched on the tent, and a fox peeking from behind the bushes"
      >
        <defs>
          {/* Organic sketchbook pencil/ink tooth */}
          <filter
            id="hero-ink-texture"
            x="-4%"
            y="-4%"
            width="108%"
            height="108%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.06"
              numOctaves="3"
              seed="8"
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

        <g filter="url(#hero-ink-texture)">
          {/* Subtle dreamy night-sky crescent */}
          <path
            d="M84 62C72 66 66 78 70 90C74 102 86 108 98 104C88 102 82 94 80 84C78 74 80 67 84 62Z"
            fill="var(--canvas)"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Background tall pine/tree silhouettes behind tent */}
          <path
            d="M112 240L128 166L144 240M104 206L128 138L152 206"
            stroke="var(--accent)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M366 236L382 154L398 236"
            stroke="var(--accent)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Central Structure: Tall Sketchy Canvas A-Frame Tent */}
          <g>
            {/* Ridge pole & cute bunting flags */}
            <path
              d="M142 94H344"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M156 94L164 106L172 94M180 94L188 106L196 94M290 94L298 106L306 94M314 94L322 106L330 94"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* Main tent body */}
            <path
              d="M156 94L118 286H368L330 94Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Side depth panel */}
            <path
              d="M330 94L344 94L382 286H368"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Guy-line ropes */}
            <path
              d="M156 94L96 276M330 94L392 276"
              stroke="var(--accent)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Open tent entrance flaps */}
            <path
              d="M243 116L174 286H312L243 116Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M243 116C216 174 196 226 174 286M243 116C270 174 290 226 312 286"
              stroke="var(--accent)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />

            {/* Hanging camping lantern inside the peak */}
            <path
              d="M243 116V138"
              stroke="var(--accent)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />
            <path
              d="M233 144C233 139 253 139 253 144L251 164H235Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M243 148V158M226 154H221M265 154H260M230 142L226 138M256 142L260 138"
              stroke="var(--accent)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>

          {/* Two tiny owls perched on top of the tent ridge */}
          <g>
            {/* Owl 1 */}
            <path
              d="M174 94C170 84 172 68 180 66L182 60L186 65H192L196 60L198 66C206 68 208 84 204 94Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="184" cy="76" r="3" stroke="var(--accent)" strokeWidth="1.3" />
            <circle cx="194" cy="76" r="3" stroke="var(--accent)" strokeWidth="1.3" />
            <path d="M188 79L189 82L190 79" stroke="var(--accent)" strokeWidth="1.35" strokeLinecap="round" />

            {/* Owl 2 (smaller, tilted) */}
            <path
              d="M214 94C211 86 213 73 219 71L221 66L224 70H229L232 66L234 71C240 73 242 86 239 94Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="223" cy="79" r="2.5" stroke="var(--accent)" strokeWidth="1.2" />
            <circle cx="231" cy="79" r="2.5" stroke="var(--accent)" strokeWidth="1.2" />
            <path d="M226 82L227 84L228 82" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Main Character: Camper Cat sitting inside/in front of tent roasting a marshmallow */}
          <g>
            {/* Cat body & explorer scarf */}
            <path
              d="M254 276C252 248 258 228 272 220H298C310 228 314 248 312 276Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M268 218C278 226 292 226 302 218L300 228C290 233 280 233 270 228Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Cat head */}
            <path
              d="M262 198L258 174L274 186C280 184 290 184 296 186L312 174L308 198C312 206 308 218 296 221C286 224 276 224 268 220C260 216 258 206 262 198Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Inner ears */}
            <path d="M263 181L270 188L264 193Z" stroke="var(--accent)" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M307 181L300 188L306 193Z" stroke="var(--accent)" strokeWidth="1.35" strokeLinejoin="round" />
            {/* Happy eyes & :3 mouth */}
            <path
              d="M273 202C275 198 279 198 281 202M291 202C293 198 297 198 299 202"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M283 207H287L285 209ZM280 211C282 214 284 212 285 209C286 212 288 214 290 211"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Whiskers */}
            <path
              d="M250 202L260 204M249 208L260 208M310 204L320 202M310 208L321 208"
              stroke="var(--accent)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Paw holding marshmallow twig */}
            <path
              d="M264 242L224 232"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <rect
              x="212"
              y="224"
              width="12"
              height="10"
              rx="3"
              transform="rotate(-14 212 224)"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.5"
            />
          </g>

          {/* Cozy Campfire in front of the tent */}
          <g>
            <path
              d="M196 286L236 276M198 276L236 286"
              stroke="var(--accent)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M216 242C222 252 228 258 226 268C230 266 232 272 228 278H204C200 272 202 266 206 268C204 258 210 252 216 242Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <path
              d="M216 258C219 264 220 270 216 274C212 270 213 264 216 258Z"
              stroke="var(--accent)"
              strokeWidth="1.35"
            />
          </g>

          {/* Curious Fox peeking from behind right side of the tent */}
          <g>
            <path
              d="M372 246C374 222 384 204 398 196L394 176L410 188C416 186 424 186 430 188L444 176L440 198C446 208 442 226 428 232C426 242 426 254 426 264"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="410" cy="206" r="2.1" fill="var(--accent)" />
            <circle cx="426" cy="206" r="2.1" fill="var(--accent)" />
            <circle cx="418" cy="215" r="2.4" fill="var(--accent)" />
            {/* Little sprig in fox's mouth */}
            <path
              d="M418 215L438 222M432 220C436 215 442 216 442 222"
              stroke="var(--accent)"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>

          {/* Curious little hedgehog peeking from behind left foliage */}
          <g>
            <path
              d="M78 236C74 224 82 212 94 210L98 204L104 209L110 205L114 212C122 218 124 230 118 240"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="94" cy="224" r="1.8" fill="var(--accent)" />
            <circle cx="104" cy="224" r="1.8" fill="var(--accent)" />
          </g>

          {/* Foreground Sketchy Bushes, Botanical Leaves, Mushroom & Grass Tufts */}
          <g>
            {/* Left bush cluster */}
            <path
              d="M40 310C32 288 44 264 64 262C70 246 92 242 106 254C122 248 142 260 144 280C156 286 158 302 148 310Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M74 274C78 271 82 272 84 275M108 278C112 275 116 276 118 279"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Fern & leafy sprigs on left */}
            <path
              d="M96 266C90 244 92 222 102 204M94 246L84 238M94 232L86 224M98 220L108 214"
              stroke="var(--accent)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />

            {/* Tiny spotted mushroom at bottom-left */}
            <path
              d="M28 310V296H40V310"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M20 296C20 282 48 282 48 296Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="30" cy="290" r="1.6" fill="var(--accent)" />
            <circle cx="39" cy="291" r="1.4" fill="var(--accent)" />

            {/* Right bush cluster */}
            <path
              d="M326 310C318 292 328 272 346 270C356 250 384 248 398 262C416 256 440 268 442 290C450 294 452 304 446 310Z"
              fill="var(--canvas)"
              stroke="var(--accent)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M366 280C370 277 374 278 376 281M404 282C408 279 412 280 414 283"
              stroke="var(--accent)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Fern sprig on right */}
            <path
              d="M352 270C356 248 354 226 344 208M354 248L364 240M352 232L362 224"
              stroke="var(--accent)"
              strokeWidth="1.45"
              strokeLinecap="round"
            />

            {/* Foreground grass tufts & ground line */}
            <path
              d="M156 310L152 296M162 310L166 294M170 310L176 298M292 310L288 296M298 310L302 295M306 310L312 298"
              stroke="var(--accent)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M12 310H468"
              stroke="var(--accent)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
