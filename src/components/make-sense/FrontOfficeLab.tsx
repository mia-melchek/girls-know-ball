import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export type FrontOfficeMode = 'draft' | 'cap';

interface FictionalProspect {
  id: string;
  name: string;
  position: string;
  archetype: string;
  strengths: string[];
  tradeOff: string;
  decisionExplanation: string;
}

const FICTIONAL_PROSPECTS: FictionalProspect[] = [
  {
    id: 'qb-prospect',
    name: 'Avery Quinn',
    position: 'Quarterback (QB)',
    archetype: 'Poised Pocket Passer',
    strengths: ['Quick pre-snap reads', 'Accurate deep touch', 'Calm under pressure'],
    tradeOff: 'Less mobile outside the pocket — needs dependable offensive line protection.',
    decisionExplanation:
      'Taking a quarterback early is the highest-upside gamble in the Draft. Because your team holds a top-5 pick after a tough season, landing a franchise passer on a four-year rookie deal can transform your entire offense while keeping payroll flexible.',
  },
  {
    id: 'edge-prospect',
    name: 'Jordan Cole',
    position: 'Edge Rusher (EDGE)',
    archetype: 'Explosive Pass Rusher',
    strengths: ['Fast first-step burst', 'Relentless pursuit', 'Disrupts third downs'],
    tradeOff: 'Helps the defense dominate immediately, but will not score points if the offense stalls.',
    decisionExplanation:
      'Pass rushers are prized early in the first round because disrupting the opposing quarterback helps every cornerback behind them. General managers often choose this route when they already trust their current quarterback or want to build around defense first.',
  },
  {
    id: 'ot-prospect',
    name: 'Devon Brooks',
    position: 'Offensive Tackle (OT)',
    archetype: 'Franchise Blind-Side Protector',
    strengths: ['Heavy anchor vs. blitzes', 'Opens wide running lanes', 'Day-one starter reliability'],
    tradeOff: 'Rarely makes flashy highlight reels, even though every offensive play depends on him.',
    decisionExplanation:
      'Drafting an elite offensive tackle is the ultimate long-term investment. Protecting the quarterback and clearing gaps in the run game stabilizes the entire offense for a decade, especially for rebuilding rosters picking near the top.',
  },
];

interface CapBucket {
  id: 'qb' | 'skill' | 'front' | 'secondary';
  title: string;
  description: string;
  tiers: { label: string; cost: number; note: string }[];
}

const CAP_LIMIT = 250;

const CAP_BUCKETS: CapBucket[] = [
  {
    id: 'qb',
    title: 'Quarterback Room',
    description: 'The most expensive single contract on nearly every roster.',
    tiers: [
      { label: 'Rookie Deal', cost: 15, note: 'Frees massive cash for stars elsewhere.' },
      { label: 'Veteran Starter', cost: 48, note: 'Steady play at a moderate share.' },
      { label: 'Superstar Contract', cost: 68, note: 'Top-tier QB eats over a quarter of the cap.' },
    ],
  },
  {
    id: 'skill',
    title: 'Receivers & Offensive Line',
    description: 'Protectors up front and playmakers catching passes downfield.',
    tiers: [
      { label: 'Young Core', cost: 40, note: 'High upside, thinner depth behind starters.' },
      { label: 'Balanced Group', cost: 62, note: 'One proven star plus reliable role players.' },
      { label: 'Loaded Offense', cost: 88, note: 'Elite weapons everywhere — tightens defense.' },
    ],
  },
  {
    id: 'front',
    title: 'Defensive Front & Pass Rush',
    description: 'Linemen and edge rushers who stop the run and pressure QBs.',
    tiers: [
      { label: 'Rotation Unit', cost: 35, note: 'Affordable committee relying on scheme.' },
      { label: 'Anchored Front', cost: 58, note: 'One premier rusher paired with solid tackles.' },
      { label: 'Dominant Line', cost: 80, note: 'Relentless pressure without extra blitzers.' },
    ],
  },
  {
    id: 'secondary',
    title: 'Secondary & Special Teams',
    description: 'Cornerbacks, safeties, kickers, and game-day depth.',
    tiers: [
      { label: 'Value Coverage', cost: 32, note: 'Leans on zone defense and young corners.' },
      { label: 'Steady Unit', cost: 50, note: 'Reliable starters with special-teams depth.' },
      { label: 'Shutdown Crew', cost: 72, note: 'Lockdown man coverage across the field.' },
    ],
  },
];

const INITIAL_ALLOCATION: Record<CapBucket['id'], number> = {
  qb: 48,
  skill: 62,
  front: 58,
  secondary: 50,
};

