import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

/* 1. Quarter Timeline Explorer (Lesson 1, Step 4) */
export function QuarterTimelineExplorer() {
  const segments = [
    { id: 'q1', label: 'Q1 · 15:00', title: 'First Quarter', detail: 'Opening kickoff sets possession. Each quarter runs 15 minutes on the game clock.' },
    { id: 'q2', label: 'Q2 · 15:00', title: 'Second Quarter', detail: 'Includes the Two-Minute Warning at 2:00. Teams use up to 3 first-half timeouts.' },
    { id: 'ht', label: 'Halftime', title: 'Halftime Break', detail: 'A 12–15 minute reset for adjustments. Timeouts reset to 3 for the second half.' },
    { id: 'q3', label: 'Q3 · 15:00', title: 'Third Quarter', detail: 'Whichever team kicked off to start the game receives the second-half kickoff.' },
    { id: 'q4', label: 'Q4 · 15:00', title: 'Fourth Quarter', detail: 'Final 15 minutes—clock management, two-minute drills, and comebacks happen here.' },
    { id: 'ot', label: 'Overtime', title: 'Overtime (If Tied)', detail: 'An extra 10-minute period (or playoff quarters) to settle a tied game.' },
  ];
  const [activeId, setActiveId] = useState('q1');
  const active = segments.find((s) => s.id === activeId) ?? segments[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5" role="group" aria-label="Game time segments">
        {segments.map((seg) => {
          const isSelected = seg.id === activeId;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setActiveId(seg.id)}
              aria-pressed={isSelected}
              className={`min-h-[48px] px-3 py-2.5 rounded-full text-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              <span className="block text-xs font-semibold tabular-nums">{seg.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div>
          <p className="font-serif italic font-semibold text-2xl text-[#29211F]">{active.title}</p>
          <p className="mt-1 text-sm sm:text-[15px] text-[#29211F]/80 leading-relaxed">{active.detail}</p>
        </div>
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1E2E] shrink-0">
          60 min regulation
        </span>
      </div>
    </div>
  );
}

/* 2. Scorebug Decoder (Lesson 3, Step 2) */
export function ScorebugDecoder() {
  const examples = [
    {
      id: '1st-10',
      bug: '1ST & 10',
      spot: 'OWN 25',
      downMeaning: 'First of 4 tries',
      yardsMeaning: '10 yards needed for a new set of downs',
      ballPct: 25,
      targetPct: 35,
    },
    {
      id: '2nd-6',
      bug: '2ND & 6',
      spot: 'OWN 29',
      downMeaning: 'Second try (already gained 4 yds)',
      yardsMeaning: '6 yards left to reach the yellow line',
      ballPct: 29,
      targetPct: 35,
    },
    {
      id: '3rd-2',
      bug: '3RD & 2',
      spot: 'OPP 44',
      downMeaning: 'Third try (crucial conversion down)',
      yardsMeaning: 'Only 2 yards left—expect a tight run or quick slant',
      ballPct: 56,
      targetPct: 58,
    },
    {
      id: '1st-goal',
      bug: '1ST & GOAL',
      spot: 'OPP 6',
      downMeaning: 'First try inside the 10-yard line',
      yardsMeaning: 'No 10-yard marker left—only the end zone resets anything',
      ballPct: 94,
      targetPct: 100,
    },
  ];
  const [selected, setSelected] = useState(examples[0]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scorebug examples">
        {examples.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => setSelected(ex)}
            aria-pressed={selected.id === ex.id}
            className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold tabular-nums cursor-pointer transition-all ${
              selected.id === ex.id
                ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
            }`}
          >
            {ex.bug}
          </button>
        ))}
      </div>

      {/* Broadcast Scorebug + Field Progress Visual */}
      <div className="rounded-2xl bg-[#29211F] text-[#F7F1E8] p-5 shadow-[0_18px_38px_-16px_rgba(41,33,31,0.45)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="px-3.5 py-1.5 rounded-lg bg-[#FACC15] text-[#231B19] text-sm font-extrabold tracking-wide tabular-nums">
            {selected.bug}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9DCCB] tabular-nums">
            Ball on {selected.spot}
          </span>
        </div>

        <div className="flex-1 max-w-xs">
          <div className="h-3 rounded-full bg-[#3E6B3F] relative overflow-hidden border border-[#F7F1E8]/25">
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#6B1E2E] transition-all duration-300"
              style={{ width: `${selected.ballPct}%` }}
            />
            <div
              className="absolute top-0 bottom-0 w-1.5 bg-[#FACC15] transition-all duration-300"
              style={{ left: `${Math.min(98, selected.targetPct)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B1E2E]">
            First Number
          </p>
          <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#29211F]">{selected.downMeaning}</p>
        </div>
        <div className="sm:border-l border-[#29211F]/12 sm:pl-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3E6B3F]">
            Second Number
          </p>
          <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#29211F]">{selected.yardsMeaning}</p>
        </div>
      </div>
    </div>
  );
}

/* 3. Formation Toggle (Lesson 5, Step 2) */
export function FormationToggleExplorer() {
  const [formation, setFormation] = useState<'under-center' | 'shotgun' | '11-personnel'>('shotgun');
  const uid = useId().replace(/:/g, '');

  const details = {
    'under-center': {
      title: 'Under Center',
      qbX: 294,
      rbX: 215,
      note: 'QB stands right behind the Center—ideal for quick handoffs and deceptive play-action fakes.',
    },
    shotgun: {
      title: 'Shotgun Formation',
      qbX: 222,
      rbX: 222,
      note: 'QB stands 5 yards back from the Center, gaining extra time and vision to read the defense before throwing.',
    },
    '11-personnel': {
      title: '11 Personnel (1 RB · 1 TE · 3 WR)',
      qbX: 222,
      rbX: 222,
      note: 'The NFL’s signature modern grouping: spreads 3 receivers wide while keeping a TE and RB to run or pass.',
    },
  }[formation];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Offensive formations">
        {(
          [
            ['under-center', 'Under Center'],
            ['shotgun', 'Shotgun'],
            ['11-personnel', '11 Personnel'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFormation(id)}
            aria-pressed={formation === id}
            className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
              formation === id
                ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Rich Green Turf Formation Field */}
      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg viewBox="0 0 560 190" className="w-full h-auto block select-none" role="img" aria-label={details.title}>
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={560} height={190} stripes={5} idPrefix={uid} />

          {/* Yard Lines */}
          {[120, 230, 340, 450].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="10"
              x2={x}
              y2="180"
              stroke="#F7F1E8"
              strokeOpacity={idx === 2 ? 0.9 : 0.3}
              strokeDasharray={idx === 2 ? '6 4' : undefined}
              strokeWidth={idx === 2 ? 2.2 : 1.2}
            />
          ))}
          <rect x="346" y="10" width="126" height="18" rx="9" fill="#231B19" fillOpacity="0.82" />
          <text x="409" y="22" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700" letterSpacing="0.8">
            LINE OF SCRIMMAGE
          </text>

          {/* O-Line */}
          {[58, 76, 94, 112, 130].map((y) => (
            <circle
              key={y}
              cx="320"
              cy={y}
              r="8.5"
              fill={`url(#${uid}-ivory-sphere)`}
              stroke="#29211F"
              strokeOpacity="0.3"
              filter={`url(#${uid}-shadow)`}
            />
          ))}

          {/* TE */}
          <g filter={`url(#${uid}-shadow)`}>
            <circle cx="318" cy="152" r="10.5" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
            <text x="318" y="155.5" textAnchor="middle" fill="#F7F1E8" fontSize="8" fontWeight="700">TE</text>
          </g>

          {/* WRs */}
          <g filter={`url(#${uid}-shadow)`}>
            <circle cx="310" cy="24" r="10.5" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
            <text x="310" y="27.5" textAnchor="middle" fill="#F7F1E8" fontSize="8" fontWeight="700">WR</text>
            <circle cx="305" cy="172" r="10.5" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
            <text x="305" y="175.5" textAnchor="middle" fill="#F7F1E8" fontSize="8" fontWeight="700">WR</text>
          </g>

          {/* 3rd WR Highlighted in Bright Gold for 11 Personnel */}
          {formation === '11-personnel' && (
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="288" cy="42" r="12" fill="#FACC15" stroke="#231B19" strokeWidth="2" />
              <text x="288" y="45.5" textAnchor="middle" fill="#231B19" fontSize="8" fontWeight="800">WR3</text>
            </g>
          )}

          {/* QB Highlighted with Gold Ring */}
          <g filter={`url(#${uid}-glow)`} className="transition-all duration-300">
            <circle
              cx={details.qbX}
              cy="94"
              r="13.5"
              fill={formation !== '11-personnel' ? '#FACC15' : '#6B1E2E'}
              stroke="#F7F1E8"
              strokeWidth="2"
            />
            <text
              x={details.qbX}
              y="97.5"
              textAnchor="middle"
              fill={formation !== '11-personnel' ? '#231B19' : '#F7F1E8'}
              fontSize="9"
              fontWeight="800"
            >
              QB
            </text>
          </g>

          {/* RB */}
          <g filter={`url(#${uid}-shadow)`} className="transition-all duration-300">
            <circle cx={details.rbX} cy="128" r="11" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
            <text x={details.rbX} y="131.5" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700">
              RB
            </text>
          </g>
        </svg>
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="font-serif italic font-semibold text-xl text-[#29211F]">{details.title}</p>
        <p className="mt-1 text-sm sm:text-[15px] text-[#29211F]/80">{details.note}</p>
      </div>
    </div>
  );
}

