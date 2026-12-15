interface IconProps {
  className?: string;
}

/**
 * Custom football-themed icons for the 4 Playbook circles in "Explore the Essentials"
 */
export function PlaysDiagramCircleIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      {/* Top row X's */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M9 10L13 14M13 10L9 14" />
        <path d="M18 10L22 14M22 10L18 14" />
        <path d="M27 10L31 14M31 10L27 14" />
      </g>
      {/* Middle O's and X */}
      <circle cx="11" cy="20" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="20" cy="20" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M27 18L31 22M31 18L27 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* Bottom O + Curved Route Arrow */}
      <circle cx="11" cy="29" r="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M17 29C22 29 25 26 26 21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M23.5 23L26 20.5L28.5 23"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HelmetCategoryIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18.5 7.5C11.8 7.5 7 12.6 7 19C7 23 9.1 26 12.2 27.6H20.5V20.8H26.5C27.4 20.1 28.2 18.8 28.2 16.9C28.2 11.4 24 7.5 18.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 20.8H29M20.5 24.4H28M15.4 19.6A1.5 1.5 0 1 0 15.4 19.7"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoalpostCategoryIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 7V19.5H26V7M18 19.5V29M12.5 29H23.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GameFlowLayersIcon({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 8L28 13.5L18 19L8 13.5L18 8Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8 18.5L18 24L28 18.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 23.5L18 29L28 23.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Choice icons for "Make the Call." buttons
 */