interface FrontOfficeLabProps {
  mode: FrontOfficeMode;
  onModeChange: (mode: FrontOfficeMode) => void;
}

export function FrontOfficeLab({ mode, onModeChange }: FrontOfficeLabProps) {
  const [selectedProspectId, setSelectedProspectId] = useState<string | null>(null);
  const [capAllocation, setCapAllocation] =
    useState<Record<CapBucket['id'], number>>(INITIAL_ALLOCATION);

  const selectedProspect =
    FICTIONAL_PROSPECTS.find((p) => p.id === selectedProspectId) ?? null;

  const totalSpent = Object.values(capAllocation).reduce((sum, val) => sum + val, 0);
  const remainingCap = CAP_LIMIT - totalSpent;
  const isOverCap = remainingCap < 0;
  const spendPercent = Math.min(100, Math.round((totalSpent / CAP_LIMIT) * 100));

  return (
    <section
      id="front-office-lab"
      aria-labelledby="front-office-heading"
      className="relative max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#5C0E1B]/12">
        <div>
          <div className="flex items-center gap-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5C0E1B]">
              Try It Yourself
            </p>
            <span aria-hidden="true" className="h-[1px] w-14 bg-[#5C0E1B]/40" />
          </div>
          <h2
            id="front-office-heading"
            className="mt-2 font-serif italic font-bold text-[#5C0E1B] text-3xl sm:text-[2.65rem] leading-[1.02] tracking-[-0.02em]"
          >
            Run the Front Office.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3B181C]/88 max-w-xl">
            Step into the general manager&apos;s seat with two interactive fictional team-building exercises.
          </p>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="tablist"
          aria-label="Front office interactive tools"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#F5ECE1] border border-[#5C0E1B]/14 self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'draft'}
            onClick={() => onModeChange('draft')}
            className={`min-h-[40px] px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'draft'
                ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-sm'
                : 'text-[#5C0E1B] hover:bg-[#FAF6F0]/70'
            }`}
          >
            NFL Draft Pick
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'cap'}
            onClick={() => onModeChange('cap')}
            className={`min-h-[40px] px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'cap'
                ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-sm'
                : 'text-[#5C0E1B] hover:bg-[#FAF6F0]/70'
            }`}
          >
            Salary Cap Builder
          </button>
        </div>
      </div>

      {/* MODE 1: FICTIONAL NFL DRAFT PICK SIMULATOR */}
      {mode === 'draft' && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B5B57]">
                Fictional Draft Room · Pick #4 Overall
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#261816]">
                After finishing near the bottom of last season&apos;s standings, you&apos;re on the clock. Choose one prospect below:
              </p>
            </div>
            {selectedProspect && (
              <button
                type="button"
                onClick={() => setSelectedProspectId(null)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FFFDF9] border border-[#5C0E1B]/25 text-xs font-semibold text-[#5C0E1B] hover:border-[#5C0E1B] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Pick</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FICTIONAL_PROSPECTS.map((prospect) => {
              const isPicked = selectedProspectId === prospect.id;
              return (
                <button
                  key={prospect.id}
                  type="button"
                  onClick={() => setSelectedProspectId(prospect.id)}
                  aria-pressed={isPicked}
                  className={`text-left rounded-3xl p-6 transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                    isPicked
                      ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-[0_18px_36px_-14px_rgba(92,14,27,0.55)] -translate-y-0.5'
                      : 'bg-[#FFFDF9] text-[#261816] border border-[#5C0E1B]/14 hover:border-[#5C0E1B]/45 hover:-translate-y-0.5 shadow-[0_12px_26px_-16px_rgba(92,14,27,0.18)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-[0.16em] ${
                          isPicked ? 'text-[#F8E8A6]' : 'text-[#5C0E1B]'
                        }`}
                      >
                        Fictional Prospect · {prospect.position}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif italic font-bold text-2xl leading-tight">
                      {prospect.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isPicked ? 'text-[#F6C8CF]' : 'text-[#6B5B57]'
                      }`}
                    >
                      {prospect.archetype}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs sm:text-[13px]">
                      {prospect.strengths.map((strength) => (
                        <li key={strength} className="flex items-start gap-2">
                          <span aria-hidden="true">•</span>
                          <span className={isPicked ? 'text-[#FAF6F0]/90' : 'text-[#3B181C]'}>
                            {strength}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-5 pt-3.5 border-t text-xs font-bold flex items-center justify-between ${
                      isPicked
                        ? 'border-[#FAF6F0]/20 text-[#F8E8A6]'
                        : 'border-[#5C0E1B]/10 text-[#5C0E1B]'
                    }`}
                  >
                    <span>{isPicked ? 'Selected at Pick #4' : 'Draft This Player'}</span>
                    <span aria-hidden="true">{isPicked ? '✓' : '→'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Decision Breakdown Panel */}
          <div className="rounded-3xl bg-[#F8E8A6]/55 border border-[#5C0E1B]/14 p-6 sm:p-7">
            {selectedProspect ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C0E1B]">
                    Why This Choice Matters · {selectedProspect.name}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-[#261816] leading-relaxed">
                    {selectedProspect.decisionExplanation}
                  </p>
                </div>
                <div className="lg:col-span-5 rounded-2xl bg-[#FFFDF9] p-4 sm:p-5 border border-[#5C0E1B]/12">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C0E1B]">
                    The Trade-Off
                  </p>
                  <p className="mt-1.5 text-sm text-[#3B181C] leading-relaxed">
                    {selectedProspect.tradeOff}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#3B181C]">
                Select any of the three fictional prospects above to see how front offices weigh roster needs, positional value, and draft order.
              </p>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: FICTIONAL SALARY CAP BUDGET BUILDER */}
      {mode === 'cap' && (
        <div className="mt-8 space-y-6">
          {/* Live Cap Space Meter */}
          <div className="rounded-3xl bg-[#FFFDF9] border border-[#5C0E1B]/14 p-5 sm:p-7 shadow-[0_14px_30px_-18px_rgba(92,14,27,0.18)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B5B57]">
                  Fictional Cap Exercise · ${CAP_LIMIT}M Limit
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="font-serif italic font-bold text-2xl sm:text-3xl text-[#5C0E1B] tabular-nums">
                    ${totalSpent}M Allocated
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold tabular-nums ${
                      isOverCap ? 'text-[#B91C1C]' : 'text-[#4C582D]'
                    }`}
                  >
                    {isOverCap ? (
                      <>
                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Over cap by ${Math.abs(remainingCap)}M — trim one unit</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>${remainingCap}M cap space remaining</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCapAllocation(INITIAL_ALLOCATION)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF1E4] hover:bg-[#FAD6DC] text-xs font-semibold text-[#5C0E1B] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Budget</span>
              </button>
            </div>

            <div
              className="mt-4 w-full h-3.5 rounded-full bg-[#F3E8DB] overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.min(100, spendPercent)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Fictional salary cap budget allocated"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isOverCap ? 'bg-[#B91C1C]' : 'bg-[#5C0E1B]'
                }`}
                style={{ width: `${spendPercent}%` }}
              />
            </div>
          </div>

          {/* Four Positional Budget Groups */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CAP_BUCKETS.map((bucket) => {
              const currentCost = capAllocation[bucket.id];
              const activeTier =
                bucket.tiers.find((t) => t.cost === currentCost) ?? bucket.tiers[1];

              return (
                <div
                  key={bucket.id}
                  className="rounded-3xl bg-[#FFFDF9] border border-[#5C0E1B]/12 p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif italic font-bold text-xl text-[#5C0E1B]">
                        {bucket.title}
                      </h3>
                      <span className="text-sm font-bold text-[#5C0E1B] tabular-nums">
                        ${currentCost}M
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B5B57]">{bucket.description}</p>

                    <div
                      role="group"
                      aria-label={`Select spending tier for ${bucket.title}`}
                      className="mt-4 grid grid-cols-3 gap-2"
                    >
                      {bucket.tiers.map((tier) => {
                        const selected = currentCost === tier.cost;
                        return (
                          <button
                            key={tier.label}
                            type="button"
                            aria-pressed={selected}
                            onClick={() =>
                              setCapAllocation((prev) => ({
                                ...prev,
                                [bucket.id]: tier.cost,
                              }))
                            }
                            className={`rounded-2xl px-2.5 py-2.5 text-center transition-all duration-150 cursor-pointer ${
                              selected
                                ? 'bg-[#5C0E1B] text-[#FAF6F0] shadow-sm'
                                : 'bg-[#FAF6F0] text-[#5C0E1B] border border-[#5C0E1B]/16 hover:border-[#5C0E1B]/50'
                            }`}
                          >
                            <span className="block text-[11px] font-bold leading-tight">
                              {tier.label}
                            </span>
                            <span
                              className={`block mt-0.5 text-xs tabular-nums ${
                                selected ? 'text-[#F8E8A6]' : 'text-[#6B5B57]'
                              }`}
                            >
                              ${tier.cost}M
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs text-[#3B181C]/85 leading-relaxed">
                    {activeTier.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
