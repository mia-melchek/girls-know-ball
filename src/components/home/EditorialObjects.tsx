import { useId } from 'react';

export function DramaScallopBadge({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 180 180"
        className="w-full h-full drop-shadow-[0_12px_22px_rgba(92,14,27,0.09)]"
        aria-hidden="true"
      >
        <path
          d="M90 8C98 8 103 14 110 16C117 18 125 13 132 18C139 23 140 31 146 36C152 41 160 40 164 47C168 54 164 62 167 69C170 76 177 80 176 88C176 96 169 101 168 109C167 117 172 124 167 131C162 138 154 138 148 144C142 150 143 158 136 162C129 166 121 162 114 165C107 168 102 175 94 175C86 175 81 168 74 165C67 162 59 166 52 162C45 158 46 150 40 144C34 138 26 138 21 131C16 124 21 117 20 109C19 101 12 96 12 88C11 80 18 76 21 69C24 62 20 54 24 47C28 40 36 41 42 36C48 31 49 23 56 18C63 13 71 18 78 16C85 14 82 8 90 8Z"
          fill="#F8E8A6"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center -rotate-6">
        <span className="font-condensed font-bold text-[#5C0E1B] text-[1.48rem] sm:text-[1.72rem] leading-[0.94] tracking-[-0.01em]">
          Know the
          <br />
          Drama.
        </span>
        <svg
          viewBox="0 0 92 12"
          fill="none"
          aria-hidden="true"
          className="w-20 h-2.5 mt-1.5"
        >
          <path
            d="M4 8.5C28 3.5 58 2.5 88 5.5"
            stroke="#F08A9B"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function PlaybookDiagramIllustration({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 280 185"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Top row: Three X defenders */}
      <g
        stroke="#5C0E1B"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M52 34L76 58M76 34L52 58" />
        <path d="M114 28L138 52M138 28L114 52" />
        <path d="M174 20L198 44M198 20L174 44" />
      </g>

      {/* Bottom row: Four O offensive linemen */}
      <g stroke="#5C0E1B" strokeWidth="4.8" fill="none">
        <circle cx="38" cy="130" r="14.5" />
        <circle cx="94" cy="122" r="14.5" />
        <circle cx="150" cy="116" r="14.5" />
        <circle cx="204" cy="110" r="14.5" />
      </g>

      {/* Sweeping curved pass/rush route arrow */}
      <path
        d="M214 148C256 124 268 74 242 18"
        stroke="#5C0E1B"
        strokeWidth="4.8"
        strokeLinecap="round"
      />
      <path
        d="M227 33L242 16L259 31"
        stroke="#5C0E1B"
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GameDayMegaphoneIllustration({
  className = '',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const coneGradId = `mega-cone-${uid}`;
  const bellGradId = `mega-bell-${uid}`;
  const insideBellGradId = `mega-inside-${uid}`;
  const shadowId = `mega-shadow-${uid}`;
  const contactShadowId = `mega-ground-${uid}`;

  return (
    <svg
      viewBox="0 0 400 290"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        {/* Studio cylindrical shading across painted ivory metal cone */}
        <linearGradient id={coneGradId} x1="18%" y1="6%" x2="32%" y2="96%">
          <stop offset="0%" stopColor="#FDF9F0" />
          <stop offset="28%" stopColor="#F5ECD9" />
          <stop offset="68%" stopColor="#DECBB0" />
          <stop offset="92%" stopColor="#B89F81" />
          <stop offset="100%" stopColor="#9C8367" />
        </linearGradient>

        <linearGradient id={bellGradId} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#851E2E" />
          <stop offset="48%" stopColor="#5C0E1B" />
          <stop offset="100%" stopColor="#32050D" />
        </linearGradient>

        <radialGradient id={insideBellGradId} cx="42%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#140205" />
          <stop offset="68%" stopColor="#370811" />
          <stop offset="100%" stopColor="#681827" />
        </radialGradient>

        <radialGradient id={contactShadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3C0A13" stopOpacity="0.34" />
          <stop offset="60%" stopColor="#3C0A13" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#3C0A13" stopOpacity="0" />
        </radialGradient>

        <filter id={shadowId} x="-15%" y="-15%" width="140%" height="145%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="11"
            floodColor="#3F0B14"
            floodOpacity="0.28"
          />
        </filter>
      </defs>

      {/* Hand-drawn cherry excitement rays on left */}
      <g stroke="#5C0E1B" strokeWidth="4.6" strokeLinecap="round">
        <line x1="28" y1="104" x2="66" y2="126" />
        <line x1="18" y1="150" x2="60" y2="156" />
        <line x1="36" y1="202" x2="72" y2="182" />
      </g>

      {/* Soft grounded studio shadow on blush oval */}
      <ellipse
        cx="212"
        cy="238"
        rx="128"
        ry="20"
        fill={`url(#${contactShadowId})`}
      />

      <g transform="rotate(-19 205 144)" filter={`url(#${shadowId})`}>
        {/* Ergonomic cherry handle under cone */}
        <path
          d="M164 176 L160 205 C160 211 164 215 170 214 L220 206 C226 205 230 200 228 193 L223 172"
          stroke="#5C0E1B"
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Megaphone conical body */}
        <path
          d="M88 130 L264 60 L272 220 L88 158 Z"
          fill={`url(#${coneGradId})`}
        />

        {/* Subtle glossy upper-cone highlight */}
        <path
          d="M96 135 L254 74"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />

        {/* Mouthpiece collar & lip */}
        <rect
          x="68"
          y="124"
          width="26"
          height="42"
          rx="10"
          fill={`url(#${bellGradId})`}
        />
        <rect x="61" y="128" width="13" height="34" rx="6" fill="#3B0710" />

        {/* GAME DAY typography aligned to cone */}
        <g fill="#5C0E1B" textAnchor="middle">
          <text
            x="184"
            y="134"
            fontFamily="var(--font-condensed)"
            fontWeight="700"
            fontSize="45"
            letterSpacing="0.02em"
          >
            GAME
          </text>
          <text
            x="187"
            y="177"
            fontFamily="var(--font-condensed)"
            fontWeight="700"
            fontSize="46"
            letterSpacing="0.02em"
          >
            DAY
          </text>
        </g>

        {/* Outer cherry bell lip & deep interior shadow */}
        <ellipse
          cx="272"
          cy="140"
          rx="28"
          ry="86"
          fill={`url(#${bellGradId})`}
        />
        <ellipse
          cx="277"
          cy="140"
          rx="21"
          ry="76"
          fill={`url(#${insideBellGradId})`}
        />
        <ellipse
          cx="272"
          cy="140"
          rx="25"
          ry="82"
          stroke="#A83E4F"
          strokeWidth="1.6"
          strokeOpacity="0.52"
          fill="none"
        />
      </g>
    </svg>
  );
}

export function TeamPennantIllustration({
  className = '',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const feltGradId = `pen-felt-${uid}`;
  const dowelGradId = `pen-dowel-${uid}`;
  const brassGradId = `pen-brass-${uid}`;
  const shadowId = `pen-shadow-${uid}`;
  const groundShadowId = `pen-ground-${uid}`;

  return (
    <svg
      viewBox="0 0 410 275"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={feltGradId} x1="0%" y1="0%" x2="95%" y2="85%">
          <stop offset="0%" stopColor="#7C1829" />
          <stop offset="42%" stopColor="#5C0E1B" />
          <stop offset="100%" stopColor="#37060E" />
        </linearGradient>

        <linearGradient id={dowelGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ECCB96" />
          <stop offset="45%" stopColor="#CA9754" />
          <stop offset="100%" stopColor="#825624" />
        </linearGradient>

        <radialGradient id={brassGradId} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FAE3B0" />
          <stop offset="52%" stopColor="#C99242" />
          <stop offset="100%" stopColor="#734C17" />
        </radialGradient>

        <radialGradient id={groundShadowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#262A19" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#262A19" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#262A19" stopOpacity="0" />
        </radialGradient>

        <filter id={shadowId} x="-15%" y="-15%" width="140%" height="145%">
          <feDropShadow
            dx="4"
            dy="14"
            stdDeviation="11"
            floodColor="#272B1A"
            floodOpacity="0.34"
          />
        </filter>
      </defs>

      {/* Cream accent rays above pennant */}
      <g stroke="#FAF6F0" strokeWidth="4.2" strokeLinecap="round">
        <line x1="274" y1="68" x2="294" y2="32" />
        <line x1="296" y1="80" x2="332" y2="54" />
        <line x1="308" y1="100" x2="348" y2="90" />
      </g>

      {/* Soft grounded shadow onto olive oval */}
      <ellipse
        cx="215"
        cy="238"
        rx="145"
        ry="18"
        fill={`url(#${groundShadowId})`}
      />

      <g transform="rotate(6 205 136)" filter={`url(#${shadowId})`}>
        {/* Triangular wool-felt pennant body */}
        <path
          d="M84 44 L368 134 L84 224 Z"
          fill={`url(#${feltGradId})`}
        />

        {/* Cream stitched felt trim inset */}
        <path
          d="M90 54 L348 134 L90 214 Z"
          stroke="#F6EEDF"
          strokeWidth="4.8"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Soft diagonal felt cloth wave */}
        <path
          d="M190 84 C208 122, 200 152, 184 184 L224 171 C238 140, 238 112, 222 94 Z"
          fill="#250308"
          fillOpacity="0.22"
        />

        {/* Cream felt spine & ties */}
        <rect x="70" y="42" width="18" height="184" rx="4" fill="#F5EBD8" />
        <path
          d="M70 58 L52 54 M70 208 L52 212"
          stroke="#F5EBD8"
          strokeWidth="3.8"
          strokeLinecap="round"
        />

        {/* Large original varsity lettering — zero pro/NFL marks */}
        <text
          x="166"
          y="148"
          textAnchor="middle"
          fill="#FAF4EC"
          fontFamily="var(--font-condensed)"
          fontWeight="700"
          fontSize="50"
          letterSpacing="0.03em"
        >
          32 TEAMS
        </text>
        <text
          x="166"
          y="173"
          textAnchor="middle"
          fill="#F6C8CF"
          fontFamily="var(--font-sans)"
          fontWeight="700"
          fontSize="11"
          letterSpacing="0.24em"
        >
          YOUR ERA
        </text>

        {/* Wooden dowel & brass finial cap */}
        <rect
          x="56"
          y="20"
          width="15"
          height="228"
          rx="7.5"
          fill={`url(#${dowelGradId})`}
        />
        <circle cx="63.5" cy="16" r="11.5" fill={`url(#${brassGradId})`} />
        <circle cx="63.5" cy="250" r="8.5" fill={`url(#${brassGradId})`} />
      </g>
    </svg>
  );
}
