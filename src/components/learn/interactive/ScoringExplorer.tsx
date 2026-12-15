import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

export type ScoringMethodId = 'td' | 'pat' | 'two-pt' | 'fg' | 'safety';

interface ScoringMethod {
  id: ScoringMethodId;
  label: string;
  points: number;
  awardedTo: 'offense' | 'defense';
  shortNote: string;
}

const METHODS: ScoringMethod[] = [
  {
    id: 'td',
    label: 'Touchdown',
    points: 6,
    awardedTo: 'offense',
    shortNote: 'Carrying the ball across the goal line or catching a pass inside the end zone earns 6 points.',
  },
  {
    id: 'pat',
    label: 'Extra Point (PAT)',
    points: 1,
    awardedTo: 'offense',
    shortNote: 'Right after a touchdown, kicking the ball from the 15-yard line through the uprights adds 1 point.',
  },
  {
    id: 'two-pt',
    label: '2-Point Try',
    points: 2,
    awardedTo: 'offense',
    shortNote: 'Instead of kicking, running or passing into the end zone from the 2-yard line adds 2 points.',
  },
  {
    id: 'fg',
    label: 'Field Goal',
    points: 3,
    awardedTo: 'offense',
    shortNote: 'When stopped short of the end zone, kicking through the uprights on 4th down adds 3 points.',
  },
  {
    id: 'safety',
    label: 'Safety',
    points: 2,
    awardedTo: 'defense',
    shortNote: 'Tackling the offensive ball carrier inside their own end zone awards 2 points to the defense—plus the ball.',
  },
];

interface ScoringExplorerProps {
  initialMethod?: ScoringMethodId;
}

