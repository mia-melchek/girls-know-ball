import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { FieldSvgDefs, FieldTurfBackdrop } from './FieldStage';

interface DownsYardageSimulatorProps {
  preset?: 'fresh' | 'fourth-down';
}

interface DriveState {
  ballOn: number;
  lineToGain: number;
  down: number;
  status: 'active' | 'first-down-achieved' | 'touchdown' | 'turnover-on-downs' | 'punted' | 'field-goal';
  lastNote: string;
}

function getInitialState(preset: 'fresh' | 'fourth-down'): DriveState {
  if (preset === 'fourth-down') {
    return {
      ballOn: 66,
      lineToGain: 68,
      down: 4,
      status: 'active',
      lastNote: 'It is 4th & 2 at the opponent’s 34-yard line. Decide whether to punt, kick, or go for it.',
    };
  }
  return {
    ballOn: 25,
    lineToGain: 35,
    down: 1,
    status: 'active',
    lastNote: 'Fresh drive at your own 25-yard line. Reach the yellow 35-yard marker within 4 plays.',
  };
}

function formatYardLine(yard: number): string {
  if (yard >= 100) return 'End Zone';
  if (yard === 50) return '50-yd line';
  if (yard < 50) return `Own ${yard}`;
  return `Opp ${100 - yard}`;
}

function formatDown(down: number, yardsToGo: number, lineToGain: number): string {
  const ordinals = ['1st', '2nd', '3rd', '4th'];
  const ord = ordinals[Math.min(Math.max(down - 1, 0), 3)];
  if (lineToGain >= 100) return `${ord} & Goal`;
  return `${ord} & ${Math.max(1, yardsToGo)}`;
}

