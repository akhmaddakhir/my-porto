/**
 * Hand-drawn sketchbook doodles scattered around the dark studio desk.
 * Uses the same organic ink-bleed displacement filter and negative-space
 * stroke style as HeroIllustration.
 */

export function DeskDoodleFilter() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        <filter id="desk-doodle-ink" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves="3"
            seed="5"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.1"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

interface DoodleProps {
  className?: string;
}

/** Sketchy Pochita-inspired chainsaw pup (notebook left-middle). */
export function DoodlePochita({ className = "" }: DoodleProps) {
  return (
    <svg
      width="172"
      height="150"
      viewBox="0 0 124 108"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Top handle */}
        <path
          d="M42 36V22C42 18 46 16 52 16H74C80 16 84 18 84 22V36"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Chainsaw blade on forehead */}
        <path
          d="M84 42L112 36C116 36 118 40 116 44L88 54"
          fill="currentColor"
        />
        <path
          d="M94 37L96 34M103 35L105 32M111 34L114 32M96 52L99 54M106 49L109 51"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Chubby body */}
        <path
          d="M28 52C28 38 40 32 60 32C78 32 90 40 90 56C90 72 80 82 60 82C40 82 28 72 28 52Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Eyes & happy mouth */}
        <circle cx="64" cy="50" r="3" fill="currentColor" />
        <circle cx="78" cy="50" r="3" fill="currentColor" />
        <path
          d="M68 58C71 61 74 61 76 58"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Pull-cord tail */}
        <path
          d="M28 58C18 58 14 50 18 44"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M14 38L22 44L14 48Z"
          fill="currentColor"
        />
        {/* Stubby legs */}
        <path
          d="M42 81V90M52 82V90M70 82V90M80 80V89"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy happy onigiri rice ball wrapped in nori (notebook left-bottom). */
export function DoodleOnigiri({ className = "" }: DoodleProps) {
  return (
    <svg
      width="156"
      height="144"
      viewBox="0 0 112 104"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        <path
          d="M56 16C68 16 96 62 92 78C88 92 24 92 20 78C16 62 44 16 56 16Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M38 64C48 61 64 61 74 64L78 88C64 90 48 90 34 88Z"
          fill="currentColor"
        />
        <circle cx="44" cy="48" r="2.5" fill="currentColor" />
        <circle cx="68" cy="48" r="2.5" fill="currentColor" />
        <path
          d="M52 52C54 55 58 55 60 52"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M36 38L39 36M72 36L75 38M56 26V29"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy steaming ramen bowl with chopsticks & narutomaki (notebook right-top). */
export function DoodleRamen({ className = "" }: DoodleProps) {
  return (
    <svg
      width="184"
      height="164"
      viewBox="0 0 132 118"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Steam curls */}
        <path
          d="M44 28C41 20 48 14 45 7M64 24C61 16 68 10 65 4M84 28C81 20 88 14 85 7"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Chopsticks */}
        <path
          d="M72 44L118 22M76 50L122 32"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Narutomaki & egg */}
        <circle cx="44" cy="46" r="10" fill="currentColor" />
        <path
          d="M44 46C44 43 47 42 48 45C49 48 44 51 41 49C38 47 39 42 43 41"
          stroke="var(--ink)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M58 46C62 34 78 34 82 46"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        {/* Bowl */}
        <path
          d="M20 50H104C102 78 86 96 62 96C38 96 22 78 20 50Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Bowl wave motif */}
        <path
          d="M34 66C42 60 50 72 58 66C66 60 74 72 82 66C86 63 90 64 92 66"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Base */}
        <path
          d="M46 96L44 104H80L78 96"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy chibi Ultraman standing (notebook right-middle). */
