import { ArrowRight, Check, Heart, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Team } from '../../types/nfl';
import { TEAM_IDENTITY_FACTS, TEAM_TILE_PALETTES } from './teamIdentityData';

interface TeamDetailDrawerProps {
  team: Team | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (teamCode: string) => void;
}

export function TeamDetailDrawer({
  team,
  isFavorite,
  onClose,
  onToggleFavorite,
}: TeamDetailDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!team) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [team, onClose]);

  const palette = team
    ? TEAM_TILE_PALETTES[team.code] ?? {
        bg: team.monogramInk,
        swooshPrimary: team.monogramBg,
        swooshAccent: '#FFFFFF',
        ink: '#FAF6F0',
      }
    : null;

  const fact = team ? TEAM_IDENTITY_FACTS[team.code] : null;

  return (
    <AnimatePresence>
      {team && palette && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-team-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#261216]/55 backdrop-blur-[2px]"
          />

          {/* Slide-Over Detail Panel */}
          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#FAF6F0] text-[#261816] shadow-2xl overflow-y-auto flex flex-col justify-between border-l border-[#5C0E1B]/12"
          >
            <div>
              {/* Team Header Banner with Authentic Painterly Swoosh */}
              <div
                className="relative overflow-hidden px-6 pt-6 pb-8"
                style={{ backgroundColor: palette.bg, color: palette.ink }}
              >
                <svg
                  viewBox="0 0 360 190"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90"
                >
                  <path
                    d="M110 196C196 156 276 112 364 38V124C298 162 232 186 176 198H110Z"
                    fill={palette.swooshPrimary}
                    fillOpacity="0.88"
                  />
                  <path
                    d="M164 196C240 168 308 130 366 72V98C318 142 262 174 206 196H164Z"
                    fill={palette.swooshAccent}
                    fillOpacity="0.78"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-90">
                    {team.conference} {team.division} · {team.code}
                  </span>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close team details"
                    className="w-9 h-9 rounded-full bg-[#FAF6F0]/20 hover:bg-[#FAF6F0]/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="relative z-10 mt-6 pr-8">
                  <p className="font-serif italic text-lg opacity-90">{team.city}</p>
                  <h2
                    id="drawer-team-title"
                    className="font-serif italic font-bold text-4xl sm:text-[2.75rem] leading-[0.98] tracking-[-0.02em]"
                  >
                    {team.name}.
                  </h2>
                </div>
              </div>

              {/* Editorial Team Identity & Rivalry Details */}
              <div className="px-6 py-7 space-y-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C0E1B]">
                    Team Identity
                  </p>
                  <p className="mt-2 text-base font-medium text-[#261816] leading-relaxed">
                    {team.editorialNote}
                  </p>
                  {fact && (
                    <p className="mt-2 text-sm text-[#5E4E4A] leading-relaxed">
                      {fact.personality}
                    </p>
                  )}
                </div>

                {fact && (
                  <div className="pt-5 border-t border-[#5C0E1B]/12">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C0E1B]">
                      Rivalry Spotlight
                    </p>
                    <p className="mt-2 text-sm text-[#261816] leading-relaxed">
                      {fact.rivalry}
                    </p>
                  </div>
                )}

                <div className="pt-5 border-t border-[#5C0E1B]/12 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6B5B57]">
                      Conference
                    </p>
                    <p className="mt-1 font-semibold text-[#261816]">
                      {team.conference === 'AFC'
                        ? 'AFC (American)'
                        : 'NFC (National)'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#6B5B57]">
                      Division
                    </p>
                    <p className="mt-1 font-semibold text-[#261816]">
                      {team.conference} {team.division}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Personalization Actions */}
            <div className="px-6 py-5 bg-[#F5EFE6] border-t border-[#5C0E1B]/12 space-y-3">
              <button
                type="button"
                onClick={() => onToggleFavorite(team.code)}
                aria-pressed={isFavorite}
                className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#6F7B43] text-[#FAF6F0] hover:bg-[#5E6837]'
                    : 'bg-[#5C0E1B] text-[#FAF6F0] hover:bg-[#410812]'
                }`}
              >
                {isFavorite ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                    <span>Saved as My Team</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />
                    <span>Make This My Team</span>
                  </>
                )}
              </button>

              <Link
                to="/my-team"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#FFFDF9] text-[#5C0E1B] border border-[#5C0E1B]/25 hover:border-[#5C0E1B] text-xs font-semibold transition-colors"
              >
                <span>Open My Team HQ</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