/* 4. Coverage Toggle (Lesson 6, Step 1) */
export function CoverageToggleExplorer() {
  const [coverage, setCoverage] = useState<'man' | 'zone'>('man');
  const uid = useId().replace(/:/g, '');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(['man', 'zone'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setCoverage(mode)}
            aria-pressed={coverage === mode}
            className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
              coverage === mode
                ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
            }`}
          >
            {mode === 'man' ? 'Man Coverage' : 'Zone Coverage'}
          </button>
        ))}
      </div>

      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg viewBox="0 0 600 190" className="w-full h-auto block select-none" role="img" aria-label={coverage === 'man' ? 'Man coverage diagram' : 'Zone coverage diagram'}>
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={600} height={190} stripes={6} idPrefix={uid} />

          {/* Yard lines */}
          {[150, 280, 410, 540].map((x) => (
            <line key={x} x1={x} y1="10" x2={x} y2="180" stroke="#F7F1E8" strokeOpacity="0.28" strokeWidth="1.2" />
          ))}

          {/* Receivers */}
          <g filter={`url(#${uid}-shadow)`}>
            <circle cx="150" cy="44" r="12" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.8" />
            <text x="150" y="47.5" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700">WR</text>
            <circle cx="150" cy="146" r="12" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.8" />
            <text x="150" y="149.5" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700">WR</text>
          </g>

          {coverage === 'man' ? (
            <g>
              <path d="M166 44H430" stroke="#F7F1E8" strokeWidth="2.2" strokeDasharray="5 4" markerEnd={`url(#${uid}-arrow-white)`} />
              <path d="M166 146H430" stroke="#F7F1E8" strokeWidth="2.2" strokeDasharray="5 4" markerEnd={`url(#${uid}-arrow-white)`} />
              <path d="M236 44H430" stroke="#FACC15" strokeWidth="3" markerEnd={`url(#${uid}-arrow-gold)`} />
              <path d="M236 146H430" stroke="#FACC15" strokeWidth="3" markerEnd={`url(#${uid}-arrow-gold)`} />

              <g filter={`url(#${uid}-glow)`}>
                <rect x="206" y="31" width="26" height="26" rx="6" fill="#231B19" stroke="#FACC15" strokeWidth="2.2" />
                <text x="219" y="47.5" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="800">CB</text>
                <rect x="206" y="133" width="26" height="26" rx="6" fill="#231B19" stroke="#FACC15" strokeWidth="2.2" />
                <text x="219" y="149.5" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="800">CB</text>
              </g>

              <rect x="196" y="83" width="290" height="24" rx="12" fill="#231B19" fillOpacity="0.86" />
              <text x="341" y="99" textAnchor="middle" fill="#FACC15" fontSize="10.5" fontWeight="700">
                Defenders shadow one receiver everywhere
              </text>
            </g>
          ) : (
            <g>
              <ellipse cx="430" cy="52" rx="120" ry="36" fill="#FACC15" fillOpacity="0.24" stroke="#FACC15" strokeWidth="2.4" strokeDasharray="5 3" />
              <ellipse cx="430" cy="138" rx="120" ry="36" fill="#FACC15" fillOpacity="0.24" stroke="#FACC15" strokeWidth="2.4" strokeDasharray="5 3" />

              <g filter={`url(#${uid}-glow)`}>
                <rect x="417" y="39" width="26" height="26" rx="6" fill="#231B19" stroke="#FACC15" strokeWidth="2.2" />
                <text x="430" y="55.5" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="800">DB</text>
                <rect x="417" y="125" width="26" height="26" rx="6" fill="#231B19" stroke="#FACC15" strokeWidth="2.2" />
                <text x="430" y="141.5" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="800">DB</text>
              </g>

              <rect x="150" y="83" width="248" height="24" rx="12" fill="#231B19" fillOpacity="0.86" />
              <text x="274" y="99" textAnchor="middle" fill="#FACC15" fontSize="10.5" fontWeight="700">
                Defenders guard areas of turf
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="text-sm sm:text-[15px] text-[#29211F]/85">
          {coverage === 'man'
            ? 'Man coverage stays tight on receivers step-for-step, relying on individual speed.'
            : 'Zone coverage protects deep space and lets defenders watch the quarterback’s eyes.'}
        </p>
      </div>
    </div>
  );
}

/* 5. Tackle vs. Sack Explorer (Lesson 6, Step 2) */
export function TackleVsSackExplorer() {
  const [spot, setSpot] = useState<'sack' | 'tackle'>('sack');
  const uid = useId().replace(/:/g, '');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSpot('sack')}
          aria-pressed={spot === 'sack'}
          className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            spot === 'sack'
              ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Behind the Line (Sack)
        </button>
        <button
          type="button"
          onClick={() => setSpot('tackle')}
          aria-pressed={spot === 'tackle'}
          className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            spot === 'tackle'
              ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Past the Line (Tackle)
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg viewBox="0 0 600 155" className="w-full h-auto block select-none" role="img" aria-label={spot === 'sack' ? 'Sack behind line of scrimmage' : 'Tackle past line of scrimmage'}>
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={600} height={155} stripes={6} idPrefix={uid} />

          {/* Highlighted side of line */}
          {spot === 'sack' ? (
            <rect x="24" y="16" width="276" height="114" fill="#EF4444" fillOpacity="0.28" stroke="#FACC15" strokeWidth="2.5" />
          ) : (
            <rect x="300" y="16" width="276" height="114" fill="#FACC15" fillOpacity="0.24" stroke="#FACC15" strokeWidth="2.5" />
          )}

          <line x1="300" y1="12" x2="300" y2="132" stroke="#F7F1E8" strokeWidth="2.8" />
          <rect x="234" y="133" width="132" height="18" rx="9" fill="#231B19" fillOpacity="0.88" />
          <text x="300" y="145" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="700">LINE OF SCRIMMAGE</text>

          {spot === 'sack' ? (
            <g>
              <g filter={`url(#${uid}-glow)`}>
                <circle cx="178" cy="76" r="16" fill="#FACC15" stroke="#231B19" strokeWidth="2.2" />
                <text x="178" y="80" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">QB</text>
              </g>
              <rect x="96" y="28" width="164" height="22" rx="11" fill="#6B1E2E" />
              <text x="178" y="43" textAnchor="middle" fill="#F7F1E8" fontSize="10.5" fontWeight="800">SACK (-7 YDS)</text>
            </g>
          ) : (
            <g>
              <g filter={`url(#${uid}-glow)`}>
                <circle cx="422" cy="76" r="16" fill="#FACC15" stroke="#231B19" strokeWidth="2.2" />
                <text x="422" y="80" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">RB</text>
              </g>
              <rect x="340" y="28" width="164" height="22" rx="11" fill="#231B19" />
              <text x="422" y="43" textAnchor="middle" fill="#FACC15" fontSize="10.5" fontWeight="800">TACKLE (+5 YDS)</text>
            </g>
          )}
        </svg>
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="text-sm sm:text-[15px] text-[#29211F]/85">
          {spot === 'sack'
            ? 'Dropping the quarterback behind the line before a pass leaves their hand is a sack—losing both a down and yards.'
            : 'Stopping a runner or receiver past the line of scrimmage is a regular tackle; the offense keeps the yards gained.'}
        </p>
      </div>
    </div>
  );
}

