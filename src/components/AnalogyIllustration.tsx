interface AnalogyIllustrationProps {
  analogyId: string;
}

export function AnalogyIllustration({ analogyId }: AnalogyIllustrationProps) {
  switch (analogyId) {
    case 'blitz':
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          <defs>
            <linearGradient id="cupA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAF6F0" />
              <stop offset="100%" stopColor="#E6D7C7" />
            </linearGradient>
            <linearGradient id="sleeve" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DECBB8" />
              <stop offset="100%" stopColor="#C8B19B" />
            </linearGradient>
          </defs>
          {/* Left Coffee Cup with X's & O's */}
          <g transform="translate(28 24)">
            <ellipse cx="48" cy="168" rx="40" ry="9" fill="#261816" fillOpacity="0.16" />
            <path d="M16 42L24 162C24 167 72 167 72 162L80 42Z" fill="url(#cupA)" />
            <path d="M18 76L22 132C22 136 74 136 74 132L78 76Z" fill="url(#sleeve)" />
            {/* Chalk X's & O's drawn on cup */}
            <g stroke="#5B1822" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <path d="M31 94L41 104M41 94L31 104" />
              <path d="M53 92L63 102M63 92L53 102" />
              <circle cx="48" cy="116" r="6" />
              <path d="M32 118C38 110 42 106 44 102" strokeDasharray="2.5 2.5" />
            </g>
            {/* Lid */}
            <path d="M10 34H86L82 44H14Z" fill="#FAF6F0" stroke="#D8C8B8" strokeWidth="1" />
            <path d="M15 24C15 19 20 17 48 17C76 17 81 19 81 24L84 34H12Z" fill="#FFFDF9" stroke="#DECFC0" strokeWidth="1" />
          </g>
          {/* Right Coffee Cup with Arrow Play */}
          <g transform="translate(124 16)">
            <ellipse cx="52" cy="178" rx="44" ry="10" fill="#261816" fillOpacity="0.18" />
            <path d="M18 44L27 170C27 176 77 176 77 170L86 44Z" fill="url(#cupA)" />
            <path d="M20 78L24 136C24 140 80 140 80 136L84 78Z" fill="#EFE5D7" />
            <g stroke="#261816" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <path d="M36 96L46 106M46 96L36 106" />
              <circle cx="62" cy="100" r="6" />
              <path d="M62 114L44 124" />
              <path d="M48 117L42 125L52 126" />
            </g>
            <path d="M12 36H92L88 46H16Z" fill="#FAF6F0" stroke="#D8C8B8" strokeWidth="1" />
            <path d="M17 26C17 21 22 19 52 19C82 19 87 21 87 26L90 36H14Z" fill="#FFFDF9" stroke="#DECFC0" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'play-action':
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          <ellipse cx="130" cy="186" rx="84" ry="12" fill="#261816" fillOpacity="0.15" />
          {/* Check presenter folder */}
          <rect x="44" y="34" width="128" height="148" rx="14" fill="#5B1822" transform="rotate(-6 108 108)" />
          <rect x="64" y="42" width="112" height="134" rx="8" fill="#FAF6F0" transform="rotate(3 120 109)" />
          <line x1="82" y1="74" x2="154" y2="74" stroke="#261816" strokeOpacity="0.2" strokeWidth="2" />
          <line x1="82" y1="96" x2="144" y2="96" stroke="#261816" strokeOpacity="0.2" strokeWidth="2" />
          <line x1="82" y1="118" x2="130" y2="118" stroke="#261816" strokeOpacity="0.2" strokeWidth="2" />
          {/* Gold card peeking out */}
          <rect x="128" y="92" width="88" height="56" rx="10" fill="#B85A3A" transform="rotate(10 172 120)" />
          <rect x="138" y="106" width="22" height="16" rx="3" fill="#E9DCCB" transform="rotate(10 149 114)" />
          {/* Play-action curved fake arrow */}
          <path d="M90 148C105 124 128 124 152 142" stroke="#5B1822" strokeWidth="2.5" strokeDasharray="4 4" fill="none" strokeLinecap="round" />
          <path d="M148 133L155 144L143 145" stroke="#5B1822" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'two-minute-drill':
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          <ellipse cx="130" cy="188" rx="76" ry="11" fill="#261816" fillOpacity="0.16" />
          {/* Carry-on Suitcase */}
          <path d="M104 28H140V52H104Z" fill="none" stroke="#5B1822" strokeWidth="5" strokeLinecap="round" />
          <rect x="74" y="52" width="96" height="126" rx="18" fill="#5B1822" />
          <rect x="88" y="68" width="68" height="94" rx="10" fill="#71222E" />
          <circle cx="90" cy="182" r="7" fill="#261816" />
          <circle cx="154" cy="182" r="7" fill="#261816" />
          {/* Gold Stopwatch Badge */}
          <circle cx="178" cy="134" r="38" fill="#FAF6F0" stroke="#261816" strokeWidth="3" />
          <rect x="172" y="88" width="12" height="8" rx="2" fill="#261816" />
          <text x="178" y="141" textAnchor="middle" fill="#5B1822" fontSize="18" fontWeight="700" fontFamily="DM Sans, sans-serif">
            2:00
          </text>
        </svg>
      );

    case 'tush-push-short-yardage':
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          {/* Yardage Chain & 1-Yard Line */}
          <rect x="30" y="64" width="200" height="92" rx="16" fill="#5A6240" />
          <line x1="168" y1="64" x2="168" y2="156" stroke="#FACC15" strokeWidth="5" />
          <line x1="126" y1="64" x2="126" y2="156" stroke="#FAF6F0" strokeOpacity="0.65" strokeWidth="3" />
          {/* Push Arrows */}
          <g stroke="#FAF6F0" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M62 90H150M140 81L152 90L140 99" />
            <path d="M54 110H156M146 101L158 110L146 119" />
            <path d="M62 130H150M140 121L152 130L140 139" />
          </g>
          {/* Football crossing plane */}
          <ellipse cx="168" cy="110" rx="16" ry="10" fill="#7D3B24" stroke="#FAF6F0" strokeWidth="1.5" />
        </svg>
      );

    case 'pass-interference':
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          <ellipse cx="130" cy="186" rx="70" ry="10" fill="#261816" fillOpacity="0.16" />
          {/* Referee Penalty Flag */}
          <path d="M126 52C112 78 96 122 86 156L164 166C154 128 144 82 136 52Z" fill="#EAB308" />
          <circle cx="131" cy="48" r="14" fill="#CA8A04" />
          {/* Receiver arc blocked */}
          <path d="M56 88C84 44 160 44 198 78" stroke="#5B1822" strokeWidth="3" strokeDasharray="5 5" fill="none" />
          <ellipse cx="198" cy="78" rx="13" ry="8" transform="rotate(24 198 78)" fill="#7D3B24" stroke="#FAF6F0" strokeWidth="1.2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 260 220" className="w-full h-full max-h-[210px]" aria-hidden="true">
          {/* Red Zone Yard Pylon */}
          <rect x="34" y="56" width="192" height="108" rx="16" fill="#5B1822" />
          <rect x="164" y="56" width="62" height="108" rx="16" fill="#5A6240" />
          <line x1="88" y1="56" x2="88" y2="164" stroke="#FAF6F0" strokeOpacity="0.45" strokeWidth="2.5" />
          <line x1="126" y1="56" x2="126" y2="164" stroke="#FAF6F0" strokeOpacity="0.45" strokeWidth="2.5" />
          <rect x="158" y="42" width="14" height="36" rx="3" fill="#EA580C" />
          <text x="108" y="122" textAnchor="middle" fill="#FAF6F0" fontSize="34" fontStyle="italic" fontFamily="Playfair Display, serif">
            20
          </text>
        </svg>
      );
  }
}
