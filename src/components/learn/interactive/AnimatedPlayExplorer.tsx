import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

type PlayType = 'run' | 'pass' | 'play-action' | 'screen' | 'blitz' | 'two-minute';

interface PlayDefinition {
  id: PlayType;
  label: string;
  phaseLabels: [string, string, string];
  phases: [string, string, string];
  summary: string;
}

const PLAY_DEFS: Record<PlayType, PlayDefinition> = {
  run: {
    id: 'run',
    label: 'Running Play',
    phaseLabels: ['Pre-snap', 'Handoff', 'Gain'],
    phases: [
      'Offense sets up to open an inside lane.',
      'QB hands the ball cleanly to the RB charging forward.',
      'RB slices through the gap for steady yardage.',
    ],
    summary: 'Lower-risk yardage that keeps the clock moving and pulls defenders closer to the line.',
  },
  pass: {
    id: 'pass',
    label: 'Passing Play',
    phaseLabels: ['Pre-snap', 'Route & Throw', 'Catch'],
    phases: [
      'Wide receiver aligns outside; QB steps back in the pocket.',
      'WR cuts across the middle as the QB releases the pass.',
      'Ball arrives in stride for a clean chunk of yards.',
    ],
    summary: 'Higher reward through the air—capable of gaining 15+ yards in seconds.',
  },
  'play-action': {
    id: 'play-action',
    label: 'Play-Action Pass',
    phaseLabels: ['The Fake', 'LB Bites', 'Deep Window'],
    phases: [
      'QB pretends to hand the ball to the running back.',
      'Linebacker steps forward to stop the fake run.',
      'Receiver slips behind the fooled defense for an easy catch.',
    ],
    summary: 'Uses the threat of a run to pull defenders forward, opening deep space behind them.',
  },
  screen: {
    id: 'screen',
    label: 'Screen Pass',
    phaseLabels: ['Invite Rush', 'Dump Off', 'Open Lane'],
    phases: [
      'O-Line lets aggressive pass rushers fly upfield.',
      'QB flips a soft short pass behind the rush to the RB.',
      'Linemen sprint ahead to clear an open lane.',
    ],
    summary: 'Turns an opponent’s fierce pass rush against them by slipping the ball behind them.',
  },
  blitz: {
    id: 'blitz',
    label: 'Defensive Blitz',
    phaseLabels: ['Disguise', 'All-Out Rush', 'High Stakes'],
    phases: [
      'Linebacker creeps toward the line of scrimmage.',
      'Extra defenders sprint straight at the quarterback.',
      'Either a dramatic sack, or an open receiver if the throw beats it.',
    ],
    summary: 'Sending extra rushers creates pressure on the QB while leaving fewer defenders deep.',
  },
  'two-minute': {
    id: 'two-minute',
    label: 'Sideline Hurry-Up',
    phaseLabels: ['No Huddle', 'Out Route', 'Clock Stopped'],
    phases: [
      'Offense races to the line with under 2:00 left.',
      'WR cuts sharply toward the sideline boundary.',
      'Stepping out of bounds freezes the game clock.',
    ],
    summary: 'Targeting the sidelines lets a trailing team gain yards without burning precious seconds.',
  },
};