export function PassFootballIcon({ className = 'w-7 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 40 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 17C8 7 20 3 34 6C36 14 31 23 19 25C10 26 5 22 4 17Z"
        fill="#7E3520"
        stroke="#5C0E1B"
        strokeWidth="1.8"
      />
      <path
        d="M11 8.5C12.5 12.5 13 18.5 11.5 23.5M26.5 5.8C27.5 10.5 28 16 26.8 21.5"
        stroke="#FAF6F0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14.5 14.5L24.5 11.8M16.2 12.2L17.4 15.8M19.4 11.3L20.6 14.9M22.5 10.5L23.7 14"
        stroke="#FAF6F0"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RunnerIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="21" cy="7.5" r="2.7" stroke="#5C0E1B" strokeWidth="2.1" />
      <path
        d="M12 14.5L16.5 12L21.5 15L26.5 13.5M17.5 12.8L15.2 21L10 26.5M16.5 20.5L22.5 22.8L25 29"
        stroke="#5C0E1B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Detailed studio-shaded editorial SVG illustrations for "Wait... What Just Happened?"
 */
export function WhistleIllustration({ className = 'w-24 h-24' }: IconProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="whistle-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B0B13" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#3B0B13" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3B0B13" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="whistle-body" x1="28" y1="44" x2="108" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4EFEA" />
          <stop offset="28%" stopColor="#D3CBC5" />
          <stop offset="62%" stopColor="#8F857F" />
          <stop offset="100%" stopColor="#524843" />
        </linearGradient>
        <linearGradient id="whistle-top" x1="34" y1="36" x2="96" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#DFD8D3" />
          <stop offset="100%" stopColor="#9C928C" />
        </linearGradient>
        <linearGradient id="whistle-mouth" x1="40" y1="74" x2="66" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6DFDA" />
          <stop offset="55%" stopColor="#9D938D" />
          <stop offset="100%" stopColor="#433A36" />
        </linearGradient>
      </defs>

      <ellipse cx="72" cy="108" rx="44" ry="12" fill="url(#whistle-shadow)" />

      <circle cx="97" cy="34" r="9" stroke="#8B807A" strokeWidth="3.5" fill="none" />
      <circle
        cx="97"
        cy="34"
        r="9"
        stroke="#FAF6F0"
        strokeWidth="1.2"
        strokeDasharray="16 20"
        fill="none"
      />

      <g transform="rotate(-38 70 72)">
        <path
          d="M52 44C52 33 62 24 76 24C91 24 102 35 102 50C102 65 91 76 76 76H32C25 76 21 71 21 64V54C21 48 26 44 32 44H52Z"
          fill="url(#whistle-body)"
        />
        <path
          d="M55 46C55 36 64 28 76 28C88 28 97 37 97 49C97 56 93 62 87 66H34C29 66 26 63 26 58V54C26 50 29 46 34 46H55Z"
          fill="url(#whistle-top)"
          fillOpacity="0.72"
        />
        <path d="M21 54H45L36 74H27C23 74 21 70 21 64V54Z" fill="url(#whistle-mouth)" />
        <rect x="44" y="42" width="12" height="5.5" rx="2" fill="#2A201D" />
        <circle cx="77" cy="51" r="14" fill="#6F655F" />
        <circle cx="77" cy="51" r="11" fill="#C9C1BB" />
        <circle cx="77" cy="51" r="8" fill="#8E847E" />
        <path
          d="M69 44C72 41 78 41 82 44"
          stroke="#FAF6F0"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </g>
    </svg>
  );
}

export function PenaltyFlagIllustration({ className = 'w-24 h-24' }: IconProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="flag-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2E351A" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#2E351A" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#2E351A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flag-fabric-main" x1="32" y1="96" x2="108" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0BC1A" />
          <stop offset="48%" stopColor="#F9D43B" />
          <stop offset="100%" stopColor="#D3970A" />
        </linearGradient>
        <linearGradient id="flag-fabric-fold" x1="40" y1="68" x2="102" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C98A06" />
          <stop offset="55%" stopColor="#FBE165" />
          <stop offset="100%" stopColor="#B87A04" />
        </linearGradient>
      </defs>

      <ellipse cx="70" cy="108" rx="44" ry="11" fill="url(#flag-shadow)" />

      <path d="M52 101L34 119" stroke="#7A7068" strokeWidth="3.5" strokeLinecap="round" />

      <path
        d="M106 24C84 30 56 46 36 66C30 72 28 79 34 86C42 96 56 104 68 106C78 107 88 94 94 74C99 56 106 38 110 28C111 25 109 23 106 24Z"
        fill="url(#flag-fabric-main)"
      />
      <path
        d="M106 25C86 38 66 58 50 86C47 91 53 98 61 95C76 90 88 68 106 25Z"
        fill="url(#flag-fabric-fold)"
        fillOpacity="0.68"
      />
      <path
        d="M42 75C58 61 78 44 103 28"
        stroke="#FFF2A8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      <circle cx="108" cy="24" r="6" fill="#2A1C16" />
      <circle cx="106.5" cy="22.5" r="2" fill="#5A4B44" />
    </svg>
  );
}

export function DownMarkerIllustration({ className = 'w-24 h-24' }: IconProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="marker-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B0B13" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3B0B13" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="orange-disc" x1="34" y1="24" x2="96" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7A2F" />
          <stop offset="60%" stopColor="#EA5514" />
          <stop offset="100%" stopColor="#B83B08" />
        </linearGradient>
      </defs>

      <ellipse cx="70" cy="116" rx="34" ry="8" fill="url(#marker-shadow)" />

      <rect x="59" y="76" width="8.5" height="44" rx="4" fill="#241614" />
      <rect x="74" y="76" width="8.5" height="44" rx="4" fill="#180D0B" />
      <rect x="61" y="78" width="2.2" height="38" rx="1" fill="#4A3834" />

      <circle cx="70" cy="56" r="35" fill="url(#orange-disc)" />
      <circle cx="70" cy="56" r="33" stroke="#FF9B63" strokeWidth="1.5" strokeOpacity="0.55" />
      <circle cx="70" cy="56" r="20" fill="#1C100E" />
      <circle cx="70" cy="56" r="9.5" fill="#EA5514" />
    </svg>
  );
}
