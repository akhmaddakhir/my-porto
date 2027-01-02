interface PortraitSketchProps {
  className?: string;
}

/**
 * Hand-drawn 3/4 angled pencil-sketch portrait with visible Loomis construction lines.
 * Styled to sit freely directly on the paper canvas without any card or border.
 */
export function PortraitSketch({ className = "" }: PortraitSketchProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hand-drawn tilted pencil sketch portrait of Dakhir"
      className={`h-auto w-full select-none ${className}`}
    >
      <defs>
        <filter
          id="portrait-pencil-tooth"
          x="-6%"
          y="-6%"
          width="112%"
          height="112%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.075"
            numOctaves="3"
            seed="19"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter="url(#portrait-pencil-tooth)">
        {/* Faint Loomis construction guidelines (extended past head, subtle front-3/4 angle) */}
        <g
          stroke="var(--ink-subtle)"
          strokeOpacity="0.48"
          strokeWidth="1.1"
          strokeLinecap="round"
        >
          {/* Cranial sphere */}
          <ellipse cx="188" cy="136" rx="76" ry="80" />
          {/* Secondary loose construction arc */}
          <path d="M116 122C140 62 232 62 258 124" />
          {/* Vertical face centerline (slightly right of center) */}
          <path d="M196 48C198 112 197 176 193 248" />
          {/* Brow & eye lines extending past face edges */}
          <path d="M96 132C152 126 226 126 276 134" />
          <path d="M100 150C156 144 226 144 274 152" />
          {/* Nose & mouth lines */}
          <path d="M122 180C166 176 216 176 256 182" />
          <path d="M138 206C174 203 210 203 244 208" />
          {/* Neck construction axis */}
          <path d="M188 226L189 306" />
        </g>

        {/* Soft secondary pencil under-strokes for hand-sketched volume */}
        <g
          stroke="var(--ink-muted)"
          strokeOpacity="0.48"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Double jaw & cheek contour */}
          <path d="M122 146C124 192 146 226 191 236C228 234 246 198 250 156" />
          {/* Under-chin & neck shadow hatching */}
          <path d="M156 232L152 248M166 237L163 253M177 240L175 256M188 241L187 257M199 240L199 255M210 237L211 252" />
          {/* Loose outer hair sketch lines */}
          <path d="M112 134C102 82 140 42 194 42C246 42 272 78 262 136" />
          {/* Double collar & shoulder under-sketch */}
          <path d="M136 260C158 288 220 288 242 260" />
          <path d="M134 260C100 278 72 302 54 340" />
        </g>

        {/* Main crisp graphite portrait lines */}
        <g
          stroke="var(--ink)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Face contour: left temple -> smooth cheek -> rounded chin -> jawline to right cheek */}
          <path d="M122 138C121 162 124 184 134 202C146 222 168 235 191 236C214 235 232 220 242 196C248 180 250 164 250 148" />

          {/* Left ear (viewer's left, clearly visible) */}
          <path d="M122 144C108 138 102 150 106 168C110 184 120 190 128 184" />
          <path
            d="M118 152C111 151 110 162 116 173M116 160C120 160 121 166 118 170"
            strokeWidth="1.5"
          />

          {/* Right ear (viewer's right, slightly peeking behind cheek) */}
          <path
            d="M250 152C257 154 258 166 252 178C249 183 246 184 244 182"
            strokeWidth="1.75"
          />

          {/* Full, softly wavy dark hair with natural curtain/comma bangs */}
          <path d="M115 142C106 106 116 64 152 49C186 35 230 39 252 64C268 84 268 116 254 146" />
          {/* Crown & side volume tufts */}
          <path
            d="M158 46C174 39 194 38 210 44M246 58C258 62 264 72 262 84"
            strokeWidth="1.65"
          />
          {/* Parted curtain bangs: fuller wavy sweep on viewer's left, comma lock on viewer's right */}
          <path d="M214 82C200 94 188 112 174 118C164 122 158 114 152 114C140 114 128 122 120 132" />
          <path d="M214 82C226 92 238 106 246 118C248 124 246 132 248 140" />
          <path
            d="M196 86C188 100 180 110 172 116M214 84C212 96 206 106 198 114"
            strokeWidth="1.65"
          />
          {/* Hair strand texture strokes */}
          <path
            d="M138 66C144 80 146 96 144 110M168 52C174 68 176 86 172 104M202 48C208 62 212 74 214 82M234 62C242 76 246 92 246 108"
            strokeWidth="1.4"
          />

          {/* Natural gently arched eyebrows */}
          <path d="M138 134C150 127 166 127 178 133" strokeWidth="2.35" />
          <path d="M208 133C220 127 234 128 244 134" strokeWidth="2.35" />

          {/* Calm, focused almond eyes with upper eyelid & iris */}
          {/* Left eye (viewer's left) */}
          <path
            d="M141 150C148 142 166 142 175 150"
            strokeWidth="2.05"
          />
          <path
            d="M144 144C152 138 165 138 173 144"
            strokeWidth="1.2"
          />
          <circle cx="159" cy="149" r="5.5" fill="var(--ink)" />
          <circle cx="161" cy="147" r="1.6" fill="var(--canvas)" stroke="none" />
          <path d="M145 153C153 156 165 156 172 153" strokeWidth="1.2" />

          {/* Right eye (viewer's right) */}
          <path
            d="M209 150C216 142 233 142 241 150"
            strokeWidth="2.05"
          />
          <path
            d="M211 144C218 138 231 138 239 144"
            strokeWidth="1.2"
          />
          <circle cx="224" cy="149.5" r="5.3" fill="var(--ink)" />
          <circle cx="226" cy="147.5" r="1.6" fill="var(--canvas)" stroke="none" />
          <path d="M212 153.5C219 156.5 231 156.5 238 153.5" strokeWidth="1.2" />

          {/* Softly rounded nose bridge & tip */}
          <path d="M186 150C184 162 182 170 180 176" strokeWidth="1.45" />
          <path
            d="M178 178C176 182 180 185 186 184C192 186 198 186 204 184C210 185 213 181 210 177"
            strokeWidth="1.85"
          />
          <path
            d="M182 181C184 182 186 182 188 181M202 181C204 182 206 182 208 181"
            strokeWidth="1.35"
          />

          {/* Calm, relaxed closed mouth */}
          <path
            d="M173 206C182 208 192 208 197 207C203 208 212 207 219 204"
            strokeWidth="2"
          />
          <path
            d="M184 202C189 200 193 201 196 202C199 201 203 200 208 202"
            strokeWidth="1.25"
          />
          <path d="M184 214C192 216 202 216 210 213" strokeWidth="1.4" />

          {/* Neck & crewneck t-shirt */}
          <path d="M148 212C150 232 148 248 142 262" />
          <path d="M230 214C228 232 230 248 236 262" />

          {/* Ribbed crewneck collar */}
          <path d="M138 258C158 286 220 286 242 258" strokeWidth="2" />
          <path d="M130 265C154 298 224 298 248 265" strokeWidth="1.5" />

          {/* Relaxed shoulders fading out cleanly */}
          <path d="M138 258C104 274 72 296 54 338" strokeWidth="1.95" />
          <path d="M242 258C276 274 306 296 322 338" strokeWidth="1.95" />

          {/* Subtle shirt seam & collarbone strokes */}
          <path
            d="M166 248C178 256 198 258 214 252M84 298C92 316 96 332 98 346M292 298C284 316 280 332 278 346"
            strokeWidth="1.35"
          />
        </g>
      </g>
    </svg>
  );
}