export function DownsYardageSimulator({ preset = 'fresh' }: DownsYardageSimulatorProps) {
  const [drive, setDrive] = useState<DriveState>(() => getInitialState(preset));
  const uid = useId().replace(/:/g, '');

  const yardsToGo = Math.max(1, drive.lineToGain - drive.ballOn);
  const scorebug = formatDown(drive.down, yardsToGo, drive.lineToGain);

  const simulatePlay = (yards: number, label: string) => {
    setDrive((prev) => {
      if (prev.status !== 'active' && prev.status !== 'first-down-achieved') return prev;
      const nextBall = Math.max(1, Math.min(100, prev.ballOn + yards));

      if (nextBall >= 100) {
        return {
          ballOn: 100,
          lineToGain: 100,
          down: prev.down,
          status: 'touchdown',
          lastNote: `${label}! Crossing the goal line scores a 6-point Touchdown.`,
        };
      }

      if (nextBall >= prev.lineToGain) {
        const nextTarget = Math.min(100, nextBall + 10);
        return {
          ballOn: nextBall,
          lineToGain: nextTarget,
          down: 1,
          status: 'first-down-achieved',
          lastNote: `${label} reaches the marker—chains reset to ${
            nextTarget >= 100 ? '1st & Goal' : '1st & 10'
          } at ${formatYardLine(nextBall)}!`,
        };
      }

      if (prev.down >= 4) {
        return {
          ballOn: nextBall,
          lineToGain: prev.lineToGain,
          down: 4,
          status: 'turnover-on-downs',
          lastNote: `${label} came up short on 4th down—Turnover on downs! Opponent takes over at ${formatYardLine(
            nextBall
          )}.`,
        };
      }

      const nextDown = prev.down + 1;
      const remaining = prev.lineToGain - nextBall;
      return {
        ballOn: nextBall,
        lineToGain: prev.lineToGain,
        down: nextDown,
        status: 'active',
        lastNote: `${label} moves the ball to ${formatYardLine(nextBall)}. Now ${formatDown(
          nextDown,
          remaining,
          prev.lineToGain
        )}.`,
      };
    });
  };

  const handleFourthDownChoice = (choice: 'punt' | 'fg') => {
    setDrive((prev) => {
      if (choice === 'punt') {
        return {
          ...prev,
          status: 'punted',
          lastNote: 'Punted deep! The opponent starts far back in their own territory.',
        };
      }
      const inRange = prev.ballOn >= 60;
      return {
        ...prev,
        status: 'field-goal',
        lastNote: inRange
          ? 'Field Goal is good! +3 points added safely instead of risking 4th down.'
          : 'Long 60+ yard attempt—usually too far, which is why teams punt outside the 40.',
      };
    });
  };

  const reset = () => setDrive(getInitialState(preset));

  const toSvgX = (yard: number) => 56 + (yard / 100) * 630;
  const ballX = toSvgX(drive.ballOn);
  const gainX = toSvgX(drive.lineToGain);
  const isFinished =
    drive.status === 'touchdown' ||
    drive.status === 'turnover-on-downs' ||
    drive.status === 'punted' ||
    drive.status === 'field-goal';

  return (
    <div className="space-y-4">
      {/* High-Contrast Live Scorebug Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="px-4 py-1.5 rounded-full bg-[#6B1E2E] text-[#F7F1E8] text-sm font-bold tracking-wide tabular-nums shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]">
            {drive.status === 'touchdown'
              ? 'TOUCHDOWN'
              : drive.status === 'turnover-on-downs'
              ? 'TURNOVER'
              : scorebug}
          </span>
          <span className="text-sm text-[#29211F]/80 tabular-nums">
            Ball on <strong className="text-[#29211F] font-semibold">{formatYardLine(drive.ballOn)}</strong>
          </span>
        </div>

        {/* 4 Downs Pips */}
        <div className="flex items-center gap-2" aria-label={`Down ${drive.down} of 4`}>
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#29211F]/60 mr-1">
            Down
          </span>
          {[1, 2, 3, 4].map((d) => (
            <span
              key={d}
              className={`w-7 h-7 rounded-full text-xs font-bold inline-flex items-center justify-center tabular-nums transition-colors ${
                d === drive.down && !isFinished
                  ? 'bg-[#6B1E2E] text-[#F7F1E8] shadow-sm'
                  : d < drive.down
                  ? 'bg-[#29211F]/15 text-[#29211F]/50'
                  : 'bg-[#E9DCCB] text-[#29211F]/70'
              }`}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Rich Green Turf Progress Stage */}
      <div className="w-full overflow-hidden rounded-2xl shadow-[0_20px_42px_-16px_rgba(41,33,31,0.44)] bg-[#2B492C]">
        <svg
          viewBox="0 0 740 165"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`Field position indicator showing ball on ${formatYardLine(drive.ballOn)} and first down line at ${formatYardLine(drive.lineToGain)}`}
        >
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={740} height={165} stripes={10} padX={56} padY={24} idPrefix={uid} />

          {/* Burgundy End zones */}
          <rect x="12" y="24" width="44" height="114" fill={`url(#${uid}-ez)`} />
          <rect x="686" y="24" width="42" height="114" fill={`url(#${uid}-ez)`} />
          <text x="707" y="81" textAnchor="middle" fill="#F7F1E8" fontSize="9.5" fontWeight="700" letterSpacing="1" transform="rotate(90 707 81)">
            GOAL
          </text>

          {/* Outer Frame */}
          <rect x="12" y="24" width="716" height="114" rx="3" fill="none" stroke="#F7F1E8" strokeOpacity="0.88" strokeWidth="2" />

          {/* 10-yd lines */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((yVal) => {
            const x = toSvgX(yVal);
            const label = yVal <= 50 ? yVal : 100 - yVal;
            return (
              <g key={yVal}>
                <line x1={x} y1="24" x2={x} y2="138" stroke="#F7F1E8" strokeOpacity="0.34" strokeWidth="1.2" />
                <text x={x} y="130" textAnchor="middle" fill="#F7F1E8" fillOpacity="0.82" fontSize="11" fontWeight="700">
                  {label}
                </text>
              </g>
            );
          })}

          {/* Vivid Yellow Shaded Target Span (Yards to Gain) */}
          {drive.lineToGain > drive.ballOn && (
            <rect
              x={ballX}
              y="24"
              width={Math.max(0, gainX - ballX)}
              height="114"
              fill="#FACC15"
              fillOpacity="0.22"
              className="transition-all duration-300"
            />
          )}

          {/* Line of Scrimmage (Crisp Sky-White Line + Pill Tag) */}
          <line
            x1={ballX}
            y1="20"
            x2={ballX}
            y2="142"
            stroke="#38BDF8"
            strokeWidth="3"
            className="transition-all duration-300"
          />
          <rect x={ballX - 20} y="4" width="40" height="16" rx="8" fill="#0284C7" className="transition-all duration-300" />
          <text x={ballX} y="15" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="800">
            BALL
          </text>

          {/* First-Down Line to Gain (Vivid Yellow Line + Pill Tag) */}
          <line
            x1={gainX}
            y1="20"
            x2={gainX}
            y2="142"
            stroke="#FACC15"
            strokeWidth="3.5"
            className="transition-all duration-300"
          />
          <rect x={gainX - 30} y="143" width="60" height="17" rx="8.5" fill="#FACC15" className="transition-all duration-300" />
          <text x={gainX} y="154.5" textAnchor="middle" fill="#231B19" fontSize="8.5" fontWeight="800">
            1ST DOWN
          </text>

          {/* Dimensional Football Icon */}
          <g filter={`url(#${uid}-glow)`} className="transition-all duration-300">
            <ellipse
              cx={ballX}
              cy="80"
              rx="10.5"
              ry="6.5"
              fill="#7A3B26"
              stroke="#FACC15"
              strokeWidth="1.8"
            />
            <path d={`M${ballX - 4} 80H${ballX + 4}`} stroke="#F7F1E8" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Tactile Play Simulator Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {!isFinished && (
            <>
              <button
                type="button"
                onClick={() => simulatePlay(4, 'Inside Run (+4 yds)')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#E9DCCB]/85 hover:bg-[#E9DCCB] text-xs font-medium text-[#29211F] cursor-pointer transition-colors shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)]"
              >
                Run (+4 yds)
              </button>
              <button
                type="button"
                onClick={() => simulatePlay(7, 'Quick Pass (+7 yds)')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#E9DCCB]/85 hover:bg-[#E9DCCB] text-xs font-medium text-[#29211F] cursor-pointer transition-colors shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)]"
              >
                Pass (+7 yds)
              </button>
              <button
                type="button"
                onClick={() => simulatePlay(-3, 'Tackle for Loss (-3 yds)')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#E9DCCB]/85 hover:bg-[#C97C6B]/30 text-xs font-medium text-[#29211F] cursor-pointer transition-colors shadow-[0_4px_12px_-6px_rgba(41,33,31,0.18)]"
              >
                Loss (-3 yds)
              </button>
              <button
                type="button"
                onClick={() => simulatePlay(12, 'Big Gain (+12 yds)')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#6B1E2E] text-[#F7F1E8] hover:bg-[#531522] text-xs font-medium cursor-pointer transition-colors shadow-[0_8px_18px_-6px_rgba(107,30,46,0.55)]"
              >
                Big Play (+12 yds)
              </button>
            </>
          )}

          {drive.down === 4 && !isFinished && (
            <>
              <button
                type="button"
                onClick={() => handleFourthDownChoice('punt')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#3E6B3F] text-[#F7F1E8] hover:bg-[#335A34] text-xs font-medium cursor-pointer transition-colors shadow-sm"
              >
                Punt Away
              </button>
              <button
                type="button"
                onClick={() => handleFourthDownChoice('fg')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#3E6B3F] text-[#F7F1E8] hover:bg-[#335A34] text-xs font-medium cursor-pointer transition-colors shadow-sm"
              >
                Kick Field Goal
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#E9DCCB]/70 hover:bg-[#E9DCCB] text-xs font-medium text-[#29211F] cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Elevated Explanation Card */}
      <div className="rounded-2xl bg-[#EFE5D7]/90 p-4 sm:p-5 shadow-[0_12px_28px_-14px_rgba(41,33,31,0.2)]">
        <p className="text-sm sm:text-[15px] font-medium text-[#29211F] leading-relaxed">
          {drive.lastNote}
        </p>
      </div>
    </div>
  );
}