export function ScoringExplorer({ initialMethod = 'td' }: ScoringExplorerProps) {
  const [selectedId, setSelectedId] = useState<ScoringMethodId>(initialMethod);
  const [offenseScore, setOffenseScore] = useState<number>(14);
  const [defenseScore, setDefenseScore] = useState<number>(10);
  const [lastDelta, setLastDelta] = useState<string>('');
  const uid = useId().replace(/:/g, '');

  const active = METHODS.find((m) => m.id === selectedId) ?? METHODS[0];

  const handleSelectMethod = (method: ScoringMethod) => {
    setSelectedId(method.id);
    if (method.awardedTo === 'offense') {
      setOffenseScore((s) => s + method.points);
      setLastDelta(`+${method.points} Offense (${method.label})`);
    } else {
      setDefenseScore((s) => s + method.points);
      setLastDelta(`+${method.points} Defense (${method.label})`);
    }
  };

  const handleReset = () => {
    setOffenseScore(14);
    setDefenseScore(10);
    setLastDelta('');
  };

  return (
    <div className="space-y-4">
      {/* Live Editorial Scoreboard */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EFE5D7]/90 px-5 py-4 shadow-[0_10px_24px_-12px_rgba(41,33,31,0.18)]">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B1E2E]">
              Offense
            </p>
            <p className="font-serif italic font-semibold text-3xl text-[#29211F] tabular-nums">
              {offenseScore}
            </p>
          </div>
          <span className="text-[#29211F]/40 font-serif italic text-xl">—</span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3E6B3F]">
              Defense
            </p>
            <p className="font-serif italic font-semibold text-3xl text-[#29211F] tabular-nums">
              {defenseScore}
            </p>
          </div>
          {lastDelta && (
            <span className="text-xs font-bold text-[#F7F1E8] bg-[#6B1E2E] px-3 py-1 rounded-full tabular-nums">
              {lastDelta}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-[#F7F1E8] text-xs font-medium text-[#29211F] hover:text-[#6B1E2E] cursor-pointer shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset Score</span>
        </button>
      </div>

      {/* Rich Green Turf Scoring Play Visual */}
      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg
          viewBox="0 0 660 165"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Visual illustration for ${active.label} worth ${active.points} points`}
        >
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={660} height={165} stripes={6} idPrefix={uid} />

          {/* Target Burgundy End Zone */}
          <rect x="470" y="14" width="166" height="137" fill={`url(#${uid}-ez)`} stroke="#F7F1E8" strokeWidth="1.5" />
          <line x1="470" y1="14" x2="470" y2="151" stroke="#F7F1E8" strokeWidth="3" />
          <rect x="424" y="4" width="92" height="18" rx="9" fill="#231B19" fillOpacity="0.88" />
          <text x="470" y="16" textAnchor="middle" fill="#F7F1E8" fontSize="9" fontWeight="700">
            GOAL LINE
          </text>

          {/* Outer Frame */}
          <rect x="24" y="14" width="612" height="137" rx="3" fill="none" stroke="#F7F1E8" strokeOpacity="0.85" strokeWidth="2" />

          {/* Bright Gold Uprights */}
          <path d="M624 82H638M638 44V120" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" filter={`url(#${uid}-glow)`} />

          {active.id === 'td' && (
            <g>
              <path d="M235 82H515" stroke="#FACC15" strokeWidth="3.2" strokeDasharray="6 4" markerEnd={`url(#${uid}-arrow-gold)`} />
              <g filter={`url(#${uid}-glow)`}>
                <circle cx="545" cy="82" r="18" fill="#FACC15" stroke="#F7F1E8" strokeWidth="2.2" />
                <text x="545" y="87" textAnchor="middle" fill="#231B19" fontSize="12" fontWeight="800">+6</text>
              </g>
              <rect x="220" y="34" width="218" height="24" rx="12" fill="#231B19" fillOpacity="0.82" />
              <text x="329" y="50" textAnchor="middle" fill="#F7F1E8" fontSize="11" fontWeight="700">
                Crosses goal line into End Zone
              </text>
            </g>
          )}

          {active.id === 'pat' && (
            <g>
              <circle cx="295" cy="112" r="6" fill="#FACC15" filter={`url(#${uid}-glow)`} />
              <path d="M295 112Q465 8 636 74" fill="none" stroke="#FACC15" strokeWidth="3" strokeDasharray="6 4" markerEnd={`url(#${uid}-arrow-gold)`} />
              <rect x="222" y="122" width="146" height="20" rx="10" fill="#231B19" fillOpacity="0.82" />
              <text x="295" y="135" textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700">15-yd snap (33-yd kick)</text>
              <rect x="392" y="24" width="114" height="22" rx="11" fill="#FACC15" />
              <text x="449" y="39" textAnchor="middle" fill="#231B19" fontSize="10.5" fontWeight="800">+1 Point Kick</text>
            </g>
          )}

          {active.id === 'two-pt' && (
            <g>
              <line x1="432" y1="14" x2="432" y2="151" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="5 3" />
              <rect x="356" y="120" width="70" height="20" rx="10" fill="#231B19" fillOpacity="0.86" />
              <text x="391" y="133.5" textAnchor="middle" fill="#FACC15" fontSize="9.5" fontWeight="700">2-yd line</text>
              <path d="M432 82H515" stroke="#FACC15" strokeWidth="3" markerEnd={`url(#${uid}-arrow-gold)`} />
              <g filter={`url(#${uid}-glow)`}>
                <circle cx="545" cy="82" r="18" fill="#FACC15" stroke="#F7F1E8" strokeWidth="2.2" />
                <text x="545" y="87" textAnchor="middle" fill="#231B19" fontSize="12" fontWeight="800">+2</text>
              </g>
              <rect x="176" y="34" width="218" height="24" rx="12" fill="#231B19" fillOpacity="0.82" />
              <text x="285" y="50" textAnchor="middle" fill="#F7F1E8" fontSize="10.5" fontWeight="700">
                1 bonus play from the 2-yard line
              </text>
            </g>
          )}

          {active.id === 'fg' && (
            <g>
              <circle cx="190" cy="112" r="6" fill="#FACC15" filter={`url(#${uid}-glow)`} />
              <path d="M190 112Q415 6 636 74" fill="none" stroke="#FACC15" strokeWidth="3.2" markerEnd={`url(#${uid}-arrow-gold)`} />
              <rect x="115" y="122" width="150" height="20" rx="10" fill="#231B19" fillOpacity="0.82" />
              <text x="190" y="135" textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700">4th-down kick attempt</text>
              <rect x="330" y="24" width="184" height="22" rx="11" fill="#FACC15" />
              <text x="422" y="39" textAnchor="middle" fill="#231B19" fontSize="10.5" fontWeight="800">+3 Points Through Uprights</text>
            </g>
          )}

          {active.id === 'safety' && (
            <g>
              <rect x="24" y="14" width="136" height="137" fill="#FACC15" fillOpacity="0.26" stroke="#FACC15" strokeWidth="2.8" />
              <rect x="40" y="26" width="104" height="20" rx="10" fill="#231B19" fillOpacity="0.88" />
              <text x="92" y="39" textAnchor="middle" fill="#FACC15" fontSize="9" fontWeight="800">OWN END ZONE</text>
              <g filter={`url(#${uid}-glow)`}>
                <circle cx="92" cy="92" r="18" fill="#FACC15" stroke="#231B19" strokeWidth="2.2" />
                <text x="92" y="97" textAnchor="middle" fill="#231B19" fontSize="12" fontWeight="800">+2</text>
              </g>
              <rect x="186" y="70" width="268" height="26" rx="13" fill="#231B19" fillOpacity="0.86" />
              <text x="320" y="87" textAnchor="middle" fill="#F7F1E8" fontSize="10.5" fontWeight="700">
                Tackled in own end zone → +2 Defense
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Tactile Method Buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Test scoring methods">
        {METHODS.map((method) => {
          const isSelected = method.id === selectedId;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => handleSelectMethod(method)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer tabular-nums ${
                isSelected
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              {method.label} (+{method.points})
            </button>
          );
        })}
      </div>

      {/* Elevated Explanation Card */}
      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="text-sm sm:text-[15px] text-[#29211F]/85 leading-relaxed">
          <strong className="font-serif italic text-lg text-[#29211F] mr-2">{active.label}:</strong>
          {active.shortNote}
        </p>
      </div>
    </div>
  );
}
