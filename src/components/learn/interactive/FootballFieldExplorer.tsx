import { useId, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

export type FieldZoneId = 'endzone' | 'own' | 'midfield' | 'redzone' | 'goalposts';

interface ZoneDetail {
  id: FieldZoneId;
  label: string;
  shortTag: string;
  headline: string;
  explanation: string;
}

const ZONES: ZoneDetail[] = [
  {
    id: 'endzone',
    label: 'End Zones',
    shortTag: '10 yds each',
    headline: '10-yard scoring zones at both ends',
    explanation:
      'Carry the ball or catch a pass cleanly inside the opponent’s end zone for a 6-point touchdown.',
  },
  {
    id: 'own',
    label: 'Own Territory',
    shortTag: '1–49 yd lines',
    headline: 'Deep in your own half',
    explanation:
      'Yard numbers climb from 10 to 50. Starting on "your own 25" means 75 yards remain to score.',
  },
  {
    id: 'midfield',
    label: 'Midfield (50)',
    shortTag: 'Center line',
    headline: 'The 50-yard halfway mark',
    explanation:
      'Crossing midfield flips the math: yard numbers count back down toward the opponent’s end zone.',
  },
  {
    id: 'redzone',
    label: 'Red Zone',
    shortTag: 'Final 20 yds',
    headline: 'Inside the opponent’s 20-yard line',
    explanation:
      'The final 20 yards before the goal line—space shrinks, defenders crowd up, and scoring odds jump.',
  },
  {
    id: 'goalposts',
    label: 'Goalposts',
    shortTag: '10 ft crossbar',
    headline: 'The yellow uprights',
    explanation:
      'Kickers boot the ball over the crossbar and between these posts for 3-point field goals and 1-point PATs.',
  },
];

function ZoneButtonIcon({ id, active }: { id: FieldZoneId; active: boolean }) {
  const stroke = active ? '#F7F1E8' : '#6B1E2E';
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
      {id === 'endzone' && (
        <>
          <rect x="3" y="4" width="14" height="12" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <path d="M7 4V16M13 4V16" stroke={stroke} strokeWidth="1.4" />
        </>
      )}
      {id === 'own' && (
        <>
          <rect x="2.5" y="5" width="15" height="10" rx="1.5" stroke={stroke} strokeWidth="1.5" />
          <path d="M6.5 8V12M10 8V12M13.5 8V12" stroke={stroke} strokeWidth="1.4" />
        </>
      )}
      {id === 'midfield' && (
        <>
          <circle cx="10" cy="10" r="6.5" stroke={stroke} strokeWidth="1.5" />
          <text x="10" y="12.5" textAnchor="middle" fill={stroke} fontSize="6.5" fontWeight="700">
            50
          </text>
        </>
      )}
      {id === 'redzone' && (
        <path d="M5 16V4M5 4.5H14.5L12.5 8L14.5 11.5H5" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
      )}
      {id === 'goalposts' && (
        <path d="M5 4.5V11H15V4.5M10 11V16.5M7.5 16.5H12.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function ZoneContextIllustration({ id }: { id: FieldZoneId }) {
  return (
    <div className="w-full sm:w-44 h-24 rounded-xl overflow-hidden shrink-0 shadow-[0_8px_18px_-6px_rgba(41,33,31,0.28)] relative bg-[#355B34]">
      <svg viewBox="0 0 180 96" className="w-full h-full block" aria-hidden="true">
        <defs>
          <linearGradient id={`ctx-sky-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B536E" />
            <stop offset="68%" stopColor="#7C98B3" />
            <stop offset="100%" stopColor="#D7C3AE" />
          </linearGradient>
          <linearGradient id={`ctx-turf-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#467346" />
            <stop offset="100%" stopColor="#2D4D2E" />
          </linearGradient>
        </defs>

        {id === 'goalposts' && (
          <>
            <rect width="180" height="66" fill={`url(#ctx-sky-${id})`} />
            <rect y="66" width="180" height="30" fill={`url(#ctx-turf-${id})`} />
            <ellipse cx="48" cy="24" rx="22" ry="7" fill="#F7F1E8" fillOpacity="0.35" />
            <ellipse cx="138" cy="30" rx="26" ry="8" fill="#F7F1E8" fillOpacity="0.3" />
            <path d="M90 88V58M62 58H118M62 58V14M118 58V14" stroke="#FACC15" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {id === 'endzone' && (
          <>
            <rect width="180" height="96" fill={`url(#ctx-turf-${id})`} />
            <rect x="108" y="0" width="72" height="96" fill="#6B1E2E" />
            <line x1="108" y1="0" x2="108" y2="96" stroke="#FACC15" strokeWidth="3.5" />
            <rect x="104" y="72" width="8" height="16" rx="1" fill="#F97316" />
            <ellipse cx="96" cy="54" rx="14" ry="8.5" fill="#7C3F28" stroke="#F7F1E8" strokeWidth="1.2" />
            <path d="M90 54H102M93 51.5V56.5M96 51.5V56.5M99 51.5V56.5" stroke="#F7F1E8" strokeWidth="1.2" />
          </>
        )}

        {id === 'own' && (
          <>
            <rect width="180" height="96" fill={`url(#ctx-turf-${id})`} />
            <line x1="36" y1="0" x2="36" y2="96" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="90" y1="0" x2="90" y2="96" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="144" y1="0" x2="144" y2="96" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="2" />
            <text x="63" y="56" textAnchor="middle" fill="#F7F1E8" fontSize="22" fontWeight="700" fontFamily="serif" fontStyle="italic">
              25
            </text>
            <path d="M88 52H152" stroke="#FACC15" strokeWidth="2.8" strokeDasharray="4 3" />
            <polygon points="158,52 148,47 148,57" fill="#FACC15" />
          </>
        )}

        {id === 'midfield' && (
          <>
            <rect width="180" height="96" fill={`url(#ctx-turf-${id})`} />
            <line x1="90" y1="0" x2="90" y2="96" stroke="#FACC15" strokeWidth="2.8" />
            <circle cx="90" cy="48" r="26" fill="#6B1E2E" stroke="#FACC15" strokeWidth="2.4" />
            <text x="90" y="55" textAnchor="middle" fill="#F7F1E8" fontSize="22" fontWeight="700" fontFamily="serif" fontStyle="italic">
              50
            </text>
          </>
        )}

        {id === 'redzone' && (
          <>
            <rect width="180" height="96" fill={`url(#ctx-turf-${id})`} />
            <rect x="44" y="0" width="96" height="96" fill="#FACC15" fillOpacity="0.22" />
            <rect x="140" y="0" width="40" height="96" fill="#6B1E2E" />
            <line x1="44" y1="0" x2="44" y2="96" stroke="#FACC15" strokeDasharray="4 3" strokeWidth="2.4" />
            <line x1="140" y1="0" x2="140" y2="96" stroke="#F7F1E8" strokeWidth="3" />
            <text x="92" y="54" textAnchor="middle" fill="#FACC15" fontSize="14" fontWeight="800" letterSpacing="1">
              20 YDS
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

interface FootballFieldExplorerProps {
  initialZone?: FieldZoneId;
}

export function FootballFieldExplorer({ initialZone = 'endzone' }: FootballFieldExplorerProps) {
  const [activeZone, setActiveZone] = useState<FieldZoneId>(initialZone);
  const uid = useId().replace(/:/g, '');
  const current = ZONES.find((z) => z.id === activeZone) ?? ZONES[0];

  return (
    <div className="space-y-5">
      {/* Dimensional Stadium Field Centerpiece */}
      <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_44px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg
          viewBox="0 0 780 250"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Interactive regulation NFL football field showing two 10-yard end zones, 100 yards of playable field, midfield, red zone, and goalposts"
        >
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={780} height={250} stripes={10} padX={90} padY={18} idPrefix={uid} />

          {/* Crisp White Sideline & Endline Frame */}
          <rect
            x="24"
            y="18"
            width="732"
            height="214"
            rx="4"
            fill="none"
            stroke="#F7F1E8"
            strokeOpacity="0.92"
            strokeWidth="2.5"
          />

          {/* Left End Zone (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect End Zones"
            aria-pressed={activeZone === 'endzone'}
            onClick={() => setActiveZone('endzone')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('endzone')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="24"
              y="18"
              width="66"
              height="214"
              fill={`url(#${uid}-ez)`}
              fillOpacity={activeZone === 'endzone' ? 1 : 0.78}
              stroke={activeZone === 'endzone' ? '#FACC15' : 'transparent'}
              strokeWidth={activeZone === 'endzone' ? 3.5 : 0}
              className="transition-all duration-200"
            />
            <text
              x="57"
              y="125"
              textAnchor="middle"
              fill={activeZone === 'endzone' ? '#FACC15' : '#F7F1E8'}
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="1.4"
              transform="rotate(-90 57 125)"
            >
              END ZONE · 10 YDS
            </text>
          </g>

          {/* Own Territory (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Own Territory"
            aria-pressed={activeZone === 'own'}
            onClick={() => setActiveZone('own')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('own')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="90"
              y="18"
              width="240"
              height="214"
              fill="#FACC15"
              fillOpacity={activeZone === 'own' ? 0.22 : 0}
              stroke={activeZone === 'own' ? '#FACC15' : 'transparent'}
              strokeWidth={activeZone === 'own' ? 3 : 0}
              className="transition-all duration-200"
            />
            <rect
              x="148"
              y="28"
              width="124"
              height="24"
              rx="12"
              fill={activeZone === 'own' ? '#FACC15' : '#231B19'}
              fillOpacity={activeZone === 'own' ? 0.96 : 0.72}
            />
            <text
              x="210"
              y="44"
              textAnchor="middle"
              fill={activeZone === 'own' ? '#231B19' : '#F7F1E8'}
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.8"
            >
              OWN TERRITORY
            </text>
          </g>

          {/* Red Zone (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Red Zone (Final 20 Yards)"
            aria-pressed={activeZone === 'redzone'}
            onClick={() => setActiveZone('redzone')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('redzone')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="570"
              y="18"
              width="120"
              height="214"
              fill={activeZone === 'redzone' ? '#EF4444' : '#C97C6B'}
              fillOpacity={activeZone === 'redzone' ? 0.36 : 0.16}
              stroke={activeZone === 'redzone' ? '#FACC15' : 'transparent'}
              strokeWidth={activeZone === 'redzone' ? 3.2 : 0}
              className="transition-all duration-200"
            />
            <rect
              x="576"
              y="28"
              width="108"
              height="24"
              rx="12"
              fill={activeZone === 'redzone' ? '#FACC15' : '#6B1E2E'}
              fillOpacity={0.96}
            />
            <text
              x="630"
              y="44"
              textAnchor="middle"
              fill={activeZone === 'redzone' ? '#231B19' : '#F7F1E8'}
              fontSize="9.5"
              fontWeight="800"
              letterSpacing="0.6"
            >
              RED ZONE (20 YDS)
            </text>
          </g>

          {/* Right End Zone (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Target End Zone"
            aria-pressed={activeZone === 'endzone'}
            onClick={() => setActiveZone('endzone')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('endzone')}
            className="cursor-pointer focus:outline-none"
          >
            <rect
              x="690"
              y="18"
              width="66"
              height="214"
              fill={`url(#${uid}-ez)`}
              fillOpacity={activeZone === 'endzone' ? 1 : 0.78}
              stroke={activeZone === 'endzone' ? '#FACC15' : 'transparent'}
              strokeWidth={activeZone === 'endzone' ? 3.5 : 0}
              className="transition-all duration-200"
            />
            <text
              x="723"
              y="125"
              textAnchor="middle"
              fill={activeZone === 'endzone' ? '#FACC15' : '#F7F1E8'}
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="1.4"
              transform="rotate(90 723 125)"
            >
              END ZONE · 10 YDS
            </text>
          </g>

          {/* Crisp White Yard Lines, Hash Marks & Numbers */}
          {[0, 10, 20, 30, 40, 50, 40, 30, 20, 10, 0].map((num, index) => {
            const x = 90 + index * 60;
            const isGoalLine = index === 0 || index === 10;
            const isMidfield = index === 5;
            return (
              <g key={`${index}-${num}`} className="pointer-events-none">
                <line
                  x1={x}
                  y1="18"
                  x2={x}
                  y2="232"
                  stroke={isMidfield && activeZone === 'midfield' ? '#FACC15' : '#F7F1E8'}
                  strokeOpacity={isGoalLine || isMidfield ? 0.95 : 0.5}
                  strokeWidth={isMidfield && activeZone === 'midfield' ? 3.2 : isGoalLine ? 2.4 : 1.3}
                />
                {!isGoalLine && (
                  <>
                    <line
                      x1={x - 30}
                      y1="18"
                      x2={x - 30}
                      y2="232"
                      stroke="#F7F1E8"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                    />
                    <line x1={x - 3} y1="102" x2={x + 3} y2="102" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="1.2" />
                    <line x1={x - 3} y1="148" x2={x + 3} y2="148" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="1.2" />
                    <text
                      x={x}
                      y="214"
                      textAnchor="middle"
                      fill="#F7F1E8"
                      fillOpacity={isMidfield ? 1 : 0.88}
                      fontSize="13"
                      fontWeight="700"
                    >
                      {num}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Midfield 50 Emblem (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Midfield 50-yard line"
            aria-pressed={activeZone === 'midfield'}
            onClick={() => setActiveZone('midfield')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('midfield')}
            className="cursor-pointer focus:outline-none"
            filter={activeZone === 'midfield' ? `url(#${uid}-glow)` : undefined}
          >
            <circle
              cx="390"
              cy="125"
              r="24"
              fill={activeZone === 'midfield' ? '#FACC15' : '#231B19'}
              fillOpacity={0.94}
              stroke="#F7F1E8"
              strokeWidth={activeZone === 'midfield' ? 3 : 1.8}
              className="transition-all duration-200"
            />
            <text
              x="390"
              y="130"
              textAnchor="middle"
              fill={activeZone === 'midfield' ? '#231B19' : '#F7F1E8'}
              fontSize="14"
              fontWeight="800"
            >
              50
            </text>
          </g>

          {/* Golden Brass Goalposts (Clickable) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect Goalposts"
            aria-pressed={activeZone === 'goalposts'}
            onClick={() => setActiveZone('goalposts')}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveZone('goalposts')}
            className="cursor-pointer focus:outline-none"
            filter={activeZone === 'goalposts' ? `url(#${uid}-glow)` : undefined}
          >
            <rect x="738" y="80" width="40" height="90" fill="transparent" />
            {activeZone === 'goalposts' && (
              <circle cx="758" cy="125" r="24" fill="#FACC15" fillOpacity="0.28" stroke="#FACC15" strokeWidth="1.5" />
            )}
            <path
              d="M744 125H758M758 94V156"
              stroke="#FACC15"
              strokeWidth={activeZone === 'goalposts' ? 5 : 4}
              strokeLinecap="round"
              className="transition-all duration-200"
            />
          </g>
        </svg>
      </div>

      {/* Tactile Zone Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="Field zones">
        {ZONES.map((zone) => {
          const isSelected = zone.id === activeZone;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setActiveZone(zone.id)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_10px_22px_-8px_rgba(107,30,46,0.58)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB] shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)]'
              }`}
            >
              <ZoneButtonIcon id={zone.id} active={isSelected} />
              <span>{zone.label}</span>
            </button>
          );
        })}
      </div>

      {/* Elevated Contextual Explanation Panel */}
      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_14px_30px_-14px_rgba(41,33,31,0.22)] flex flex-col sm:flex-row sm:items-center gap-5">
        <ZoneContextIllustration id={current.id} />

        <div className="flex-1 min-w-0">
          <h3 className="font-serif italic font-semibold text-2xl text-[#29211F] leading-tight">
            {current.headline}
          </h3>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[#29211F]/85 leading-relaxed">
            {current.explanation}
          </p>
        </div>

        <div className="sm:pl-5 sm:border-l border-[#29211F]/12 flex sm:flex-col items-center justify-center gap-1.5 shrink-0 text-[#6B1E2E]">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-center max-w-[84px] leading-tight">
            {current.shortTag}
          </span>
        </div>
      </div>
    </div>
  );
}
