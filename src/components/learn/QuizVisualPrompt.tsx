import { useId } from 'react';
import type { QuizVisualKind } from '../../types/nfl';
import { FieldSvgDefs, FieldTurfBackdrop } from './interactive/FieldStage';

export function QuizVisualPrompt({ kind }: { kind: QuizVisualKind }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="my-4 rounded-xl overflow-hidden shadow-[0_12px_28px_-14px_rgba(41,33,31,0.34)] bg-[#2B492C]">
      {(kind === 'field-redzone' || kind === 'field-100') && (
        <svg viewBox="0 0 520 102" className="w-full h-auto block" role="img" aria-label="Football field diagram">
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={520} height={102} stripes={8} padX={56} padY={12} idPrefix={uid} />
          <rect x="16" y="12" width="40" height="66" fill={`url(#${uid}-ez)`} />
          <rect x="464" y="12" width="40" height="66" fill={`url(#${uid}-ez)`} />
          <rect x="16" y="12" width="488" height="66" rx="3" fill="none" stroke="#F7F1E8" strokeWidth="1.8" />
          {kind === 'field-redzone' ? (
            <>
              <rect x="380" y="12" width="84" height="66" fill="#FACC15" fillOpacity="0.28" stroke="#FACC15" strokeWidth="2.5" />
              <rect x="386" y="34" width="72" height="22" rx="11" fill="#FACC15" />
              <text x="422" y="48.5" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">? (20 YDS)</text>
            </>
          ) : (
            <>
              <path d="M56 88H464M56 83V93M464 83V93" stroke="#FACC15" strokeWidth="2" />
              <text x="260" y="98" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="800">
                Goal Line to Goal Line = ?
              </text>
            </>
          )}
        </svg>
      )}

      {(kind === 'downs-3rd-4' || kind === 'downs-goal') && (
        <div className="flex items-center justify-between gap-4 bg-[#29211F] text-[#F7F1E8] px-4 py-3.5">
          <span className="px-3.5 py-1 rounded-full bg-[#FACC15] text-[#231B19] text-sm font-extrabold tabular-nums">
            {kind === 'downs-3rd-4' ? '3RD & 4' : '1ST & GOAL'}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E9DCCB] tabular-nums">
            {kind === 'downs-3rd-4' ? 'Ball on Opp 38' : 'Ball on Opp 6'}
          </span>
        </div>
      )}

      {(kind === 'scoring-2pt' || kind === 'scoring-safety') && (
        <svg viewBox="0 0 520 96" className="w-full h-auto block" role="img" aria-label="Scoring play schematic">
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={520} height={96} stripes={6} idPrefix={uid} />
          <rect x="370" y="10" width="130" height="76" fill={`url(#${uid}-ez)`} stroke="#F7F1E8" strokeWidth="1.6" />
          {kind === 'scoring-2pt' ? (
            <>
              <line x1="336" y1="10" x2="336" y2="86" stroke="#FACC15" strokeDasharray="4 3" strokeWidth="2.2" />
              <circle cx="336" cy="48" r="9" fill="#FACC15" stroke="#231B19" strokeWidth="1.8" />
              <path d="M348 48H415" stroke="#FACC15" strokeWidth="2.8" markerEnd={`url(#${uid}-arrow-gold)`} />
              <rect x="24" y="34" width="280" height="24" rx="12" fill="#231B19" fillOpacity="0.86" />
              <text x="164" y="50" textAnchor="middle" fill="#F7F1E8" fontSize="10.5" fontWeight="700">
                Offense runs a play from the 2-yard line after a TD
              </text>
            </>
          ) : (
            <>
              <circle cx="435" cy="48" r="14" fill="#FACC15" stroke="#231B19" strokeWidth="2" />
              <text x="435" y="52.5" textAnchor="middle" fill="#231B19" fontSize="10.5" fontWeight="800">+2</text>
              <rect x="24" y="34" width="318" height="24" rx="12" fill="#231B19" fillOpacity="0.86" />
              <text x="183" y="50" textAnchor="middle" fill="#F7F1E8" fontSize="10.5" fontWeight="700">
                Ball carrier tackled inside their own end zone
              </text>
            </>
          )}
        </svg>
      )}

      {(kind === 'position-qb-pocket' || kind === 'position-cb') && (
        <svg viewBox="0 0 520 112" className="w-full h-auto block" role="img" aria-label="Player position identification">
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={520} height={112} stripes={6} idPrefix={uid} />
          <line x1="260" y1="8" x2="260" y2="104" stroke="#F7F1E8" strokeOpacity="0.85" strokeDasharray="5 4" strokeWidth="1.8" />
          {[30, 45, 60, 75, 90].map((y) => (
            <circle key={y} cx="242" cy={y} r="6" fill={`url(#${uid}-ivory-sphere)`} stroke="#231B19" strokeOpacity="0.3" />
          ))}
          {kind === 'position-qb-pocket' ? (
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="192" cy="60" r="18" fill="#FACC15" fillOpacity="0.25" stroke="#FACC15" strokeWidth="2" />
              <circle cx="192" cy="60" r="11.5" fill="#FACC15" stroke="#231B19" strokeWidth="1.8" />
              <text x="192" y="64" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">?</text>
            </g>
          ) : (
            <>
              <circle cx="236" cy="22" r="9.5" fill="#6B1E2E" stroke="#F7F1E8" strokeWidth="1.6" />
              <text x="236" y="25.5" textAnchor="middle" fill="#F7F1E8" fontSize="8" fontWeight="700">WR</text>
              <g filter={`url(#${uid}-glow)`}>
                <rect x="282" y="10" width="24" height="24" rx="5" fill="#FACC15" stroke="#231B19" strokeWidth="1.8" />
                <text x="294" y="26" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">?</text>
              </g>
            </>
          )}
        </svg>
      )}

      {(kind === 'offense-shotgun' || kind === 'offense-playaction') && (
        <svg viewBox="0 0 520 104" className="w-full h-auto block" role="img" aria-label="Offensive play schematic">
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={520} height={104} stripes={6} idPrefix={uid} />
          <line x1="280" y1="8" x2="280" y2="96" stroke="#F7F1E8" strokeOpacity="0.82" strokeDasharray="5 4" strokeWidth="1.8" />
          {[30, 45, 60, 75].map((y) => (
            <circle key={y} cx="264" cy={y} r="6" fill={`url(#${uid}-ivory-sphere)`} />
          ))}
          <circle cx="194" cy="52" r="11" fill="#FACC15" stroke="#231B19" strokeWidth="1.8" />
          <text x="194" y="55.5" textAnchor="middle" fill="#231B19" fontSize="8.5" fontWeight="800">QB</text>
          {kind === 'offense-shotgun' ? (
            <>
              <rect x="172" y="74" width="90" height="19" rx="9.5" fill="#231B19" fillOpacity="0.86" />
              <text x="217" y="87" textAnchor="middle" fill="#FACC15" fontSize="9.5" fontWeight="700">5 yds back</text>
            </>
          ) : (
            <>
              <path d="M194 52L242 66" stroke="#F7F1E8" strokeDasharray="3 3" strokeWidth="2" />
              <path d="M264 22L420 42" stroke="#FACC15" strokeWidth="2.8" markerEnd={`url(#${uid}-arrow-gold)`} />
              <rect x="306" y="10" width="170" height="20" rx="10" fill="#231B19" fillOpacity="0.86" />
              <text x="391" y="23.5" textAnchor="middle" fill="#FACC15" fontSize="9.5" fontWeight="700">Fake handoff → deep throw</text>
            </>
          )}
        </svg>
      )}

      {(kind === 'defense-sack' || kind === 'defense-blitz') && (
        <svg viewBox="0 0 520 100" className="w-full h-auto block" role="img" aria-label="Defensive play schematic">
          <FieldSvgDefs idPrefix={uid} />
          <FieldTurfBackdrop width={520} height={100} stripes={6} idPrefix={uid} />
          <line x1="250" y1="8" x2="250" y2="92" stroke="#F7F1E8" strokeWidth="2.2" />
          <circle cx="155" cy="50" r="12" fill="#6B1E2E" stroke="#FACC15" strokeWidth="2" />
          <text x="155" y="53.5" textAnchor="middle" fill="#F7F1E8" fontSize="8.5" fontWeight="800">QB</text>
          {kind === 'defense-sack' ? (
            <>
              <rect x="65" y="14" width="176" height="22" rx="11" fill="#FACC15" />
              <text x="153" y="28.5" textAnchor="middle" fill="#231B19" fontSize="10" fontWeight="800">Tackled behind the line</text>
            </>
          ) : (
            <>
              <rect x="285" y="20" width="22" height="22" rx="5" fill="#231B19" stroke="#FACC15" strokeWidth="2" />
              <text x="296" y="34.5" textAnchor="middle" fill="#FACC15" fontSize="8" fontWeight="800">LB</text>
              <path d="M280 31L174 47" stroke="#FACC15" strokeWidth="2.8" markerEnd={`url(#${uid}-arrow-gold)`} />
              <rect x="328" y="38" width="154" height="22" rx="11" fill="#231B19" fillOpacity="0.88" />
              <text x="405" y="52.5" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="700">Extra LB rushes QB</text>
            </>
          )}
        </svg>
      )}

      {(kind === 'penalty-offside' || kind === 'penalty-dpi') && (
        <div className="flex items-center justify-between gap-4 bg-[#29211F] text-[#F7F1E8] px-4 py-3.5">
          <span className="px-3 py-1 rounded-full bg-[#FACC15] text-[#231B19] text-xs font-extrabold uppercase tracking-[0.12em] shrink-0">
            Yellow Flag
          </span>
          <span className="text-sm font-medium text-[#F7F1E8]">
            {kind === 'penalty-offside'
              ? 'Defender crosses line of scrimmage at the snap'
              : 'Defender tackles WR 35 yds downfield before ball arrives'}
          </span>
        </div>
      )}

      {(kind === 'clock-spike' || kind === 'clock-victory') && (
        <div className="flex items-center justify-between gap-4 bg-[#29211F] text-[#F7F1E8] px-4 py-3.5">
          <span className="font-serif italic font-semibold text-xl tabular-nums text-[#FACC15]">
            {kind === 'clock-spike' ? '0:18 · 0 Timeouts' : '1:10 · Leading by 4'}
          </span>
          <span className="text-xs font-medium text-[#E9DCCB]">
            {kind === 'clock-spike' ? 'QB slams ball into turf' : 'QB takes a knee'}
          </span>
        </div>
      )}
    </div>
  );
}
