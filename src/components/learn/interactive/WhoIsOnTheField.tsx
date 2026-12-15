import { useId, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

type SideFilter = 'all' | 'offense' | 'defense';

interface PositionGroupInfo {
  id: string;
  side: 'offense' | 'defense';
  name: string;
  countLabel: string;
  job: string;
  watchFor: string;
}

const POSITION_GROUPS: PositionGroupInfo[] = [
  {
    id: 'qb',
    side: 'offense',
    name: 'Quarterback (QB)',
    countLabel: '1 player',
    job: 'Takes the snap from the center and directs every play—handing off, throwing, or scrambling.',
    watchFor: 'Watch their eyes right before the snap as they read the defense.',
  },
  {
    id: 'ol',
    side: 'offense',
    name: 'Offensive Line (C, G, T)',
    countLabel: '5 players',
    job: 'Form a protective wall around the quarterback and push defenders open for running lanes.',
    watchFor: 'The Center in the middle snaps the ball between their legs to begin the play.',
  },
  {
    id: 'rb',
    side: 'offense',
    name: 'Running Back (RB)',
    countLabel: '1 player',
    job: 'Lines up behind the quarterback to take handoffs, block rushers, or catch quick check-downs.',
    watchFor: 'Look for them hitting gaps between the offensive linemen or racing outside.',
  },
  {
    id: 'wr',
    side: 'offense',
    name: 'Wide Receivers (WR)',
    countLabel: '3 players',
    job: 'Split wide near the sidelines and sprint sharp routes downfield to catch forward passes.',
    watchFor: 'Their quick cuts off the line create separation from cornerbacks.',
  },
  {
    id: 'te',
    side: 'offense',
    name: 'Tight End (TE)',
    countLabel: '1 player',
    job: 'A hybrid—big enough to block beside the line, fast enough to catch passes down the middle.',
    watchFor: 'Watch whether they stay in to block or release into the middle of the field.',
  },
  {
    id: 'dl',
    side: 'defense',
    name: 'Defensive Line (DT, DE)',
    countLabel: '4 players',
    job: 'Battle the offensive line at the point of attack to plug run lanes and sack the quarterback.',
    watchFor: 'Edge rushers on the outside try to bend around the offensive tackles.',
  },
  {
    id: 'lb',
    side: 'defense',
    name: 'Linebackers (LB)',
    countLabel: '3 players',
    job: 'The defense’s traffic controllers—stopping runs up the middle, covering tight ends, or blitzing.',
    watchFor: 'Watch the middle linebacker pointing and calling adjustments before the snap.',
  },
  {
    id: 'cb',
    side: 'defense',
    name: 'Cornerbacks (CB)',
    countLabel: '2 players',
    job: 'Shadow wide receivers step-for-step down the sidelines to break up or intercept passes.',
    watchFor: 'They often line up directly across from the wide receivers.',
  },
  {
    id: 's',
    side: 'defense',
    name: 'Safeties (S)',
    countLabel: '2 players',
    job: 'The last line of defense patrolling deep overhead to erase big throws and support tackles.',
    watchFor: 'They sit deepest on the field, reading the quarterback’s eyes.',
  },
];

interface PlayerNode {
  id: string;
  groupId: string;
  side: 'offense' | 'defense';
  label: string;
  x: number;
  y: number;
}

const PLAYERS: PlayerNode[] = [
  // Offense (11)
  { id: 'wr1', groupId: 'wr', side: 'offense', label: 'WR', x: 300, y: 36 },
  { id: 'wr2', groupId: 'wr', side: 'offense', label: 'WR', x: 282, y: 70 },
  { id: 'lt', groupId: 'ol', side: 'offense', label: 'T', x: 318, y: 92 },
  { id: 'lg', groupId: 'ol', side: 'offense', label: 'G', x: 320, y: 112 },
  { id: 'c', groupId: 'ol', side: 'offense', label: 'C', x: 324, y: 132 },
  { id: 'rg', groupId: 'ol', side: 'offense', label: 'G', x: 320, y: 152 },
  { id: 'rt', groupId: 'ol', side: 'offense', label: 'T', x: 318, y: 172 },
  { id: 'te', groupId: 'te', side: 'offense', label: 'TE', x: 314, y: 196 },
  { id: 'wr3', groupId: 'wr', side: 'offense', label: 'WR', x: 298, y: 224 },
  { id: 'qb', groupId: 'qb', side: 'offense', label: 'QB', x: 245, y: 132 },
  { id: 'rb', groupId: 'rb', side: 'offense', label: 'RB', x: 196, y: 148 },

  // Defense (11)
  { id: 'de1', groupId: 'dl', side: 'defense', label: 'DE', x: 376, y: 88 },
  { id: 'dt1', groupId: 'dl', side: 'defense', label: 'DT', x: 376, y: 116 },
  { id: 'dt2', groupId: 'dl', side: 'defense', label: 'DT', x: 376, y: 146 },
  { id: 'de2', groupId: 'dl', side: 'defense', label: 'DE', x: 376, y: 178 },
  { id: 'lb1', groupId: 'lb', side: 'defense', label: 'LB', x: 432, y: 88 },
  { id: 'lb2', groupId: 'lb', side: 'defense', label: 'LB', x: 432, y: 132 },
  { id: 'lb3', groupId: 'lb', side: 'defense', label: 'LB', x: 432, y: 176 },
  { id: 'cb1', groupId: 'cb', side: 'defense', label: 'CB', x: 410, y: 38 },
  { id: 'cb2', groupId: 'cb', side: 'defense', label: 'CB', x: 410, y: 222 },
  { id: 's1', groupId: 's', side: 'defense', label: 'S', x: 545, y: 82 },
  { id: 's2', groupId: 's', side: 'defense', label: 'S', x: 545, y: 182 },
];

interface WhoIsOnTheFieldProps {
  initialSide?: SideFilter;
  initialGroup?: string;
}

export function WhoIsOnTheField({
  initialSide = 'all',
  initialGroup = 'qb',
}: WhoIsOnTheFieldProps) {
  const [sideFilter, setSideFilter] = useState<SideFilter>(initialSide);
  const [selectedGroupId, setSelectedGroupId] = useState<string>(initialGroup);
  const uid = useId().replace(/:/g, '');

  const handleSideChange = (nextSide: SideFilter) => {
    setSideFilter(nextSide);
    if (nextSide !== 'all') {
      const currentGroup = POSITION_GROUPS.find((g) => g.id === selectedGroupId);
      if (!currentGroup || currentGroup.side !== nextSide) {
        const firstForSide = POSITION_GROUPS.find((g) => g.side === nextSide);
        if (firstForSide) setSelectedGroupId(firstForSide.id);
      }
    }
  };

  const visibleGroups =
    sideFilter === 'all'
      ? POSITION_GROUPS
      : POSITION_GROUPS.filter((g) => g.side === sideFilter);

  const activeGroup =
    POSITION_GROUPS.find((g) => g.id === selectedGroupId) ?? POSITION_GROUPS[0];

  return (
    <div className="space-y-4">
      {/* Side Toggle & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1.5"
          role="group"
          aria-label="Filter players by unit"
        >
          {(['all', 'offense', 'defense'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => handleSideChange(mode)}
              aria-pressed={sideFilter === mode}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                sideFilter === mode
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              {mode === 'all' ? 'All 22 Players' : mode === 'offense' ? 'Offense (11)' : 'Defense (11)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-[#29211F]/80">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B1E2E] border border-[#F7F1E8]" aria-hidden="true" />
            <span>Offense</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#231B19] border border-[#F7F1E8]" aria-hidden="true" />
            <span>Defense</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
            <span>Selected</span>
          </span>
        </div>
      </div>

      {/* Rich Green Turf 11-on-11 Formation Stage */}
      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg
          viewBox="0 0 660 264"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="Interactive formation showing 11 offensive players in burgundy and 11 defensive players in dark charcoal across the line of scrimmage"
        >
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={660} height={264} stripes={6} idPrefix={uid} />

          {/* Yard Lines */}
          {[120, 234, 348, 462, 576].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1="14"
              x2={x}
              y2="246"
              stroke="#F7F1E8"
              strokeOpacity={idx === 2 ? 0.92 : 0.32}
              strokeWidth={idx === 2 ? 2.2 : 1.2}
              strokeDasharray={idx === 2 ? '6 4' : undefined}
            />
          ))}
          <rect x="282" y="236" width="132" height="20" rx="10" fill="#231B19" fillOpacity="0.82" />
          <text x="348" y="249.5" textAnchor="middle" fill="#F7F1E8" fontSize="9" fontWeight="700" letterSpacing="0.8">
            LINE OF SCRIMMAGE
          </text>

          {/* Football marker */}
          <ellipse cx="348" cy="132" rx="7" ry="4.2" fill="#7A3B26" stroke="#F7F1E8" strokeWidth="1.2" />

          {/* Players */}
          {PLAYERS.map((p) => {
            const isHiddenBySide = sideFilter !== 'all' && p.side !== sideFilter;
            const isHighlighted = p.groupId === selectedGroupId;
            const opacity = isHiddenBySide ? 0.14 : isHighlighted ? 1 : 0.48;

            const fillColor = isHighlighted
              ? '#FACC15'
              : p.side === 'offense'
              ? '#6B1E2E'
              : '#231B19';
            const textColor = isHighlighted ? '#231B19' : '#F7F1E8';
            const strokeColor = isHighlighted ? '#F7F1E8' : '#F7F1E8';

            return (
              <g
                key={p.id}
                role="button"
                tabIndex={isHiddenBySide ? -1 : 0}
                aria-label={`${p.label} — select ${p.groupId.toUpperCase()} position group`}
                aria-pressed={isHighlighted}
                onClick={() => {
                  if (!isHiddenBySide) setSelectedGroupId(p.groupId);
                }}
                onKeyDown={(e) => {
                  if (!isHiddenBySide && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setSelectedGroupId(p.groupId);
                  }
                }}
                style={{ opacity }}
                filter={isHighlighted ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}
                className={`${isHiddenBySide ? 'pointer-events-none' : 'cursor-pointer'} transition-opacity duration-200 focus:outline-none`}
              >
                {isHighlighted && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="20"
                    fill="#FACC15"
                    fillOpacity="0.22"
                    stroke="#FACC15"
                    strokeWidth="1.8"
                  />
                )}

                {p.side === 'offense' ? (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHighlighted ? 14 : 12.5}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isHighlighted ? 2.2 : 1.6}
                  />
                ) : (
                  <rect
                    x={p.x - (isHighlighted ? 14 : 12.5)}
                    y={p.y - (isHighlighted ? 14 : 12.5)}
                    width={isHighlighted ? 28 : 25}
                    height={isHighlighted ? 28 : 25}
                    rx="6"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isHighlighted ? 2.2 : 1.6}
                  />
                )}

                <text
                  x={p.x}
                  y={p.y + 3.5}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="9.5"
                  fontWeight="800"
                >
                  {p.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Tactile Position Group Selector Buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Position groups">
        {visibleGroups.map((group) => {
          const isSelected = group.id === selectedGroupId;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              aria-pressed={isSelected}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              {group.name}
            </button>
          );
        })}
      </div>

      {/* Elevated Selected Position Details */}
      <div className="rounded-2xl bg-[#EFE5D7]/90 p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-serif italic font-semibold text-2xl text-[#29211F]">
            {activeGroup.name}
          </h3>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B1E2E] shrink-0">
            {activeGroup.side} · {activeGroup.countLabel}
          </span>
        </div>
        <p className="mt-1.5 text-sm sm:text-[15px] text-[#29211F]/85 leading-relaxed">
          {activeGroup.job}
        </p>
        <p className="mt-1.5 text-xs text-[#29211F]/70">
          <span className="font-semibold text-[#6B1E2E]">Spot it:</span> {activeGroup.watchFor}
        </p>
      </div>
    </div>
  );
}
