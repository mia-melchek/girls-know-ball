import { Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

export type SeeItInActionKind = 'play-action' | 'zone-defense' | 'fourth-down';
type FourthDownChoice = 'go' | 'fg' | 'punt';

interface PlayDefinition {
  id: SeeItInActionKind;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  phases: [string, string, string];
  takeaway: string;
}

const PLAY_DEFINITIONS: Record<SeeItInActionKind, PlayDefinition> = {
  'play-action': {
    id: 'play-action',
    tabLabel: 'Play Action',
    eyebrow: 'Offensive Deception',
    title: 'Fake the run to open the pass.',
    summary:
      'The quarterback pretends to hand the ball to the running back. When defenders step forward to stop the run, a wide-open window opens behind them for a receiver.',
    phases: [
      '1. Pre-Snap: Linebackers watch the running back closely.',
      '2. The Action: QB fakes the handoff; defenders bite forward.',
      '3. Why It Worked: Wide receiver slips behind the frozen defense for an easy catch.',
    ],
    takeaway:
      'Play action works best when the defense genuinely expects a run — the fake creates separation without needing extra blockers.',
  },
  'zone-defense': {
    id: 'zone-defense',
    tabLabel: 'Zone Defense',
    eyebrow: 'Defensive Coverage',
    title: 'Guard an area, not one person.',
    summary:
      'Each defender protects a designated patch of grass and watches the quarterback’s eyes rather than chasing one receiver all the way across the field.',
    phases: [
      '1. Pre-Snap: Defenders align over five overlapping coverage zones.',
      '2. The Action: Receivers sprint across routes into different zones.',
      '3. Why It Worked: Defenders hand off threats cleanly and jump the thrown pass.',
    ],
    takeaway:
      'Zone coverage prevents big surprise plays over the top and lets defenders react the moment the quarterback starts to throw.',
  },
  'fourth-down': {
    id: 'fourth-down',
    tabLabel: 'Fourth Down',
    eyebrow: 'Game-Changing Decision',
    title: 'One last chance — or change possession.',
    summary:
      'On 4th down, the offense faces a fork in the road: risk turnover on downs by trying for the first down, kick a 3-point field goal, or punt to pin the opponent deep.',
    phases: [
      '1. Pre-Snap: 4th down & 2 at the opponent’s 38-yard line.',
      '2. The Action: Watch how your chosen call unfolds on the field.',
      '3. Why It Worked: Field position, score, and clock dictate the smartest call.',
    ],
    takeaway:
      'If the offense fails to reach the yellow line on 4th down, the other team immediately takes over right at that spot.',
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

interface SeeItInActionFieldProps {
  activePlay: SeeItInActionKind;
  onPlayChange: (play: SeeItInActionKind) => void;
}

export function SeeItInActionField({ activePlay, onPlayChange }: SeeItInActionFieldProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [fourthDownChoice, setFourthDownChoice] = useState<FourthDownChoice>('go');

  const play = PLAY_DEFINITIONS[activePlay];

  useEffect(() => {
    setProgress(prefersReducedMotion ? 1 : 0);
    setIsPlaying(false);
  }, [activePlay, fourthDownChoice, prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying) return;
    if (prefersReducedMotion) {
      setProgress(1);
      setIsPlaying(false);
      return;
    }

    let rafId = 0;
    const durationMs = 4200;
    const startProgress = progress >= 1 ? 0 : progress;
    const startTime = performance.now() - startProgress * durationMs;

    const tick = (now: number) => {
      const next = clamp01((now - startTime) / durationMs);
      setProgress(next);
      if (next < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, prefersReducedMotion]);

  const handleTogglePlay = () => {
    if (prefersReducedMotion) {
      setProgress(1);
      setIsPlaying(false);
      return;
    }
    if (progress >= 1) {
      setProgress(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const activePhaseIndex = progress < 0.34 ? 0 : progress < 0.74 ? 1 : 2;

  // Compute coordinates on a 760 x 380 SVG field
  // Line of scrimmage sits near x = 285
  const paFakeT = clamp01(progress / 0.42);
  const paRouteT = clamp01(progress / 0.72);
  const paThrowT = clamp01((progress - 0.52) / 0.38);

  const paQbX = lerp(240, 212, paFakeT);
  const paRbX = lerp(215, 290, paFakeT);
  const paRbY = lerp(215, 195, paFakeT);
  const paWrX = progress < 0.3 ? lerp(282, 360, progress / 0.3) : lerp(360, 560, paRouteT);
  const paWrY = progress < 0.3 ? lerp(88, 92, progress / 0.3) : lerp(92, 132, paRouteT);
  const paLbTopX = lerp(365, 315, paFakeT);
  const paLbBotX = lerp(375, 322, paFakeT);
  const paBallX = progress < 0.52 ? paQbX + 8 : lerp(paQbX + 8, paWrX, paThrowT);
  const paBallY = progress < 0.52 ? 190 : lerp(190, paWrY, paThrowT) - Math.sin(paThrowT * Math.PI) * 34;

  // Zone defense coordinates
  const zdDropT = clamp01(progress / 0.65);
  const zdThrowT = clamp01((progress - 0.58) / 0.36);
  const zdQbX = lerp(240, 205, clamp01(progress / 0.4));
  const zdWr1X = lerp(282, 435, clamp01(progress / 0.75));
  const zdWr1Y = lerp(96, 152, clamp01(progress / 0.75));
  const zdWr2X = lerp(282, 465, clamp01(progress / 0.75));
  const zdWr2Y = lerp(282, 224, clamp01(progress / 0.75));
  const zdDefenderX = lerp(395, 435, zdDropT);
  const zdDefenderY = lerp(165, 156, zdDropT);
  const zdBallX = progress < 0.58 ? zdQbX + 8 : lerp(zdQbX + 8, zdDefenderX, zdThrowT);
  const zdBallY = progress < 0.58 ? 190 : lerp(190, zdDefenderY, zdThrowT) - Math.sin(zdThrowT * Math.PI) * 26;

  // Fourth down coordinates (Line of scrimmage = 420, First down line = 468, Goalpost = 685)
  const fdT = clamp01(progress / 0.85);
  const fdRunnerX = lerp(380, 488, fdT);
  const fdRunnerY = lerp(192, 150, fdT);
  const fdKickBallX =
    fourthDownChoice === 'fg'
      ? lerp(355, 692, fdT)
      : lerp(350, 640, fdT);
  const fdKickBallY =
    fourthDownChoice === 'fg'
      ? lerp(190, 190, fdT) - Math.sin(fdT * Math.PI) * 84
      : lerp(190, 148, fdT) - Math.sin(fdT * Math.PI) * 105;

  return (
    <section
      id="see-it-in-action"
      aria-labelledby="see-it-in-action-heading"
      className="relative bg-[#3D4626] text-[#FAF6F0] py-14 sm:py-20 overflow-hidden"
    >
      {/* Subtle Top & Bottom Organic Wave Edges */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="w-full h-8 sm:h-11 absolute top-0 left-0 text-[#FAF6F0] pointer-events-none"
      >
        <path
          d="M0 0H1440V18C1220 48 980 6 720 26C460 46 210 10 0 32V0Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F8E8A6]">
                Interactive Playbook
              </p>
              <span aria-hidden="true" className="h-[1px] w-14 bg-[#F8E8A6]/45" />
            </div>
            <h2
              id="see-it-in-action-heading"
              className="mt-2 font-condensed font-bold uppercase text-4xl sm:text-5xl lg:text-[3.4rem] leading-[0.94] tracking-[-0.02em] text-[#FAF6F0]"
            >
              SEE IT <span className="font-serif italic font-semibold lowercase text-[#F6C8CF]">in action.</span>
            </h2>
          </div>

          {/* Play Selector Tabs */}
          <div
            role="tablist"
            aria-label="Choose a play concept to animate"
            className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#2B321A] border border-[#FAF6F0]/14 self-start lg:self-auto"
          >
            {(['play-action', 'zone-defense', 'fourth-down'] as SeeItInActionKind[]).map((id) => {
              const selected = activePlay === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onPlayChange(id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#F8E8A6] text-[#261816] shadow-sm'
                      : 'text-[#FAF6F0]/85 hover:text-[#FAF6F0] hover:bg-[#FAF6F0]/10'
                  }`}
                >
                  {PLAY_DEFINITIONS[id].tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Field + Play Breakdown Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: Stylized Animated Football Field */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#556134] border-[4px] border-[#FAF6F0] p-3 sm:p-4 shadow-[0_24px_48px_-20px_rgba(20,24,12,0.65)]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#5C0E1B] hover:bg-[#470A14] text-[#FAF6F0] text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Play</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{progress >= 1 ? 'Replay Play' : 'Run Play'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset play animation"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#FAF6F0]/14 hover:bg-[#FAF6F0]/22 text-[#FAF6F0] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Fourth Down Choice Pills */}
                {activePlay === 'fourth-down' && (
                  <div
                    role="group"
                    aria-label="Fourth down decision"
                    className="inline-flex items-center gap-1 rounded-full bg-[#2B321A]/85 p-1"
                  >
                    {(
                      [
                        { id: 'go', label: 'Go For It' },
                        { id: 'fg', label: 'Field Goal' },
                        { id: 'punt', label: 'Punt' },
                      ] as { id: FourthDownChoice; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={fourthDownChoice === opt.id}
                        onClick={() => setFourthDownChoice(opt.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                          fourthDownChoice === opt.id
                            ? 'bg-[#F8E8A6] text-[#261816]'
                            : 'text-[#FAF6F0]/80 hover:text-[#FAF6F0]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <svg
                viewBox="0 0 760 380"
                className="w-full h-auto rounded-2xl bg-[#4D592E] border-2 border-[#FAF6F0]/80"
                role="img"
                aria-label={`Animated football diagram showing ${play.tabLabel}`}
              >
                {/* Field Stripes */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => (
                  <rect
                    key={idx}
                    x={50 + idx * 66}
                    y="10"
                    width="66"
                    height="360"
                    fill={idx % 2 === 0 ? '#556134' : '#4E592F'}
                  />
                ))}

                {/* End Zones */}
                <rect x="10" y="10" width="40" height="360" fill="#5C0E1B" fillOpacity="0.45" />
                <rect x="710" y="10" width="40" height="360" fill="#5C0E1B" fillOpacity="0.45" />

                {/* Yard Lines & Numbers */}
                {[10, 20, 30, 40, 50, 40, 30, 20, 10].map((yd, idx) => {
                  const x = 116 + idx * 66;
                  return (
                    <g key={`${yd}-${idx}`}>
                      <line
                        x1={x}
                        y1="10"
                        x2={x}
                        y2="370"
                        stroke="#FAF6F0"
                        strokeOpacity="0.35"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x}
                        y="354"
                        textAnchor="middle"
                        fill="#FAF6F0"
                        fillOpacity="0.65"
                        fontSize="13"
                        fontWeight="700"
                      >
                        {yd}
                      </text>
                      <text
                        x={x}
                        y="32"
                        textAnchor="middle"
                        fill="#FAF6F0"
                        fillOpacity="0.65"
                        fontSize="13"
                        fontWeight="700"
                      >
                        {yd}
                      </text>
                    </g>
                  );
                })}

                {/* Outer Boundary */}
                <rect
                  x="10"
                  y="10"
                  width="740"
                  height="360"
                  rx="10"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeWidth="2.5"
                />

                {/* PLAY 1: PLAY ACTION */}
                {activePlay === 'play-action' && (
                  <g>
                    {/* Line of Scrimmage */}
                    <line
                      x1="282"
                      y1="14"
                      x2="282"
                      y2="366"
                      stroke="#7CC6FE"
                      strokeOpacity="0.7"
                      strokeWidth="2.5"
                    />
                    <text x="290" y="54" fill="#7CC6FE" fontSize="11" fontWeight="700">
                      LINE OF SCRIMMAGE
                    </text>

                    {/* Planned Route Paths */}
                    <path
                      d="M215 215C242 206 268 198 290 195"
                      stroke="#F8E8A6"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                      fill="none"
                    />
                    <path
                      d="M282 88L360 92L560 132"
                      stroke="#F6C8CF"
                      strokeWidth="3"
                      strokeDasharray="6 5"
                      fill="none"
                    />

                    {/* Offensive Line */}
                    {[152, 171, 190, 209, 228].map((y) => (
                      <circle key={y} cx="268" cy={y} r="7.5" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2" />
                    ))}

                    {/* Defenders (Bite toward RB fake) */}
                    {[
                      { x: paLbTopX, y: 150, label: 'LB' },
                      { x: paLbBotX, y: 224, label: 'LB' },
                      { x: 475, y: 82, label: 'CB' },
                    ].map((d, idx) => (
                      <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                        <circle r="12" fill="#5C0E1B" stroke="#F6C8CF" strokeWidth="2" />
                        <text textAnchor="middle" y="4" fill="#FAF6F0" fontSize="9.5" fontWeight="800">
                          {d.label}
                        </text>
                      </g>
                    ))}

                    {/* QB, RB, WR */}
                    <g transform={`translate(${paQbX}, 190)`}>
                      <circle r="13" fill="#F8E8A6" stroke="#261816" strokeWidth="2.2" />
                      <text textAnchor="middle" y="4" fill="#261816" fontSize="10" fontWeight="800">
                        QB
                      </text>
                    </g>
                    <g transform={`translate(${paRbX}, ${paRbY})`}>
                      <circle r="12" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2.2" />
                      <text textAnchor="middle" y="4" fill="#5C0E1B" fontSize="9.5" fontWeight="800">
                        RB
                      </text>
                    </g>
                    <g transform={`translate(${paWrX}, ${paWrY})`}>
                      <circle r="13" fill="#F6C8CF" stroke="#5C0E1B" strokeWidth="2.2" />
                      <text textAnchor="middle" y="4" fill="#5C0E1B" fontSize="9.5" fontWeight="800">
                        WR
                      </text>
                    </g>

                    {/* Football */}
                    <ellipse
                      cx={paBallX}
                      cy={paBallY}
                      rx="9"
                      ry="5.5"
                      fill="#8B3F22"
                      stroke="#FAF6F0"
                      strokeWidth="1.5"
                    />
                    {progress >= 0.88 && (
                      <g transform={`translate(${paWrX + 20}, ${paWrY - 22})`}>
                        <rect x="-2" y="-14" width="112" height="22" rx="11" fill="#F8E8A6" />
                        <text x="54" y="1" textAnchor="middle" fill="#261816" fontSize="10.5" fontWeight="800">
                          WIDE OPEN CATCH!
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* PLAY 2: ZONE DEFENSE */}
                {activePlay === 'zone-defense' && (
                  <g>
                    {/* Shaded Zone Bubbles */}
                    <ellipse
                      cx="350"
                      cy="102"
                      rx="46"
                      ry="34"
                      fill="#F8E8A6"
                      fillOpacity="0.22"
                      stroke="#F8E8A6"
                      strokeDasharray="5 4"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="350"
                      cy="274"
                      rx="46"
                      ry="34"
                      fill="#F8E8A6"
                      fillOpacity="0.22"
                      stroke="#F8E8A6"
                      strokeDasharray="5 4"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="442"
                      cy="188"
                      rx="58"
                      ry="48"
                      fill="#F6C8CF"
                      fillOpacity="0.24"
                      stroke="#F6C8CF"
                      strokeDasharray="5 4"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="562"
                      cy="118"
                      rx="52"
                      ry="44"
                      fill="#F8E8A6"
                      fillOpacity="0.2"
                      stroke="#F8E8A6"
                      strokeDasharray="5 4"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="562"
                      cy="262"
                      rx="52"
                      ry="44"
                      fill="#F8E8A6"
                      fillOpacity="0.2"
                      stroke="#F8E8A6"
                      strokeDasharray="5 4"
                      strokeWidth="2"
                    />

                    {/* Line of Scrimmage */}
                    <line x1="282" y1="14" x2="282" y2="366" stroke="#7CC6FE" strokeOpacity="0.65" strokeWidth="2" />

                    {/* Offensive Line */}
                    {[152, 171, 190, 209, 228].map((y) => (
                      <circle key={y} cx="268" cy={y} r="7" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2" />
                    ))}

                    {/* Receivers Running Through Zones */}
                    <path d="M282 96L435 152" stroke="#FAF6F0" strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="2" />
                    <path d="M282 282L465 224" stroke="#FAF6F0" strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="2" />

                    <g transform={`translate(${zdWr1X}, ${zdWr1Y})`}>
                      <circle r="12" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2" />
                      <text textAnchor="middle" y="4" fill="#5C0E1B" fontSize="9.5" fontWeight="800">
                        WR
                      </text>
                    </g>
                    <g transform={`translate(${zdWr2X}, ${zdWr2Y})`}>
                      <circle r="12" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2" />
                      <text textAnchor="middle" y="4" fill="#5C0E1B" fontSize="9.5" fontWeight="800">
                        WR
                      </text>
                    </g>

                    {/* Zone Defenders Anchored */}
                    {[
                      { x: 350, y: 102, label: 'CB' },
                      { x: 350, y: 274, label: 'CB' },
                      { x: 560, y: 118, label: 'S' },
                      { x: 560, y: 262, label: 'S' },
                    ].map((d, idx) => (
                      <g key={idx} transform={`translate(${d.x}, ${d.y})`}>
                        <circle r="12" fill="#5C0E1B" stroke="#F8E8A6" strokeWidth="2" />
                        <text textAnchor="middle" y="4" fill="#FAF6F0" fontSize="9.5" fontWeight="800">
                          {d.label}
                        </text>
                      </g>
                    ))}

                    {/* Key Zone Defender Jumping the Crossing Route */}
                    <g transform={`translate(${zdDefenderX}, ${zdDefenderY})`}>
                      <circle r="13.5" fill="#5C0E1B" stroke="#F6C8CF" strokeWidth="2.5" />
                      <text textAnchor="middle" y="4" fill="#FAF6F0" fontSize="9.5" fontWeight="800">
                        LB
                      </text>
                    </g>

                    {/* QB & Football */}
                    <g transform={`translate(${zdQbX}, 190)`}>
                      <circle r="13" fill="#F8E8A6" stroke="#261816" strokeWidth="2.2" />
                      <text textAnchor="middle" y="4" fill="#261816" fontSize="10" fontWeight="800">
                        QB
                      </text>
                    </g>
                    <ellipse
                      cx={zdBallX}
                      cy={zdBallY}
                      rx="9"
                      ry="5.5"
                      fill="#8B3F22"
                      stroke="#FAF6F0"
                      strokeWidth="1.5"
                    />

                    {progress >= 0.9 && (
                      <g transform={`translate(${zdDefenderX + 18}, ${zdDefenderY - 24})`}>
                        <rect x="-2" y="-14" width="128" height="22" rx="11" fill="#F6C8CF" />
                        <text x="62" y="1" textAnchor="middle" fill="#5C0E1B" fontSize="10.5" fontWeight="800">
                          PASS BROKEN UP!
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* PLAY 3: FOURTH DOWN */}
                {activePlay === 'fourth-down' && (
                  <g>
                    {/* Line of Scrimmage & Yellow First Down Line */}
                    <line x1="420" y1="14" x2="420" y2="366" stroke="#7CC6FE" strokeWidth="2.5" />
                    <line x1="472" y1="14" x2="472" y2="366" stroke="#F8E8A6" strokeWidth="3.5" />
                    <text x="478" y="54" fill="#F8E8A6" fontSize="11" fontWeight="800">
                      1ST DOWN LINE
                    </text>

                    {/* Yellow Goalposts in Right Endzone */}
                    <path
                      d="M726 154V226M726 190H744"
                      stroke="#F8E8A6"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />

                    {fourthDownChoice === 'go' && (
                      <>
                        <path
                          d="M380 192C416 178 446 160 488 150"
                          stroke="#F8E8A6"
                          strokeWidth="3"
                          strokeDasharray="6 4"
                          fill="none"
                        />
                        {[156, 174, 192, 210, 228].map((y) => (
                          <circle key={y} cx="405" cy={y} r="7" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2" />
                        ))}
                        <g transform={`translate(${fdRunnerX}, ${fdRunnerY})`}>
                          <circle r="13.5" fill="#F8E8A6" stroke="#261816" strokeWidth="2.2" />
                          <text textAnchor="middle" y="4" fill="#261816" fontSize="9.5" fontWeight="800">
                            RB
                          </text>
                        </g>
                        {progress >= 0.85 && (
                          <g transform="translate(510, 128)">
                            <rect x="0" y="-14" width="136" height="24" rx="12" fill="#F8E8A6" />
                            <text x="68" y="2" textAnchor="middle" fill="#261816" fontSize="10.5" fontWeight="800">
                              NEW 1ST DOWN!
                            </text>
                          </g>
                        )}
                      </>
                    )}

                    {(fourthDownChoice === 'fg' || fourthDownChoice === 'punt') && (
                      <>
                        <g transform="translate(345, 190)">
                          <circle r="13.5" fill="#FAF6F0" stroke="#5C0E1B" strokeWidth="2.2" />
                          <text textAnchor="middle" y="4" fill="#5C0E1B" fontSize="10" fontWeight="800">
                            {fourthDownChoice === 'fg' ? 'K' : 'P'}
                          </text>
                        </g>
                        <path
                          d={
                            fourthDownChoice === 'fg'
                              ? 'M355 190Q525 90 692 190'
                              : 'M350 190Q495 55 640 148'
                          }
                          stroke="#F8E8A6"
                          strokeOpacity="0.55"
                          strokeWidth="2.5"
                          strokeDasharray="6 5"
                          fill="none"
                        />
                        <ellipse
                          cx={fdKickBallX}
                          cy={fdKickBallY}
                          rx="10"
                          ry="6"
                          fill="#8B3F22"
                          stroke="#FAF6F0"
                          strokeWidth="1.5"
                        />
                        {progress >= 0.85 && (
                          <g transform="translate(532, 92)">
                            <rect x="0" y="-14" width="154" height="24" rx="12" fill="#F8E8A6" />
                            <text x="77" y="2" textAnchor="middle" fill="#261816" fontSize="10.5" fontWeight="800">
                              {fourthDownChoice === 'fg' ? 'GOOD! +3 POINTS' : 'PINNED DEEP AT THE 10'}
                            </text>
                          </g>
                        )}
                      </>
                    )}
                  </g>
                )}
              </svg>

              {/* Clickable Progress / Phase Timeline */}
              <div className="mt-3 px-1">
                <div className="w-full h-2 rounded-full bg-[#2B321A] overflow-hidden">
                  <div
                    className="h-full bg-[#F8E8A6] transition-all duration-100"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Step-by-Step Phase Breakdown */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#F8E8A6] text-[#5C0E1B] text-[10.5px] font-bold uppercase tracking-[0.16em]">
                {play.eyebrow}
              </span>
              <h3 className="mt-3 font-serif italic font-bold text-3xl sm:text-[2.3rem] leading-[1.06] text-[#FAF6F0]">
                {play.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#FAF6F0]/88 leading-relaxed">
                {play.summary}
              </p>
            </div>

            <div className="space-y-2.5">
              {play.phases.map((step, idx) => {
                const isCurrent = activePhaseIndex === idx;
                const targetProgress = idx === 0 ? 0.15 : idx === 1 ? 0.55 : 1;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setProgress(targetProgress);
                    }}
                    className={`w-full text-left rounded-2xl px-4 py-3 text-xs sm:text-sm transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#FAF6F0] text-[#261816] font-semibold shadow-md'
                        : 'bg-[#2B321A]/70 text-[#FAF6F0]/82 hover:bg-[#2B321A]'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#5C0E1B] p-4 sm:p-5 border border-[#FAF6F0]/12">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#F8E8A6]">
                The Big Takeaway
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#FAF6F0]/92 leading-relaxed">
                {play.takeaway}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
