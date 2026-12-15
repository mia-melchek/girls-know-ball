import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import type { ExplainerComparison } from '../../types/nfl';
import { FieldSvgDefs, FieldTurfBackdrop } from './interactive/FieldStage';

interface VisualComparisonStageProps {
  items: ExplainerComparison[];
}

const SHORT_TAB_LABELS: Record<string, string> = {
  'false-start-vs-offside': 'False Start vs. Offside',
  'incomplete-vs-interception': 'Incomplete vs. INT',
  'sack-vs-tackle': 'Sack vs. Tackle',
  'punt-vs-going-for-it': 'Punt vs. 4th Down',
  'touchdown-vs-field-goal': 'TD vs. Field Goal',
  'fumble-vs-interception': 'Fumble vs. INT',
};

function ScenarioDiagram({
  comparisonId,
  side,
  p,
}: {
  comparisonId: string;
  side: 'left' | 'right';
  p: string;
}) {
  // Standardized 280x132 turf field stage with Line of Scrimmage at x=126
  return (
    <svg
      viewBox="0 0 280 132"
      className="w-full h-auto rounded-xl overflow-hidden shadow-[0_12px_26px_-14px_rgba(20,30,20,0.65)]"
      role="img"
      aria-label={`${comparisonId} ${side} field diagram`}
    >
      <FieldSvgDefs idPrefix={p} />
      <FieldTurfBackdrop width={280} height={132} stripes={6} idPrefix={p} />

      {/* Yard Lines */}
      {[42, 84, 126, 168, 210, 252].map((x) => (
        <line
          key={x}
          x1={x}
          y1="4"
          x2={x}
          y2="128"
          stroke="#F7F1E8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      ))}

      {/* Scenario-specific diagrams */}
      {comparisonId === 'false-start-vs-offside' && side === 'left' && (
        <g>
          {/* Line of Scrimmage */}
          <line x1="138" y1="6" x2="138" y2="126" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="116" y="8" width="44" height="14" rx="7" fill="#38BDF8" />
          <text x="138" y="18" textAnchor="middle" fill="#172026" fontSize="7.5" fontWeight="800">
            LINE
          </text>
          {/* Offense O-Line */}
          {[46, 66, 86].map((y) => (
            <circle key={y} cx="122" cy={y} r="7" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          ))}
          {/* Flinching Offense WR moving early */}
          <circle cx="122" cy="108" r="8" fill="#6B1E2E" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <path d="M132 108H156" stroke="#FACC15" strokeWidth="2.5" markerEnd={`url(#${p}-arrow-gold)`} />
          {/* Defense waiting cleanly */}
          {[56, 86].map((y) => (
            <circle key={y} cx="158" cy={y} r="7" fill="#231B19" stroke="#F7F1E8" strokeWidth="1.4" />
          ))}
          <rect x="14" y="100" width="96" height="22" rx="11" fill="#FACC15" />
          <text x="62" y="114" textAnchor="middle" fill="#231B19" fontSize="8" fontWeight="800">
            FLINCH EARLY · -5 YDS
          </text>
        </g>
      )}

      {comparisonId === 'false-start-vs-offside' && side === 'right' && (
        <g>
          <line x1="138" y1="6" x2="138" y2="126" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="116" y="8" width="44" height="14" rx="7" fill="#38BDF8" />
          <text x="138" y="18" textAnchor="middle" fill="#172026" fontSize="7.5" fontWeight="800">
            LINE
          </text>
          {[46, 66, 86].map((y) => (
            <circle key={y} cx="122" cy={y} r="7" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          ))}
          {/* Defense jumping across line */}
          <circle cx="134" cy="52" r="8" fill="#231B19" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <path d="M156 52H143" stroke="#FACC15" strokeWidth="2.5" markerEnd={`url(#${p}-arrow-gold)`} />
          <circle cx="158" cy="86" r="7" fill="#231B19" stroke="#F7F1E8" strokeWidth="1.4" />
          <rect x="164" y="98" width="104" height="22" rx="11" fill="#FACC15" />
          <text x="216" y="112" textAnchor="middle" fill="#231B19" fontSize="8" fontWeight="800">
            CROSSES LINE · +5 YDS
          </text>
        </g>
      )}

      {comparisonId === 'incomplete-vs-interception' && side === 'left' && (
        <g>
          {/* Sideline boundary */}
          <line x1="14" y1="16" x2="266" y2="16" stroke="#F7F1E8" strokeWidth="2" />
          {/* QB */}
          <circle cx="48" cy="86" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
          <text x="48" y="89" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">QB</text>
          {/* Pass trajectory hitting turf */}
          <path d="M58 80Q130 22 192 78" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
          <ellipse cx="196" cy="82" rx="7" ry="4.5" fill="#8B4513" stroke="#FACC15" strokeWidth="1.6" />
          {/* X bounce mark */}
          <path d="M190 92L202 102M202 92L190 102" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="18" y="102" width="126" height="20" rx="10" fill="#FACC15" />
          <text x="81" y="115" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            HITS TURF · NEXT DOWN
          </text>
        </g>
      )}

      {comparisonId === 'incomplete-vs-interception' && side === 'right' && (
        <g>
          <circle cx="48" cy="86" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
          <text x="48" y="89" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">QB</text>
          {/* Receiver deep */}
          <circle cx="222" cy="54" r="8" fill="#6B1E2E" stroke="#F7F1E8" strokeOpacity="0.6" strokeWidth="1.2" />
          {/* Defender stepping in front */}
          <path d="M58 80Q122 30 176 58" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="5 4" fill="none" markerEnd={`url(#${p}-arrow-gold)`} />
          <circle cx="182" cy="60" r="9" fill="#231B19" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <text x="182" y="63" textAnchor="middle" fill="#FACC15" fontSize="7" fontWeight="800">DB</text>
          <rect x="140" y="98" width="126" height="22" rx="11" fill="#FACC15" />
          <text x="203" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            DEFENSE CATCHES · FLIP!
          </text>
        </g>
      )}

      {comparisonId === 'sack-vs-tackle' && side === 'left' && (
        <g>
          <line x1="152" y1="6" x2="152" y2="126" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="134" y="8" width="36" height="14" rx="7" fill="#38BDF8" />
          <text x="152" y="18" textAnchor="middle" fill="#172026" fontSize="7.5" fontWeight="800">LOS</text>
          {/* QB sacked behind LOS */}
          <circle cx="88" cy="68" r="9" fill="#6B1E2E" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <text x="88" y="71" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">QB</text>
          <circle cx="106" cy="54" r="8" fill="#231B19" stroke="#FACC15" strokeWidth="2" />
          <path d="M138 46L112 53" stroke="#FACC15" strokeWidth="2.5" markerEnd={`url(#${p}-arrow-gold)`} />
          <rect x="16" y="98" width="118" height="22" rx="11" fill="#FACC15" />
          <text x="75" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            BEHIND LINE · SACK
          </text>
        </g>
      )}

      {comparisonId === 'sack-vs-tackle' && side === 'right' && (
        <g>
          <line x1="108" y1="6" x2="108" y2="126" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" />
          <rect x="90" y="8" width="36" height="14" rx="7" fill="#38BDF8" />
          <text x="108" y="18" textAnchor="middle" fill="#172026" fontSize="7.5" fontWeight="800">LOS</text>
          {/* RB past LOS */}
          <path d="M72 68H184" stroke="#F7F1E8" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="192" cy="68" r="9" fill="#6B1E2E" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <text x="192" y="71" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">RB</text>
          <circle cx="212" cy="68" r="8" fill="#231B19" stroke="#FACC15" strokeWidth="2" />
          <rect x="148" y="98" width="118" height="22" rx="11" fill="#FACC15" />
          <text x="207" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            PAST LINE · +4 YDS
          </text>
        </g>
      )}

      {comparisonId === 'punt-vs-going-for-it' && side === 'left' && (
        <g>
          {/* Punt arc deep across field */}
          <circle cx="44" cy="86" r="8" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          <text x="44" y="89" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">P</text>
          <path d="M54 80Q148 10 242 74" stroke="#FACC15" strokeWidth="2.8" strokeDasharray="5 4" fill="none" markerEnd={`url(#${p}-arrow-gold)`} />
          <rect x="136" y="98" width="130" height="22" rx="11" fill="#FACC15" />
          <text x="201" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            KICK DEEP · PIN OPPONENT
          </text>
        </g>
      )}

      {comparisonId === 'punt-vs-going-for-it' && side === 'right' && (
        <g>
          <line x1="184" y1="6" x2="184" y2="126" stroke="#FACC15" strokeWidth="3.5" filter={`url(#${p}-glow)`} />
          <rect x="158" y="8" width="52" height="14" rx="7" fill="#FACC15" />
          <text x="184" y="18" textAnchor="middle" fill="#231B19" fontSize="7" fontWeight="800">1ST DOWN</text>
          <circle cx="118" cy="68" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
          <path d="M128 68H198" stroke="#FACC15" strokeWidth="3" markerEnd={`url(#${p}-arrow-gold)`} />
          <rect x="14" y="98" width="132" height="22" rx="11" fill="#FACC15" />
          <text x="80" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            KEEP BALL · GAIN LINE
          </text>
        </g>
      )}

      {comparisonId === 'touchdown-vs-field-goal' && side === 'left' && (
        <g>
          {/* Burgundy End Zone */}
          <rect x="202" y="0" width="78" height="132" fill={`url(#${p}-ez)`} />
          <line x1="202" y1="0" x2="202" y2="132" stroke="#FACC15" strokeWidth="3" />
          <circle cx="152" cy="68" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
          <path d="M162 68H232" stroke="#FACC15" strokeWidth="3" markerEnd={`url(#${p}-arrow-gold)`} />
          <ellipse cx="238" cy="68" rx="8" ry="5" fill="#8B4513" stroke="#FACC15" strokeWidth="1.8" />
          <rect x="16" y="98" width="134" height="22" rx="11" fill="#FACC15" />
          <text x="83" y="112" textAnchor="middle" fill="#231B19" fontSize="8" fontWeight="800">
            END ZONE · +6 POINTS
          </text>
        </g>
      )}

      {comparisonId === 'touchdown-vs-field-goal' && side === 'right' && (
        <g>
          <rect x="208" y="0" width="72" height="132" fill={`url(#${p}-ez)`} />
          {/* Yellow Goalposts */}
          <path d="M254 92V56M238 22V56H270V22" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" filter={`url(#${p}-glow)`} />
          <circle cx="96" cy="84" r="8" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          <text x="96" y="87" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">K</text>
          <path d="M106 82Q178 24 254 38" stroke="#FACC15" strokeWidth="2.8" strokeDasharray="5 4" fill="none" markerEnd={`url(#${p}-arrow-gold)`} />
          <rect x="16" y="98" width="134" height="22" rx="11" fill="#FACC15" />
          <text x="83" y="112" textAnchor="middle" fill="#231B19" fontSize="8" fontWeight="800">
            UPRIGHTS · +3 POINTS
          </text>
        </g>
      )}

      {comparisonId === 'fumble-vs-interception' && side === 'left' && (
        <g>
          <circle cx="102" cy="64" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          <text x="102" y="67" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">RB</text>
          {/* Ball popping loose onto turf */}
          <path d="M112 64L154 74" stroke="#FACC15" strokeWidth="2" strokeDasharray="3 3" />
          <ellipse cx="160" cy="76" rx="8" ry="5" fill="#8B4513" stroke="#FACC15" strokeWidth="2" filter={`url(#${p}-glow)`} />
          {/* Both players diving for ball */}
          <circle cx="192" cy="54" r="8" fill="#231B19" stroke="#F7F1E8" strokeWidth="1.4" />
          <path d="M184 60L170 70" stroke="#F7F1E8" strokeWidth="2" markerEnd={`url(#${p}-arrow-white)`} />
          <rect x="16" y="98" width="154" height="22" rx="11" fill="#FACC15" />
          <text x="93" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            DROPPED LIVE · UP FOR GRABS
          </text>
        </g>
      )}

      {comparisonId === 'fumble-vs-interception' && side === 'right' && (
        <g>
          <circle cx="48" cy="74" r="9" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.5" />
          <text x="48" y="77" textAnchor="middle" fill="#F7F1E8" fontSize="7" fontWeight="700">QB</text>
          <path d="M58 70Q118 28 178 56" stroke="#FACC15" strokeWidth="2.8" strokeDasharray="5 4" fill="none" markerEnd={`url(#${p}-arrow-gold)`} />
          <circle cx="186" cy="58" r="9" fill="#231B19" stroke="#FACC15" strokeWidth="2.5" filter={`url(#${p}-glow)`} />
          <text x="186" y="61" textAnchor="middle" fill="#FACC15" fontSize="7" fontWeight="800">DB</text>
          <rect x="116" y="98" width="150" height="22" rx="11" fill="#FACC15" />
          <text x="191" y="112" textAnchor="middle" fill="#231B19" fontSize="7.8" fontWeight="800">
            STOLEN IN AIR · DEFENSE BALL
          </text>
        </g>
      )}
    </svg>
  );
}

export function VisualComparisonStage({ items }: VisualComparisonStageProps) {
  const uid = useId().replace(/:/g, '');
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedSide, setRevealedSide] = useState<'none' | 'left' | 'right' | 'both'>('none');

  const current = items[activeIndex] ?? items[0];

  const selectComparison = (idx: number) => {
    setActiveIndex(idx);
    setRevealedSide('none');
  };

  const handlePrev = () => {
    selectComparison(activeIndex <= 0 ? items.length - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    selectComparison(activeIndex >= items.length - 1 ? 0 : activeIndex + 1);
  };

  const toggleSide = (side: 'left' | 'right') => {
    setRevealedSide((prev) => {
      if (prev === 'both') return side === 'left' ? 'right' : 'left';
      if (prev === side) return 'none';
      if (prev !== 'none') return 'both';
      return side;
    });
  };

  const isLeftRevealed = revealedSide === 'left' || revealedSide === 'both';
  const isRightRevealed = revealedSide === 'right' || revealedSide === 'both';

  return (
    <div className="space-y-6">
      {/* Header + Prev/Next */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5B1822]">
            Wait… What Just Happened?
          </p>
          <h2 className="mt-1.5 font-serif italic font-semibold text-3xl sm:text-4xl text-[#261816] leading-tight">
            {current.title}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous comparison"
            className="w-10 h-10 rounded-full border border-[#261816]/20 hover:border-[#5B1822] text-[#261816] hover:text-[#5B1822] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
          <span className="text-xs font-medium text-[#6B5B57] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next comparison"
            className="w-10 h-10 rounded-full border border-[#261816]/20 hover:border-[#5B1822] text-[#261816] hover:text-[#5B1822] flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compact Comparison Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Select look-alike football calls to compare"
        className="flex flex-wrap items-center gap-2"
      >
        {items.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectComparison(idx)}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#5B1822] text-[#FAF6F0] shadow-sm'
                  : 'bg-[#EFE5D7] text-[#261816] hover:bg-[#E5D6C3]'
              }`}
            >
              {SHORT_TAB_LABELS[item.id] ?? item.title}
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Illustrated Football Scenarios */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0.4, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.4 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Left Scenario */}
          <div className="rounded-3xl bg-[#5B1822] text-[#FAF6F0] p-5 sm:p-6 flex flex-col justify-between shadow-[0_22px_48px_-24px_rgba(91,24,34,0.6)]">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-serif italic font-semibold text-xl sm:text-2xl text-[#FAF6F0]">
                  {current.leftTerm}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E6D5C4]">
                  Scenario A
                </span>
              </div>

              <ScenarioDiagram comparisonId={current.id} side="left" p={`${uid}-l`} />
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => toggleSide('left')}
                aria-expanded={isLeftRevealed}
                className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF6F0] text-[#5B1822] hover:bg-[#EFE5D7] text-xs font-medium cursor-pointer transition-colors"
              >
                {isLeftRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hide rule</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tap to explain {current.leftTerm.split(' (')[0]}</span>
                  </>
                )}
              </button>

              {isLeftRevealed && (
                <p className="mt-3 text-sm text-[#FAF6F0]/90 leading-relaxed">
                  {current.leftSummary}
                </p>
              )}
            </div>
          </div>

          {/* Right Scenario */}
          <div className="rounded-3xl bg-[#5A6240] text-[#FAF6F0] p-5 sm:p-6 flex flex-col justify-between shadow-[0_22px_48px_-24px_rgba(62,74,40,0.6)]">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-serif italic font-semibold text-xl sm:text-2xl text-[#FAF6F0]">
                  {current.rightTerm}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#EFE5D7]">
                  Scenario B
                </span>
              </div>

              <ScenarioDiagram comparisonId={current.id} side="right" p={`${uid}-r`} />
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => toggleSide('right')}
                aria-expanded={isRightRevealed}
                className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF6F0] text-[#3B4429] hover:bg-[#EFE5D7] text-xs font-medium cursor-pointer transition-colors"
              >
                {isRightRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hide rule</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tap to explain {current.rightTerm.split(' (')[0]}</span>
                  </>
                )}
              </button>

              {isRightRevealed && (
                <p className="mt-3 text-sm text-[#FAF6F0]/92 leading-relaxed">
                  {current.rightSummary}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Quick Tell Summary Bar */}
      <div className="rounded-2xl bg-[#F2D6D8] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5B1822] shrink-0">
            Quick Tell:
          </span>
          <p className="font-serif italic text-base sm:text-lg text-[#261816]">
            {current.spotTheDifference}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRevealedSide((prev) => (prev === 'both' ? 'none' : 'both'))
          }
          className="text-xs font-bold uppercase tracking-[0.14em] text-[#5B1822] hover:text-[#431018] cursor-pointer whitespace-nowrap shrink-0"
        >
          {revealedSide === 'both' ? 'Hide both rules' : 'Reveal both rules →'}
        </button>
      </div>
    </div>
  );
}