/* 6. Turnover Spotter (Lesson 6, Step 3) */
export function TurnoverSpotterExplorer() {
  const [kind, setKind] = useState<'interception' | 'fumble'>('interception');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setKind('interception')}
          aria-pressed={kind === 'interception'}
          className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            kind === 'interception'
              ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Interception (Mid-Air)
        </button>
        <button
          type="button"
          onClick={() => setKind('fumble')}
          aria-pressed={kind === 'fumble'}
          className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            kind === 'fumble'
              ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Fumble (Ball Dropped)
        </button>
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 sm:p-6 shadow-[0_14px_30px_-14px_rgba(41,33,31,0.22)]">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1E2E]">
          {kind === 'interception' ? 'Caught Before Hitting the Turf' : 'Lost After Possession'}
        </p>
        <p className="mt-1.5 font-serif italic font-semibold text-2xl text-[#29211F]">
          {kind === 'interception'
            ? 'Defender steals the pass out of the air'
            : 'Carrier loses control of a live ball'}
        </p>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#29211F]/80 leading-relaxed">
          {kind === 'interception'
            ? 'Possession flips instantly to the defense—and the defender can sprint back toward the offense’s end zone.'
            : 'Either team can dive on a fumble. If the defense recovers it, they take over right there.'}
        </p>
      </div>
    </div>
  );
}