export function DoodleUltraman({ className = "" }: DoodleProps) {
  return (
    <svg
      width="190"
      height="164"
      viewBox="0 0 120 122"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Head crest fin */}
        <path
          d="M60 4C61.5 11 63 20 63 28H57C57 20 58.5 11 60 4Z"
          fill="currentColor"
        />
        {/* Head */}
        <path
          d="M26 46C26 24 40 12 60 12C80 12 94 24 94 46C94 64 80 74 60 74C40 74 26 64 26 46Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Ear fins */}
        <path
          d="M27 40L18 34L25 54M93 40L102 34L95 54"
          fill="currentColor"
        />
        {/* Big oval eyes */}
        <ellipse
          cx="43"
          cy="48"
          rx="13"
          ry="15"
          fill="var(--canvas)"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <ellipse
          cx="77"
          cy="48"
          rx="13"
          ry="15"
          fill="var(--canvas)"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <circle cx="46" cy="49" r="4.4" fill="currentColor" />
        <circle cx="80" cy="49" r="4.4" fill="currentColor" />
        <circle cx="47.6" cy="47.4" r="1.3" fill="var(--canvas)" />
        <circle cx="81.6" cy="47.4" r="1.3" fill="var(--canvas)" />
        {/* Small mouth */}
        <path
          d="M56 66H64"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Chibi torso */}
        <path
          d="M43 74C39 84 37 98 38 110H82C83 98 81 84 77 74Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Color timer on chest */}
        <circle
          cx="60"
          cy="91"
          r="7"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="60" cy="91" r="2.8" fill="var(--ink)" />
        {/* Chest stripes */}
        <path
          d="M44 82L52 96M76 82L68 96"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Arms down at sides */}
        <path
          d="M42 78L26 102L33 107L48 88"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M78 78L94 102L87 107L72 88"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Stubby legs & boots */}
        <path
          d="M48 110V118M72 110V118"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M42 118H54M66 118H78"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy Kodama forest spirit (notebook right-bottom). */
export function DoodleKodama({ className = "" }: DoodleProps) {
  return (
    <svg
      width="134"
      height="156"
      viewBox="0 0 96 112"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Tilted head */}
        <g transform="rotate(14 48 36)">
          <path
            d="M26 36C26 20 36 14 48 14C60 14 70 20 70 36C70 50 60 58 48 58C36 58 26 50 26 36Z"
            fill="currentColor"
          />
          <circle cx="38" cy="33" r="4" fill="var(--ink)" />
          <circle cx="57" cy="36" r="3.2" fill="var(--ink)" />
          <circle cx="48" cy="46" r="3.5" fill="var(--ink)" />
        </g>
        {/* Little body */}
        <path
          d="M36 58C32 72 30 88 34 98C38 102 44 100 46 92C48 100 54 102 58 98C62 88 60 72 56 58"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Tiny arms */}
        <path
          d="M34 66C26 68 24 76 28 80M58 66C66 68 68 76 64 80"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy Totoro-inspired chubby forest spirit with leaf umbrella (showcase top-left). */
export function DoodleForestSpirit({ className = "" }: DoodleProps) {
  return (
    <svg
      width="156"
      height="162"
      viewBox="0 0 112 116"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Leaf umbrella on head */}
        <path
          d="M34 22C42 10 70 10 78 22C66 26 46 26 34 22Z"
          fill="currentColor"
        />
        <path
          d="M56 24V34"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Pointed ears & chubby body */}
        <path
          d="M36 42L32 26L44 36C50 34 62 34 68 36L80 26L76 42C88 52 90 82 78 96C66 104 46 104 34 96C22 82 24 52 36 42Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Eyes & nose */}
        <circle cx="44" cy="50" r="4" fill="currentColor" />
        <circle cx="68" cy="50" r="4" fill="currentColor" />
        <circle cx="44" cy="50" r="1.5" fill="var(--ink)" />
        <circle cx="68" cy="50" r="1.5" fill="var(--ink)" />
        <path d="M53 53H59L56 56Z" fill="currentColor" />
        {/* Whiskers */}
        <path
          d="M22 52L34 54M20 58L34 58M78 54L90 52M78 58L92 58"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Belly chevron markings */}
        <path
          d="M42 74L46 70L50 74M52 74L56 70L60 74M62 74L66 70L70 74"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy Anya Forger-style smug face with twin horn cones, big eyes & peeking shoulders. */