interface AnimatedPlayExplorerProps {
  mode?: 'run-pass' | 'play-action' | 'screen' | 'blitz' | 'two-minute';
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export function AnimatedPlayExplorer({ mode = 'run-pass' }: AnimatedPlayExplorerProps) {
  const initialPlay: PlayType = mode === 'run-pass' ? 'run' : mode;
  const [selectedPlay, setSelectedPlay] = useState<PlayType>(initialPlay);
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const uid = useId().replace(/:/g, '');

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    setSelectedPlay(mode === 'run-pass' ? 'run' : mode);
    setProgress(0);
    setIsPlaying(false);
  }, [mode]);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    if (prefersReducedMotion) {
      setProgress(1);
      setIsPlaying(false);
      return;
    }

    const durationMs = 2800;
    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }
      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      setProgress((prev) => {
        const next = prev + delta / durationMs;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, prefersReducedMotion]);

  const handlePlayPause = () => {
    if (progress >= 1) {
      setProgress(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleSwitchPlay = (next: PlayType) => {
    setIsPlaying(false);
    setSelectedPlay(next);
    setProgress(0);
  };

  const def = PLAY_DEFS[selectedPlay];
  const phaseIndex = progress < 0.3 ? 0 : progress < 0.72 ? 1 : 2;

  const losX = 240;
  let qb = { x: 185, y: 122 };
  let rb = { x: 135, y: 142 };
  let wr = { x: 232, y: 46 };
  let lb = { x: 350, y: 122 };
  let ball = { x: 185, y: 122 };
  let carrier: 'qb' | 'rb' | 'wr' | 'air' = 'qb';

  if (selectedPlay === 'run') {
    qb = { x: lerp(185, 165, Math.min(1, progress * 2)), y: 122 };
    if (progress < 0.35) {
      const t = progress / 0.35;
      rb = { x: lerp(135, 180, t), y: lerp(142, 122, t) };
      ball = { ...qb };
      carrier = 'qb';
    } else {
      const t = (progress - 0.35) / 0.65;
      rb = { x: lerp(180, 395, t), y: lerp(122, 98, t) };
      ball = { ...rb };
      carrier = 'rb';
    }
    lb = { x: lerp(350, 315, progress), y: lerp(122, 102, progress) };
  } else if (selectedPlay === 'pass') {
    qb = { x: lerp(185, 155, Math.min(1, progress * 2.5)), y: 122 };
    if (progress < 0.45) {
      const t = progress / 0.45;
      wr = { x: lerp(232, 340, t), y: 46 };
      ball = { ...qb };
      carrier = 'qb';
    } else if (progress < 0.85) {
      const t = (progress - 0.45) / 0.4;
      wr = { x: lerp(340, 475, t), y: lerp(46, 94, t) };
      ball = { x: lerp(155, 475, t), y: lerp(122, 94, t) - Math.sin(t * Math.PI) * 30 };
      carrier = 'air';
    } else {
      const t = (progress - 0.85) / 0.15;
      wr = { x: lerp(475, 515, t), y: 94 };
      ball = { ...wr };
      carrier = 'wr';
    }
  } else if (selectedPlay === 'play-action') {
    qb = { x: lerp(185, 160, Math.min(1, progress * 2)), y: 122 };
    rb = { x: lerp(135, 228, Math.min(1, progress * 1.8)), y: lerp(142, 124, Math.min(1, progress * 1.8)) };
    lb = { x: lerp(350, 265, Math.min(1, progress * 1.8)), y: lerp(122, 128, Math.min(1, progress * 1.8)) };
    if (progress < 0.48) {
      const t = progress / 0.48;
      wr = { x: lerp(232, 360, t), y: lerp(46, 74, t) };
      ball = { ...qb };
      carrier = 'qb';
    } else {
      const t = (progress - 0.48) / 0.52;
      wr = { x: lerp(360, 525, t), y: lerp(74, 102, t) };
      if (t < 0.75) {
        ball = { x: lerp(160, 485, t / 0.75), y: lerp(122, 96, t / 0.75) - Math.sin((t / 0.75) * Math.PI) * 32 };
        carrier = 'air';
      } else {
        ball = { ...wr };
        carrier = 'wr';
      }
    }
  } else if (selectedPlay === 'screen') {
    qb = { x: lerp(185, 140, Math.min(1, progress * 2)), y: 122 };
    lb = { x: lerp(300, 180, Math.min(1, progress * 1.5)), y: lerp(100, 120, Math.min(1, progress * 1.5)) };
    if (progress < 0.4) {
      const t = progress / 0.4;
      rb = { x: lerp(135, 175, t), y: lerp(142, 184, t) };
      ball = { ...qb };
      carrier = 'qb';
    } else {
      const t = (progress - 0.4) / 0.6;
      rb = { x: lerp(175, 420, t), y: lerp(184, 174, t) };
      if (t < 0.35) {
        ball = { x: lerp(140, 225, t / 0.35), y: lerp(122, 180, t / 0.35) };
        carrier = 'air';
      } else {
        ball = { ...rb };
        carrier = 'rb';
      }
    }
  } else if (selectedPlay === 'blitz') {
    qb = { x: lerp(185, 152, Math.min(1, progress * 2)), y: 122 };
    lb = { x: lerp(305, 165, Math.min(1, progress * 1.15)), y: lerp(80, 118, Math.min(1, progress * 1.15)) };
    wr = { x: lerp(232, 435, progress), y: 46 };
    ball = { ...qb };
    carrier = 'qb';
  } else if (selectedPlay === 'two-minute') {
    qb = { x: lerp(185, 158, Math.min(1, progress * 2.5)), y: 122 };
    if (progress < 0.45) {
      const t = progress / 0.45;
      wr = { x: lerp(232, 365, t), y: 52 };
      ball = { ...qb };
      carrier = 'qb';
    } else {
      const t = (progress - 0.45) / 0.55;
      wr = { x: 365, y: lerp(52, 20, Math.min(1, t * 1.4)) };
      if (t < 0.65) {
        ball = { x: lerp(158, 365, t / 0.65), y: lerp(122, 24, t / 0.65) };
        carrier = 'air';
      } else {
        ball = { ...wr };
        carrier = 'wr';
      }
    }
  }

  return (
    <div className="space-y-4">
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {mode === 'run-pass' ? (
          <div className="inline-flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSwitchPlay('run')}
              aria-pressed={selectedPlay === 'run'}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 ${
                selectedPlay === 'run'
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              <svg viewBox="0 0 18 18" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="11" cy="4" r="1.8" />
                <path d="M5 14L8.5 10L11 11.5L13 15M6 8.5L9.5 7.5L12.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Running Play</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchPlay('pass')}
              aria-pressed={selectedPlay === 'pass'}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 ${
                selectedPlay === 'pass'
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]'
                  : 'bg-[#E9DCCB]/85 text-[#29211F] hover:bg-[#E9DCCB]'
              }`}
            >
              <svg viewBox="0 0 18 18" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <ellipse cx="9" cy="9" rx="6.5" ry="3.8" transform="rotate(-32 9 9)" />
                <path d="M7.2 10.2L10.8 7.8" strokeLinecap="round" />
              </svg>
              <span>Passing Play</span>
            </button>
          </div>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B1E2E]">
            {def.label}
          </span>
        )}

        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#29211F]/75">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6B1E2E] border border-[#FACC15]" aria-hidden="true" />
            <span>Offense</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#29211F]/75">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#231B19] border border-[#F7F1E8]" aria-hidden="true" />
            <span>Defense</span>
          </span>
        </div>
      </div>

      {/* Rich Textured Green Turf Play Stage */}
      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg
          viewBox="0 0 640 232"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Animated play diagram for ${def.label}`}
        >
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={640} height={232} stripes={6} idPrefix={uid} />

          {/* Sideline boundary */}
          <line x1="0" y1="20" x2="640" y2="20" stroke="#F7F1E8" strokeOpacity="0.85" strokeWidth="2.4" />
          <text x="618" y="14" textAnchor="end" fill="#F7F1E8" fontSize="9" fontWeight="700" letterSpacing="1">
            SIDELINE
          </text>

          {/* Yard Lines & Numbers */}
          {[
            { x: 133, label: '20' },
            { x: 240, label: '30', isLos: true },
            { x: 347, label: '40' },
            { x: 454, label: '50' },
            { x: 561, label: '40' },
          ].map((line) => (
            <g key={`${line.x}-${line.label}`}>
              <line
                x1={line.x}
                y1="20"
                x2={line.x}
                y2="232"
                stroke="#F7F1E8"
                strokeOpacity={line.isLos ? 0.92 : 0.36}
                strokeDasharray={line.isLos ? '6 4' : undefined}
                strokeWidth={line.isLos ? 2.2 : 1.2}
              />
              <text
                x={line.x}
                y="218"
                textAnchor="middle"
                fill="#F7F1E8"
                fillOpacity="0.68"
                fontSize="13"
                fontWeight="700"
              >
                {line.label}
              </text>
            </g>
          ))}

          {/* High-Contrast Stadium Gold Route Path */}
          {selectedPlay === 'run' && (
            <path
              d="M135 142Q175 124 395 98"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#${uid}-arrow-gold)`}
            />
          )}
          {selectedPlay === 'pass' && (
            <path
              d="M232 46H340L475 94"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#${uid}-arrow-gold)`}
            />
          )}
          {selectedPlay === 'play-action' && (
            <>
              <path d="M135 142L228 124" fill="none" stroke="#F7F1E8" strokeOpacity="0.78" strokeWidth="2.2" strokeDasharray="4 4" />
              <path
                d="M232 46L360 74L525 102"
                fill="none"
                stroke="#FACC15"
                strokeWidth="2.8"
                strokeDasharray="6 4"
                markerEnd={`url(#${uid}-arrow-gold)`}
              />
            </>
          )}
          {selectedPlay === 'screen' && (
            <path
              d="M135 142Q175 184 420 174"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#${uid}-arrow-gold)`}
            />
          )}
          {selectedPlay === 'blitz' && (
            <path
              d="M305 80L165 118"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3"
              strokeDasharray="6 4"
              markerEnd={`url(#${uid}-arrow-gold)`}
            />
          )}
          {selectedPlay === 'two-minute' && (
            <path
              d="M232 52H365V22"
              fill="none"
              stroke="#FACC15"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#${uid}-arrow-gold)`}
            />
          )}

          {/* Dimensional Offensive Linemen */}
          {[96, 114, 132, 150].map((y) => (
            <circle
              key={y}
              cx={losX - 20}
              cy={y}
              r="8.5"
              fill={`url(#${uid}-ivory-sphere)`}
              stroke="#29211F"
              strokeOpacity="0.3"
              strokeWidth="1"
              filter={`url(#${uid}-shadow)`}
            />
          ))}

          {/* High-Contrast Defense LB / Rusher (Deep Espresso Charcoal on Green Turf) */}
          <g filter={selectedPlay === 'blitz' ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}>
            <rect
              x={lb.x - 13}
              y={lb.y - 13}
              width="26"
              height="26"
              rx="6"
              fill="#231B19"
              stroke={selectedPlay === 'blitz' ? '#FACC15' : '#F7F1E8'}
              strokeWidth={selectedPlay === 'blitz' ? 2.4 : 1.8}
            />
            <text x={lb.x} y={lb.y + 3.5} textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700">
              LB
            </text>
          </g>

          {/* WR */}
          <g filter={carrier === 'wr' ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}>
            <circle
              cx={wr.x}
              cy={wr.y}
              r="12.5"
              fill="#6B1E2E"
              stroke={carrier === 'wr' ? '#FACC15' : '#F7F1E8'}
              strokeWidth={carrier === 'wr' ? 2.6 : 1.8}
            />
            <text x={wr.x} y={wr.y + 3.5} textAnchor="middle" fill="#F7F1E8" fontSize="9" fontWeight="700">
              WR
            </text>
          </g>

          {/* RB */}
          <g filter={carrier === 'rb' ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}>
            <circle
              cx={rb.x}
              cy={rb.y}
              r="12.5"
              fill="#6B1E2E"
              stroke={carrier === 'rb' ? '#FACC15' : '#F7F1E8'}
              strokeWidth={carrier === 'rb' ? 2.6 : 1.8}
            />
            <text x={rb.x} y={rb.y + 3.5} textAnchor="middle" fill="#F7F1E8" fontSize="9" fontWeight="700">
              RB
            </text>
          </g>

          {/* QB */}
          <g filter={carrier === 'qb' ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}>
            <circle
              cx={qb.x}
              cy={qb.y}
              r="13.5"
              fill="#521422"
              stroke={carrier === 'qb' ? '#FACC15' : '#F7F1E8'}
              strokeWidth={carrier === 'qb' ? 2.6 : 2}
            />
            <text x={qb.x} y={qb.y + 3.5} textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700">
              QB
            </text>
          </g>

          {/* Football with crisp laces & stadium gold highlight when in air */}
          <g filter={carrier === 'air' ? `url(#${uid}-glow)` : `url(#${uid}-shadow)`}>
            <ellipse
              cx={ball.x + 10}
              cy={ball.y - 9}
              rx="8.8"
              ry="5.4"
              fill="#7A3B26"
              stroke={carrier === 'air' ? '#FACC15' : '#F7F1E8'}
              strokeWidth={carrier === 'air' ? 1.8 : 1.3}
              transform={`rotate(-20 ${ball.x + 10} ${ball.y - 9})`}
            />
            <path
              d={`M${ball.x + 7} ${ball.y - 8}L${ball.x + 13} ${ball.y - 10}`}
              stroke="#F7F1E8"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Play, Pause, Reset & Segmented Progress Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePlayPause}
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#6B1E2E] text-[#F7F1E8] hover:bg-[#531522] text-xs font-medium cursor-pointer shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)] transition-all duration-200"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{progress >= 1 ? 'Replay' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full bg-[#E9DCCB]/85 hover:bg-[#E9DCCB] text-xs font-medium text-[#29211F] cursor-pointer shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Segmented Progress Track + Tabular % */}
        <div className="flex items-center gap-3 min-w-[160px]">
          <div className="flex-1 h-1.5 bg-[#E9DCCB] rounded-full overflow-hidden relative">
            <div
              className="h-full bg-[#6B1E2E] rounded-full transition-[width] duration-75"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-[#6B1E2E] tabular-nums w-9 text-right">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Elevated Phase Explanation Card */}
      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)] flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="inline-flex items-center gap-2.5 sm:pr-5 sm:border-r border-[#29211F]/12 shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#C97C6B]/25 text-[#6B1E2E] inline-flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <ellipse cx="10" cy="10" rx="6.5" ry="3.8" transform="rotate(-30 10 10)" />
              <path d="M8 11.2L12 8.8" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif italic font-semibold text-lg text-[#6B1E2E] whitespace-nowrap">
            {def.phaseLabels[phaseIndex]}
          </span>
        </div>

        <div className="min-w-0">
          <p className="text-sm sm:text-[15px] font-medium text-[#29211F]">
            {def.phases[phaseIndex]}
          </p>
          <p className="mt-0.5 text-xs text-[#29211F]/70 leading-relaxed">{def.summary}</p>
        </div>
      </div>
    </div>
  );
}
