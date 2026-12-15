import { ArrowLeft, ArrowRight, Calendar, Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MonogramBadge } from '../components/MonogramBadge';
import {
  DEMO_GAME_SLATE,
  EDITORIAL_IMAGES,
  type DemoGameMatchup,
} from '../data/editorialShowcaseData';
import { SAMPLE_DATA_DISCLAIMER } from '../data/sampleData';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';

type GameFilter = 'ALL' | 'AFC' | 'NFC' | 'PRIMETIME';

const FILTER_BUTTONS: { id: GameFilter; label: string }[] = [
  { id: 'ALL', label: 'All Games' },
  { id: 'AFC', label: 'AFC' },
  { id: 'NFC', label: 'NFC' },
  { id: 'PRIMETIME', label: 'Primetime' },
];

const ROW_TINTS = [
  { bg: '#E3EBE5', badgeBg: '#2F4838' },
  { bg: '#F2D6D8', badgeBg: '#5B1822' },
  { bg: '#EFE5D7', badgeBg: '#261816' },
  { bg: '#E8E3ED', badgeBg: '#3D2C4D' },
  { bg: '#E8ECF0', badgeBg: '#1F3A5F' },
];

export function GameDayPage() {
  const { favoriteTeam } = useUserPreferences();
  const [filter, setFilter] = useState<GameFilter>('ALL');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showWatchNotes, setShowWatchNotes] = useState(false);

  const visibleGames = useMemo(() => {
    if (filter === 'ALL') return DEMO_GAME_SLATE;
    if (filter === 'PRIMETIME') {
      return DEMO_GAME_SLATE.filter((g) => g.window === 'Primetime');
    }
    return DEMO_GAME_SLATE.filter((g) => {
      const away = nflDataService.getTeamByCode(g.awayTeamCode);
      const home = nflDataService.getTeamByCode(g.homeTeamCode);
      return away?.conference === filter || home?.conference === filter;
    });
  }, [filter]);

  const safeIndex = selectedIndex < visibleGames.length ? selectedIndex : 0;
  const selectedGame: DemoGameMatchup =
    visibleGames[safeIndex] ?? DEMO_GAME_SLATE[0];

  const awayTeam = nflDataService.getTeamByCode(selectedGame.awayTeamCode);
  const homeTeam = nflDataService.getTeamByCode(selectedGame.homeTeamCode);

  const handleFilterChange = (next: GameFilter) => {
    setFilter(next);
    setSelectedIndex(0);
    setShowWatchNotes(false);
  };

  const handlePrev = () => {
    setShowWatchNotes(false);
    setSelectedIndex((prev) =>
      prev <= 0 ? visibleGames.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setShowWatchNotes(false);
    setSelectedIndex((prev) =>
      prev >= visibleGames.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="bg-[#FAF6F0] text-[#261816]">
      {/* Asymmetric Game Day Hero with Stadium & #1 Foam Finger Illustration */}
      <section className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-6 sm:pt-12 sm:pb-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6">
            <h1 className="leading-[0.94] tracking-[-0.03em] text-[#5B1822]">
              <span className="block font-sans font-black text-[3.1rem] sm:text-[4.1rem] lg:text-[4.55rem]">
                Game
              </span>
              <span className="block font-serif italic font-semibold text-[3rem] sm:text-[4rem] lg:text-[4.45rem]">
                Day.
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#261816] max-w-sm leading-snug">
              Matchups, demo schedules, and what to watch — clearly labeled sample slate data.
            </p>
          </div>

          {/* Curved Stadium Crowd with #1 Game-Day Emblem */}
          <div className="md:col-span-6 flex justify-end">
            <div className="relative w-full max-w-[440px] h-48 sm:h-56 rounded-[52%_48%_44%_56%/42%_54%_46%_58%] overflow-hidden bg-[#1D110F] shadow-[0_24px_48px_-24px_rgba(38,24,22,0.45)] flex items-end justify-center">
              <img
                src={EDITORIAL_IMAGES.dramaSpotlight}
                alt="Packed stadium under evening lights"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-60 select-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1D110F]/90 via-[#5B1822]/30 to-transparent"
              />
              {/* Editorial #1 Burgundy Foam Finger Vector */}
              <svg
                viewBox="0 0 120 140"
                aria-hidden="true"
                className="relative z-10 h-40 w-auto drop-shadow-xl"
              >
                <path
                  d="M52 14C52 8 66 8 66 14V58C72 56 78 58 80 63C85 62 91 65 92 71C97 71 101 76 100 84L95 128H35L28 84C26 75 34 69 42 74L44 46L34 56C29 60 22 54 27 48L46 28C48 25 50 22 52 14Z"
                  fill="#6E202C"
                  stroke="#FAF6F0"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                />
                <text
                  x="63"
                  y="98"
                  textAnchor="middle"
                  fill="#FAF6F0"
                  fontSize="26"
                  fontWeight="800"
                  fontFamily="DM Sans, sans-serif"
                >
                  #1
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Burgundy Matchup Spotlight Carousel + Stacked Color Slate */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-12">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleFilterChange('ALL')}
              className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#5B1822] text-[#FAF6F0] text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>This Week · Demo Slate</span>
            </button>

            {FILTER_BUTTONS.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterChange(btn.id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#261816] text-[#FAF6F0]'
                      : 'bg-[#EFE5D7] text-[#261816] hover:bg-[#E4D5C1]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#6B5B57]">{SAMPLE_DATA_DISCLAIMER}</span>
        </div>

        {/* Deep Burgundy Scoreboard Matchup Banner */}
        {awayTeam && homeTeam && (
          <div className="relative rounded-3xl bg-[#5B1822] text-[#FAF6F0] px-6 sm:px-10 py-8 sm:py-10 shadow-[0_26px_54px_-24px_rgba(91,24,34,0.55)]">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous demo matchup"
                className="w-10 h-10 rounded-full border border-[#FAF6F0]/35 hover:bg-[#FAF6F0] hover:text-[#5B1822] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedGame.id}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.2 }}
                  className="text-center flex-1 min-w-0"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D5C4]">
                    {selectedGame.status} · {selectedGame.venueLabel}
                  </p>

                  <div className="mt-3 flex items-center justify-center gap-4 sm:gap-8">
                    <Link
                      to={`/teams?selected=${awayTeam.code}`}
                      className="font-sans font-black tracking-[-0.03em] text-4xl sm:text-[3.4rem] text-[#FAF6F0] hover:text-[#EFE1D2] transition-colors"
                    >
                      {awayTeam.code}
                    </Link>

                    <span className="font-sans font-bold text-lg sm:text-xl text-[#E6D5C4] tracking-widest">
                      AT
                    </span>

                    <Link
                      to={`/teams?selected=${homeTeam.code}`}
                      className="font-sans font-black tracking-[-0.03em] text-4xl sm:text-[3.4rem] text-[#FAF6F0] hover:text-[#EFE1D2] transition-colors"
                    >
                      {homeTeam.code}
                    </Link>
                  </div>

                  <p className="mt-2 text-xs sm:text-sm text-[#E6D5C4] tabular-nums">
                    {selectedGame.dateLabel} · {selectedGame.timeLabel}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setShowWatchNotes((v) => !v)}
                      aria-expanded={showWatchNotes}
                      className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#FAF6F0] text-[#5B1822] hover:bg-[#EFE5D7] text-xs font-medium cursor-pointer transition-colors"
                    >
                      {showWatchNotes ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Hide watch notes</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>See what to watch</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next demo matchup"
                className="w-10 h-10 rounded-full border border-[#FAF6F0]/35 hover:bg-[#FAF6F0] hover:text-[#5B1822] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <AnimatePresence>
              {showWatchNotes && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-6 pt-5 border-t border-[#FAF6F0]/18 grid grid-cols-1 md:grid-cols-2 gap-5 text-left"
                >
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D5C4]">
                      Storyline
                    </p>
                    <p className="mt-1 text-sm text-[#FAF6F0]/90 leading-relaxed">
                      {selectedGame.storyline}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E6D5C4]">
                      What to Watch
                    </p>
                    <p className="mt-1 text-sm text-[#FAF6F0]/90 leading-relaxed">
                      {selectedGame.whatToWatch}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Stacked Color-Coded Demo Schedule Rows */}
        <div className="mt-4 space-y-2.5">
          {visibleGames.map((game, idx) => {
            const away = nflDataService.getTeamByCode(game.awayTeamCode);
            const home = nflDataService.getTeamByCode(game.homeTeamCode);
            if (!away || !home) return null;

            const tint = ROW_TINTS[idx % ROW_TINTS.length];
            const isSelected = game.id === selectedGame.id;
            const involvesFavorite =
              favoriteTeam &&
              (away.code === favoriteTeam.code || home.code === favoriteTeam.code);

            return (
              <button
                key={game.id}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setShowWatchNotes(false);
                }}
                aria-pressed={isSelected}
                className={`w-full rounded-2xl px-4 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer transition-all duration-150 ${
                  isSelected ? 'ring-2 ring-[#5B1822]' : 'hover:brightness-[0.98]'
                }`}
                style={{ backgroundColor: tint.bg }}
              >
                <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                  <MonogramBadge team={away} size="sm" />
                  <span className="text-xs font-bold tracking-widest text-[#6B5B57]">
                    AT
                  </span>
                  <MonogramBadge team={home} size="sm" />

                  <div className="text-left min-w-0 ml-1">
                    <p className="font-serif italic text-base sm:text-lg text-[#261816] truncate">
                      {away.city} at {home.city}
                    </p>
                    <p className="text-[11px] text-[#6B5B57] tabular-nums">
                      {game.status} · {game.dateLabel} · {game.timeLabel}
                      {involvesFavorite && (
                        <span className="ml-2 font-semibold text-[#5B1822]">
                          · My Team
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#5B1822] text-[#FAF6F0]'
                      : 'border border-[#261816]/20 text-[#261816]'
                  }`}
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Below the Fold: 50-Yard Green Turf Matchup Preview Band */}
      <section aria-label="Game Day learning connection" className="relative bg-[#222B1B] text-[#FAF6F0] overflow-hidden">
        <img
          src={EDITORIAL_IMAGES.gameDayTurf}
          alt="Leather football on white turf yard line at dusk"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1D110F]/92 via-[#1D110F]/72 to-transparent"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E6D5C4]">
              Before Kickoff · {selectedGame.relatedLessonTitle}
            </p>
            <h2 className="mt-2 font-serif italic font-semibold text-2xl sm:text-3xl text-[#FAF6F0]">
              Know What to Watch in {selectedGame.awayTeamCode} at {selectedGame.homeTeamCode}.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#FAF6F0]/82 leading-relaxed">
              {selectedGame.whatToWatch}
            </p>
          </div>

          <Link
            to={`/learn/${selectedGame.relatedLessonSlug}`}
            className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FAF6F0] text-[#5B1822] hover:bg-[#EFE5D7] text-sm font-medium shrink-0 transition-colors shadow-lg whitespace-nowrap"
          >
            <span>Open {selectedGame.relatedLessonTitle}</span>
            <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
