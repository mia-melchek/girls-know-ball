import { RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  GoalpostCategoryIcon,
  PassFootballIcon,
  RunnerIcon,
} from './WhatHappenedObjects';

type CoachChoice = 'pass' | 'run' | 'punt';

interface ChoiceExplanation {
  id: CoachChoice;
  label: string;
  headline: string;
  tacticalSummary: string;
  contextNote: string;
}

const CALL_OPTIONS: ChoiceExplanation[] = [
  {
    id: 'pass',
    label: 'Pass',
    headline: 'Attack past the sticks through the air',
    tacticalSummary:
      'Throwing gives receivers routes past the 46-yard first-down marker — with one deep crossing option and a shorter safety outlet.',
    contextNote:
      'Best decision depends on game context: teams trail or face a tight defense often pass here, though an incomplete throw stops the clock.',
  },
  {
    id: 'run',
    label: 'Run',
    headline: 'Hand it off to catch a pass-ready defense off guard',
    tacticalSummary:
      'With defenders dropping deep to guard the sticks, a quick sweep or draw into the open alley keeps the ball safe and the clock rolling.',
    contextNote:
      'Best decision depends on game context: coaches run here when leading late or planning to go for a shorter 4th down if they gain 4–5 yards.',
  },
  {
    id: 'punt',
    label: 'Punt',
    headline: 'Rare on 3rd down — usually saved for 4th down',
    tacticalSummary:
      'Booting it deep flips field position and pins your opponent near their own goal line, though you give up your final try for a first down.',
    contextNote:
      'Best decision depends on game context: almost every coach uses 3rd down to try to convert first, then punts on 4th down unless pinned by extreme weather or a huge late lead.',
  },
];

const YARD_MARKS = ['10', '20', '30', '40', '50', '40', '30', '20', '10'];