export function DoodleAnya({ className = "" }: DoodleProps) {
  return (
    <svg
      width="136"
      height="170"
      viewBox="0 0 120 150"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Twin side hair cones — short, angled up-outward from the temples */}
        <path
          d="M28 34L10 16C9 15 11 13 13 14L42 26ZM92 34L110 16C111 15 109 13 107 14L78 26Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Shoulders & torso (tucked under the card edge) */}
        <path
          d="M38 104C30 114 24 130 26 150H94C96 130 90 114 82 104Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Little collar */}
        <path
          d="M50 108L60 120L70 108"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Head */}
        <path
          d="M20 62C20 34 38 18 60 18C82 18 100 34 100 62C100 88 84 106 60 106C36 106 20 88 20 62Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Side hair locks */}
        <path
          d="M20 58C14 74 14 92 20 102M100 58C106 74 106 92 100 102"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Bangs */}
        <path
          d="M22 50L32 40L41 52L50 38L60 52L70 38L79 52L88 40L98 50"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Smug "heh" eyes: thin flat upper lid + slim dark half-round eye, small sideways pupil */}
        <path
          d="M32 65L52 65M68 65L88 65"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M34 65C34 70 38 73 43 73C48 73 52 70 52 65Z"
          fill="currentColor"
        />
        <path
          d="M68 65C68 70 72 73 77 73C82 73 86 70 86 65Z"
          fill="currentColor"
        />
        <circle cx="42" cy="69" r="2.2" fill="var(--ink)" />
        <circle cx="76" cy="69" r="2.2" fill="var(--ink)" />
        <circle cx="42.8" cy="68" r="0.7" fill="var(--canvas)" />
        <circle cx="76.8" cy="68" r="0.7" fill="var(--canvas)" />
        {/* Thin raised brows */}
        <path
          d="M35 58L50 57M70 57L85 58"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Cheek blush ticks */}
        <path
          d="M30 84L35 86M35 81L40 83M80 83L85 81M85 86L90 84"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Signature cocky "heh" smirk */}
        <path
          d="M51 89C56 93 64 93 69 88"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy Elizabeth from Gintama (deadpan duck creature with hairy human legs). */
export function DoodleElizabeth({ className = "" }: DoodleProps) {
  return (
    <svg
      width="156"
      height="176"
      viewBox="0 0 112 126"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* White sheet / duck body */}
        <path
          d="M28 38C28 20 40 12 56 12C72 12 84 20 84 38V86C74 90 66 86 56 88C46 86 38 90 28 86Z"
          fill="currentColor"
        />
        {/* Deadpan dot eyes & eyelashes */}
        <circle cx="46" cy="34" r="2.6" fill="var(--ink)" />
        <circle cx="66" cy="34" r="2.6" fill="var(--ink)" />
        <path
          d="M42 29L48 31M64 31L70 29"
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Duck bill */}
        <path
          d="M48 42C52 39 60 39 64 42C66 46 62 50 56 50C50 50 46 46 48 42Z"
          fill="var(--ink)"
        />
        {/* Little sign board held at side */}
        <path
          d="M84 52H106V74H84Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M92 59C92 56 98 56 98 60C98 63 95 64 95 66M95 69V70"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Hairy human legs sticking out underneath */}
        <path
          d="M42 86V110H34M70 86V110H78"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leg hair ticks */}
        <path
          d="M38 94L45 96M38 102L45 103M67 95L74 94M67 103L74 102"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy origami crane (showcase mid-left). */