/* 7. Penalty Accept/Decline Simulator (Lesson 7, Step 1) */
export function PenaltyDecisionExplorer() {
  const [choice, setChoice] = useState<'none' | 'accept' | 'decline'>('none');

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#29211F] text-[#F7F1E8] p-5 sm:p-6 shadow-[0_18px_38px_-16px_rgba(41,33,31,0.45)]">
        <span className="inline-block px-3 py-1 rounded-full bg-[#FACC15] text-[#231B19] text-[11px] font-extrabold uppercase tracking-[0.12em]">
          Yellow Flag · 2nd &amp; 10
        </span>
        <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#F7F1E8] leading-snug">
          Your team completes a 28-yard pass, and the defense was flagged for a 5-yard holding foul.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setChoice('accept')}
          aria-pressed={choice === 'accept'}
          className={`min-h-[42px] px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            choice === 'accept'
              ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Accept 5-Yard Penalty
        </button>
        <button
          type="button"
          onClick={() => setChoice('decline')}
          aria-pressed={choice === 'decline'}
          className={`min-h-[42px] px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
            choice === 'decline'
              ? 'bg-[#3E6B3F] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(62,107,63,0.55)]'
              : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
          }`}
        >
          Decline Penalty (Keep 28 Yards)
        </button>
      </div>

      {choice !== 'none' && (
        <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)] text-sm sm:text-[15px] text-[#29211F]">
          {choice === 'accept' ? (
            <p>
              <strong className="text-[#6B1E2E]">Wait—reconsider!</strong> Accepting erases your 28-yard catch and only gives you 5 yards. Coaches almost always decline when the play gained more.
            </p>
          ) : (
            <p>
              <strong className="text-[#3E6B3F]">Smart call!</strong> Declining the 5-yard penalty lets you keep the full 28-yard gain and a fresh 1st &amp; 10.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* 8. Penalty Flag Explorer (Lesson 7, Steps 2–4) */
export function PenaltyFlagExplorer({ focus = 'presnap' }: { focus?: 'presnap' | 'holding-personal' | 'dpi' }) {
  const groups = {
    presnap: [
      { id: 'fs', name: 'False Start', yards: '5 yds · Dead Ball', who: 'Offense', desc: 'An offensive player flinches before the snap—whistle blows immediately.' },
      { id: 'off', name: 'Offside', yards: '5 yds · Free Play', who: 'Defense', desc: 'A defender crosses the line when snapped—play continues so the offense can decline if they score big.' },
      { id: 'dog', name: 'Delay of Game', yards: '5 yds', who: 'Offense', desc: 'Failing to snap the ball before the 40-second play clock hits 00.' },
    ],
    'holding-personal': [
      { id: 'oh', name: 'Offensive Holding', yards: '10 yds', who: 'Offense', desc: 'Blocker grabs and restricts a defender outside their shoulder frame.' },
      { id: 'dh', name: 'Defensive Holding', yards: '5 yds + 1st Down', who: 'Defense', desc: 'Grabbing a receiver before the pass is even thrown.' },
      { id: 'rtp', name: 'Roughing the Passer', yards: '15 yds + 1st Down', who: 'Defense', desc: 'Late or unsafe hit on the quarterback after the ball is already thrown.' },
    ],
    dpi: [
      { id: 'dpi', name: 'Defensive Pass Interference', yards: 'Spot of Foul + 1st Down', who: 'Defense', desc: 'Pushing or tackling a receiver before a catchable pass arrives—ball jumps all the way to that exact spot.' },
      { id: 'opi', name: 'Offensive Pass Interference', yards: '10 yds', who: 'Offense', desc: 'Receiver pushes off a defender to create unnatural separation before the catch.' },
    ],
  }[focus];

  const [selectedId, setSelectedId] = useState(groups[0].id);
  const current = groups.find((g) => g.id === selectedId) ?? groups[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Common penalties">
        {groups.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            aria-pressed={item.id === selectedId}
            className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
              item.id === selectedId
                ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 sm:p-6 shadow-[0_14px_30px_-14px_rgba(41,33,31,0.22)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-serif italic font-semibold text-2xl text-[#29211F]">{current.name}</p>
          <span className="px-3 py-1 rounded-full bg-[#FACC15] text-[#231B19] text-xs font-extrabold uppercase tracking-[0.1em] tabular-nums">
            {current.yards} · On {current.who}
          </span>
        </div>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[#29211F]/80 leading-relaxed">{current.desc}</p>
      </div>
    </div>
  );
}

/* 9. Clock Strategy Simulator (Lesson 8, Steps 1, 2, 4) */
export function ClockStrategySimulator({
  scenario = 'two-minute',
}: {
  scenario?: 'two-minute' | 'timeouts' | 'victory';
}) {
  const initialSeconds = scenario === 'victory' ? 75 : 102;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [timeouts, setTimeouts] = useState(3);
  const [statusNote, setStatusNote] = useState(
    scenario === 'victory'
      ? 'Leading by 4 with 1:15 left and the opponent out of timeouts.'
      : '4th Quarter · 1:42 remaining. Test how plays affect the clock.'
  );

  const formatClock = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  const applyAction = (costSec: number, usesTimeout: boolean, note: string) => {
    if (usesTimeout && timeouts <= 0) {
      setStatusNote('No timeouts remaining this half!');
      return;
    }
    if (usesTimeout) setTimeouts((t) => Math.max(0, t - 1));
    setSecondsLeft((s) => Math.max(0, s - costSec));
    setStatusNote(note);
  };

  const reset = () => {
    setSecondsLeft(initialSeconds);
    setTimeouts(3);
    setStatusNote(
      scenario === 'victory'
        ? 'Leading by 4 with 1:15 left and the opponent out of timeouts.'
        : '4th Quarter · 1:42 remaining. Test how plays affect the clock.'
    );
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#29211F] text-[#F7F1E8] p-5 shadow-[0_18px_38px_-16px_rgba(41,33,31,0.45)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C97C6B]">
            4th Quarter Clock
          </p>
          <p className="mt-1 font-serif italic font-semibold text-3xl sm:text-4xl tabular-nums text-[#FACC15]">
            {secondsLeft === 0 ? '0:00 · Final' : formatClock(secondsLeft)}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E9DCCB]">Timeouts</p>
            <div className="mt-1.5 flex items-center justify-end gap-1.5">
              {[1, 2, 3].map((pip) => (
                <span
                  key={pip}
                  className={`w-5 h-2 rounded-full ${
                    pip <= timeouts ? 'bg-[#FACC15]' : 'bg-[#F7F1E8]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={reset}
            aria-label="Reset clock simulator"
            className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#F7F1E8]/12 hover:bg-[#F7F1E8]/22 text-xs font-medium text-[#F7F1E8] cursor-pointer inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {scenario === 'victory' ? (
          <button
            type="button"
            onClick={() =>
              applyAction(40, false, 'Victory Formation Kneel: burns 40 seconds safely with zero turnover risk.')
            }
            className="min-h-[42px] px-5 py-2 rounded-full bg-[#6B1E2E] text-[#F7F1E8] hover:bg-[#531522] text-xs font-medium cursor-pointer shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)] transition-colors"
          >
            Take a Knee (-40s)
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() =>
                applyAction(32, false, 'Tackled in bounds: the clock keeps rolling (~32 seconds gone)!')
              }
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#E9DCCB]/85 hover:bg-[#E9DCCB] text-xs font-medium text-[#29211F] cursor-pointer"
            >
              Run In Bounds (-32s)
            </button>
            <button
              type="button"
              onClick={() =>
                applyAction(6, false, 'Incomplete pass: play took ~6 seconds, and the clock stops immediately.')
              }
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#3E6B3F] text-[#F7F1E8] hover:bg-[#335A34] text-xs font-medium cursor-pointer transition-colors"
            >
              Incomplete Pass (-6s · Stops)
            </button>
            <button
              type="button"
              onClick={() =>
                applyAction(7, false, 'Out of bounds: stops the clock until the next snap.')
              }
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#3E6B3F] text-[#F7F1E8] hover:bg-[#335A34] text-xs font-medium cursor-pointer transition-colors"
            >
              Step Out of Bounds (-7s · Stops)
            </button>
            <button
              type="button"
              onClick={() =>
                applyAction(3, true, 'Timeout called! Freezes the clock immediately so you keep the middle of the field open.')
              }
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#6B1E2E] text-[#F7F1E8] hover:bg-[#531522] text-xs font-medium cursor-pointer transition-colors"
            >
              Call Timeout (-3s · Saves Clock)
            </button>
          </>
        )}
      </div>

      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="text-sm sm:text-[15px] text-[#29211F]/85">{statusNote}</p>
      </div>
    </div>
  );
}