export function MakeTheCallSection() {
  const [selectedChoice, setSelectedChoice] = useState<CoachChoice | null>('pass');
  const [playVersion, setPlayVersion] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeDetails = selectedChoice
    ? CALL_OPTIONS.find((item) => item.id === selectedChoice)
    : null;

  const handleSelect = (choice: CoachChoice) => {
    setSelectedChoice(choice);
    setPlayVersion((v) => v + 1);
  };

  const handleReset = () => {
    setSelectedChoice(null);
    setPlayVersion((v) => v + 1);
  };

  return (
    <section
      aria-labelledby="make-call-heading"
      className="relative max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* LEFT: Stylized Olive-Green Football Field with Organic Backdrop */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          {/* Muted Olive Organic Blobs Framing Field */}
          <svg
            viewBox="0 0 560 360"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 sm:-inset-6 w-[108%] h-[112%] z-0"
          >
            <ellipse
              cx="148"
              cy="176"
              rx="132"
              ry="96"
              transform="rotate(-12 148 176)"
              fill="#9FA57A"
              fillOpacity="0.65"
            />
            <ellipse
              cx="420"
              cy="255"
              rx="105"
              ry="62"
              transform="rotate(14 420 255)"
              fill="#9FA57A"
              fillOpacity="0.58"
            />
          </svg>

          {/* 3 Cherry Spark Marks Top-Left of Field */}
          <svg
            viewBox="0 0 54 54"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -left-3 -top-5 w-10 h-10 text-[#5C0E1B] z-20"
          >
            <path
              d="M12 42L8 20M25 36L28 10M36 42L48 26"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Framed Olive-Green Football Field */}
          <div className="relative z-10 w-full rounded-[22px] bg-[#FFFDF9] p-2 sm:p-2.5 shadow-[0_20px_44px_-16px_rgba(48,38,20,0.38)] border border-[#5C0E1B]/10">
            <div className="rounded-[15px] bg-gradient-to-b from-[#556134] via-[#4C582D] to-[#434F26] overflow-hidden border border-[#FAF6F0]/40">
              <svg
                key={`${selectedChoice ?? 'idle'}-${playVersion}`}
                viewBox="0 0 560 286"
                className="w-full h-auto block select-none"
                role="img"
                aria-label={
                  selectedChoice
                    ? `Football field showing a ${selectedChoice} play from the 40-yard line`
                    : 'Football field ready at the 40-yard line for your play call'
                }
              >
                <defs>
                  <style>{`
                    @keyframes gkbDrawRoute {
                      from { stroke-dashoffset: 320; opacity: 0.35; }
                      to { stroke-dashoffset: 0; opacity: 1; }
                    }
                    .gkb-route {
                      stroke-dasharray: 320;
                      stroke-dashoffset: 0;
                      animation: gkbDrawRoute 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                    @media (prefers-reduced-motion: reduce) {
                      .gkb-route {
                        animation: none;
                        stroke-dashoffset: 0;
                      }
                    }
                  `}</style>
                </defs>

                {/* Subtle Mowed Stripes */}
                {[0, 2, 4, 6, 8].map((idx) => (
                  <rect
                    key={idx}
                    x={28 + idx * 52}
                    y={6}
                    width={52}
                    height={274}
                    fill="#FFFFFF"
                    fillOpacity="0.03"
                  />
                ))}

                {/* Yard Lines + Top & Bottom Yard Numbers */}
                {YARD_MARKS.map((num, idx) => {
                  const x = 66 + idx * 53.5;
                  return (
                    <g key={`${num}-${idx}`}>
                      <line
                        x1={x}
                        y1={10}
                        x2={x}
                        y2={276}
                        stroke="#FAF6F0"
                        strokeOpacity="0.32"
                        strokeWidth="1.5"
                      />
                      {/* Top & Bottom Hash Ticks */}
                      <line
                        x1={x - 3}
                        y1={106}
                        x2={x + 3}
                        y2={106}
                        stroke="#FAF6F0"
                        strokeOpacity="0.45"
                        strokeWidth="1.3"
                      />
                      <line
                        x1={x - 3}
                        y1={182}
                        x2={x + 3}
                        y2={182}
                        stroke="#FAF6F0"
                        strokeOpacity="0.45"
                        strokeWidth="1.3"
                      />
                      {/* Top Yard Number */}
                      <text
                        x={x}
                        y={28}
                        textAnchor="middle"
                        fill="#FAF6F0"
                        fillOpacity="0.72"
                        fontSize="13.5"
                        fontWeight="600"
                        fontFamily="DM Sans, sans-serif"
                      >
                        {num}
                      </text>
                      {/* Bottom Yard Number */}
                      <text
                        x={x}
                        y={266}
                        textAnchor="middle"
                        fill="#FAF6F0"
                        fillOpacity="0.88"
                        fontSize="14.5"
                        fontWeight="600"
                        fontFamily="DM Sans, sans-serif"
                      >
                        {num}
                      </text>
                    </g>
                  );
                })}

                {/* 1st Down Target Line at the 46 (between 40 and 50) */}
                <line
                  x1={258}
                  y1={36}
                  x2={258}
                  y2={244}
                  stroke="#FF8642"
                  strokeOpacity="0.78"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                />
                <text
                  x={258}
                  y={48}
                  textAnchor="middle"
                  fill="#FF8642"
                  fontSize="9"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  1ST DOWN
                </text>

                {/* 4 Cream X Defenders */}
                {[136, 174, 212, 250].map((dx, i) => (
                  <g
                    key={`x-${i}`}
                    stroke="#FAF6F0"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  >
                    <line x1={dx - 7} y1={112} x2={dx + 7} y2={126} />
                    <line x1={dx + 7} y1={112} x2={dx - 7} y2={126} />
                  </g>
                ))}

                {/* 4 Offensive Line O's + Backfield QB/RB O */}
                {[120, 158, 196, 234].map((ox, i) => (
                  <circle
                    key={`o-${i}`}
                    cx={ox}
                    cy={158}
                    r="8.5"
                    fill="none"
                    stroke="#FAF6F0"
                    strokeWidth="3"
                  />
                ))}
                <circle
                  cx={302}
                  cy={196}
                  r="8.5"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeWidth="3"
                />

                {/* Play Routes Responding to Selected Option */}
                {selectedChoice === 'pass' && (
                  <>
                    {/* Deep Pink Crossing/Post Arrow */}
                    <path
                      d="M250 144C272 104 316 74 378 66"
                      fill="none"
                      stroke="#F6B8C4"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      className={prefersReducedMotion ? '' : 'gkb-route'}
                    />
                    <path
                      d="M366 58L382 65L368 76"
                      fill="none"
                      stroke="#F6B8C4"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Butter-Yellow Checkdown / Flat Arrow */}
                    <path
                      d="M312 188C342 164 380 156 416 164"
                      fill="none"
                      stroke="#F8E8A6"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className={prefersReducedMotion ? '' : 'gkb-route'}
                    />
                    <path
                      d="M405 154L419 165L403 173"
                      fill="none"
                      stroke="#F8E8A6"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}

                {selectedChoice === 'run' && (
                  <>
                    {/* Short Blocking Nudges */}
                    <path
                      d="M196 146L186 128M234 146L242 128"
                      fill="none"
                      stroke="#FAF6F0"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    {/* Sweeping RB Run Route through the right gap */}
                    <path
                      d="M294 192C276 168 272 132 292 84"
                      fill="none"
                      stroke="#F8E8A6"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                      className={prefersReducedMotion ? '' : 'gkb-route'}
                    />
                    <path
                      d="M280 92L293 81L299 98"
                      fill="none"
                      stroke="#F8E8A6"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}

                {selectedChoice === 'punt' && (
                  <>
                    {/* Long High-Arcing Punt Trajectory Deep Downfield */}
                    <path
                      d="M302 196C355 72 430 62 492 146"
                      fill="none"
                      stroke="#F6B8C4"
                      strokeWidth="4"
                      strokeDasharray="7 6"
                      strokeLinecap="round"
                      className={prefersReducedMotion ? '' : 'gkb-route'}
                    />
                    <path
                      d="M479 144L494 149L495 133"
                      fill="none"
                      stroke="#F6B8C4"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT: TRY IT YOURSELF — Make the Call */}
        <div className="lg:col-span-6 lg:pl-4">
          <div className="flex items-center gap-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
              Try It Yourself
            </p>
            <span
              aria-hidden="true"
              className="h-[1px] w-16 sm:w-24 bg-[#5C0E1B]/35"
            />
          </div>

          <div className="relative inline-block mt-2">
            <h2
              id="make-call-heading"
              className="font-serif italic font-bold text-[#5C0E1B] text-[2.4rem] sm:text-[3.25rem] leading-[0.98] tracking-[-0.02em]"
            >
              Make the Call.
            </h2>

            {/* 3 Cherry Spark Strokes */}
            <svg
              viewBox="0 0 54 54"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -right-14 -top-2 w-10 h-10 text-[#5C0E1B]"
            >
              <path
                d="M10 40L22 10M24 44L44 18M34 48L50 38"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-2.5 text-base sm:text-[1.08rem] text-[#3B181C] leading-snug">
            It&apos;s <strong className="font-bold text-[#5C0E1B]">3rd &amp; 6</strong> at the 40. What&apos;s your move?
          </p>

          {/* Interactive Choice Pill Buttons: Pass | Run | Punt */}
          <div
            role="radiogroup"
            aria-label="Choose your 3rd down play call"
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            {CALL_OPTIONS.map((option) => {
              const isSelected = selectedChoice === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(option.id)}
                  className={`inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-2.5 rounded-full text-[15px] font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#F8E8A6] text-[#5C0E1B] border border-[#E5CE78] shadow-[0_10px_22px_-8px_rgba(92,14,27,0.3)] scale-[1.02]'
                      : 'bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/18 hover:border-[#5C0E1B]/50 hover:bg-[#FAF1E4] shadow-[0_6px_14px_-8px_rgba(92,14,27,0.16)]'
                  }`}
                >
                  {option.id === 'pass' && (
                    <PassFootballIcon className="w-6 h-4.5 shrink-0" />
                  )}
                  {option.id === 'run' && (
                    <RunnerIcon className="w-5 h-5 shrink-0" />
                  )}
                  {option.id === 'punt' && (
                    <GoalpostCategoryIcon className="w-5 h-5 shrink-0" />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Tactical Explanation & Reset Control */}
          <div className="mt-5 rounded-2xl bg-[#FFFDF9] border border-[#5C0E1B]/12 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_12px_28px_-14px_rgba(92,14,27,0.16)]">
            {activeDetails ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-serif italic font-bold text-lg text-[#5C0E1B]">
                    {activeDetails.label}: {activeDetails.headline}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold text-[#5C0E1B] hover:bg-[#FAF1E4] border border-[#5C0E1B]/20 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
                <p className="mt-2 text-sm text-[#261816] leading-relaxed">
                  {activeDetails.tacticalSummary}
                </p>
                <p className="mt-2 text-xs text-[#6B5B57] leading-relaxed">
                  {activeDetails.contextNote}
                </p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-[#6B5B57]">
                  Select <strong className="text-[#5C0E1B]">Pass</strong>,{' '}
                  <strong className="text-[#5C0E1B]">Run</strong>, or{' '}
                  <strong className="text-[#5C0E1B]">Punt</strong> above to see the play unfold on the field.
                </p>
                <button
                  type="button"
                  onClick={() => handleSelect('pass')}
                  className="inline-flex items-center justify-center min-h-[36px] px-4 py-1.5 rounded-full bg-[#5C0E1B] text-[#FAF6F0] text-xs font-semibold hover:bg-[#410812] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Try Pass
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