export function DoodleOrigami({ className = "" }: DoodleProps) {
  return (
    <svg
      width="118"
      height="106"
      viewBox="0 0 84 76"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        <path
          d="M12 46L32 34L44 12L54 34L74 28L56 48L44 62L32 48Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 34L56 48M44 12L44 62"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M74 28L80 32"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy analog rangefinder camera (showcase mid-right). */
export function DoodleCamera({ className = "" }: DoodleProps) {
  return (
    <svg
      width="156"
      height="130"
      viewBox="0 0 112 94"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        <path
          d="M24 28V22H34V28M44 28L48 18H72L76 28"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M16 32C16 29 19 28 22 28H90C93 28 96 29 96 32V76C96 79 93 80 90 80H22C19 80 16 79 16 76V32Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="58" cy="54" r="17" fill="currentColor" />
        <circle cx="58" cy="54" r="10" stroke="var(--ink)" strokeWidth="2.4" />
        <path
          d="M52 48C54 46 58 46 60 48"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M24 36H36V44H24Z" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Sketchy rubber ducky (showcase bottom-left). */
export function DoodleDuck({ className = "" }: DoodleProps) {
  return (
    <svg
      width="136"
      height="128"
      viewBox="0 0 98 92"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        <path
          d="M36 40C30 30 34 16 48 16C60 16 66 26 62 36L78 36C80 42 74 46 66 46C74 52 78 64 70 74C60 82 28 82 20 70C14 60 18 46 28 48C32 48 36 44 36 40Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="27" r="2.4" fill="currentColor" />
        <path
          d="M32 58C42 54 52 60 50 68C44 72 34 70 30 64"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16 84C28 80 40 86 52 82C64 78 74 84 84 82"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy pirate straw hat (showcase bottom-right). */
export function DoodleStrawHat({ className = "" }: DoodleProps) {
  return (
    <svg
      width="172"
      height="114"
      viewBox="0 0 124 82"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Dome */}
        <path
          d="M34 46C34 22 46 14 62 14C78 14 90 22 90 46Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Ribbon band */}
        <path
          d="M35 38C48 42 76 42 89 38L90 46C76 50 48 50 34 46Z"
          fill="currentColor"
        />
        {/* Wide brim */}
        <path
          d="M12 52C28 42 96 42 112 52C102 64 22 64 12 52Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Straw weave ticks */}
        <path
          d="M48 24L52 20M62 20V25M74 24L70 20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Jiji-style studio cat, tiny flame, and soot sprite sitting on the edge. */
export function DoodleMatPeeker({ className = "" }: DoodleProps) {
  return (
    <svg
      width="256"
      height="102"
      viewBox="0 0 190 74"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Jiji-style cat peeking */}
        <path
          d="M38 64L34 22L52 38C59 35 71 35 78 38L96 22L92 64Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M40 33L48 41L41 46Z" fill="currentColor" />
        <path d="M90 33L82 41L89 46Z" fill="currentColor" />
        <circle cx="55" cy="48" r="4.2" fill="currentColor" />
        <circle cx="75" cy="48" r="4.2" fill="currentColor" />
        <circle cx="55" cy="48" r="1.6" fill="var(--ink)" />
        <circle cx="75" cy="48" r="1.6" fill="var(--ink)" />
        <path d="M62 54H68L65 57Z" fill="currentColor" />
        <path
          d="M24 64C24 56 34 56 34 64Z"
          fill="currentColor"
        />
        <path
          d="M96 64C96 56 106 56 106 64Z"
          fill="currentColor"
        />

        {/* Tiny Calcifer-style flame companion beside the cat */}
        <path
          d="M130 28C135 36 142 40 140 50C144 48 148 52 145 60C142 64 136 66 130 66C122 66 116 60 116 52C116 44 122 40 124 42C123 34 126 30 130 28Z"
          fill="currentColor"
        />
        <circle cx="126" cy="52" r="2.2" fill="var(--ink)" />
        <circle cx="134" cy="52" r="2.2" fill="var(--ink)" />
        <path
          d="M128 58C130 60 132 60 134 58"
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* 3rd character: tiny soot sprite peeking beside the flame */}
        <circle cx="167" cy="52" r="11" fill="currentColor" />
        <path
          d="M155 46L159 49M159 38L162 43M168 37V42M176 40L173 44M180 48L176 50"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="163" cy="51" r="2.5" fill="var(--ink)" />
        <circle cx="171" cy="51" r="2.5" fill="var(--ink)" />
        <circle cx="163" cy="51" r="0.9" fill="currentColor" />
        <circle cx="171" cy="51" r="0.9" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Sketchy lush multi-flower bouquet (left of contact postcard). */
export function DoodleSprig({ className = "" }: DoodleProps) {
  return (
    <svg
      width="176"
      height="236"
      viewBox="0 0 132 176"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Flowing stems */}
        <path
          d="M66 164C62 126 66 90 78 52"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M65 130C52 112 42 98 36 82"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M66 142C78 128 88 118 96 106"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M68 88C54 70 46 54 44 36"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Top-left bud */}
        <path
          d="M43 38C34 32 33 21 41 16C49 21 51 30 43 38Z"
          fill="currentColor"
        />
        <path
          d="M42 20C43 26 43 31 43 36"
          stroke="var(--ink)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Large main flower (top-right) */}
        <g transform="translate(80 44)">
          <path d="M0 -9C-10 -34 10 -34 0 -9Z" fill="currentColor" />
          <path d="M8 -6C28 -25 36 -7 8 -6Z" fill="currentColor" />
          <path d="M10 2C36 -2 33 18 10 2Z" fill="currentColor" />
          <path d="M6 9C23 31 3 36 6 9Z" fill="currentColor" />
          <path d="M-5 9C-7 35 -25 27 -5 9Z" fill="currentColor" />
          <path d="M-9 2C-34 16 -35 -5 -9 2Z" fill="currentColor" />
          <path d="M-8 -6C-31 -12 -22 -30 -8 -6Z" fill="currentColor" />
          <path
            d="M0 -12V-23M10 -8L19 -15M12 4L24 7M7 11L13 21M-6 11L-12 21M-11 3L-23 6M-10 -8L-19 -15"
            stroke="var(--ink)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle
            cx="0"
            cy="0"
            r="9.5"
            fill="var(--ink)"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          <circle cx="-2.8" cy="-2.2" r="1.5" fill="currentColor" />
          <circle cx="2.8" cy="-2.2" r="1.5" fill="currentColor" />
          <circle cx="0" cy="2.8" r="1.5" fill="currentColor" />
        </g>

        {/* Medium side flower (mid-left) */}
        <g transform="translate(34 78)">
          <path d="M0 -6C-6 -22 6 -22 0 -6Z" fill="currentColor" />
          <path d="M6 -3C20 -13 23 0 6 -3Z" fill="currentColor" />
          <path d="M5 5C18 19 3 23 5 5Z" fill="currentColor" />
          <path d="M-4 5C-15 21 -23 9 -4 5Z" fill="currentColor" />
          <path d="M-6 -3C-21 -11 -15 -22 -6 -3Z" fill="currentColor" />
          <path
            d="M0 -9V-15M8 -4L14 -8M7 6L12 13M-6 6L-12 13M-8 -4L-14 -8"
            stroke="var(--ink)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle
            cx="0"
            cy="0"
            r="6"
            fill="var(--ink)"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle cx="0" cy="0" r="1.8" fill="currentColor" />
        </g>

        {/* Small flower (lower-right) */}
        <g transform="translate(98 102)">
          <path d="M0 -5C-5 -17 5 -17 0 -5Z" fill="currentColor" />
          <path d="M5 -2C16 -10 18 1 5 -2Z" fill="currentColor" />
          <path d="M4 4C14 15 2 18 4 4Z" fill="currentColor" />
          <path d="M-3 4C-12 16 -18 7 -3 4Z" fill="currentColor" />
          <path d="M-5 -2C-16 -9 -12 -17 -5 -2Z" fill="currentColor" />
          <circle
            cx="0"
            cy="0"
            r="4.5"
            fill="var(--ink)"
            stroke="currentColor"
            strokeWidth="2"
          />
        </g>

        {/* Lush leaves */}
        <path
          d="M64 134C38 128 22 112 28 92C46 96 60 112 64 134Z"
          fill="currentColor"
        />
        <path
          d="M34 102C43 111 52 120 60 129"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M66 146C92 140 108 124 104 104C86 108 71 124 66 146Z"
          fill="currentColor"
        />
        <path
          d="M97 114C88 123 79 132 71 141"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M62 154C44 154 34 146 36 134C48 136 58 144 62 154Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}

/** Sketchy expressive songbird peeking (right of contact postcard). */
export function DoodleBirdPeek({ className = "" }: DoodleProps) {
  return (
    <svg
      width="144"
      height="144"
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Fanned tail feathers */}
        <path
          d="M24 72L6 60L12 72L4 78L22 82Z"
          fill="currentColor"
        />

        {/* Plump bird body */}
        <path
          d="M22 76C22 48 40 28 64 28C78 28 88 38 88 52C88 72 68 88 42 88C32 88 24 84 22 76Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Playful head crest feathers */}
        <path
          d="M54 29C52 19 58 14 63 20C65 14 72 16 70 28"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Open/smiling beak */}
        <path
          d="M87 44L104 42L88 52Z"
          fill="currentColor"
        />
        <path
          d="M88 50L100 54L86 56Z"
          fill="currentColor"
        />

        {/* Expressive eye + cheek blush */}
        <circle cx="72" cy="43" r="4.2" fill="currentColor" />
        <circle cx="73.4" cy="41.6" r="1.4" fill="var(--ink)" />
        <path
          d="M65 53L71 55M70 51L76 53"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Detailed layered wing */}
        <path
          d="M32 58C44 46 62 48 68 62C60 74 42 78 30 68Z"
          fill="currentColor"
        />
        <path
          d="M40 58C48 56 56 58 60 63M37 64C45 64 52 66 56 70"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Little legs */}
        <path
          d="M48 88V98M44 98H53M62 87V98M58 98H67"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy snail with trailing baby snail & grass tufts (right of contact postcard). */
export function DoodleSnail({ className = "" }: DoodleProps) {
  return (
    <svg
      width="172"
      height="120"
      viewBox="0 0 132 92"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Main snail */}
        <circle cx="54" cy="48" r="22" fill="currentColor" />
        <path
          d="M54 48C54 41 61 39 63 45C65 53 56 60 47 57C38 55 36 41 45 34"
          stroke="var(--ink)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M24 70H92C101 70 103 61 96 56C90 52 81 58 76 65"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M90 54L95 38M98 56L105 42"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="95" cy="37" r="2.2" fill="currentColor" />
        <circle cx="105" cy="41" r="2.2" fill="currentColor" />

        {/* Little trailing baby snail */}
        <circle cx="14" cy="61" r="9.5" fill="currentColor" />
        <path
          d="M14 61C14 58 17 57 18 60C19 63 15 66 11 65"
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M2 70H22C25 70 26 67 24 65"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M22 64L24 58M25 65L28 60"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Little grass & pebble accents */}
        <path
          d="M112 72C113 64 117 60 119 56M116 72C120 66 124 63 127 61"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy crying boy with round glasses (Category 2 top-left). */
export function DoodleNobitaCry({ className = "" }: DoodleProps) {
  return (
    <svg
      width="156"
      height="150"
      viewBox="0 0 116 112"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Round head */}
        <path
          d="M28 54C28 32 42 20 58 20C74 20 88 32 88 54C88 74 75 88 58 88C41 88 28 74 28 54Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Messy hair with side cowlick */}
        <path
          d="M28 46C30 26 44 16 62 18C76 19 86 30 88 44C80 34 70 30 58 32C46 30 36 36 28 46Z"
          fill="currentColor"
        />
        <path
          d="M54 18C52 10 58 8 62 14"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Ears */}
        <path
          d="M28 52C22 52 22 64 28 64M88 52C94 52 94 64 88 64"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Big round glasses */}
        <circle
          cx="45"
          cy="52"
          r="11"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <circle
          cx="71"
          cy="52"
          r="11"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <line
          x1="56"
          y1="52"
          x2="60"
          y2="52"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Squinting crying eyes (> <) */}
        <path
          d="M40 49L48 52L40 55M76 49L68 52L76 55"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Waterfall tears streaming down */}
        <path
          d="M38 62C34 74 32 88 34 100M46 63C44 76 42 88 44 100M70 63C72 76 74 88 72 100M78 62C82 74 84 88 82 100"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 4"
        />
        {/* Teardrop splashes */}
        <circle cx="31" cy="105" r="2.2" fill="currentColor" />
        <circle cx="85" cy="105" r="2.2" fill="currentColor" />
        {/* Wailing open mouth */}
        <path
          d="M48 70C52 66 64 66 68 70C70 78 65 82 58 82C51 82 46 78 48 70Z"
          fill="currentColor"
        />
        {/* Collar */}
        <path
          d="M40 88L58 98L76 88"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy fierce Godzilla-like kaiju roaring (Category 2 top-right). */
export function DoodleGodzilla({ className = "" }: DoodleProps) {
  return (
    <svg
      width="184"
      height="168"
      viewBox="0 0 136 124"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Jagged dorsal plates along back & tail */}
        <path
          d="M72 34L84 20L84 36L98 26L94 44L110 40L100 56L116 58L102 72L116 78L98 86"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Kaiju body, roaring head, and sweeping tail */}
        <path
          d="M34 32C44 22 64 24 74 36C82 46 86 64 88 82C96 90 112 96 124 92C112 106 88 110 66 104C54 102 44 106 36 112L34 94C36 80 38 66 36 56L20 58L18 48L36 44L16 38C20 30 28 28 34 32Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Fierce brow & glowing eye */}
        <path
          d="M36 33L48 36"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="43" cy="38" r="2.2" fill="currentColor" />
        {/* Sharp teeth in roaring jaw */}
        <path
          d="M22 44L25 48L28 43L31 47M22 55L25 51L28 55L32 51"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Clawed front arm */}
        <path
          d="M44 68L26 70L22 76M26 70L20 71M26 70L24 64"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Belly scales */}
        <path
          d="M44 80H58M46 88H62M48 96H64"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Roar / atomic breath energy lines */}
        <path
          d="M10 42L2 38M9 48L2 49M11 54L4 59"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Sketchy random retro gamepad (Category 2 side doodle). */
