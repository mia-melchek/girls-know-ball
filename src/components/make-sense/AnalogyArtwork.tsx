export type MakeSenseConceptId =
  | 'nfl-draft'
  | 'salary-cap'
  | 'trades'
  | 'play-action'
  | 'zone-defense'
  | 'fourth-down';

export function ConceptMiniIcon({
  id,
  className = 'w-6 h-6',
}: {
  id: MakeSenseConceptId;
  className?: string;
}) {
  if (id === 'nfl-draft') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M5 10L14 5.5L23 10V19.5L14 24L5 19.5V10Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M5 10L14 14.5L23 10M14 14.5V24"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'salary-cap') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <ellipse cx="11.5" cy="9" rx="6" ry="2.6" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M5.5 9V13.5C5.5 14.9 8.2 16.1 11.5 16.1C14.8 16.1 17.5 14.9 17.5 13.5V9"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M5.5 13.5V18C5.5 19.4 8.2 20.6 11.5 20.6C14.8 20.6 17.5 19.4 17.5 18V13.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="19" cy="18.5" r="4.5" fill="#FFFDF9" stroke="currentColor" strokeWidth="1.7" />
        <path d="M19 16.5V20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'trades') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M7 10.5H20.5M17.5 7.5L20.5 10.5L17.5 13.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 17.5H7.5M10.5 14.5L7.5 17.5L10.5 20.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'play-action') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M7 7L10.5 10.5M10.5 7L7 10.5" />
          <path d="M17.5 7L21 10.5M21 7L17.5 10.5" />
        </g>
        <circle cx="9" cy="19.5" r="2.3" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="19" cy="19.5" r="2.3" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M11.5 19.5C14 17 15.5 15 16.2 12"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'zone-defense') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path d="M14 5.5L23 10.2L14 15L5 10.2L14 5.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M5 14.3L14 19L23 14.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 18.4L14 23.1L23 18.4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M8 5.5V22.5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
      <path
        d="M8 6.5H20L17.2 11L20 15.5H8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AnalogyArtwork({ id }: { id: MakeSenseConceptId }) {
  if (id === 'nfl-draft') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
        {/* Soft Blush Pink Organic Blob */}
        <path
          d="M168 22C242 14 298 62 296 134C294 206 232 246 154 244C76 242 20 198 22 130C24 62 94 30 168 22Z"
          fill="#FAD6DC"
        />

        {/* Soft Surface Shadow */}
        <ellipse cx="164" cy="222" rx="108" ry="12" fill="#5C0E1B" fillOpacity="0.12" />

        {/* Warm Cream Lampshade Poking Out Top-Right */}
        <path d="M188 90V116" stroke="#8C6239" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M166 40H210L226 92H150L166 40Z"
          fill="#F4E6C8"
          stroke="#D7C39D"
          strokeWidth="2"
        />
        <ellipse cx="188" cy="40" rx="22" ry="4.5" fill="#E6D2AC" />

        {/* Potted Pothos Plant in Back-Left of Box */}
        <path
          d="M118 112C110 86 90 76 74 80C82 96 98 106 118 112Z"
          fill="#4A6F3B"
        />
        <path
          d="M132 108C132 76 118 54 104 46C106 72 116 94 132 108Z"
          fill="#5B8548"
        />
        <path
          d="M142 110C152 80 166 64 182 64C172 84 158 100 142 110Z"
          fill="#3E6131"
        />
        <path
          d="M114 114C94 114 78 134 74 166C72 182 64 198 56 208"
          stroke="#496D39"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="75" cy="146" rx="11" ry="7" transform="rotate(-24 75 146)" fill="#588046" />
        <ellipse cx="67" cy="178" rx="12" ry="7" transform="rotate(-14 67 178)" fill="#4B703B" />
        <ellipse cx="58" cy="204" rx="10" ry="6" transform="rotate(12 58 204)" fill="#628C4F" />

        {/* Kraft Moving Box */}
        <path d="M100 114H224V212H100V114Z" fill="#C9986B" />
        <path d="M100 114L84 134H100V114Z" fill="#B17F53" />
        <path d="M224 114L240 132H224V114Z" fill="#DCA97B" />
        <rect x="100" y="114" width="124" height="8" fill="#A67449" fillOpacity="0.45" />

        {/* Blush Pink Sticky Note: NEW ROOMMATE? */}
        <g transform="rotate(-4 168 168)">
          <rect
            x="130"
            y="138"
            width="78"
            height="58"
            rx="4"
            fill="#F9D5DA"
            stroke="#DFACB4"
            strokeWidth="1.2"
          />
          <text
            x="169"
            y="157"
            textAnchor="middle"
            fill="#5C0E1B"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="DM Sans, sans-serif"
          >
            NEW
          </text>
          <text
            x="169"
            y="171"
            textAnchor="middle"
            fill="#5C0E1B"
            fontSize="9.8"
            fontWeight="800"
            fontFamily="DM Sans, sans-serif"
          >
            ROOMMATE?
          </text>
          <path
            d="M169 187C169 187 162 182 162 178.5C162 176.5 163.8 175.2 165.6 175.2C167 175.2 168.2 176.1 169 177.2C169.8 176.1 171 175.2 172.4 175.2C174.2 175.2 176 176.5 176 178.5C176 182 169 187 169 187Z"
            stroke="#5C0E1B"
            strokeWidth="1.6"
            fill="none"
          />
        </g>

        {/* Stacked Books Front-Left */}
        <rect x="64" y="198" width="66" height="12" rx="3" fill="#B54958" />
        <rect x="68" y="186" width="62" height="12" rx="3" fill="#E39CA6" />
        <rect x="74" y="175" width="54" height="11" rx="3" fill="#F2E4D2" />

        {/* Blush Baseball Cap Front-Right */}
        <path
          d="M196 206C196 190 210 180 226 180C240 180 252 190 252 206H196Z"
          fill="#DF8E98"
        />
        <path
          d="M196 206C184 207 174 211 176 216C182 219 204 218 220 214Z"
          fill="#C97782"
        />
      </svg>
    );
  }

  if (id === 'salary-cap') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
        <path
          d="M164 24C244 16 298 66 294 136C290 206 232 246 154 242C76 238 22 194 24 128C26 62 84 32 164 24Z"
          fill="#F8E8A6"
        />
        <ellipse cx="160" cy="218" rx="96" ry="11" fill="#5C0E1B" fillOpacity="0.12" />

        {/* Budget Ledger Card */}
        <rect
          x="74"
          y="62"
          width="138"
          height="146"
          rx="12"
          fill="#FFFDF9"
          stroke="#5C0E1B"
          strokeOpacity="0.22"
          strokeWidth="2"
        />
        <rect x="92" y="82" width="64" height="8" rx="4" fill="#5C0E1B" />
        <rect x="92" y="106" width="102" height="10" rx="5" fill="#FAD6DC" />
        <rect x="92" y="106" width="68" height="10" rx="5" fill="#5C0E1B" />
        <rect x="92" y="128" width="102" height="10" rx="5" fill="#FAD6DC" />
        <rect x="92" y="128" width="46" height="10" rx="5" fill="#7D864F" />
        <rect x="92" y="150" width="102" height="10" rx="5" fill="#FAD6DC" />
        <rect x="92" y="150" width="84" height="10" rx="5" fill="#C97782" />
        <line x1="92" y1="176" x2="194" y2="176" stroke="#5C0E1B" strokeOpacity="0.2" strokeWidth="1.5" />
        <text x="92" y="195" fill="#5C0E1B" fontSize="11" fontWeight="800">
          CAP CEILING
        </text>

        {/* Stacked Coins */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(198, ${188 - i * 13})`}>
            <ellipse cx="26" cy="8" rx="26" ry="9" fill="#C89328" />
            <ellipse cx="26" cy="4" rx="26" ry="9" fill="#F2C85B" stroke="#B6801C" strokeWidth="1.2" />
          </g>
        ))}
        <circle cx="224" cy="128" r="14" fill="#5C0E1B" />
        <text x="224" y="133" textAnchor="middle" fill="#FAF6F0" fontSize="13" fontWeight="800">
          $
        </text>
      </svg>
    );
  }

  if (id === 'trades') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
        <path
          d="M160 22C236 16 296 64 294 134C292 204 230 244 156 242C82 240 24 196 26 128C28 60 84 28 160 22Z"
          fill="#FAD6DC"
        />
        {/* Left Team Tag */}
        <g transform="rotate(-7 104 126)">
          <rect x="58" y="76" width="90" height="114" rx="14" fill="#5C0E1B" />
          <text x="103" y="128" textAnchor="middle" fill="#FAF6F0" fontSize="22" fontWeight="800" fontStyle="italic">
            PICK
          </text>
          <text x="103" y="150" textAnchor="middle" fill="#F8E8A6" fontSize="12" fontWeight="700">
            ROUND 1
          </text>
        </g>

        {/* Right Player Card */}
        <g transform="rotate(6 218 134)">
          <rect x="172" y="76" width="92" height="114" rx="14" fill="#FFFDF9" stroke="#5C0E1B" strokeWidth="2.5" />
          <circle cx="218" cy="116" r="18" fill="#F8E8A6" stroke="#5C0E1B" strokeWidth="2" />
          <text x="218" y="121" textAnchor="middle" fill="#5C0E1B" fontSize="12" fontWeight="800">
            STAR
          </text>
          <rect x="192" y="146" width="52" height="7" rx="3.5" fill="#5C0E1B" fillOpacity="0.2" />
          <rect x="200" y="160" width="36" height="7" rx="3.5" fill="#5C0E1B" fillOpacity="0.15" />
        </g>

        {/* Swap Arrows */}
        <path d="M126 54C152 38 182 38 206 54" stroke="#5C0E1B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M196 54L209 55L204 42" stroke="#5C0E1B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M196 210C170 226 140 226 116 210" stroke="#5C0E1B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M126 210L113 209L118 222" stroke="#5C0E1B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === 'play-action') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
        <path
          d="M164 22C240 16 296 64 294 136C292 208 228 244 154 242C80 240 24 196 24 128C24 60 88 28 164 22Z"
          fill="#DDE0CB"
        />
        <rect x="46" y="54" width="228" height="152" rx="18" fill="#556134" stroke="#FFFDF9" strokeWidth="3.5" />
        <line x1="48" y1="126" x2="272" y2="126" stroke="#FAF6F0" strokeOpacity="0.35" strokeDasharray="5 5" strokeWidth="1.5" />
        {/* Defenders stepping forward toward fake */}
        {[114, 160, 206].map((x) => (
          <g key={x} stroke="#F6C8CF" strokeWidth="2.8" strokeLinecap="round">
            <line x1={x - 6} y1="98" x2={x + 6} y2="110" />
            <line x1={x + 6} y1="98" x2={x - 6} y2="110" />
          </g>
        ))}
        {/* QB & WR */}
        <circle cx="146" cy="164" r="8" stroke="#FAF6F0" strokeWidth="2.8" />
        <circle cx="238" cy="146" r="8" stroke="#F8E8A6" strokeWidth="2.8" />
        {/* Dashed fake run + solid deep pass */}
        <path d="M146 154C138 138 122 130 108 130" stroke="#F8E8A6" strokeWidth="2.8" strokeDasharray="4 4" strokeLinecap="round" />
        <path d="M238 136C240 102 224 80 186 72" stroke="#F6C8CF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M196 65L183 71L192 82" stroke="#F6C8CF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === 'zone-defense') {
    return (
      <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
        <path
          d="M164 24C240 16 296 66 294 136C292 206 230 244 154 242C78 240 22 196 24 128C26 60 88 32 164 24Z"
          fill="#FAD6DC"
        />
        <rect x="46" y="54" width="228" height="152" rx="18" fill="#556134" stroke="#FFFDF9" strokeWidth="3.5" />
        {/* Three Shaded Zone Coverage Bubbles */}
        <ellipse cx="96" cy="98" rx="34" ry="26" fill="#F8E8A6" fillOpacity="0.28" stroke="#F8E8A6" strokeWidth="1.8" strokeDasharray="4 3" />
        <ellipse cx="160" cy="92" rx="36" ry="26" fill="#F8E8A6" fillOpacity="0.28" stroke="#F8E8A6" strokeWidth="1.8" strokeDasharray="4 3" />
        <ellipse cx="224" cy="98" rx="34" ry="26" fill="#F8E8A6" fillOpacity="0.28" stroke="#F8E8A6" strokeWidth="1.8" strokeDasharray="4 3" />
        {/* Defenders anchored inside zones */}
        {[96, 160, 224].map((x, idx) => (
          <g key={x} stroke="#FAF6F0" strokeWidth="3" strokeLinecap="round">
            <line x1={x - 6} y1={idx === 1 ? 86 : 92} x2={x + 6} y2={idx === 1 ? 98 : 104} />
            <line x1={x + 6} y1={idx === 1 ? 86 : 92} x2={x - 6} y2={idx === 1 ? 98 : 104} />
          </g>
        ))}
        <circle cx="160" cy="170" r="8.5" stroke="#FAF6F0" strokeWidth="2.8" />
        <text x="160" y="192" textAnchor="middle" fill="#FAF6F0" fontSize="10" fontWeight="700" letterSpacing="0.08em">
          PROTECT THE ZONE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[300px] h-auto" aria-hidden="true">
      <path
        d="M164 24C242 16 296 64 294 136C292 208 232 246 154 242C76 238 22 194 24 128C26 62 86 32 164 24Z"
        fill="#F8E8A6"
      />
      {/* Goalposts */}
      <path
        d="M196 206V146M156 68V146H236V68"
        stroke="#E5B822"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sideline 4th-Down Chain Bullseye */}
      <rect x="88" y="138" width="12" height="72" rx="5" fill="#241614" />
      <circle cx="94" cy="116" r="36" fill="#EA5514" />
      <circle cx="94" cy="116" r="20" fill="#1C100E" />
      <text x="94" y="121" textAnchor="middle" fill="#FAF6F0" fontSize="13" fontWeight="800">
        4TH
      </text>
    </svg>
  );
}
