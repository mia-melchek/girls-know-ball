import {
  ArrowRight,
  RefreshCw,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrushUnderline } from '../components/BrushUnderline';
import { MonogramBadge } from '../components/MonogramBadge';
import {
  CURATED_DRAMA_STORIES,
  DEMO_GAME_SLATE,
  EDITORIAL_IMAGES,
} from '../data/editorialShowcaseData';
import { SAMPLE_DATA_DISCLAIMER } from '../data/sampleData';
import { useUserPreferences } from '../hooks/useUserPreferences';
import { nflDataService } from '../services/nflDataService';

const QUICK_PICK_CODES = ['BUF', 'KC', 'PHI', 'SF', 'DET', 'BAL', 'DAL', 'MIN'];

export function MyTeamPage() {
  const teams = nflDataService.getTeams();
  const lessons = nflDataService.getLessons();
  const {
    favoriteTeam,
    setFavoriteTeam,
    savedStoryIds,
    completedLessonIds,
    learningProgress,
  } = useUserPreferences();

  const [showSwitcher, setShowSwitcher] = useState(false);
  const rivalsRef = useRef<HTMLElement>(null);

  const completedSet = new Set(completedLessonIds);
  const nextLesson =
    lessons.find((l) => l.id === learningProgress.lastModuleId && !completedSet.has(l.id)) ??
    lessons.find((l) => !completedSet.has(l.id)) ??
    lessons[0];

  const divisionRivals = useMemo(() => {
    if (!favoriteTeam) return [];
    return teams.filter(
      (t) =>
        t.conference === favoriteTeam.conference &&
        t.division === favoriteTeam.division &&
        t.code !== favoriteTeam.code
    );
  }, [teams, favoriteTeam]);

  const featuredSampleMatchup = useMemo(() => {
    if (!favoriteTeam) return DEMO_GAME_SLATE[0];
    return (
      DEMO_GAME_SLATE.find(
        (game) =>
          game.awayTeamCode === favoriteTeam.code ||
          game.homeTeamCode === favoriteTeam.code
      ) ?? DEMO_GAME_SLATE[0]
    );
  }, [favoriteTeam]);

  const isExactTeamMatchup = Boolean(
    favoriteTeam &&
      (featuredSampleMatchup.awayTeamCode === favoriteTeam.code ||
        featuredSampleMatchup.homeTeamCode === favoriteTeam.code)
  );

  const relatedStory = useMemo(() => {
    if (!favoriteTeam) return CURATED_DRAMA_STORIES[0];
    return (
      CURATED_DRAMA_STORIES.find((s) =>
        s.teamsInvolved.includes(favoriteTeam.code)
      ) ?? CURATED_DRAMA_STORIES[0]
    );
  }, [favoriteTeam]);

  const quickPickTeams = useMemo(
    () =>
      QUICK_PICK_CODES.map((code) => nflDataService.getTeamByCode(code)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );

  if (!favoriteTeam) {
    return (
      <div className="bg-[#FAF6F0] text-[#261816]">
        {/* Onboarding Hero */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <p className="font-serif italic text-xl sm:text-2xl text-[#5B1822]">
              My Team.
            </p>
            <h1 className="mt-1 font-sans font-black uppercase tracking-[-0.04em] text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.94] text-[#5B1822]">
              PICK YOUR
              <br />
              FRANCHISE.
            </h1>
            <div className="mt-2 w-48">
              <BrushUnderline variant="olive" className="w-full h-2.5" />
            </div>
            <p className="mt-4 text-sm sm:text-base text-[#5E4E4A] max-w-md leading-relaxed">
              Choose a team below to personalize your HQ, division rivals, sample schedule, and storylines.
            </p>
          </div>

          <div className="md:col-span-6 flex justify-end">
            <div className="w-full max-w-[460px] h-56 sm:h-64 rounded-[54%_46%_42%_58%/46%_54%_46%_54%] overflow-hidden bg-[#261816] shadow-[0_24px_50px_-24px_rgba(38,24,22,0.4)]">
              <img
                src={EDITORIAL_IMAGES.helmetCloseup}
                alt="Deep burgundy football helmet with brushed bronze facemask"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right select-none"
              />
            </div>
          </div>
        </section>

        {/* Quick-Pick Color Monogram Row */}
        <section aria-label="Quick pick team" className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#261816]/10 mb-6">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#261816]">
              Quick-Pick a Popular Franchise
            </h2>
            <Link
              to="/teams"
              className="text-xs font-medium text-[#5B1822] hover:text-[#431018]"
            >
              Search all 32 teams →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {quickPickTeams.map((team) => (
              <button
                key={team.code}
                type="button"
                onClick={() => setFavoriteTeam(team.code)}
                className="group flex flex-col items-center text-center py-4 px-2 rounded-2xl bg-[#F4EDE4] hover:bg-[#EFE5D7] cursor-pointer transition-colors"
              >
                <MonogramBadge team={team} size="md" />
                <span className="mt-2.5 font-serif italic text-base text-[#261816] group-hover:text-[#5B1822]">
                  {team.city}
                </span>
                <span className="text-[11px] text-[#6B5B57]">{team.name}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const away = nflDataService.getTeamByCode(featuredSampleMatchup.awayTeamCode);
  const home = nflDataService.getTeamByCode(featuredSampleMatchup.homeTeamCode);

  return (
    <div className="bg-[#FAF6F0] text-[#261816]">
      {/* Asymmetric Oversized Sans + Equipment Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-6 sm:pt-12 sm:pb-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 relative z-10">
            <div className="flex items-center gap-3">
              <MonogramBadge team={favoriteTeam} size="sm" />
              <p className="font-serif italic text-xl sm:text-2xl text-[#261816]">
                My Team.
              </p>
            </div>

            <h1 className="mt-2 font-sans font-black uppercase tracking-[-0.04em] text-[2.85rem] sm:text-[3.75rem] lg:text-[4.35rem] leading-[0.94] text-[#5B1822]">
              {favoriteTeam.city}
              <br />
              {favoriteTeam.name}.
            </h1>

            <div className="mt-2.5 w-44">
              <BrushUnderline variant="burgundy" className="w-full h-2.5" />
            </div>

            <p className="mt-3 text-sm sm:text-base text-[#5E4E4A] max-w-md leading-relaxed">
              {favoriteTeam.editorialNote}
            </p>
          </div>

          {/* Dramatic Curved Football Helmet Equipment Frame */}
          <div className="md:col-span-6 flex justify-end">
            <div className="relative w-full max-w-[470px] h-56 sm:h-68 rounded-[52%_48%_44%_56%/42%_52%_48%_58%] overflow-hidden bg-[#261816] shadow-[0_26px_54px_-24px_rgba(38,24,22,0.44)]">
              <img
                src={EDITORIAL_IMAGES.helmetCloseup}
                alt="Deep burgundy football helmet with matte bronze facemask"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right select-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 mix-blend-color"
                style={{ backgroundColor: favoriteTeam.monogramInk }}
              />
            </div>
          </div>
        </div>

        {/* 4-Column Quick Team Facts & Switcher Bar */}
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-[#261816]/12 divide-y sm:divide-y-0 sm:divide-x divide-[#261816]/12">
            <div className="py-3.5 px-3 flex flex-col items-center text-center">
              <Trophy className="w-4 h-4 text-[#5B1822]" aria-hidden="true" />
              <span className="mt-1.5 text-xs font-medium text-[#261816]">
                {favoriteTeam.conference} {favoriteTeam.division}
              </span>
            </div>

            <div className="py-3.5 px-3 flex flex-col items-center text-center">
              <Sparkles className="w-4 h-4 text-[#5B1822]" aria-hidden="true" />
              <span className="mt-1.5 text-xs font-medium text-[#261816]">
                {favoriteTeam.code} Identity
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                rivalsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="py-3.5 px-3 flex flex-col items-center text-center cursor-pointer hover:bg-[#EFE5D7]/60 transition-colors"
            >
              <Zap className="w-4 h-4 text-[#5B1822]" aria-hidden="true" />
              <span className="mt-1.5 text-xs font-medium text-[#261816]">
                {divisionRivals.length} Division Rivals
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowSwitcher((v) => !v)}
              aria-expanded={showSwitcher}
              className="py-3.5 px-3 flex flex-col items-center text-center cursor-pointer hover:bg-[#EFE5D7]/60 transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-[#5B1822]" aria-hidden="true" />
              <span className="mt-1.5 text-xs font-medium text-[#5B1822]">
                {showSwitcher ? 'Close Switcher' : 'Switch Team'}
              </span>
            </button>
          </div>

          <AnimatePresence>
            {showSwitcher && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-4 rounded-2xl bg-[#EFE5D7] p-5 shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6B5B57]">
                    Switch Favorite Team
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setFavoriteTeam(null);
                        setShowSwitcher(false);
                      }}
                      className="text-xs text-[#6B5B57] hover:text-[#5B1822] cursor-pointer"
                    >
                      Clear saved team
                    </button>
                    <Link
                      to="/teams"
                      className="text-xs font-medium text-[#5B1822] hover:text-[#431018]"
                    >
                      Open 32-team explorer →
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {teams.map((team) => {
                    const active = team.code === favoriteTeam.code;
                    return (
                      <button
                        key={team.code}
                        type="button"
                        onClick={() => {
                          setFavoriteTeam(team.code);
                          setShowSwitcher(false);
                        }}
                        aria-pressed={active}
                        className={`py-2 px-1 rounded-xl flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                          active ? 'bg-[#5B1822] text-[#FAF6F0]' : 'hover:bg-[#FAF6F0]/75'
                        }`}
                      >
                        <MonogramBadge team={team} size="sm" />
                        <span className="text-[11px] font-medium tabular-nums">
                          {team.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Dusty-Pink Curved Next Game Split Banner */}
      <section aria-label="Sample matchup spotlight" className="max-w-6xl mx-auto px-5 sm:px-8 pb-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#F2D6D8] grid grid-cols-1 md:grid-cols-12 items-center shadow-[0_20px_46px_-26px_rgba(38,24,22,0.28)]">
          <div className="md:col-span-7 p-6 sm:p-9 flex items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B1822]">
                {isExactTeamMatchup ? 'Next Sample Matchup' : 'Featured Demo Matchup'} · Demo Preview
              </p>

              {away && home && (
                <div className="mt-2 flex items-center gap-3">
                  <span className="font-sans font-black text-3xl sm:text-4xl tracking-tight text-[#5B1822]">
                    {away.code}
                  </span>
                  <span className="font-serif italic text-xl text-[#261816]">at</span>
                  <span className="font-sans font-black text-3xl sm:text-4xl tracking-tight text-[#5B1822]">
                    {home.code}
                  </span>
                </div>
              )}

              <p className="mt-1.5 text-xs sm:text-sm text-[#261816]/80 tabular-nums">
                {featuredSampleMatchup.dateLabel} · {featuredSampleMatchup.timeLabel}
              </p>
            </div>

            <Link
              to="/game-day"
              aria-label="View Game Day demo schedule"
              className="w-11 h-11 rounded-full bg-[#FAF6F0] border border-[#5B1822]/25 text-[#5B1822] hover:bg-[#5B1822] hover:text-[#FAF6F0] flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </Link>
          </div>

          <div className="md:col-span-5 relative h-44 md:h-full min-h-[180px] overflow-hidden">
            <img
              src={EDITORIAL_IMAGES.dramaSpotlight}
              alt="Stadium crowd under evening floodlights"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center select-none"
            />
            <svg
              viewBox="0 0 60 220"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute left-0 top-0 h-full w-10"
            >
              <path d="M0 0H42C10 60 55 150 14 220H0V0Z" fill="#F2D6D8" />
            </svg>
          </div>
        </div>
      </section>

      {/* Three Saturated Color-Block Action Tiles */}
      <section aria-label="Team actions" className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <Link
            to={`/learn/${nextLesson.slug}`}
            className="group rounded-2xl bg-[#5B1822] text-[#FAF6F0] p-6 sm:p-7 flex flex-col items-center text-center justify-between min-h-[140px] shadow-[0_18px_36px_-22px_rgba(91,24,34,0.6)] hover:-translate-y-0.5 transition-transform"
          >
            <Sparkles className="w-5 h-5 text-[#E6D5C4]" aria-hidden="true" />
            <div className="mt-3">
              <p className="font-serif italic text-2xl">Team IQ Lesson</p>
              <p className="mt-1 text-xs text-[#FAF6F0]/80">{nextLesson.title}</p>
            </div>
            <ArrowRight className="mt-3 w-4 h-4 text-[#E6D5C4] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              rivalsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="group rounded-2xl bg-[#B85A3A] text-[#FAF6F0] p-6 sm:p-7 flex flex-col items-center text-center justify-between min-h-[140px] shadow-[0_18px_36px_-22px_rgba(184,90,58,0.6)] hover:-translate-y-0.5 transition-transform cursor-pointer"
          >
            <Zap className="w-5 h-5 text-[#FAF6F0]" aria-hidden="true" />
            <div className="mt-3">
              <p className="font-serif italic text-2xl">Rivalries</p>
              <p className="mt-1 text-xs text-[#FAF6F0]/85">
                {favoriteTeam.conference} {favoriteTeam.division} matchups
              </p>
            </div>
            <ArrowRight className="mt-3 w-4 h-4 text-[#FAF6F0] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </button>

          <Link
            to="/drama"
            className="group rounded-2xl bg-[#5A6240] text-[#FAF6F0] p-6 sm:p-7 flex flex-col items-center text-center justify-between min-h-[140px] shadow-[0_18px_36px_-22px_rgba(90,98,64,0.6)] hover:-translate-y-0.5 transition-transform"
          >
            <Star className="w-5 h-5 text-[#FAF6F0]" aria-hidden="true" />
            <div className="mt-3">
              <p className="font-serif italic text-2xl">Storylines</p>
              <p className="mt-1 text-xs text-[#FAF6F0]/85">
                {savedStoryIds.length} saved · {relatedStory.category}
              </p>
            </div>
            <ArrowRight className="mt-3 w-4 h-4 text-[#FAF6F0] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Below the Fold: Horizontal Division Rivals & Featured Team Storyline */}
      <section
        ref={rivalsRef}
        aria-label="Division rivals and storyline"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 pb-16 sm:pb-24 scroll-mt-20"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#261816]/10">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#261816]">
            {favoriteTeam.conference} {favoriteTeam.division} Division Rivals
          </h2>
          <span className="text-xs text-[#6B5B57]">{SAMPLE_DATA_DISCLAIMER}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#261816]/10 border-b border-[#261816]/10">
          {divisionRivals.map((rival) => (
            <div
              key={rival.code}
              className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex items-center justify-between gap-4"
            >
              <Link
                to={`/teams?selected=${rival.code}`}
                className="group flex items-center gap-3.5 min-w-0"
              >
                <MonogramBadge team={rival} size="md" />
                <div className="min-w-0">
                  <p className="font-serif italic text-xl text-[#261816] group-hover:text-[#5B1822] truncate">
                    {rival.city}
                  </p>
                  <p className="text-xs text-[#6B5B57] truncate">{rival.name}</p>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setFavoriteTeam(rival.code)}
                className="text-xs font-medium text-[#5B1822] hover:text-[#431018] cursor-pointer whitespace-nowrap shrink-0"
              >
                Claim →
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