export function DoodleGamepad({ className = "" }: DoodleProps) {
  return (
    <svg
      width="148"
      height="112"
      viewBox="0 0 112 86"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Gamepad body */}
        <path
          d="M26 32C18 32 12 42 12 56C12 68 18 74 26 70L36 62H76L86 70C94 74 100 68 100 56C100 42 94 32 86 32H26Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Cord */}
        <path
          d="M56 32C56 22 64 16 62 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* D-pad */}
        <path
          d="M32 42V54M26 48H38"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Action buttons */}
        <circle cx="76" cy="44" r="2.6" fill="currentColor" />
        <circle cx="84" cy="50" r="2.6" fill="currentColor" />
        <circle cx="76" cy="54" r="2.6" fill="currentColor" />
        <circle cx="68" cy="48" r="2.6" fill="currentColor" />
      </g>
    </svg>
  );
}

/**
 * Large original accent-colored desk divider scene:
 * a 65% mechanical keyboard with a coiled cable and a small potted desk cactus.
 */
export function DoodleDeskBreakScene({ className = "" }: DoodleProps) {
  return (
    <svg
      width="290"
      height="120"
      viewBox="0 0 290 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g filter="url(#desk-doodle-ink)">
        {/* Desk horizon & tiny sketch tufts */}
        <path
          d="M22 106H268M42 106L39 99M48 106L50 100M242 106L239 99M248 106L252 101"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Coiled aviator cable sweeping up from the keyboard */}
        <path
          d="M94 64C94 52 102 44 114 44H122C125 38 131 38 134 44C137 38 143 38 146 44C149 38 155 38 158 44C161 38 167 38 170 44H184C194 44 202 36 202 24"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Tilted 65% mechanical keyboard */}
        <path
          d="M58 72L178 60L196 98L72 110L58 72Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.7"
          strokeLinejoin="round"
        />
        {/* Keyboard bottom lip */}
        <path
          d="M72 110L74 115L198 103L196 98"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Keycap rows */}
        <path
          d="M68 77L172 67M72 85L177 75M76 93L182 83"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeDasharray="7 4"
        />
        {/* Spacebar row */}
        <path
          d="M80 101H94M102 99L146 95M154 94L185 91"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* Small potted desk cactus on the right */}
        <path
          d="M210 82H242L238 106H214L210 82Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M207 76H245V83H207V76Z"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Cactus body & side arm */}
        <path
          d="M220 76V48C220 42 232 42 232 48V76"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M232 62H238C241 62 242 59 242 55V50C242 47 237 47 237 50V57H232"
          fill="var(--ink)"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Vertical rib & tiny spines */}
        <path
          d="M226 47V73M217 56L220 55M217 65L220 64M232 52L235 51"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
